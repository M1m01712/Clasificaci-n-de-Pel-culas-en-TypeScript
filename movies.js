// Definición del enum para Géneros de Películas
var MovieGenre;
(function (MovieGenre) {
    MovieGenre["Action"] = "Acci\u00F3n";
    MovieGenre["Comedy"] = "Comedia";
    MovieGenre["Drama"] = "Drama";
    MovieGenre["Horror"] = "Terror";
    MovieGenre["SciFi"] = "Ciencia Ficci\u00F3n";
})(MovieGenre || (MovieGenre = {}));
// Definición del enum para Países de Películas
var MovieCountry;
(function (MovieCountry) {
    MovieCountry["USA"] = "Estados Unidos";
    MovieCountry["UK"] = "Reino Unido";
    MovieCountry["France"] = "Francia";
    MovieCountry["Japan"] = "Jap\u00F3n";
    MovieCountry["Spain"] = "Espa\u00F1a";
})(MovieCountry || (MovieCountry = {}));
// Función para mostrar los valores
function showMovieInfo(title, genre, country) {
    console.log("Pelicula: ".concat(title));
    console.log("G\u00E9nero: ".concat(genre));
    console.log("Pa\u00EDs: ".concat(country));
    console.log("-------------------");
}
// Mostrando los enums completos
console.log("--- Lista de Géneros Disponibles ---");
for (var genre in MovieGenre) {
    console.log(genre); // Muestra las claves o valores dependiendo de cómo se itere, en enums de string es más limpio
}
console.log("\n--- Ejemplo de uso ---");
showMovieInfo("Inception", MovieGenre.SciFi, MovieCountry.USA);
showMovieInfo("Parasite", MovieGenre.Drama, MovieCountry.Japan); // Example (though Parasite is KR, just demonstrating the enum)
showMovieInfo("El Laberinto del Fauno", MovieGenre.Horror, MovieCountry.Spain);
