//import db
const connection = require("../data/db")

//index
function index(req, res) {
    //imposto la query
    const sql = 'SELECT * FROM factions'

    //aggiungiamo la connessione per la richiesta
    connection.query(sql, (err, result) => {
        //gestiamo errore server
        if (err) return res.status(500).json({ error: "Database error" })
        //ritorno il risultato
        res.json(result)
    });

}

//show
function show(req, res) {
    const id = req.params.id;

    //prepara query per un singolo
    const factionSql = 'SELECT * FROM factions WHERE id = ?'

    //aggiungiamo la connessione per la richiesta
    connection.query(factionSql, [id], (err, factionsResult) => {
        //gestiamo errore server
        if (err) return res.status(500).json({ error: "Database error" })
        //gestione 404
        if (factionsResult.length === 0) res.status(404).json({ error: "faction not found" })

        // creiamo oggetto singolo libro
        const singleFaction = factionsResult[0];
        singleFaction.logo = req.imagePath + singleFaction.logo;
        
        //ritorno il risultato
        res.json(singleFaction)
    });

}

module.exports = { index, show }