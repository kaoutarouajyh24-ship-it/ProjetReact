import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('myDatabase.db');

export const TableReservation =()=>
{
    db.execSync('CREATE TABLE IF NOT EXISTS RESERVATION (id INTEGER PRIMARY KEY AUTOINCREMENT ,idClient INTEGER  ,idChambre INTEGER  ,dateDebut Date  ,dateFin Date,FOREIGN KEY(idClient) REFERENCES CLIENT(id) ,FOREIGN KEY(idChambre) REFERENCES CHAMBRE(id) );');
}

export const AjouterReservation=(reser)=>
{
    db.runSync('INSERT INTO RESERVATION (idClient, idChambre, dateDebut, dateFin) values (?,?,?,?);',[reser.idClient,reser.idChambre,reser.dateDebut,reser.dateFin]);
}
export const ModifierReservation=(reser)=>
{
    db.runSync('UPDATE RESERVATION set idClient=?, idChambre=?, dateDebut=?, dateFin=? where id=?;',[reser.idClient,reser.idChambre,reser.dateDebut,reser.dateFin,reser.id]);
}
export const SupprimerReservation=(idR)=>
{
    db.runSync('DELETE FROM RESERVATION where id=?;',[idR]);
}
export const TableLibre =(dateLD,dateFin)=>
{
    return db.getAllSync('SELECT * FROM chambre where id not in (select idChambre from reservation where (dateDebut= ? and dateFin= ?));',[dateLD,dateFin]);
}
export const facture =()=>
{
    db.execSync('CREATE TABLE IF NOT EXISTS FACTURE (id INTEGER PRIMARY KEY AUTOINCREMENT ,  idReservation INTEGER  ,montant REAL,dateFacture date,FOREIGN KEY(idReservation) REFERENCES RESERVATION(id) );');
}
export const CalculerMontant=(idR)=>
{
    return db.getAllSync('SELECT  C.prix, julianday(R.dateFin) - julianday(R.dateDebut) AS duree_sejour, (C.prix * (julianday(R.dateFin) - julianday(R.dateDebut))) AS montant_total FROM RESERVATION R JOIN CHAMBRE C ON R.idChambre = C.id WHERE R.id = ?;',[idR]);
}
export const AjouterFacture=(fact)=>
{
    db.runSync('INSERT INTO FACTURE (idReservation, montant, dateFacture) values (?,?,?);',[fact.idReservation,fact.montant,fact.dateFacture]);
}