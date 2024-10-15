const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors()); // Habilita CORS para todas las rutas
app.use(bodyParser.json());

const nstDataPath = path.join(__dirname, '../data/nstData.json');

// Endpoint para obtener todos los NST
app.get('/api/nst', (req, res) => {
    fs.readFile(nstDataPath, (err, data) => {
        if (err) return res.status(500).send('Error reading data');
        res.json(JSON.parse(data));
    });
});

// Endpoint para obtener un NST por ID
app.get('/api/nst/:id', (req, res) => {
    const { id } = req.params;
    fs.readFile(nstDataPath, (err, data) => {
        if (err) return res.status(500).send('Error reading data');
        const nst = JSON.parse(data).find(item => item.id === id);
        res.json(nst || {});
    });
});

// Endpoint para crear un nuevo NST
app.post('/api/nst', (req, res) => {
    const newNST = req.body;

    fs.readFile(nstDataPath, (err, data) => {
        if (err) return res.status(500).send('Error reading data');
        const nsts = JSON.parse(data);
        newNST.id = `${nsts.length + 1}`; // Asignar un nuevo ID (simple)
        nsts.push(newNST);

        fs.writeFile(nstDataPath, JSON.stringify(nsts, null, 2), (err) => {
            if (err) return res.status(500).send('Error writing data');
            res.status(201).json(newNST);
        });
    });
});

// Endpoint para actualizar un NST por ID
app.put('/api/nst/:id', (req, res) => {
    const { id } = req.params;
    const updatedNST = req.body;

    fs.readFile(nstDataPath, (err, data) => {
        if (err) return res.status(500).send('Error reading data');
        const nsts = JSON.parse(data);
        const index = nsts.findIndex(item => item.id === id);

        if (index !== -1) {
            nsts[index] = { ...nsts[index], ...updatedNST }; // Actualizar el NST
            fs.writeFile(nstDataPath, JSON.stringify(nsts, null, 2), (err) => {
                if (err) return res.status(500).send('Error writing data');
                res.status(200).json(nsts[index]);
            });
        } else {
            res.status(404).send('NST not found');
        }
    });
});

// Endpoint para eliminar un NST por ID
app.delete('/api/nst/:id', (req, res) => {
    const { id } = req.params;

    fs.readFile(nstDataPath, (err, data) => {
        if (err) return res.status(500).send('Error reading data');
        let nsts = JSON.parse(data);
        const index = nsts.findIndex(item => item.id === id);

        if (index !== -1) {
            nsts.splice(index, 1); // Eliminar el NST
            fs.writeFile(nstDataPath, JSON.stringify(nsts, null, 2), (err) => {
                if (err) return res.status(500).send('Error writing data');
                res.status(204).send(); // No content
            });
        } else {
            res.status(404).send('NST not found');
        }
    });
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
