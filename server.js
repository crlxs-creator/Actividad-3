// IMPORTACIONES
const fs = require('fs').promises;
const express = require('express');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// CONFIGURACIÓN BÁSICA 
const app = express();

app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;
const SECRET = "secreto_super_seguro";

// FUNCIONES PARA TAREAS 
const readTasks = async () => {
    const data = await fs.readFile('tareas.json', 'utf8');
    return JSON.parse(data);
};

const saveTasks = async (tareas) => {
    await fs.writeFile('tareas.json', JSON.stringify(tareas, null, 2));
};

// FUNCIONES PARA USUARIOS
const readUser = async () => {
    const data = await fs.readFile('usuarios.json', 'utf8');
    return JSON.parse(data);
};

const saveUser = async (usuarios) => {
    await fs.writeFile('usuarios.json', JSON.stringify(usuarios, null, 2));
};

// MIDDLEWARE DE AUTENTICACIÓN 
const autenticar = (req, res, next) => {
    const token = req.headers['authorization'];

    if (!token) {
        return res.status(403).json({ mensaje: "Token requerido" });
    }

    try {
        jwt.verify(token, SECRET);
        next();
    } catch {
        res.status(401).json({ mensaje: "Token inválido" });
    }
};

// RUTA PRINCIPAL 
app.get('/', (req, res) => {
    res.send("API de Tareas funcionando");
});

// RUTAS DE AUTENTICACIÓN 

// REGISTRO
app.post('/register', async (req, res, next) => {
    try {
        const { usuario, password } = req.body;

        const usuarios = await readUser();

        const existe = usuarios.find(u => u.usuario === usuario);

        if (existe) {
            return res.status(400).json({ mensaje: "Usuario ya existe" });
        }

        const hash = await bcrypt.hash(password, 10);

        usuarios.push({ usuario, password: hash });

        await saveUser(usuarios);

        res.json({ mensaje: "Usuario registrado" });

    } catch (error) {
        next(error);
    }
});

// LOGIN
app.post('/login', async (req, res, next) => {
    try {
        const { usuario, password } = req.body;

        const usuarios = await readUser();

        const user = usuarios.find(u => u.usuario === usuario);

        if (!user) {
            return res.status(400).json({ mensaje: "Usuario no encontrado" });
        }

        const valido = await bcrypt.compare(password, user.password);

        if (!valido) {
            return res.status(401).json({ mensaje: "Contraseña incorrecta" });
        }

        const token = jwt.sign({ usuario }, SECRET);

        res.json({ token });

    } catch (error) {
        next(error);
    }
});

// RUTAS CRUD PROTEGIDAS 

// OBTENER TAREAS
app.get('/tareas', autenticar, async (req, res, next) => {
    try {
        const tareas = await readTasks();
        res.json(tareas);
    } catch (error) {
        next(error);
    }
});

// CREAR TAREA
app.post('/tareas', autenticar, async (req, res, next) => {
    try {
        const { titulo, descripcion } = req.body;

        if (!titulo || !descripcion) {
            return res.status(400).json({ mensaje: "Faltan datos" });
        }

        const tareas = await readTasks();

        const nuevaTarea = {
            id: Date.now(),
            titulo,
            descripcion
        };

        tareas.push(nuevaTarea);
        await saveTasks(tareas);

        res.status(201).json(nuevaTarea);

    } catch (error) {
        next(error);
    }
});

// ACTUALIZAR TAREA
app.put('/tareas/:id', autenticar, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const { titulo, descripcion } = req.body;

        let tareas = await readTasks();

        const index = tareas.findIndex(t => t.id === id);

        if (index === -1) {
            return res.status(404).json({ mensaje: "Tarea no encontrada" });
        }

        tareas[index] = { id, titulo, descripcion };

        await saveTasks(tareas);

        res.json(tareas[index]);

    } catch (error) {
        next(error);
    }
});

// ELIMINAR TAREA
app.delete('/tareas/:id', autenticar, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);

        let tareas = await readTasks();

        tareas = tareas.filter(t => t.id !== id);

        await saveTasks(tareas);

        res.json({ mensaje: "Tarea eliminada" });

    } catch (error) {
        next(error);
    }
});

// MIDDLEWARE DE MANEJO DE ERRORES
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ mensaje: "Error interno del servidor" });
});

// INICIAR SERVIDOR 
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
