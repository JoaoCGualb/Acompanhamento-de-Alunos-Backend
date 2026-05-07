import mediaModel from "../models/mediaModel.js";

const listar = async (req, res)=>{
    try{
        const medias = await mediaModel.listar();
        res.json(medias);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const criar = async (req, res)=>{
    try {
        const {aluno_id, materia_id, bimestre, ano_letivo, nota} = req.body;
        const media = await mediaModel.criar(aluno_id, materia_id, bimestre, ano_letivo, nota);
        res.json(media); 
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}

const atualizar = async (req, res)=>{
    try{
        const {id} = req.params;
        const {aluno_id, materia_id, bimestre, ano_letivo, nota} = req.body;
        const media = await mediaModel.atualizar(id, aluno_id, materia_id, bimestre, ano_letivo, nota);
        res.json(media); 
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const deletar = async (req, res)=>{
    try {
        const {id} = req.params;
        console.log(id)
        await mediaModel.deletar(id);
        res.json("Média deletada com sucesso");
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}



export default {criar, listar, atualizar, deletar}