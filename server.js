const fs = require('fs').promises;
const express = require('express');
const bodyParser = require('body-parser'); 
const { nextTick } = require('process');

const app = express(); 

app.use(bodyParser.json());

const PORT = process.env.PORT || 3000; 

app.get('/', (req, res) => {
    res.send("API de Tareas funcionando");
});

app.listen(PORT, () => {
    console.log('Servidor corrieendo en el puerto ${PORT}');
});

const readTasks = async () => {
    const data = await fs.readFile('tareas.json', 'utf8');
    return JSON.parse(data);
};

const saveTasks = async (tareas) => {
    await fs.writeFile('tareas.json', JSON.stringify(tareas, null, 2));
};

app.get('/tareas', async (req, res) =>{
    try{
        const tareas = await readTasks();
        res.json(tareas);
    }catch (error){
        next(error);
    }
});

app.post('/tareas', async (req, res, next) => {
    try {
        const { titulo, descripcion } = req.body;

        if (!titulo || !descripcion) {
            return res.status(400).json({ mensaje: "Faltan datos" });
        }

        const tareas = await leerTareas();

        const nuevaTarea = {
            id: Date.now(),
            titulo,
            descripcion
        };

        tareas.push(nuevaTarea);
        await guardarTareas(tareas);

        res.status(201).json(nuevaTarea);

    } catch (error) {
        next(error);
    }
});

app.put('/tareas/:id', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const { titulo, descripcion } = req.body;

        let tareas = await leerTareas();

        const index = tareas.findIndex(t => t.id === id);

        if (index === -1) {
            return res.status(404).json({ mensaje: "Tarea no encontrada" });
        }

        tareas[index] = { id, titulo, descripcion };

        await guardarTareas(tareas);

        res.json(tareas[index]);

    } catch (error) {
        next(error);
    }
});

app.delete('/tareas/:id', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);

        let tareas = await leerTareas();

        tareas = tareas.filter(t => t.id !== id);

        await guardarTareas(tareas);

        res.json({ mensaje: "Tarea eliminada" });

    } catch (error) {
        next(error);
    }
});

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET = "secreto_super_seguro";
