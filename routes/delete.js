/**
  * @file     delete.js
  * @author   Nathan Levasseur (202339974@clg.qc.ca)
  * @version  1
  * @date     21/10/2025
  * @brief    code du routeur pour la page de suppression
  */

const express = require('express');
const router = express.Router();
const connection = require('../models/connection');

// Affichage du formulaire
router.get('/delete', (req, res) => {
    res.render('pages/delete');
});

// Traitement du formulaire
router.post('/delete', (req, res) => {
    const { Pays } = req.body;
    const sql = `DELETE FROM caracpays WHERE Pays = ?`;
    connection.query(sql, [Pays], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).render('error', { error: err });
        }
        res.render('pages/delete', { success: true, Pays });
    });
});

module.exports = router;