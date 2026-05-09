import pool from "../database.js";

const listar = async () =>{
    const resultados = await pool.query("SELECT * FROM materia");
    return resultados.rows;
};

const criar = async (nome, turma_id)=>{
    const resultado = await pool.query(
        `INSERT INTO materia (nome, turma_id) VALUES ($1, $2) RETURNING *`, [nome, turma_id]
    );
    return resultado.rows[0];
};

const atualizar = async (id, nome, turma_id) =>{
    const resultado = await pool.query(`UPDATE materia SET nome = $1, turma_id  = $2 WHERE id = $3 RETURNING *`,[nome, turma_id, id]);
    return resultado.rows[0];
}

const deletar = async (id) =>{
    await pool.query(`DELETE FROM materia WHERE id = $1`,[id]);
}
export default {listar, criar,atualizar,deletar};