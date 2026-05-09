import pool from "../database.js";

const listar = async () =>{
    const resultados = await pool.query("SELECT * FROM turma");
    return resultados.rows;
};

const criar = async (turma,id_escola)=>{
    const resultado = await pool.query(
        `INSERT INTO turma (nome,escola_id) VALUES ($1,$2) RETURNING *`, [turma,id_escola]
    );
    return resultado.rows[0];
};

const atualizar = async (id, turma) =>{
    const resultado = await pool.query(`UPDATE turma SET nome = $1 WHERE id = $2 RETURNING *`,[turma,id]);
    return resultado.rows[0];
}

const deletar = async (id) =>{
    await pool.query(`DELETE FROM turma WHERE id = $1`,[id]);
}
export default {listar, criar,atualizar,deletar};