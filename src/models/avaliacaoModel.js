import pool from "../database.js";

const listar = async () =>{
    const resultados = await pool.query("SELECT * FROM tipo_avaliacao");
    return resultados.rows;
};

const criar = async (nome, peso, materia_id)=>{
    const resultado = await pool.query(
        `INSERT INTO tipo_avaliacao (nome, peso, materia_id) VALUES ($1, $2, $3) RETURNING *`, [nome, peso, materia_id]
    );
    return resultado.rows[0];
};

const atualizar = async (id, nome, peso, materia_id) =>{
    const resultado = await pool.query(`UPDATE tipo_avaliacao SET nome = $1, peso = $2, materia_id = $3 WHERE id = $4 RETURNING *`,[nome, peso, materia_id, id]);
    return resultado.rows[0];
}

const deletar = async (id) =>{
    await pool.query(`DELETE FROM tipo_avaliacao WHERE id = $1`,[id]);
}
export default {listar, criar,atualizar,deletar};