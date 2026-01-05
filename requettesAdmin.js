import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('myDatabase.db');


export const createLivre =()=>
{
    db.execSync('CREATE TABLE IF NOT EXISTS livre (id INTEGER PRIMARY KEY AUTOINCREMENT, titre VARCHAR(50), auteur VARCHAR(50), quantite INTEGER, categorie VARCHAR(50), prix REAL );');
}
export const ListLivre =()=>
{
    return db.getAllSync('SELECT * FROM livre;');
}
export const AjouterLivre =(nlivre)=>
{
  db.runSync('INSERT INTO livre (titre, auteur, quantite, categorie, prix) values (?,?,?,?,?);',[nlivre.titre,nlivre.auteur,nlivre.quantite,nlivre.categorie,nlivre.prix])
}

export const ModifierLivre =(nlivre)=>
{
    db.runSync('update livre set titre=?, auteur=?, quantite=?, categorie=?, prix=? where id =? ;',[nlivre.titre,nlivre.auteur,nlivre.quantite,nlivre.categorie,nlivre.prix,nlivre.id])
}
export const ILivre =(idL)=>
{
    return db.getAllSync('SELECT * FROM livre where id =? ;',[idL])
}
export const SupprimerLivre= (idL)=>
{
    db.runSync('delete from livre where id =?;',[idL])
}
export const decrementerQuantiteLivre=(idL)=>
{
    db.runSync('update livre set quantite=quantite-1 where id =? ;',[idL])
}
export const incrementerQuantiteLivre=(idL)=>
{
    db.runSync('update livre set quantite=quantite+1 where id =? ;',[idL])
}


export const CreateEmprunteur =()=>
{
    db.execSync('CREATE TABLE IF NOT EXISTS emprunteur (matricule VARCHAR(50) PRIMARY KEY UNIQUE, nom VARCHAR(50), prenom VARCHAR(50), email VARCHAR(50), telephone VARCHAR(50));');
}
export const AjouterEmprunteur =(nemprunteur)=>
{
  db.runSync('INSERT INTO emprunteur (matricule, nom, prenom, email, telephone) values (?,?,?,?,?);',[nemprunteur.matricule,nemprunteur.nom,nemprunteur.prenom,nemprunteur.email,nemprunteur.telephone])
}
export const ListEmprunteur =()=>
{
    return db.getAllSync('SELECT * FROM emprunteur;');
}
export const ModifierEmprunteur =(nemprunteur)=>
{
    db.runSync('update emprunteur set matricule=?, nom=?, prenom=?, email=?, telephone=? where matricule =? ;',[nemprunteur.matricule,nemprunteur.nom,nemprunteur.prenom,nemprunteur.email,nemprunteur.telephone,nemprunteur.matricule])
}
export const IEmprunteur =(matriculeE)=>
{
    return db.getAllSync('SELECT * FROM emprunteur where matricule =? ;',[matriculeE])
}
export const SupprimerEmprunteur= (matriculeE)=>
{
    db.runSync('delete from emprunteur where matricule =?;',[matriculeE])
}
export const verifierEmprunteur=(matriculeE)=>
{
    const res=db.getAllSync('SELECT * FROM emprunteur where matricule =? ;',[matriculeE])
    return res.length;
}
export const CreateEmpruntLivres =()=>
{
    db.execSync('CREATE TABLE IF NOT EXISTS emprunterLivre (matricule VARCHAR(50), id INTEGER, dateEmpe DATE, dateRe DATE, PRIMARY KEY (matricule, id, dateEmpe), FOREIGN KEY (matricule) REFERENCES emprunteur(matricule), FOREIGN KEY (id) REFERENCES livre(id));');
}
export const EmprunterLivre =(Emp)=>
{
    db.runSync('INSERT INTO emprunterLivre (matricule, id, dateEmpe, dateRe) values (?,?,?,?);',[Emp.matricule, Emp.id, Emp.dateEmpe, Emp.dateRe])
}
export const ListEmprunts =()=>
{
    return db.getAllSync('SELECT * FROM emprunterLivre ;');
}
export const RetournerLivre =(Emp)=>
{
    db.runSync('update emprunterLivre set dateRe=? where matricule =? and id=? and dateEmpe=? ;',[Emp.dateRe, Emp.matricule, Emp.id, Emp.dateEmpe])
}

export const ResetEmpruntLivre = () => {
  db.execSync('DROP TABLE IF EXISTS emprunterLivre;');
  CreateEmpruntLivres();
};
