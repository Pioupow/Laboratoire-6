/**
  * @file     acceuil.js
  * @author   Nathan Levasseur (202339974@clg.qc.ca)
  * @version  1
  * @date     21/10/2025
  * @brief    code du routeur pour la page d'accueil
  */

const express = require('express');
const router = express.Router();
const connection = require('../models/connection');

router.get('/', (req, res) => {
    connection.query(`SELECT * FROM caracpays`, function (err, results) {
        if (err) {
            console.error(err);
            return res.status(500).render('pages/error', { error: err });
        }
        res.render('pages/acceuil', { rows: results });
    });
});

module.exports = router;   
