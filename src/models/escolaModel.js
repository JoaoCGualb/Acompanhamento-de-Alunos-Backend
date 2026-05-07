import pool from "../database.js";

const listar = async () =>{
    const resultados = await pool.query("SELECT * FROM escola");
    return resultados.rows;
};

const criar = async (nome)=>{
    const resultado = await pool.query(
        `INSERT INTO escola (nome) VALUES ($1) RETURNING *`, [nome]
    );
    return resultado.rows[0];
};

const atualizar = async (id, nome) =>{
    const resultado = await pool.query(`UPDATE escola SET nome = $1 WHERE id = $2 RETURNING *`,[nome,id]);
    return resultado.rows[0];
}

const deletar = async (id) =>{
    await pool.query(`DELETE FROM escola WHERE id = $1`,[id]);
}
export default {listar, criar,atualizar,deletar};