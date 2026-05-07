import express from "express";
import mediaController from "../controllers/mediaController.js"

const router = express.Router();


router.get("/", mediaController.listar)
router.post("/", mediaController.criar)
router.put("/:id", mediaController.atualizar)
router.delete("/:id", mediaController.deletar)


export default router;