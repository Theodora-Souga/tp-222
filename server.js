const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(express.json()); // pour pouvoir lire le JSON envoyé par le client

// tableau pour stocker les article
let articles = [];
app.post('/api/articles', (req, res) => {
    const { titre, contenu, auteur } = req.body;

    if (!titre || !contenu || !auteur) {
        return res.status(400).json({ message: "titre, contenu et auteur obligatoires" });
    }

    const article = {
        id: uuidv4(),
        titre,
        contenu,
        auteur,
        date: new Date()
    };

    articles.push(article);
    res.status(201).json(article);
});
app.get('/api/articles', (req, res) => {
    res.json(articles); // renvoie tous les articles
});
app.get('/api/articles/:id', (req, res) => {
    const article = articles.find(a => a.id === req.params.id);

    if (!article) return res.status(404).json({ message: "Article introuvable" });

    res.json(article);
});
app.put('/api/articles/:id', (req, res) => {
    const index = articles.findIndex(a => a.id === req.params.id);

    if (index === -1) return res.status(404).json({ message: "Article introuvable" });

    articles[index] = { ...articles[index], ...req.body };
    res.json({ message: "Article modifié", article: articles[index] });
});
app.delete('/api/articles/:id', (req, res) => {
    const index = articles.findIndex(a => a.id === req.params.id);

    if (index === -1) return res.status(404).json({ message: "Article introuvable" });

    articles.splice(index, 1);
    res.json({ message: "Article supprimé" });
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});