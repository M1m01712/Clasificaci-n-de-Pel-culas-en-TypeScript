
// Definición del enum para Géneros de Películas
enum MovieGenre {
    Action = "Acción",
    Comedy = "Comedia",
    Drama = "Drama",
    Horror = "Terror",
    SciFi = "Ciencia Ficción"
}

// Definición del enum para Países de Películas
enum MovieCountry {
    USA = "Estados Unidos",
    UK = "Reino Unido",
    France = "Francia",
    Japan = "Japón",
    Spain = "España"
}

// Función para mostrar los valores
function showMovieInfo(title: string, genre: MovieGenre, country: MovieCountry) {
    console.log(`Pelicula: ${title}`);
    console.log(`Género: ${genre}`);
    console.log(`País: ${country}`);
    console.log("-------------------");
}

// Mostrando los enums completos
console.log("--- Lista de Géneros Disponibles ---");
for (const genre in MovieGenre) {
    console.log(genre); // Muestra las claves o valores dependiendo de cómo se itere, en enums de string es más limpio
}

console.log("\n--- Ejemplo de uso ---");
showMovieInfo("Inception", MovieGenre.SciFi, MovieCountry.USA);
showMovieInfo("Parasite", MovieGenre.Drama, MovieCountry.Japan); // Example (though Parasite is KR, just demonstrating the enum)
showMovieInfo("El Laberinto del Fauno", MovieGenre.Horror, MovieCountry.Spain);
