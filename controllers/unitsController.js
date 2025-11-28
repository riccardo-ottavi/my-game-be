//import db
const connection = require ("../data/db")

//index
function index(req, res){
    //imposto la query
    const sql = 'SELECT * FROM units'

    //aggiungiamo la connessione per la richiesta
    connection.query(sql, (err, result) => {
        //gestiamo errore server
        if(err) return res.status(500).json({error: "Database error"})
        //ritorno il risultato
        res.json(result)
    });

}

//show
function show(req, res) {
    const id = req.params.id;

    //prepara query per un singolo
    const unitsSql = 'SELECT * FROM units WHERE id = ?'

    //aggiungiamo la connessione per la richiesta
    connection.query(unitsSql, [id], (err, unitsResult) => {
        //gestiamo errore server
        if (err) return res.status(500).json({ error: "Database error" })
        //gestione 404
        if (unitsResult.length === 0) res.status(404).json({ error: "unit not found" })
        //ritorno il risultato
        res.json(unitsResult)
    });

}


module.exports = { index, show }