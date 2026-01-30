
import Producto from "./Producto.jsx";

function Tarea2(){
    const catalogo = [
        {id:1, nombre:"peinado", precio:200, categoria:"Basico"},
        {id:2, nombre:"Corte", precio:150, categoria:"Basico"},
        {id:3, nombre:"Tinte", precio:450, categoria:"Premium"},

    ]
    return(
        <div>
            <h1>Lista de Servicios</h1>
            {catalogo.map((pr) =>(
                <Producto
                    nombre = {pr.nombre}
                    precio = {pr.precio}
                    categoria = {pr.categoria}
                />
            ))}
        </div>
    )   
}

export default Tarea2