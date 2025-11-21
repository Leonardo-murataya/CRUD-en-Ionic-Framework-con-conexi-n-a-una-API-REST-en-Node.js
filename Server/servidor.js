// servidor.js
const express = require("express");
const cors = require("cors");
const { Sequelize, DataTypes } = require("sequelize");

const app = express();

app.use(cors());

const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: "usuarios.db",
});

const Usuario = sequelize.define("Usuario", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    usuario: { type: DataTypes.STRING, allowNull: false, unique: true },
    contrasena: { type: DataTypes.STRING, allowNull: false },
});

sequelize.sync().then(() => console.log("Base de datos lista "));

app.get("/usuarios", async (_, res) => res.json(await Usuario.findAll()));

app.get("/agregar", async (req, res) => {
    const { nombre, usuario, contrasena } = req.query;
    try {
        const nuevo = await Usuario.create({ nombre, usuario, contrasena });
        res.json({ mensaje: "Usuario agregado", usuario: nuevo });
    } catch (error) {
        res.status(500).json({ error: "Error al agregar", detalle: error });
    }
});

app.get("/editar", async (req, res) => {

    const { id, nombre, usuario, contrasena } = req.query;
    try {
        const user = await Usuario.findByPk(id);
        if (!user) return res.status(404).json({ error: "No encontrado" });
        user.nombre = nombre || user.nombre;
        user.usuario = usuario || user.usuario;
        user.contrasena = contrasena || user.contrasena;
        await user.save();
        res.json({ mensaje: "Actualizado", usuario: user });
    } catch (error) {
        res.status(500).json({ error: "Error al editar", detalle: error });
    }
});

app.get("/eliminar", async (req, res) => {
    const { id } = req.query;
    try {
        const user = await Usuario.findByPk(id);
        if (!user) return res.status(404).json({ error: "No encontrado" });
        await user.destroy();
        res.json({ mensaje: "Eliminado" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar", detalle: error });
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));