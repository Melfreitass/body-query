import express from "express";
import dotenv from "dotenv";


import dados from "./src/data/dados.js";
const { bruxos, varinhas, pocoes, animais } = dados;

const app = express();
app.use(express.json());

dotenv.config();
const serverPort = process.env.PORT || 3001;

app.get("/", (req, res) => {
    res.send("🚀 Servidor funcionando...");
});

app.get("/bruxos", (req, res) => {
    const { casa, nome, ano} = req.query;
    let resultado = bruxos;

    if (casa) {
        resultado = resultado.filter((b) => b.casa.toLowerCase().includes(casa.toLowerCase()));
    }

     if (nome) {
        resultado = resultado.filter((b) => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }

    if (ano) {
        resultado = resultado.filter((b) => b.ano == ano);
    }

    res.status(200).json({
        total: resultado.length,
        data: resultado,
    });
});

app.get("/varinhas", (req, res) => {
    const {material, nucleo} = req.query;
    let resultado = varinhas;

    if (material) {
        resultado = resultado.filter((b) => b.material.toLowerCase().includes(material.toLowerCase()));
    }

     if (nucleo) {
        resultado = resultado.filter((b) => b.nucleo.toLowerCase().includes(nucleo.toLowerCase()));
    }

    res.status(200).json({
        total: resultado.length,
        data: resultado,
    });
});

app.get("/pocoes", (req, res) => {
    const {nome, efeito} = req.query;
    let resultado = pocoes;

    if (nome) {
        resultado = resultado.filter((b) => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }

     if (efeito) {
        resultado = resultado.filter((b) => b.efeito.toLowerCase().includes(efeito.toLowerCase()));
    }

    res.status(200).json({
        total: resultado.length,
        data: resultado,
    });
});

app.get("/animais", (req, res) => {
    const {tipo, nome} = req.query;
    let resultado = animais;

     if (tipo) {
        resultado = resultado.filter((b) => b.tipo.toLowerCase().includes(tipo.toLowerCase()));
    }

    if (nome) {
        resultado = resultado.filter((b) => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }

    res.status(200).json({
        total: resultado.length,
        data: resultado,
    });
});

//Verbo: POST
app.post("/bruxos", (req, res) => {
    const {nome, casa, ano, varinha, mascote, patrono, especialidade, vivo} = req.body;

    if(!nome || !casa) {
        return res.status(400).json({
            success: false,
            message: "Nome e casa são obrigatórios para um bruxo!"
        });
    }

    const novoBruxo = {
        id : bruxos.length + 1,
        nome,
        casa,
        ano : parseInt(ano),
        varinha,
        mascote,
        patrono,
        especialidade : especialidade || "Ainda não atribuido",
        vivo : vivo
    }

    bruxos.push(novoBruxo);

    res.status(201).json({
        seccess: true,
        message: "Novo bruxo adicionado a Hogwarts!",
        data: novoBruxo,
    });
})

app.post("/varinhas", (req, res) => {
    const {material, nucleo, comprimento} = req.body;

    if(!material || !nucleo || !comprimento) {
        return res.status(400).json({
            success: false,
            message: "Material, núcleo e comprimento são obrigatórios para uma varinha!"
        });
    }

    const novaVarinha = {
        id : varinhas.length + 1,
        material,
        nucleo,
        comprimento
    }

    varinhas.push(novaVarinha);

    res.status(201).json({
        seccess: true,
        message: "Nova varinha adicionada a Hogwarts!",
        data: novaVarinha,
    });
})


app.listen(serverPort, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${serverPort} 🚀`);
});

