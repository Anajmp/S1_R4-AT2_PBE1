const express = require("express");
const app = express();
const PORT = 8081;
const fs = require(`fs`);

app.get("/usuarios", (req, res)=>{
    try {
        //Ler o arquivo JSON
        const data = fs.readFileSync("usuarios.json", "utf-8");

        //Transformar aquivo JSON em JS
        let usuarios = JSON.parse(data); 

        if(usuarios){
        //Retornar os usuarios como resposta
        return res.status(200).json(usuarios);
        }

        
    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({message: "Erro interno no servidor!"});
    }
})

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em https://localhost:${PORT}`);
})