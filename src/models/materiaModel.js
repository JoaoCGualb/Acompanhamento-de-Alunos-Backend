import pool from "../database.js";

const listar = async () =>{
    const resultados = await pool.query("SELECT * FROM materia");
    return resultados.rows;
};

const criar = async (nome, id_turma)=>{
    const resultado = await pool.query(
        `INSERT INTO materia (nome, id_turma) VALUES ($1, $2) RETURNING *`, [nome, id_turma]
    );
    return resultado.rows[0];
};

const atualizar = async (id, nome, id_turma) =>{
    const resultado = await pool.query(`UPDATE materia SET nome = $1, id_turma = $2 WHERE id = $3 RETURNING *`,[nome, id_turma, id]);
    return resultado.rows[0];
}

const deletar = async (id) =>{
    await pool.query(`DELETE FROM materia WHERE id = $1`,[id]);
}
export default {listar, criar,atualizar,deletar};