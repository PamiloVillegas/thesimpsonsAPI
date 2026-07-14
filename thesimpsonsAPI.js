//capturar elementos del DOM

const btnCargar = document.getElementById("btnCargar");

const contenedor = document.getElementById("simpsons-contenedor");

//función para obtener personajes de The Simpsons

async function obtenerSimpsons() {
  try {
    //mensaje mientras carga

    contenedor.innerHTML = `
      <p class="text-center col-span-full font-bold 
      text-red-600 animate-pulse text-lg">
      conectando al servidor...
      </p>
    `;

    //consumir API

    const respuesta = await fetch("https://thesimpsonsapi.com/api/characters");

    //validar respuesta

    if (!respuesta.ok) {
      throw new Error("El servidor no responde");
    }

    //convertir respuesta a JSON

    const datos = await respuesta.json();

    //Dragon Ball utiliza items

    const listaPersonajes = datos.items;

    //limpiar contenedor

    contenedor.innerHTML = "";

    console.log("Datos recibidos correctamente:", listaPersonajes);

    //recorrer personajes

    for (let i = 0; i < listaPersonajes.length; i++) {
      const personaje = listaPersonajes[i];

      //crear tarjeta

      const tarjeta = document.createElement("div");

      tarjeta.className =
        "bg-slate-800 border border-red-700 p-4 text-center rounded";

      //crear imagen

      const imagen = document.createElement("img");

      imagen.src = personaje.image;

      imagen.alt = personaje.name;

      imagen.className =
        "w-32 h-32 mx-auto cursor-pointer hover:scale-110 transition";

      //crear número

      const numero = document.createElement("span");

      numero.className = "text-xs font-bold text-white block mt-2";

      numero.textContent = `#${String(personaje.id).padStart(3, "0")}`;

      //crear nombre

      const nombre = document.createElement("h2");

      nombre.className = "text-xl font-bold text-white mt-1";

      nombre.textContent = personaje.name;

      //crear raza

      const raza = document.createElement("p");

      raza.className = "text-sm text-yellow-400";

      raza.textContent = personaje.race;

      //agregar elementos a la tarjeta

      tarjeta.appendChild(imagen);

      tarjeta.appendChild(numero);

      tarjeta.appendChild(nombre);

      tarjeta.appendChild(raza);

      //evento click en la imagen

      imagen.addEventListener("click", () => {
        mostrarDetalle(personaje);
      });

      //mostrar tarjeta

      contenedor.appendChild(tarjeta);
    }
  } catch (error) {
    contenedor.innerHTML = `

      <p class="text-red-600 font-bold">
      Error al cargar personajes
      </p>

    `;

    console.error(error);
  }
}

//FUNCIÓN PARA MOSTRAR EL MODAL

function mostrarDetalle(personaje) {
  const modal = document.getElementById("modal");

  const detalle = document.getElementById("detalle");

  detalle.innerHTML = `


    <img
    src="${personaje.image}"
    class="w-48 h-48 mx-auto">



    <h2 class="text-3xl font-bold 
    text-center mt-4 text-red-500">

      ${personaje.name}

    </h2>




    <div class="mt-5 space-y-2">


      <p>
      <strong>ID:</strong> 
      ${personaje.id}
      </p>


      <p>
      <strong>Raza:</strong> 
      ${personaje.race}
      </p>


      <p>
      <strong>Género:</strong> 
      ${personaje.gender}
      </p>


      <p>
      <strong>Ki:</strong> 
      ${personaje.ki}
      </p>


      <p>
      <strong>Afiliación:</strong> 
      ${personaje.affiliation}
      </p>


    </div>


  `;

  //mostrar modal

  modal.classList.remove("hidden");
}

//BOTÓN CERRAR MODAL

const btnCerrar = document.getElementById("btnCerrar");

const modal = document.getElementById("modal");

btnCerrar.addEventListener("click", () => {
  modal.classList.add("hidden");
});

//cerrar dando click al fondo oscuro

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});

//evento botón cargar

btnCargar.addEventListener("click", obtenerSimpsons);
