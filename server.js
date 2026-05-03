import "dotenv/config"
import express from "express";
import cors from "cors";
import pool from "./src/database.js";
import escolaRoutes from "./src/routes/escolaRoutes.js"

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

app.use("/escolas", escolaRoutes);

const PORT = process.env.PORT;
app.listen(PORT, ()=> {
    console.log(`Servidor esta rodando na porta: ${PORT}`);
});