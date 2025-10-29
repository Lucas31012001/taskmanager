import React from "react"; // Importamos React, que es necesario para escribir componentes JSX
import ReactDOM from "react-dom/client"; // Importamos ReactDOM para poder renderizar nuestra aplicación en el DOM del navegador
import { BrowserRouter } from "react-router-dom"; // Importamos BrowserRouter de react-router-dom, que nos permite manejar rutas en nuestra aplicación
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>   {/*React.StrictMode es una herramienta de desarrollo que ayuda a detectar problemas en nuestra app */}
    <BrowserRouter>    {/* BrowserRouter envuelve nuestra app para que podamos usar rutas */}
      <App />          {/* Renderizamos el componente App dentro de BrowserRouter */}
    </BrowserRouter>
  </React.StrictMode>
);