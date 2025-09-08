const express = require("express");
const app = express();
const PORT = 8081;
const fs = require(`fs`);

app.get("/produtos/:pagina", (req, res) => {
    try {
        // Lendo o arquivo JSON
        const data = fs.readFileSync("produtos.json", "utf-8");
        let produtos = JSON.parse(data);

        const pagina = parseInt(req.params.pagina);

        //intervalo de produtos
        let inicio, fim;

        if (pagina === 1) {
            inicio = 0;
            fim = 10;
        } else if (pagina === 2) {
            inicio = 10;
            fim = 20;
        } else if (pagina === 3) {
            inicio = 20;
            fim = 30; 
        } else {
            return res.status(400).json({ message: "Inválido! Use 1, 2 ou 3." });
        }

        const produtosPaginados = produtos.slice(inicio, fim);

        res.status(200).json(produtosPaginados);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({ message: "Erro interno no servidor!" });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
}) 