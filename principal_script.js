// ================================
// CARRUSEL ORIGINAL
// ================================

const imagenes = [
    "./img/cerro.jpeg",
    "./img/sanjuan.jpeg",
    "./img/isla2.jpeg"
];

let indice = 0;

function siguiente(){

    indice++;

    if(indice >= imagenes.length){
        indice = 0;
    }

    document.getElementById("imagenCarrusel").src = imagenes[indice];
}

function anterior(){

    indice--;

    if(indice < 0){
        indice = imagenes.length - 1;
    }

    document.getElementById("imagenCarrusel").src = imagenes[indice];
}


// ================================
// CONTENIDO DINÁMICO
// ================================

function mostrarInicio(){

    document.getElementById("tituloContenido").innerHTML =
    "Bienvenido a Travel Explorer";

    document.getElementById("contenidoDinamico").innerHTML = `

    <p>
    Nicaragua es uno de los destinos turísticos más hermosos de Centroamérica.
    Sus playas paradisíacas, volcanes activos, ciudades coloniales y reservas
    naturales atraen cada año a miles de turistas nacionales e internacionales.
    </p>

    <br>

    <p>
    Este país ofrece una gran variedad de experiencias para los viajeros que
    buscan aventura, relajación y cultura. Desde practicar surf en las playas
    de San Juan del Sur hasta recorrer las históricas calles de Granada y León.
    </p>

    <br>

    <p>
    Nuestro objetivo es inspirarte a explorar nuevos destinos y vivir
    experiencias inolvidables en Nicaragua.
    </p>
    `;

    document.getElementById("galeriaContenido").innerHTML = "";
}


// ================================
// DESTINOS
// ================================

function mostrarDestinos(){

    document.getElementById("tituloContenido").innerHTML =
    "Destinos Turísticos de Nicaragua";

    document.getElementById("contenidoDinamico").innerHTML = `

    <p>
    Nicaragua cuenta con algunos de los paisajes más impresionantes de
    Centroamérica. Entre los destinos más visitados destacan la Isla de
    Ometepe, Granada, León, Corn Island, San Juan del Sur y el Volcán Masaya.
    </p>

    <br>

    <p>
    Cada región ofrece experiencias únicas que combinan naturaleza,
    aventura, cultura e historia.
    </p>

    <br>

    <p>
    Tanto turistas nacionales como extranjeros encuentran en Nicaragua
    una gran variedad de actividades para disfrutar.
    </p>
    `;

    document.getElementById("galeriaContenido").innerHTML = `

    <img src="./img/destino1.jpeg" class="imagen-info">

    <img src="./img/destino2.jpeg" class="imagen-info">

    <img src="./img/destino3.jpeg" class="imagen-info">

    `;
}


// ================================
// HOTELES
// ================================

function mostrarHoteles(){

    document.getElementById("tituloContenido").innerHTML =
    "Hoteles Recomendados";

    document.getElementById("contenidoDinamico").innerHTML = `

    <p>
    Nicaragua cuenta con hoteles para todos los presupuestos y estilos
    de viaje. Desde hoteles coloniales en Granada hasta complejos frente
    al mar en San Juan del Sur.
    </p>

    <br>

    <p>
    También existen eco-hoteles en reservas naturales y alojamientos
    familiares ideales para quienes desean una experiencia más cercana
    a la cultura local.
    </p>

    <br>

    <p>
    Muchos hoteles ofrecen excursiones, transporte y actividades
    turísticas para complementar la estadía.
    </p>
    `;

    document.getElementById("galeriaContenido").innerHTML = `

    <img src="./img/hotel1.jpeg" class="imagen-info">

    <img src="./img/hotel2.jpeg" class="imagen-info">

    <img src="./img/hotel3.jpeg" class="imagen-info">

    `;
}


// ================================
// TOURS
// ================================

