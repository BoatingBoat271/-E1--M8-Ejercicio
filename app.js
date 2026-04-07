const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();
const PORT = 3000;
const MSG_TAREA_NO_ENCONTRADA = 'Tarea no encontrada';
const MSG_ERROR_INTERNO = 'Error interno del servidor';

app.use(express.json());

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false
});

const Tarea = sequelize.define('Tarea', {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    completada: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
});

function enviarErrorInterno(res) {
    return res.status(500).json({ error: MSG_ERROR_INTERNO });
}

app.get('/', (req, res) => {
    res.json({ mensaje: 'API de tareas activa' });
});

app.get('/tareas', async (req, res) => {
    try {
        const tareas = await Tarea.findAll();
        res.json(tareas);
    } catch (error) {
        enviarErrorInterno(res);
    }
});

app.get('/tareas/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const tarea = await Tarea.findByPk(id);

        if (!tarea) {
            return res.status(404).json({ error: MSG_TAREA_NO_ENCONTRADA });
        }

        res.json(tarea);
    } catch (error) {
        enviarErrorInterno(res);
    }
});

app.post('/tareas', async (req, res) => {
    try {
        const nuevaTarea = await Tarea.create(req.body);
        res.status(201).json(nuevaTarea);
    } catch (error) {
        enviarErrorInterno(res);
    }
});

app.put('/tareas/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const [filasActualizadas] = await Tarea.update(req.body, { where: { id } });

        if (filasActualizadas === 0) {
            return res.status(404).json({ error: MSG_TAREA_NO_ENCONTRADA });
        }

        const tareaActualizada = await Tarea.findByPk(id);
        res.json(tareaActualizada);
    } catch (error) {
        enviarErrorInterno(res);
    }
});

app.delete('/tareas/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const filasEliminadas = await Tarea.destroy({ where: { id } });

        if (filasEliminadas === 0) {
            return res.status(404).json({ error: MSG_TAREA_NO_ENCONTRADA });
        }

        res.status(204).send();
    } catch (error) {
        enviarErrorInterno(res);
    }
});

sequelize
    .sync()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Servidor escuchando en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('No se pudo iniciar el servidor:', error.message);
    });
