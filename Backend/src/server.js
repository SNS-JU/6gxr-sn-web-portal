const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors()); // Habilitar CORS para todas las rutas
app.use(express.json()); // Usar el middleware nativo de Express para parsear JSON

const nstDataPath = path.join(__dirname, '../data/nstData.json');

// Función auxiliar para leer el archivo JSON
const readData = async () => {
    try {
        const data = await fs.readFile(nstDataPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        throw new Error('Error reading data');
    }
};

// Función auxiliar para escribir en el archivo JSON
const writeData = async (nsts) => {
    try {
        await fs.writeFile(nstDataPath, JSON.stringify(nsts, null, 2));
    } catch (error) {
        throw new Error('Error writing data');
    }
};

// Función auxiliar para generar un nuevo ID
const generateNewId = (nsts) => {
    const ids = nsts.map(nst => nst.id); // Asumimos que el ID ya es un número
    const maxId = Math.max(...ids, 0);
    return maxId + 1; // Devuelve el nuevo ID como un número
};

app.get('/api/trial', async (req, res) => {
    try {
        const generateTrialId = () => {
            const randomNumber = Math.floor(1000 + Math.random() * 9000); // Genera un número entre 1000 y 9999
            return `Trial-${randomNumber}`; // Devuelve el ID en el formato deseado
        };

        const trialData = {
            trialId: generateTrialId(), // Genera un ID de prueba aleatorio
            startTime: new Date().toISOString(), // Establece la hora de inicio
            endTime: new Date(Date.now() + 86400000).toISOString(), // Establece la hora de fin (por ejemplo, 24 horas después)
        };

        res.json(trialData);
    } catch (error) {
        res.status(500).send('Error retrieving trial data');
    }
});

// Endpoint para obtener todos los NST
app.get('/api/nst', async (req, res) => {
    try {
        const nsts = await readData();
        res.json(nsts);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Endpoint para obtener un NST por ID
app.get('/api/nst/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const nsts = await readData();
        const nst = nsts.find(item => item.id === parseInt(id, 10)); // Comparar como número
        if (nst) {
            res.json(nst);
        } else {
            res.status(404).send('NST not found');
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Endpoint para crear un nuevo NST
app.post('/api/nst', async (req, res) => {
    const newNST = req.body;
    try {
        const nsts = await readData();

        // Verificar si ya existe un NST con el mismo nombre
        const exists = nsts.find(nst => nst.name === newNST.name);
        if (exists) {
            return res.status(400).send('NST with the same name already exists');
        }

        // Asignar un nuevo ID único
        newNST.id = generateNewId(nsts);

        nsts.push(newNST);
        await writeData(nsts);
        res.status(201).json(newNST);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Endpoint para actualizar un NST por ID
app.put('/api/nst/:id', async (req, res) => {
    const { id } = req.params;
    const updatedNST = req.body;
    try {
        const nsts = await readData();
        const index = nsts.findIndex(item => item.id === parseInt(id, 10)); // Comparar como número
        if (index !== -1) {
            nsts[index] = { ...nsts[index], ...updatedNST };
            await writeData(nsts);
            res.status(200).json(nsts[index]);
        } else {
            res.status(404).send('NST not found');
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Endpoint para eliminar un NST por ID
app.delete('/api/nst/:id', async (req, res) => {
    const { id } = req.params;
    try {
        let nsts = await readData();
        const index = nsts.findIndex(item => item.id === parseInt(id, 10)); // Comparar como número
        if (index !== -1) {
            nsts.splice(index, 1); // Eliminar el NST
            await writeData(nsts);
            res.status(204).send(); // No content
        } else {
            res.status(404).send('NST not found');
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