function mostrarTours(){

    document.getElementById("tituloContenido").innerHTML =
    "Tours y Aventuras";

    document.getElementById("contenidoDinamico").innerHTML = `

    <p>
    Los tours más populares incluyen sandboarding en el Volcán Cerro Negro,
    recorridos en lancha por Las Isletas de Granada, senderismo en Ometepe,
    observación de volcanes y buceo en Corn Island.
    </p>

    <br>

    <p>
    Los visitantes pueden contratar excursiones guiadas para conocer
    los principales atractivos naturales y culturales del país.
    </p>

    <br>

    <p>
    Existen actividades para familias, parejas y viajeros aventureros.
    </p>
    `;

    document.getElementById("galeriaContenido").innerHTML = `

    <img src="./img/tour1.jpeg" class="imagen-info">

    <img src="./img/tour2.jpeg" class="imagen-info">

    <img src="./img/tour3.jpeg" class="imagen-info">

    `;
}


// ================================
// CONTACTO
// ================================

function mostrarContacto(){

    document.getElementById("tituloContenido").innerHTML =
    "Contáctanos";

    document.getElementById("contenidoDinamico").innerHTML = `

    <p><strong>Correo:</strong> contacto@travelexplorer.com</p>

    <br>

    <p><strong>Teléfono:</strong> +505 8888-8888</p>

    <br>

    <p><strong>Dirección:</strong> León, Nicaragua</p>

    <br>

    <p>
    Nuestro equipo está disponible para ayudarte a planificar tus
    próximas aventuras y resolver cualquier consulta.
    </p>
    `;

    document.getElementById("galeriaContenido").innerHTML = "";
}


// ================================
// CERRO NEGRO
// ================================

function mostrarCerroNegro(){

    document.getElementById("tituloContenido").innerHTML =
    "Volcán Cerro Negro";

    document.getElementById("contenidoDinamico").innerHTML = `

    <p>
    El Volcán Cerro Negro está ubicado en León y es uno de los volcanes
    más jóvenes de Nicaragua. Es reconocido internacionalmente por la
    práctica de sandboarding.
    </p>

    <br>

    <p>
    Los visitantes pueden ascender hasta la cima para disfrutar de vistas
    espectaculares y luego descender sobre tablas especiales por las
    laderas volcánicas.
    </p>

    <br>

    <p>
    Es uno de los principales destinos de aventura del país.
    </p>
    `;

    document.getElementById("galeriaContenido").innerHTML = `

    <img src="./img/cerro1.jpeg" class="imagen-info">

    <img src="./img/cerro2.jpeg" class="imagen-info">

    <img src="./img/cerro3.jpeg" class="imagen-info">

    `;
}


// ================================
// CORN ISLAND
// ================================

function mostrarCornIsland(){

    document.getElementById("tituloContenido").innerHTML =
    "Corn Island";

    document.getElementById("contenidoDinamico").innerHTML = `

    <p>
    Corn Island es uno de los destinos caribeños más hermosos de Nicaragua.
    Sus playas de arena blanca y aguas cristalinas atraen a turistas de
    todo el mundo.
    </p>

    <br>

    <p>
    La isla es ideal para practicar snorkel, buceo, pesca deportiva
    y disfrutar de un ambiente relajado.
    </p>

    <br>

    <p>
    También destaca por su gastronomía basada en mariscos frescos.
    </p>
    `;

    document.getElementById("galeriaContenido").innerHTML = `

    <img src="./img/corn1.jpeg" class="imagen-info">

    <img src="./img/corn2.jpeg" class="imagen-info">

    <img src="./img/corn3.jpeg" class="imagen-info">

    `;
}


// ================================
// SAN JUAN DEL SUR
// ================================

function mostrarSanJuan(){

    document.getElementById("tituloContenido").innerHTML =
    "San Juan del Sur";

    document.getElementById("contenidoDinamico").innerHTML = `

    <p>
    San Juan del Sur es uno de los destinos turísticos más populares
    de Nicaragua gracias a sus playas, ambiente relajado y excelente
    oferta gastronómica.
    </p>

    <br>

    <p>
    Es conocido por sus condiciones ideales para el surf y por la famosa
    estatua del Cristo de la Misericordia que domina la bahía.
    </p>

    <br>

    <p>
    Durante todo el año recibe visitantes que buscan sol, playa
    y entretenimiento.
    </p>
    `;

    document.getElementById("galeriaContenido").innerHTML = `

    <img src="./img/j1.jpeg" class="imagen-info">

    <img src="./img/j2.jpeg" class="imagen-info">

    <img src="./img/j3.jpeg" class="imagen-info">

    `;
}