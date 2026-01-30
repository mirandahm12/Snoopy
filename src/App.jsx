import { useEffect,useState } from "react";
import "./App.css";
import Pelicula from "./Pelicula";
import Juegos from "./assets/juegos.jpg";
import Harry from "./assets/potter.jpg";
import Familia from "./assets/familia.jpg";

function App() {
  const catalogo = [
    { id: 1, nombre: "Los Juegos del Hambre", categoria: "Ciencia Ficción", rating: 2, imagen: Juegos },
    { id: 2, nombre: "Harry Potter", categoria: "Fantasía", rating: 5, imagen: Harry },
    { id: 3, nombre: "La Familia del Futuro", categoria: "Animada", rating: 4, imagen: Familia },
  ];
  const estadoInicial = parseInt(localStorage.getItem("carrito" || 0));
  const [rentas, setRentas] = useState(estadoInicial);

  useEffect(() =>{
    localStorage.setItem("carrito", JSON.stringify(rentas));
  },[rentas])

  const sumarRenta = (id) => {
    setRentas({
      ...rentas,
      [id]: (rentas[id] || 0) + 1,
    });
  };


  const totalRentas = Object.values(rentas).reduce(
    (acum, valor) => acum + valor,
    0
  );

  return (
    <div className="mainContainer">
      <h1>Cartelera Uttapolis</h1>


      <h2>Total de Películas Rentadas: 🎬 {totalRentas}</h2>

      <div className="Catalogo">
        {catalogo.map((pe) => (
          <Pelicula
            key={pe.id}
            nombre={pe.nombre}
            categoria={pe.categoria}
            rating={pe.rating}
            foto={pe.imagen}
            rentas={rentas[pe.id] || 0}
            onRentar={() => sumarRenta(pe.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
