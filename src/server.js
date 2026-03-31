import 'dotenv/config';
import express from "express";
import routes from './routes/routes.js';

const app = express();

// Middleware para JSON
app.use(express.json());

// Rotas
app.use('/', routes);

// Inicializa servidor
app.listen(process.env.SERVER_PORT, () => {
    console.log(`Servidor rodando em http://localhost:${process.env.SERVER_PORT}`);
});