const express = require("express");
const app = express();
const PORT = 8081;
const fs = require(`fs`);

app.get("/livros", (req, res) => {
    try {
        //Ler o arquivo JSON 
        const livro = fs.readFileSync("livros.json", "utf-8");

        //Transformar aquivo JSON em JS 
        let livros = JSON.parse(livro);

        const { NomedoLivro } = req.query;
        const { dataDosLivros } = req.query;
        const { AutordoLivro } = req.query;

        if (NomedoLivro) {
            livros = livros.filter(
                livro => livro.titulo.toLowerCase() 
                    .includes(NomedoLivro.toLowerCase())
            )
            res.status(200).json(livros);
        }

        if (dataDosLivros) {
            livros = livros.filter(
                livro => livro.ano.toLowerCase()
                    .includes(dataDosLivros.toLowerCase())
            )
            res.status(200).json(livros);
        }

        if (AutordoLivro) {
            livros = livros.filter(
                livro => livro.autor.toLowerCase()
                    .includes(AutordoLivro.toLowerCase())
            )
            res.status(200).json(livros);
        }



    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({ message: "Erro interno no servidor!" });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
}) 
