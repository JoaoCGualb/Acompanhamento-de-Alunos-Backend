import "dotenv/config"
import express from "express";
import cors from "cors";
import pool from "./src/database.js";
import escolaRoutes from "./src/routes/escolaRoutes.js";
import turmaRoutes from "./src/routes/turmaRoutes.js";
import alunoRoutes from "./src/routes/alunoRoutes.js";
import historicoRoutes from "./src/routes/historicoRoutes.js";
import materiaRoutes from "./src/routes/materiaRoutes.js";
import tipoAvaliacaoRoutes from "./src/routes/tipoAvaliacaoRoutes.js";
import notaRoutes from "./src/routes/notaRoutes.js";
import mediaBimestralRoutes from "./src/routes/mediaBimestralRoutes.js";



const app = express();

app.use(cors());
app.use(express.json());


app.get("/", async (req, res)=> {
    try{
        await pool.query("Select 1");
        res.json({mensagem: "API e BANCO CONECTADAOS E FUNCIONANDO"});
    } catch(error){
        res.json({erro: "Falha ao acessar Banco de Dados", detalhe: error.message});
    } 
});

app.use("/escolas", escolaRoutes);// Rotas OK
app.use("/turmas", turmaRoutes);// Rotas OK
app.use("/alunos", alunoRoutes);// Rotas OK
app.use("/historicos", historicoRoutes);// Rotas OK
app.use("/materias", materiaRoutes);// Rotas OK
app.use("/tipos_avaliacao", tipoAvaliacaoRoutes);
app.use("/notas", notaRoutes);
app.use("/medias_bimestrais", mediaBimestralRoutes);

const PORT = process.env.PORT;
app.listen(PORT, ()=> {
    console.log(`Servidor esta rodando na porta: ${PORT}`);
});