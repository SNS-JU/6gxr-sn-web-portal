import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importa useNavigate
import logo6G from '../assets/6g-xr-logo.png'

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate(); // Inicializa useNavigate

  const handleLogin = (e) => {
    e.preventDefault();
    // Lógica para el login, como validación o enviar los datos al backend
    console.log('Email:', email);
    console.log('Password:', password);

     // Redirigir al usuario a la página raíz
     navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center w-full bg-gradient-to-r from-[#594974] to-[#88526F]">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg">
        <img src={logo6G} alt="6G XR Logo" className="h-32 mx-auto" />
        {/* <h2 className="text-2xl font-bold text-center mb-6">Log in</h2> */}
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
            <input
              type="email"
              id="email"
              className="w-full p-2 mt-2 border rounded-md"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              className="w-full p-2 mt-2 border rounded-md"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="w-full bg-tertiary text-white p-2 rounded-md hover:bg-secondary font-bold">
            Log in
          </button>
        </form>
        <div className="mt-4 text-center">
          <p className="text-sm">Don't have an account? <a href="/register" className="text-tertiary font-bold hover:underline">Sign up</a></p>
        </div>
      </div>
    </div>
  );
}

export default Login;
