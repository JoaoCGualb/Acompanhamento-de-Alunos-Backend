import pool from "../database.js";

const listar = async () =>{
    const resultados = await pool.query("SELECT * FROM media_bimestral");
    return resultados.rows;
};

const criar = async (aluno_id, materia_id, bimestre,ano_letivo,media)=>{
    const resultado = await pool.query(
        `INSERT INTO media_bimestral (aluno_id, materia_id, bimestre, ano_letivo, media) VALUES ($1, $2, $3, $4, $5) RETURNING *`, [aluno_id, materia_id, bimestre, ano_letivo, media]
    );
    return resultado.rows[0];
};

const atualizar = async (id,aluno_id, materia_id, bimestre, ano_letivo, media) =>{
    const resultado = await pool.query(`UPDATE media_bimestral SET aluno_id = $1, materia_id = $2, bimestre = $3, ano_letivo = $4, media = $5 WHERE id = $6 RETURNING *`,[aluno_id, materia_id, bimestre, ano_letivo, media, id]);
    return resultado.rows[0];
}

const deletar = async (id) =>{
    await pool.query(`DELETE FROM media_bimestral WHERE id = $1`,[id]);
}
export default {listar, criar,atualizar,deletar};