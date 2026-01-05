import * as SQLite from 'expo-sqlite';
const db = SQLite.openDatabaseSync('myDatabase.db');
// Supprimer l'ancienne table
db.execSync('DROP TABLE IF EXISTS lecteur;');

// Recréer la table avec matricule
db.execSync(`
  CREATE TABLE IF NOT EXISTS lecteur (
    matricule INTEGER PRIMARY KEY AUTOINCREMENT,
    nom VARCHAR(50),
    prenom VARCHAR(50),
    email VARCHAR(50),
    telephone VARCHAR(15)
  );
`);


console.log('Table lecteur réinitialisée !');
