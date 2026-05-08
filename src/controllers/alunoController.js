import alunoModel from "../models/alunoModel.js";

const listar = async (req, res)=>{
    try{
        const alunos = await alunoModel.listar();
        res.json(alunos);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const criar = async (req, res)=>{
    try {
        const {nome} = req.body;
        const aluno = await alunoModel.criar(nome);
        res.json(aluno);
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}

const atualizar = async (req, res)=>{
    try{
        const {id} = req.params;
        const {nome} = req.body;
        const aluno = await alunoModel.atualizar(id, nome);
        res.json(aluno);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const deletar = async (req, res)=>{
    try {
        const {id} = req.params;
        console.log(id)
        await alunoModel.deletar(id);
        res.json("Aluno deletado com sucesso");
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}



export default {criar, listar, atualizar, deletar}