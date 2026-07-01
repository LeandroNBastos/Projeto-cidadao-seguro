const express = require("express");
const path = require("path");

const { Cidadao, Agente, Bairro, Ocorrencia } = require("./models/classes");

const app = express();
const porta = 3000; // Porta do servidor node.js

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.post("/cadastrar-cidadao", (req, res) => {
    const { nome, cpf, email, telefone, endereco, data_nascimento } = req.body; // chamando o action do form

    const cidadao = new Cidadao (nome, cpf, email, telefone, endereco, data_nascimento); // objeto cliente

    cidadao.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar cidadão:", erro);
            return res.status(500).json("Erro ao cadastrar cidadão.");
        }
    res.status(200).json({ sucesso: true, mensagem: "Cidadão Cadastrado com sucesso!" });
        
    });
});

app.post("/cadastrar-agente", (req, res) => {    
    const { nome, cpf, email, telefone, matricula, cargo, turno  } = req.body;

    const agente = new Agente (nome, cpf, email, telefone, matricula, cargo, turno);// objeto vendedor

    agente.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar agente:", erro);
            // Retornar um erro de status ajuda o seu frontend (fetch) a entender que falhou
            return res.status(500).json("Erro ao cadastrar agente."); 
        }
    res.status(200).json({ sucesso: true, mensagem: "Agente cadastrado com sucesso!" });

    });
});

app.post("/cadastrar-bairro", (req, res) => {
    const { nome_bairro, zona, populacao_estimada, observacoes} = req.body;

    const bairro = new Bairro (nome_bairro, zona, populacao_estimada, observacoes);

    bairro.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar bairro:", erro);
            return res.status(500).json("Erro ao cadastrar bairro.");
        }
    res.status(200).json({ sucesso: true, mensagem: " Bairrro cadastrado com sucesso!" });

    });
});

app.post("/cadastrar-ocorrencia", (req, res) => {    
    const { id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, status } = req.body;
   
    const ocorrencia = new Ocorrencia (id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, status);

    ocorrencia.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar ocorrência:", erro);
            return res.status(500).json("Erro ao cadastrar ocorrência.");
        }

    res.status(200).json({ sucesso: true, mensagem: "ocorrência cadastrado com sucesso!" });

    });    
});

// --- ROTAS DE CONSULTA (GET) PARA O FORMULÁRIO DE Dados de ocorrencia ---
// Rota para listar cidadãos
app.get("/api/cidadaos", (req, res) => {
    Cidadao.listar((erro, resultados) => {
        if (erro) {
            console.error("Erro ao buscar cidadãos:", erro);
            return res.status(500).json({ erro: "Erro ao buscar cidadãos" });
        }
        res.json(resultados);
    });
});

// Rota para listar agentes
app.get("/api/agentes", (req, res) => {
    Agente.listar((erro, resultados) => {
        if (erro) {
            console.error("Erro ao buscar agentes:", erro);
            return res.status(500).json({ erro: "Erro ao buscar agentes" });
        }
        res.json(resultados);
    });
});

// Rota para listar bairros
app.get("/api/bairros", (req, res) => {
    Bairro.listar((erro, resultados) => {
        if (erro) {
            console.error("Erro ao buscar bairros:", erro);
            return res.status(500).json({ erro: "Erro ao buscar bairros" });
        }
        res.json(resultados);
    });
});


 app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
 });