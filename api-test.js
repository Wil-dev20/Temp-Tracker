const claveApi = 'd1c77fe7c4d94e67be1164246261304';
const idioma = "es";
const ciudad = "Huancayo";

// Corregido: Uso de backticks y llaves correctas ${}
const apiClimaActual = `https://api.weatherapi.com/v1/current.json?q=${ciudad}&lang=${idioma}&key=${claveApi}`;

// Nota: 'await' solo funciona dentro de una función 'async' o en módulos de nivel superior
try {
    const response = await fetch(apiClimaActual);
    let data = await response.json();
    console.log(data);
} catch (error) {
    console.error("Error al obtener el clima:", error);
}