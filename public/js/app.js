const nombrePagina = "Dogis";
let estamosAbiertos = true;
let hayPerrosDisponibles = true;
let hayGatosDisponibles = false;

const menu = [
	{
		nombre: "Plutón",
		especie: "Perro",
		raza: "Golden Retriever",
		disponible: true
	},
	{
		nombre: "Peggy",
		especie: "Perro",
		raza: "Mezcla de pug con crestado chino",
		disponible: true
	},
	{
		nombre: "Luna",
		especie: "Perro",
		raza: "Mestiza",
		disponible: true
	}
];

function adoptarPerro(indice) {
	return `¡Gracias por adoptar a ${menu[indice].nombre}!`;
}

console.log("Nombre de la página:", nombrePagina);
console.log("¿Estamos abiertos?:", estamosAbiertos);
console.log("¿Hay perros disponibles?:", hayPerrosDisponibles);
console.log("¿Hay gatos disponibles?:", hayGatosDisponibles);
console.log("Perros disponibles:", menu);
console.log(adoptarPerro(1));




//laboratorio 4 esto afecta el formulario, al finalizar muestra un mensaje al final usando el campo del nombre

//se incluyo el lab5 parte B al formulario, ya que tenia simulitud y se modifico un poco el codigo .





const formularioContacto = document.querySelector("#Formulario-de-contacto");
const mensajeFinal = document.querySelector("#mensaje-final");
let audioexito = new Audio("audios/completado.mp3");

if (formularioContacto) {

    // LABORATORIO 5: Mostrar u ocultar campo de mascota

    const asunto = document.querySelector("#asunto");
    const campoMascota = document.querySelector("#campo-mascota");
    const mascota = document.querySelector("#mascota");
    const botonEnviar = document.querySelector("#boton-enviar");
    const textoOriginalBoton = botonEnviar.textContent;

    function marcarCampo(selector, valido) {
    const campo = document.querySelector(selector);

    if (valido) {
        campo.classList.remove('is-invalid');
        campo.classList.add('is-valid');
    } else {
        campo.classList.remove('is-valid');
        campo.classList.add('is-invalid');
    }
}

    function mostrarCampoMascota() {

        if (asunto.value === "adopcion") {
            campoMascota.style.display = "flex";
        } else {
            campoMascota.style.display = "none";
        }

    }

    mostrarCampoMascota();

    asunto.addEventListener("change", mostrarCampoMascota);


    // VALIDACIÓN DEL FORMULARIO

    formularioContacto.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        if (botonEnviar.disabled) {
            return;
        }

        botonEnviar.textContent = "Enviando...";
        botonEnviar.disabled = true;
        botonEnviar.classList.add("enviando");

        const nombre = document.querySelector("#nombre").value.trim();
        const correo = document.querySelector("#correo").value.trim();
        const telefono = document.querySelector("#telefono").value.trim();
        const textoMensaje = document.querySelector("#mensaje").value.trim();
        const metodo = document.querySelector('input[name="metodo-contacto"]:checked');
        const datosContacto = {
            nombre,
            correo,
            telefono,
            asunto: asunto.value,
            mascota: asunto.value === "adopcion" ? mascota.value.trim() : "",
            metodoContacto: metodo ? metodo.value : "",
            mensaje: textoMensaje
        };

        // Validar individualmente los campos
        const nombreOk = datosContacto.nombre.trim() !== '';
        const correoOk = datosContacto.correo.includes('@');
        const mensajeOk = datosContacto.mensaje.trim() !== '';

        // Marcar los campos como válidos o inválidos
        marcarCampo('#nombre', nombreOk);
        marcarCampo('#correo', correoOk);
        marcarCampo('#mensaje', mensajeOk);

        // Comprobar si hay algún error
        if (
            !nombreOk ||
            !correoOk ||
            !mensajeOk ||
            !datosContacto.telefono ||
            !datosContacto.asunto ||
            !datosContacto.metodoContacto ||
            (datosContacto.asunto === "adopcion" && !datosContacto.mascota)
        ) {
            mensajeFinal.textContent = "Por favor, revisa los campos del formulario.";
            mensajeFinal.classList.remove("exito");
            mensajeFinal.classList.add("error");
            botonEnviar.disabled = false;
            botonEnviar.textContent = textoOriginalBoton;
            botonEnviar.classList.remove("enviando");
            return;
        }

        try {
            const respuesta = await fetch("/api/contacto", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(datosContacto)
            });
            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.error || "No se pudo enviar el mensaje.");
            }

            mensajeFinal.textContent = resultado.texto;
            mensajeFinal.classList.remove("error");
            mensajeFinal.classList.add("exito");

            audioexito.currentTime = 0;
            audioexito.play();
            formularioContacto.reset();
            mostrarCampoMascota();
        } catch (error) {
            mensajeFinal.textContent = error.message || "No se pudo conectar con el servidor.";
            mensajeFinal.classList.remove("exito");
            mensajeFinal.classList.add("error");
        } finally {
            botonEnviar.disabled = false;
            botonEnviar.textContent = textoOriginalBoton;
            botonEnviar.classList.remove("enviando");
        }
    });

}






//esto afecta los parrafos de contacto.
//se creo una clase llamada resaltado y un color en var(--color-resaltado) en el archivo estilo.css,
//para que al pasar el mouse por encima de los parrafos de contacto estos cambien de color.

const parrafos = document.querySelectorAll('.contacto-item p');

parrafos.forEach((parrafo) => {
    parrafo.addEventListener('mouseover', () => {
        parrafo.classList.add('resaltado');
    });
});



//laboratorio 5

//se crea un areglo para mostrar los perros adicionales en la seccion "Mas Amigos" de index.html}
//  se creo un areglo llamado MasAmigos con 2 objetos que contienen las caracteristicas de cada perro
//  y se creo un forEach para recorrer el areglo y crear un articulo por cada perro, con sus caracteristicas y una imagen.

