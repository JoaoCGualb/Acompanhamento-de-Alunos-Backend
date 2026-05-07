import express from "express";
import notaController from "../controllers/notaController.js"

const router = express.Router();


router.get("/", notaController.listar)
router.post("/", notaController.criar)
router.put("/:id", notaController.atualizar)
router.delete("/:id", notaController.deletar)


export default router;