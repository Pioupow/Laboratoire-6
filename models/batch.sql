/**
  * @file     batch.sql
  * @author   Nathan Levasseur (202339974@clg.qc.ca)
  * @version  1
  * @date     21/10/2025
  * @brief    code des requêtes SQL pour le site web
  */

-- requête pour récupérer toutes les données de la table caracpays
SELECT * FROM caracpays;

-- requête 1
SELECT * FROM caracpays WHERE NbHab > 100000000 && DensitePop > 100;

-- requête 2
SELECT * FROM caracpays WHERE dejaVisite = 'O' && (PIB > 2000 || NbHab > 300000000);

-- requête 3
SELECT * FROM caracpays WHERE Pays LIKE 'a%' && Capitale LIKE '%a%';

-- requête 4
SELECT * FROM caracpays WHERE (dejaVisite = 'N' && ( PIB IS NULL || DensitePop < 50)) || (dejaVisite = 'O' && NbHab < 50000000);

-- requête 5
SELECT * FROM caracpays ORDER BY PIB DESC LIMIT 1;

-- requête 6
SELECT * FROM caracpays ORDER BY NbHab ASC LIMIT 1;