import { Router } from "express";
import produtoController from "../controllers/produtoController.js";
import uploadImage from "../middlewares/uploadImage.middleware.js";

const produtoRoutes = Router();

// Criar produto com imagem
produtoRoutes.post('/', uploadImage, produtoController.inserir);

// Atualizar produto (sem upload de imagem)
produtoRoutes.put('/:id', uploadImage, produtoController.atualizar);

// Deletar produto
produtoRoutes.delete('/:id', produtoController.excluir);

// Selecionar todos os produtos
produtoRoutes.get('/', produtoController.selecionar);

export default produtoRoutes;