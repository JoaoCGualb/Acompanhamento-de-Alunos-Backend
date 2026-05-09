import materiaModel from "../models/materiaModel.js";

const listar = async (req, res)=>{
    try{
        const materias = await materiaModel.listar();
        res.json(materias);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const criar = async (req, res)=>{
    try {
        const {nome, turma_id} = req.body;
        const materia = await materiaModel.criar(nome, turma_id);
        res.json(materia);
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}

const atualizar = async (req, res)=>{
    try{
        const {id} = req.params;
        const {nome, turma_id} = req.body;
        const materia = await materiaModel.atualizar(id, nome, turma_id);
        res.json(materia);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const deletar = async (req, res)=>{
    try {
        const {id} = req.params;
        console.log(id)
        await materiaModel.deletar(id);
        res.json("Matéria deletada com sucesso");
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}



export default {criar, listar, atualizar, deletar}