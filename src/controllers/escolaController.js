import escolaModel from "../models/escolaModel.js";

const listar = async (req, res)=>{
    try{
        const escolas = await escolaModel.listar();
        res.json(escolas);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const criar = async (req, res)=>{
    try {
        const {nome} = req.body;
        const escola = await escolaModel.criar(nome);
        res.json(escola);
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}

const atualizar = async (req, res)=>{
    try{
        const {id} = req.params;
        const {nome} = req.body;
        const escola = await escolaModel.atualizar(id, nome);
        res.json(escola);
    }catch (error){
        res.status(500).json({erro: error.message});
    }
};

const deletar = async (req, res)=>{
    try {
        const {id} = req.params;
        console.log(id)
        await escolaModel.deletar(id);
        res.json("Escola deletada com sucesso");
    } catch (error) {
          res.status(500).json({erro: error.message});
    }
}



export default {criar, listar, atualizar, deletar}