import { Router } from "express";
import produtoController from "../controllers/produtoController.js";
import uploadImage from "../middlewares/uploadImage.middleware.js";

const produtoRoutes = Router();

// Criar produto com imagem
produtoRoutes.post('/', uploadImage, produtoController.inserir);

// Atualizar produto
produtoRoutes.put('/:idProduto', uploadImage, produtoController.atualizar);

// Deletar produto
produtoRoutes.delete('/:idProduto', produtoController.excluir);

// Selecionar todos os produtos
produtoRoutes.get('/', produtoController.selecionar);

export default produtoRoutes;