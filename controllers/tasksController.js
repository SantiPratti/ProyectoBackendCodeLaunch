import db from "../database.js";


//GET
export const getTasks =(req, res) => {
    db.all('SELECT * FROM tareas;',[], (err, rows) => {
        if (err) return res.status(500).json({error: err.message });
        res.json(rows);
    })
}

//POST
export const createTask = (req, res) => {
    const { titulo, descripcion, completada } = req.body;

    if (!titulo || typeof titulo !== "string" || titulo.trim() === "" )  {
        return res.status(400).json({error: "El titulo es obligatorio y debe ser una cadena string no vacia."});
    }
    if (!descripcion || typeof descripcion !== "string" )  {
        return res.status(400).json({error: "La descripcion es obligatoria y debe ser una cadena string no vacia."});
    }
    if ( completada !== undefined && typeof completada !== "boolean")  {
        return res.status(400).json({error: "El campo Completada debe ser true o false."});
    }

    db.run("INSERT INTO tareas (titulo, descripcion, completada) VALUES (?,?,?)", [titulo, descripcion, completada], function(err) {
        if (err) return res.status(500).json({error: err.message});
        res.status(201).json({id: this.lastID, titulo, descripcion, completada});
    })
}

//PUT
export const updateTask = (req, res) => {
    const { id } = req.params;
    const { titulo, descripcion, completada } = req.body;

    if (!titulo || typeof titulo !== "string" || titulo.trim() === "" )  {
        return res.status(400).json({error: "El titulo es obligatorio y debe ser una cadena string no vacia."});
    }

    if (!descripcion || typeof descripcion !== "string" )  {
        return res.status(400).json({error: "La descripcion es obligatoria y debe ser una cadena string no vacia."});
    }

    if ( completada !== undefined && typeof completada !== "boolean")  {
        return res.status(400).json({error: "El campo Completada debe ser true o false."});
    }

    db.run( "UPDATE tareas SET titulo = ?, descripcion = ?, completada = ? WHERE id = ?", [titulo, descripcion, completada, id ],
            function (err) {
            if (err) return res.status(500).json({ error: err.message });
            if (this.changes === 0) {
                return res.status(404).json({ error: "Tarea no encontrada."});
            }
            res.json({ id, titulo, descripcion, completada });
        }
    );
}

//DELETE
export const deleteTask = (req, res) => {
    const { id } = req.params;

    db.run( "DELETE FROM tareas WHERE id = ?", [ id ],
            function (err) {
            if (err) return res.status(500).json({ error: err.message });
            if (this.changes === 0) {
                return res.status(404).json({ error: "Tarea no encontrada."});
            }
            res.json({ message: "Tarea eliminada correctamente", id });
        }
    );
}
