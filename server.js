const express = require("express");

const app = express();
const cors = require("cors");
//definisci porta
const port = 3000;

//import routers
const combatlogRouter = require("./routers/combatlogRouter")
const factionsRouter = require("./routers/factionsRouter")
const playersRouter = require("./routers/playersRouter")
const unitinstancesRouter = require("./routers/unitinstancesRouter")
const unitsRouter = require("./routers/unitsRouter")


// importiamo globalmente il middleware di gestione errore server
const errorServer = require("./middlewares/errorServer");
// importiamo globalmente il middleware di gestione 404 per rotta inesistente
const notFound = require("./middlewares/notFound");
// importiamo middleware gestione path imgs
const imagePath = require("./middlewares/imagePath");

app.use(express.static('public'));

app.use(express.json());

// registro il middleware gestione path imgs per le rotte
app.use(imagePath);

app.use(cors({
    origin: 'http://localhost:5173/'
}))

//Rotte
app.use("/api/combatlog", combatlogRouter);
app.use("/api/factions", factionsRouter);
app.use("/api/players", playersRouter);
app.use("/api/unitinstances", unitinstancesRouter);
app.use("/api/units", unitsRouter);


//rotta home
app.get("/api", (req, res) => {
    console.log("hai richiesto index")
    res.send('<h1>Ecco la home del gioco</h1>')
})

// richiamo middleware gestione errori server
app.use(errorServer);

// richiamo middleware gestione errore 404 rotta inesistente
app.use(notFound);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})