import pool from "../database.js";

const listar = async () =>{
    const resultados = await pool.query("SELECT * FROM nota");
    return resultados.rows;
};

const criar = async (aluno_id, tipo_avaliacao_id, bimestre, ano_letivo,valor)=>{
    const resultado = await pool.query(
        `INSERT INTO nota (aluno_id, tipo_avaliacao_id, bimestre, ano_letivo, valor) VALUES ($1, $2, $3, $4, $5) RETURNING *`, [aluno_id, tipo_avaliacao_id, bimestre, ano_letivo, valor]
    );
    return resultado.rows[0];
};

const atualizar = async (id, aluno_id, tipo_avaliacao_id, bimestre, ano_letivo,valor) =>{
    const resultado = await pool.query(`UPDATE nota SET aluno_id = $1, tipo_avaliacao_id = $2, bimestre = $3, ano_letivo = $4, valor = $5 WHERE id = $6 RETURNING *`,[aluno_id, tipo_avaliacao_id, bimestre, ano_letivo, valor, id]);
    return resultado.rows[0];
}

const deletar = async (id) =>{
    await pool.query(`DELETE FROM nota WHERE id = $1`,[id]);
}
export default {listar, criar,atualizar,deletar};