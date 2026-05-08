import historicoModel from "../models/historicoModel.js";

const listar = async (req, res)=>{
    try{
        const historicos = await historicoModel.listar();
        res.json(historicos);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const criar = async (req, res)=>{
    try {
        const {aluno_id, turma_id, ano_letivo, ativo} = req.body;
        const historico = await historicoModel.criar(aluno_id, turma_id, ano_letivo, ativo);
        res.json(historico);
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}

const atualizar = async (req, res)=>{
    try{
        const {id} = req.params;
        const {aluno_id, turma_id, ano_letivo, ativo} = req.body;
        const historico = await historicoModel.atualizar(id, aluno_id, turma_id, ano_letivo, ativo);
        res.json(historico);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const deletar = async (req, res)=>{
    try {
        const {id} = req.params;
        console.log(id)
        await historicoModel.deletar(id);
        res.json("Histórico deletado com sucesso");
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}



export default {criar, listar, atualizar, deletar}