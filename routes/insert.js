/**
  * @file     insert.js
  * @author   Nathan Levasseur (202339974@clg.qc.ca)
  * @version  1
  * @date     21/10/2025
  * @brief    code du routeur pour la page d'insertion
  */

const express = require('express');
const router = express.Router();
const connection = require('../models/connection');

// Affichage du formulaire
router.get('/insert', (req, res) => {
    res.render('pages/insert');
});

// Traitement du formulaire
router.post('/insert', (req, res) => {
    const { Pays, Capitale, NbHab, DensitePop, PIB, dejaVisite, Commentaires } = req.body;
    const sql = `INSERT INTO caracpays (Pays, Capitale, NbHab, DensitePop, PIB, dejaVisite, Commentaires) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    connection.query(sql, [Pays, Capitale, NbHab, DensitePop, PIB, dejaVisite, Commentaires], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).render('error', { error: err });
        }
        res.render('pages/insert', { success: true });
    });
});

module.exports = router;
