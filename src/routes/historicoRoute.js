import express from "express";
import historicoController from "../controllers/historicoController.js";
const router = express.Router();


router.get("/", historicoController.listar)
router.post("/", historicoController.criar)
router.put("/:id", historicoController.atualizar)
router.delete("/:id", historicoController.deletar)


export default router;