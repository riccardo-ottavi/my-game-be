//import db
const connection = require ("../data/db")

//index
function index(req, res){
    //imposto la query
    const sql = 'SELECT * FROM combatlog'

    //aggiungiamo la connessione per la richiesta
    connection.query(sql, (err, result) => {
        //gestiamo errore server
        if(err) return res.status(500).json({error: "Database error"})
        //ritorno il risultato
        res.json(result)
    });

}

//show
function show(req, res){
    const id = req.params.id;

    //prepara query per un singolo
    const combSql = 'SELECT * FROM combatlog WHERE id = ?'

    //aggiungiamo la connessione per la richiesta
    connection.query(combSql, [id], (err, combResult) => {
        //gestiamo errore server
        if(err) return res.status(500).json({error: "Database error"})
        //gestione 404
        if(combResult.length === 0) res.status(404).json({ error: "combatlog not found" })
        //ritorno il risultato
        res.json(result)
    });

}

module.exports = { index, show }