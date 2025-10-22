/**
  * @file     app.js
  * @author   Nathan Levasseur
  * @version  1
  * @date     21/10/2025
  * @brief    Code en Architecture générique "RESTful" avec Express pour le serveur web
  */
const PORT = 8080;
const express = require('express');
const app = express();


// Configuration du moteur de vues
app.set('view engine', 'ejs');
app.set('views', './views');

// Middleware
app.use(express.static('./public'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes principales
app.use(require('./routes/acceuil'));

const requete1Router = require('./routes/requete1');
app.use('/', requete1Router);

const requete2Router = require('./routes/requete2');
app.use('/', requete2Router);

const requete3Router = require('./routes/requete3');
app.use('/', requete3Router);

const requete4Router = require('./routes/requete4');
app.use('/', requete4Router);

const requete5Router = require('./routes/requete5');
app.use('/', requete5Router);

const requete6Router = require('./routes/requete6');
app.use('/', requete6Router);

const insertRouter = require('./routes/insert');
app.use('/', insertRouter);

const deleteRouter = require('./routes/delete');
app.use('/', deleteRouter);

// Gestion 404
app.use(function (req, res, next) {
    res.status(404);
    res.render("pages/404.ejs");
});



// Lancement du serveur
let server = app.listen(PORT, function(){
    console.log('Server is running on port ' + PORT);
});

// Gestion des erreurs
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // afficher la page d’erreurs
  res.status(err.status || 500);
  res.render('error');
});

module.exports = {app: app};