const express = require('express');
const { v4: uuidv4 } = require('uuid'); // pour générer des IDs uniques

const app = express();
app.use(express.json());
const cors =require('cors');
app.use(cors());

// stockage en mémoire
let articles = [
     {
                 id:"1",
            titre: "Introduction au web",
            contenu: "Video web",
            auteur: "Charles",
            categorie: "Technologie",
            date: "2026-03-18",
            
            },
            {
                 id: "2",
            titre: " Apprendre NODE.JS",
            auteur: "alice",
            categorie: "developpement",
            date:"2026-03-17",
                
            }
];

// créer un article
app.post('/api/articles', (req, res) => {
    const { titre, contenu, auteur, categorie, tags } = req.body;

    if (!titre || !contenu || !auteur) {
        return res.status(400).json({ message: "titre, contenu et auteur sont obligatoires" });
    }

    const article = {
        id: uuidv4(),
        titre,
        contenu,
        auteur,
        categorie: categorie || '',
        tags: tags || [],
        date: new Date()
    };

    articles.push(article);
    res.status(201).json(article);
});

// récupérer tous les articles
app.get('/api/articles', (req, res) => {
    const { categorie, auteur } = req.query;

    let result = articles;

    if (categorie) {
        result = result.filter(a => a.categorie === categorie);
    }
    if (auteur) {
        result = result.filter(a => a.auteur === auteur);
    }

    res.json(result);
});

// récupérer un seul article
app.get('/api/articles/:id', (req, res) => {
    const article = articles.find(a => a.id === req.params.id);

    if (!article) return res.status(404).json({ message: "Article introuvable" });

    res.json(article);
});

//  modifier un article
app.put('/api/articles/:id', (req, res) => {
    const index = articles.findIndex(a => a.id === req.params.id);

    if (index === -1) return res.status(404).json({ message: "Article introuvable" });

    articles[index] = {
        ...articles[index],
        ...req.body
    };

    res.json({
        message: "Article modifié",
        article: articles[index]
    });
});

// supprimer un article
app.delete('/api/articles/:id', (req, res) => {
    const index = articles.findIndex(a => a.id === req.params.id);

    if (index === -1) return res.status(404).json({ message: "Article introuvable" });

    articles.splice(index, 1);
    res.json({ message: "Article supprimé" });
});

//  recherche simple (titre ou contenu)
app.get('/api/articles/search/query', (req, res) => {
    const { query } = req.query;

    if (!query) return res.status(400).json({ message: "query manquant" });

    const result = articles.filter(a =>
        a.titre.toLowerCase().includes(query.toLowerCase()) ||
        a.contenu.toLowerCase().includes(query.toLowerCase())
    );

    res.json(result);
});

// lancement du serveur
const PORT = 3000;
app.listen(PORT, () => {
    console.log("Serveur lancé sur http://localhost:" + PORT);
});
async function insertTestData() {
    const db = getDB();

    const count = await db.collection('articles').countDocuments();

    // éviter doublons
    if (count === 0) {
        await db.collection('articles').insertMany([
        
        ]);

        
    }
}