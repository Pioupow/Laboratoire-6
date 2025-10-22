/**
  * @file     requete1.js
  * @author   Nathan Levasseur (202339974@clg.qc.ca)
  * @version  1
  * @date     21/10/2025
  * @brief    code du routeur pour la requête 1
  */

const express = require('express');
const router = express.Router();
const connection = require('../models/connection');

router.get('/requete2', (req, res) => {
    connection.query(`SELECT * FROM caracpays WHERE dejaVisite = 'O' && (PIB > 2000 || NbHab > 300000000)`, function (err, results) {
        if (err) {
            console.error(err);
            return res.status(500).render('pages/error', { error: err });
        }
        res.render('pages/Requete', { rows: results });
    });
});

module.exports = router;