const MasAmigos = [
    {
        nombre: "Max",
        raza: "Mestizo",
        descripcion: "Max es un cachorro mestizo, juguetón y cariñoso. Le encanta explorar y busca una familia que le brinde amor y compañía.",
        tamaño: "Mediano",
        temperamento: "Juguetón y cariñoso",
        edad: "Cachorro",
        especie: "Perro",
        disponible: true,
        imagen: "dog1.jpg"
    },
    {
        nombre: "Gomi",
        raza: "Tipo maltés",
        descripcion: "Gomi es un cachorro pequeño de pelaje blanco y esponjoso. Es un compañero cariñoso que busca un hogar lleno de amor.",
        tamaño: "Pequeño",
        temperamento: "Cariñoso",
        edad: "Cachorro",
        especie: "Perro",
        disponible: true,
        imagen: "dog2.jpg"
    }
];

// LABORATORIO 5: Mostrar perros adicionales en la sección "Más Amigos"

const contenedor = document.querySelector('#MasAmigos .row');

if (contenedor) {
    MasAmigos.forEach((Perro) => {

        const tarjeta = document.createElement('article');

        tarjeta.className = 'col-12 col-md-6 col-lg-4';

        tarjeta.innerHTML = `
            <div class="card tarjeta-mascota h-100">

                <h2 class="card-title">${Perro.nombre}</h2>

                <img class="card-img-top"
                     src="IMG/${Perro.imagen}"
                     alt="Perro ${Perro.nombre}">

                <div class="card-body">

                    <p class="card-text">${Perro.descripcion}</p>

                    <p><b>Características:</b></p>

                    <ul>
                        <li>Nombre: ${Perro.nombre}</li>
                        <li>Tamaño: ${Perro.tamaño}</li>
                        <li>Temperamento: ${Perro.temperamento}</li>
                        <li>Edad: ${Perro.edad}</li>
                    </ul>

                    <button class="btn btn-outline-primary btn-sm"
                        data-bs-toggle="modal"
                        data-bs-target="#modalProducto"
                        data-nombre="${Perro.nombre}"
                        data-descripcion="${Perro.descripcion}">
                        <i class="bi bi-eye me-2"></i>
                        Ver detalle
                    </button>

                </div>
            </div>
        `;

        contenedor.appendChild(tarjeta);

    });
}

//laboratorio 6

const menuBoton = document.querySelector("#extra-btn");
const menuNavegacion = document.querySelector("#menu-principal");

if (menuBoton && menuNavegacion) {
    menuBoton.addEventListener("click", () => {
        menuNavegacion.classList.toggle("activo");
    });
}


//control de video en la pagina nosotros

// LABORATORIO 6: CONTROL DEL VIDEO

// CONTROL DEL VIDEO

const video = document.querySelector("#video-nosotros");
const botonVideo = document.querySelector("#boton-video");

if (video && botonVideo) {

    botonVideo.addEventListener("click", () => {

        if (video.paused) {
            video.play();
            botonVideo.textContent = "Pausar";
        } else {
            video.pause();
            botonVideo.textContent = "Reproducir";
        }

    });

}

//control de musica de ambiente que se encuentra en index.html

const musica = document.querySelector("#Ambiente");
const botonMusica = document.querySelector("#Ambiente-btn");

if (musica && botonMusica) {

    botonMusica.addEventListener("click", () => {

        if (musica.paused) {
            musica.play();
            botonMusica.textContent = "Pausar";
        } else {
            musica.pause();
            botonMusica.textContent = "Reproducir";
        }
    });

}

//laboratorio 6 configutracion de canva para el sello de mas amigos y el sello de amigos

const canva = document.querySelector("#sello-amigos")

if (canva) {
    const ctx = canva.getContext("2d");
   ctx.fillStyle = '#f8d667';
  ctx.beginPath();
  ctx.arc(70, 70, 65, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#050505';
  ctx.textAlign = 'center';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('Nuevos', 70, 65);
  ctx.font = '14px sans-serif';
  ctx.fillText('Amigos', 70, 85);
}


//LABORATORIO 8: MODAL DE PRODUCTO

const modalProducto = document.querySelector('#modalProducto');
if (modalProducto) {
modalProducto.addEventListener('show.bs.modal', (evento) => {
const boton = evento.relatedTarget;
document.querySelector('#modal-titulo').textContent =
boton.dataset.nombre;
document.querySelector('#modal-texto').textContent =
boton.dataset.descripcion;
});
}

// GRÁFICO DE MASCOTAS POR TAMAÑO

const grafico = document.getElementById('grafico-mascotas');

if (grafico) {

    const cantidades = {
        Pequeño: 0,
        Mediano: 0,
        Grande: 0
    };

    // Mascotas que ya están en el HTML
    cantidades.Grande++;
    cantidades.Pequeño++;
    cantidades.Mediano++;

    // Mascotas adicionales que vienen de la API
    if (typeof MasAmigos !== 'undefined') {
        MasAmigos.forEach((Perro) => {
            const tamaño = Perro.tamaño;

            if (cantidades[tamaño] !== undefined) {
                cantidades[tamaño]++;
            }
        });
    }

    new Chart(grafico, {
        type: 'bar',

        data: {
            labels: ['Pequeño', 'Mediano', 'Grande'],

            datasets: [{
                label: 'Cantidad de mascotas',
                data: [
                    cantidades.Pequeño,
                    cantidades.Mediano,
                    cantidades.Grande
                ],
                backgroundColor: [
                    '#f4b183',
                    '#8db4e2',
                    '#a9d18e'
                ],
                borderWidth: 1
            }]
        },

        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}
