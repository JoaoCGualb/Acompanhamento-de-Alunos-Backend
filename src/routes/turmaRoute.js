import express from "express";
import turmaController from "../controllers/turmaController.js";
const router = express.Router();


router.get("/", turmaController.listar)
router.post("/", turmaController.criar)
router.put("/:id", turmaController.atualizar)
router.delete("/:id", turmaController.deletar)


export default router;