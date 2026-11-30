/**
 * Menu.jsx
 * Componente que muestra una tarjeta por cada perro de la lista.
 */
import React from 'react';

function Menu() {

    // Datos de las tarjetas. Para agregar un perro, copia un bloque { ... }
    const perros = [
        {
            nombre: "Plutón",
            raza: "Golden Retriever",
            descripcion: "Plutón es un perro de raza Golden Retriever, conocido por su inteligencia y amabilidad. Es un excelente compañero para familias y personas activas.",
            tamaño: "Grande",
            temperamento: "Amigable y juguetón",
            edad: "3 años",
            imagen: "https://labradorygolden.com/wp-content/uploads/2025/05/golden-retriever.jpg.webp"
        },
        {
            nombre: "Peggy",
            raza: "Mezcla de pug con crestado chino",
            descripcion: "Peggy es una mezcla de pug con crestado chino, conocida por su energía y curiosidad. Es ideal para familias con niños y personas que disfrutan de actividades al aire libre.",
            tamaño: "Pequeño",
            temperamento: "Energética y curiosa",
            edad: "2 años",
            imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbfXixwL9KXFG09HSJiBkpZUaDnx8hy7U4ALJvjtkyX0UWNcZ8mZHBT_Y&s=10"
        },
        {
            nombre: "Luna",
            raza: "Mestiza",
            descripcion: "Luna es una perra mestiza de tamaño mediano, cariñosa y juguetona. Disfruta de los paseos y busca una familia que le dé un hogar lleno de cariño.",
            tamaño: "Mediano",
            temperamento: "Cariñosa y juguetona",
            edad: "1 año",
            imagen: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80"
        },
        
    ];

    return (
        // "row g-4": fila de Bootstrap con separación entre tarjetas
        <div className="row g-4">

            {/* map recorre la lista y crea una tarjeta por cada perro */}
            {perros.map((perro, indice) => (

                // Columnas: 1 en celular, 2 en tablet y 3 en computadora.
                // "key" ayuda a React a identificar cada elemento
                <article className="col-12 col-md-6 col-lg-4" key={indice}>

                    <div className="card tarjeta-mascota h-100">

                        <h2 className="card-title">{perro.nombre}</h2>

                        <img

                            className="card-img-top"
                            src={perro.imagen}
                            alt={`Perro ${perro.nombre}`}
                            
                        />

                        <div className="card-body">

                            <p className="card-text">
                                {perro.descripcion}
                            </p>

                            <p><b>Características:</b></p>

                            <ul>
                                <li>Nombre: {perro.nombre}</li>
                                <li>Tamaño: {perro.tamaño}</li>
                                <li>Temperamento: {perro.temperamento}</li>
                                <li>Edad: {perro.edad}</li>
                            </ul>

                            {/* Abre el modal #modalProducto de Bootstrap.
                                data-nombre y data-descripcion guardan los datos
                                para que un script pueda leerlos */}
                            <button
                                className="btn btn-outline-primary btn-sm"
                                data-bs-toggle="modal"
                                data-bs-target="#modalProducto"
                                data-nombre={perro.nombre}
                                data-descripcion={perro.descripcion}
                            >
                                Ver detalle
                            </button>

                        </div>

                    </div>

                </article>

            ))}

        </div>
    );
}

// Exporta el componente para usarlo en mainMenu.jsx
export default Menu;