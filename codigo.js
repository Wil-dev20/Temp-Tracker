const claveApi = 'd1c77fe7c4d94e67be1164246261304';
const idioma = 'es';

// Cacheamos los elementos del DOM una sola vez
const inpCiudad = document.getElementById('input-ciudad');
const btnBuscar = document.querySelector('.buscador button');
const iconoClima = document.querySelector('.clima-icono');
const textoClima = document.querySelector('.clima-texto');
const tempClima = document.querySelector('.temp');
const nombreCiudad = document.querySelector('.ciudad');
const humedadClima = document.querySelector('.humedad');
const vientoClima = document.querySelector('.viento');
const contenedorInfo = document.querySelector('.clima-info');

// Función principal
async function obtenerClima() {
    const ciudad = inpCiudad.value.trim();

    if (!ciudad) return;

    const url = `https://api.weatherapi.com/v1/current.json?key=${claveApi}&q=${ciudad}&lang=${idioma}`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) throw new Error('Ciudad no encontrada');
        
        const data = await response.json();
        mostrarClima(data);
    } catch (error) {
        alert(error.message);
    }
}

// Función para actualizar la UI
function mostrarClima(data) {
    // Desestructuración para un código más limpio
    const { temp_c, humidity, wind_kph, condition } = data.current;
    const { name } = data.location;

    iconoClima.src = `https:${condition.icon}`;
    textoClima.innerText = condition.text;
    tempClima.innerText = `${Math.round(temp_c)}°C`; // Redondeamos para estética
    nombreCiudad.innerText = name;
    humedadClima.innerText = `${humidity}%`;
    vientoClima.innerText = `${wind_kph} km/h`;

    // Opcional: Mostrar el contenedor con una transición si estaba oculto
    contenedorInfo.style.display = "block";
}

// Event Listeners
btnBuscar.addEventListener('click', obtenerClima);

inpCiudad.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        obtenerClima();
    }
});