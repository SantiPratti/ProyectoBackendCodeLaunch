import sqlite3 from 'sqlite3'

//Creacion de la base de datos
const db = new sqlite3.Database('mibase.db', (err) => {
    if (err) {
        console.log("Error al conectar a la base de datos.", err.message);
    } else {
        console.log("Conectado a la base de datos.");
        db.run(`CREATE TABLE IF NOT EXISTS tareas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    descripcion TEXT NOT NULL,
    completada BOOLEAN
    )`);
    }
})

export default db;