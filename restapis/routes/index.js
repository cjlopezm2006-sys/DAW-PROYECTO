const express = require('express');
const Clientes = require("../models/Clientes");
const Productos = require('../models/Productos');
const Pedidos = require ("../models/Pedidos");
const cliente_controlador = require('../controladores/cliente_controlador');
const producto_controlador = require('../controladores/producto_controlador');
const pedido_controlador = require('../controladores/pedido_controlador');
const router = express.Router();
module.exports = function () {

    router.get("/clientes", cliente_controlador.mostrar_clientes);
    router.post("/clientes", cliente_controlador.subirArchivo, cliente_controlador.nuevo_cliente)

    


    router.get("/productos", producto_controlador.mostrar_productos)
    router.post("/productos", producto_controlador.subirArchivo, producto_controlador.nuevo_producto)



    router.get("/pedidos", pedido_controlador.mostrar_pedidos)
    router.post("/productos", pedido_controlador.nuevo_pedido)



    return router

}