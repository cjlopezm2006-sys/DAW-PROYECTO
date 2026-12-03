const Productos = require("../models/Productos.js");

exports.mostrar_productos = async (req, res, next) => {
    try {
        const productos = await Productos.find({});
        res.json(productos);

    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.nuevo_producto = async (req, res, next) => {
    const nuevoproducto = new Productos(req.body);

    try {
        await nuevoproducto.save();
        res.json("Producto agregado exitosamente :D");

    } catch (error) {
        console.log("error", error);
        next(error);
    }
};