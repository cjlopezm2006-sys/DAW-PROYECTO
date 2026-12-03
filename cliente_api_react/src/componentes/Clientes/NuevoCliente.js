import React, { useState } from "react";
const NuevoCliente = () => {

    const [cliente, guardarClientes] = useState({
        nombre: '', apellido: '',
        email: '', telefono: '', empresa: ''
    })

    const [archivo, guardarArchivos] = useState('')

    const agregarCliente = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('nombre', cliente.nombre)
        formData.append('apellido', cliente.apellido)
        formData.append('email', cliente.email)
        formData.append('telefono', cliente.telefono)
        formData.append('empresa', cliente.empresa)
        formData.append('imagen', archivo)

        try {
            const rest = await fetch('http://localhost:5000/clientes', {
                method: 'POST',
                body: formData
            })
            const data = await rest.json()
            alert('⟡ Se agregó un nuevo Cliente ⟡')

        } catch (error) {
            console.log(error)
        }
    }
    const leerDatos = (e) => {
        guardarClientes({
            ...cliente,
            [e.target.name]: e.target.value
        })
    }
    const leerArchivos = (e) => {
        guardarArchivos(e.target.files[0])
    }

    return (
        <div>
            <h2> 𐂂 Nuevo Cliente 𐂂</h2>

            <form onSubmit={agregarCliente}>
                <legend> ⋆⁺₊ Llena todos los campos ⋆⁺₊ </legend>

                <div class="campo">
                    <label>⊹ Nombre:</label>
                    <input type="text" placeholder="Nombre Cliente" name="nombre" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>⊹ Apellido:</label>
                    <input type="text" placeholder="Apellido" name="apellido" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>⊹ Email:</label>
                    <input type="text" placeholder="Email" name="email" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>⊹ Telefono:</label>
                    <input type="text" placeholder="Telefono cliente" name="telefono" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>⊹ Empresa:</label>
                    <input type="text" placeholder="Empresa Cliente" name="empresa" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>⊹ Imagen:</label>
                    <input type="file" name="imagen" onChange={leerArchivos} />
                </div>

                <div class="enviar">
                    <input type="submit" class="btn btn-azul" value="Agregar Cliente" />
                </div>
            </form>
        </div>
    )
}

export default NuevoCliente;