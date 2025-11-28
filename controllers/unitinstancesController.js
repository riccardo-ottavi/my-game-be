//import db
const connection = require ("../data/db")

//index
function index(req, res){
    //imposto la query
    const sql = 'SELECT * FROM unitinstances'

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
    console.log("rotta show")

}

module.exports = { index, show }