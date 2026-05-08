import avaliacaoModel from "../models/avaliacaoModel.js";

const listar = async (req, res)=>{
    try{
        const avaliacoes = await avaliacaoModel.listar();
        res.json(avaliacoes);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const criar = async (req, res)=>{
    try {
        const {nome, peso, materia_id} = req.body;
        const avaliacao = await avaliacaoModel.criar(nome, peso, materia_id);
        res.json(avaliacao);
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}

const atualizar = async (req, res)=>{
    try{
        const {id} = req.params;
        const {nome, peso, materia_id} = req.body;
        const avaliacao = await avaliacaoModel.atualizar(id, nome, peso, materia_id);
        res.json(avaliacao);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const deletar = async (req, res)=>{
    try {
        const {id} = req.params;
        console.log(id)
        await avaliacaoModel.deletar(id);
        res.json("Avaliação deletada com sucesso");
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}



export default {criar, listar, atualizar, deletar}