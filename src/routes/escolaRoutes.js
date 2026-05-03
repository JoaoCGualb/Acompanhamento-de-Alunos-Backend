import express from "express";
import escolaController from "../controllers/escolaController.js"

const router = express.Router();


router.get("/", escolaController.listar)
router.post("/", escolaController.criar)
router.put("/:id", escolaController.atualizar)
router.delete("/:id", escolaController.deletar)


export default router;