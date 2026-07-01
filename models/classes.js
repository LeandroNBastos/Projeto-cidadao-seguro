const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "alunolab",
    database: "cidadao_seguro"
});



class Cidadao {
    constructor(nome, cpf, email, telefone, endereco, data_nascimento) {
        this.nome = nome;                   
        this.cpf = cpf;                     
        this.email = email;                 
        this.telefone = telefone;           
        this.endereco = endereco;           
        this.data_nascimento = data_nascimento; 
    }

     cadastrar(callback) {
        const sql = `
            INSERT INTO cidadao (nome, cpf, email, telefone, endereco, data_nascimento)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [this.nome, this.cpf, this.email, this.telefone, this.endereco, this.data_nascimento], callback);
    }

    static listar(callback) {
    const sql = "SELECT id_cidadao, nome FROM cidadao ORDER BY nome";
    conexao.query(sql, callback);
}

    
}


class Agente {
    constructor(nome, cpf, email, telefone, matricula, cargo, turno) {
        this.nome = nome;                   
        this.cpf = cpf;                     
        this.email = email;                 
        this.telefone = telefone;           
        this.matricula = matricula;         
        this.cargo = cargo;                 
        this.turno = turno;                 
    }

   cadastrar(callback) {
        const sql = `
            INSERT INTO agente (nome, cpf, email, telefone, matricula, cargo, turno)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [this.nome, this.cpf, this.email, this.telefone, this.matricula, this.cargo, this.turno], callback);
    }

    static listar(callback) {
    const sql = "SELECT id_agente, nome, matricula FROM agente ORDER BY nome";
    conexao.query(sql, callback);
}
}

class Bairro {
    constructor(nome_bairro, zona, populacao_estimada, observacoes) {
        this.nome_bairro = nome_bairro;               
        this.zona = zona;                           
        this.populacao_estimada = populacao_estimada; 
        this.observacoes = observacoes;             
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO bairro (nome_bairro, zona, populacao_estimada, observacoes)
            VALUES (?, ?, ?, ?)
        `;

        conexao.query(sql, [this.nome_bairro, this.zona, this.populacao_estimada, this.observacoes], callback);
    }

    static listar(callback) {
    const sql = "SELECT id_bairro, nome_bairro, zona FROM bairro ORDER BY nome_bairro";
    conexao.query(sql, callback);
}

   
}


class Ocorrencia {
    constructor(id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, status) {
        // Recebe objetos instanciados das outras classes 
        this.id_cidadao = id_cidadao;             
        this.id_agente = id_agente;               
        this.id_bairro = id_bairro;               
        
        // Dados do incidente
        this.tipo_ocorrencia = tipo_ocorrencia; 
        this.descricao = descricao;           
        this.data_hora = data_hora;             
        this.status = status;                 
    }

     cadastrar(callback) {
        const sql = `
            INSERT INTO ocorrencia (id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [this.id_cidadao, this.id_agente, this.id_bairro, this.tipo_ocorrencia, this.descricao, this.data_hora, this.status], callback);
    }

    
}

module.exports = {    
    Cidadao,
    Agente,
    Bairro,
    Ocorrencia
};