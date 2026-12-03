import React from "react";

const Pedido = ({ pedido }) => {
    const { _id, cliente, total } = pedido;
    const productos = pedido.pedido || [];

    return (
        <li className="pedido">
            <div className="info-pedido">

                <p className="nombre">
                    Cliente: {cliente?.nombre} {cliente?.apellido}
                </p>

                <p>Productos:</p>

                <ul>
                    {productos.map((item, index) => (
                        <li key={item._id || index}>
                            Producto: {item.producto?.nombre || "Sin producto"}
                            <p>Cantidad: {item.cantidad}</p>
                            <p>Precio: ${item.producto?.precio}</p>
                        </li>
                    ))}
                </ul>

                <p>Total: ${total}</p>

            </div>

            <div className="acciones">
                <button type="button" className="btn btn-azul">
                    Editar Pedido
                </button>

                <button type="button" className="btn btn-rojo btn-eliminar">
                    Eliminar Pedido
                </button>
            </div>
        </li>
    );
};

export default Pedido;