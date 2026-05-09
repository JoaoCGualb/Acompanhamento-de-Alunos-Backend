import turmaModel from "../models/turmaModel.js";

const listar = async (req, res)=>{
    try{
        const turmas = await turmaModel.listar();
        res.json(turmas);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const criar = async (req, res)=>{
    try {
        const {nome, escola_id} = req.body;
        const turma = await turmaModel.criar(nome, escola_id);
        res.json(turma);
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}

const atualizar = async (req, res)=>{
    try{
        const {id} = req.params;
        const {nome} = req.body;
        const turma = await turmaModel.atualizar(id, nome);
        res.json(turma);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const deletar = async (req, res)=>{
    try {
        const {id} = req.params;
        console.log(id)
        await turmaModel.deletar(id);
        res.json("Turma deletada com sucesso");
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}



export default {criar, listar, atualizar, deletar}