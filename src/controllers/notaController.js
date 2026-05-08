import notaModel from "../models/notaModel.js";

const listar = async (req, res)=>{
    try{
        const notas = await notaModel.listar();
        res.json(notas);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const criar = async (req, res)=>{
    try {
        const {aluno_id, tipo_avaliacao_id, bimestre, ano_letivo, valor} = req.body;
        const nota = await notaModel.criar(aluno_id, tipo_avaliacao_id, bimestre, ano_letivo, valor);
        res.json(nota);
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}

const atualizar = async (req, res)=>{
    try{
        const {id} = req.params;
        const {aluno_id, tipo_avaliacao_id, bimestre, ano_letivo, valor} = req.body;
        const nota = await notaModel.atualizar(id, aluno_id, tipo_avaliacao_id, bimestre, ano_letivo, valor);
        res.json(nota);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const deletar = async (req, res)=>{
    try {
        const {id} = req.params;
        console.log(id)
        await notaModel.deletar(id);
        res.json("Nota deletada com sucesso");
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}



export default {criar, listar, atualizar, deletar}