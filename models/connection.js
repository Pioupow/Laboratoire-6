/**
  * @file     connection.js
  * @author   Nathan Levasseur (202339974@clg.qc.ca)
  * @version  1
  * @date     21/10/2025
  * @brief    code de connexion à la base de données
  */

const mysql = require('mysql');

const connection = mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: 'route',
  database: 'paysg20'
});

connection.connect((err) => {
  if (err) throw err;
  console.log('Connecté à la base de données MySQL.');
});

module.exports = connection;