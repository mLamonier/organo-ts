import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// o sinal de exclamação é necessário para falar para o TS que o elemento root vai SIM retornar um elemento
// caso não colocar, ele vai dar erro de compilação dizendo que pode retornar null
const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);