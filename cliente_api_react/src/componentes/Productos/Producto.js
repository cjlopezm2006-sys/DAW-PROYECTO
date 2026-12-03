const Producto = ({producto}) => {
    const {_id, nombre, precio, imagen} = producto
    return (
        <li class="producto">
            <div class="info-producto">
                <p class="nombre">{nombre}</p>
                <p class="precio"> Precio: {precio}</p>
                <p> {imagen}</p>
            </div>
            <div class="acciones">
                <a href="#" class="btn btn-azul">
                    <i class="fas fa-pen-alt"></i>
                    Editar producto
                </a>
                <button type="button" class="btn btn-rojo btn-eliminar">
                    <i class="fas fa-times"></i>
                    Eliminar producto
                </button>
            </div>
        </li>
    )
}
export default Producto