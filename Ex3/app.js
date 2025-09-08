const express = require("express"); 
const app = express(); 
const PORT = 8081; 
const fs = require(`fs`); 

app.get("/eventos", (req, res)=>{ 
    try { 
        //Ler o arquivo JSON 
        const data = fs.readFileSync("eventos.json", "utf-8"); 

        //Transformar aquivo JSON em JS 
        let eventos = JSON.parse(data); 

        const {dataDosEventos} = req.query; 

        if (dataDosEventos){ 
            eventos = eventos.filter( 
                evento => evento.data.toLowerCase() //Para ignorar maiúscula/minúsculas, convertemos tudo para minúsculo 
                .includes(dataDosEventos.toLowerCase()) 
            ) 
        } 

        res.status(200).json(eventos);

    } catch (error) { 
        console.error("Erro ao ler o arquivo JSON:", error); 
        res.status(500).json({message: "Erro interno no servidor!"}); 
    } 
}) 

app.listen(PORT, ()=>{ 
    console.log(`Servidor rodando em http://localhost:${PORT}`); 
}) 
