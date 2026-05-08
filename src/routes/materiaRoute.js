import express from "express";
import materiaController from "../controllers/materiaController.js"

const router = express.Router();


router.get("/", materiaController.listar)
router.post("/", materiaController.criar)
router.put("/:id", materiaController.atualizar)
router.delete("/:id", materiaController.deletar)


export default router;