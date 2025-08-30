import express from 'express'
import router from './routes/tasks.js'


const app = express();


app.use(express.json());

app.use("/tasks", router)


app.listen(8080);
console.log('Servidor corriendo en el puerto 8080')