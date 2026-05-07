import pool from "../database.js"

const criar = async () =>{
    await pool.query(`
        
            CREATE TABLE IF NOT EXISTS escola (
            id SERIAL PRIMARY KEY,
            nome VARCHAR(100) NOT NULL
            );

            CREATE TABLE IF NOT EXISTS turma (
            id SERIAL PRIMARY KEY,
            nome VARCHAR(100) NOT NULL,
            escola_id INTEGER REFERENCES escola(id)
            );

            CREATE TABLE IF NOT EXISTS aluno (
            id SERIAL PRIMARY KEY,
            nome VARCHAR(100) NOT NULL
            );

            CREATE TABLE IF NOT EXISTS historico_turma (
            id SERIAL PRIMARY KEY,
            aluno_id INTEGER REFERENCES aluno(id),
            turma_id INTEGER REFERENCES turma(id),
            ano_letivo INTEGER NOT NULL,
            ativo BOOLEAN DEFAULT false
            );

            CREATE TABLE IF NOT EXISTS materia (
            id SERIAL PRIMARY KEY,
            nome VARCHAR(100) NOT NULL,
            turma_id INTEGER REFERENCES turma(id)
            );

            CREATE TABLE IF NOT EXISTS tipo_avaliacao (
            id SERIAL PRIMARY KEY,
            nome VARCHAR(100) NOT NULL,
            peso DECIMAL(5,2) NOT NULL,
            materia_id INTEGER REFERENCES materia(id)
            );

            CREATE TABLE IF NOT EXISTS nota (
            id SERIAL PRIMARY KEY,
            aluno_id INTEGER REFERENCES aluno(id),
            tipo_avaliacao_id INTEGER REFERENCES tipo_avaliacao(id),
            bimestre INTEGER NOT NULL,
            ano_letivo INTEGER NOT NULL,
            valor DECIMAL(5,2) NOT NULL
            );

            CREATE TABLE IF NOT EXISTS media_bimestral (
            id SERIAL PRIMARY KEY,
            aluno_id INTEGER REFERENCES aluno(id),
            materia_id INTEGER REFERENCES materia(id),
            bimestre INTEGER NOT NULL,
            ano_letivo INTEGER NOT NULL,
            media DECIMAL(5,2) NOT NULL
            );
        `);

        console.log("Tabelas Criadas");
        process.exit();

};


criar();