import express from "express";
import alunoController from "../controllers/alunoController.js";
const router = express.Router();


router.get("/", alunoController.listar)
router.post("/", alunoController.criar)
router.put("/:id", alunoController.atualizar)
router.delete("/:id", alunoController.deletar)


export default router;