import pool from "../database.js";

const listar = async () =>{
    const resultados = await pool.query("SELECT * FROM historico_turma");
    return resultados.rows;
};

const criar = async (aluno_id, turma_id, ano_letivo,ativo)=>{
    const resultado = await pool.query(
        `INSERT INTO historico_turma (aluno_id, turma_id, ano_letivo, ativo) VALUES ($1, $2, $3, $4) RETURNING *`, [aluno_id, turma_id, ano_letivo, ativo]
    );
    return resultado.rows[0];
};

const atualizar = async (id,aluno_id, turma_id, ano_letivo,ativo) =>{
    const resultado = await pool.query(`UPDATE historico_turma SET aluno_id = $1, turma_id = $2, ano_letivo = $3, ativo = $4 WHERE id = $5 RETURNING *`,[aluno_id, turma_id, ano_letivo, ativo, id]);
    return resultado.rows[0];
}

const deletar = async (id) =>{
    await pool.query(`DELETE FROM historico_turma WHERE id = $1`,[id]);
}
export default {listar, criar,atualizar,deletar};