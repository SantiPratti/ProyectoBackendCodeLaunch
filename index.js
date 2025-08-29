import express from 'express'
import sqlite3 from 'sqlite3'



const app = express();
app.use(express.json());
const db = new sqlite3.Database('mibase.db', (err) => {
    if (err) {
        console.log("Pedilo a la mierda", err.message);
    } else {
        console.log("Conectado a la base de datos, te felicito, pajero");
        db.run(`CREATE TABLE IF NOT EXISTS tareas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    completada INTEGER DEFAULT 0
    )`);
    }
})

app.get("/tasks", (req, res) => {
    db.all('SELECT * FROM tareas;',[], (err, rows) => {
        if (err) return res.status(500).json({error: err.message });
        res.json(rows);
    })
})

app.post("/tasks", (req, res) => {
    const { titulo, completada } = req.body;
    db.run("INSERT INTO tareas (titulo, completada) VALUES (?,?)", [titulo, completada], function(err) {
        if (err) return res.status(500).json({error: err.message});
        res.json({id: this.lastID, titulo, completada});
    })
})

app.put("/tasks", (req, res) => {
    res.send("Metodo PUT");
})

app.delete("/tasks", (req, res) => {
    res.send("Metodo DELETE");
})



app.listen(8080);
console.log('Servidor corriendo en el puerto 8080')