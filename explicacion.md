# Explicación del Código: Clasificación de Películas en TypeScript

Este documento detalla el funcionamiento del script `movies.ts`, desarrollado para gestionar y mostrar información de películas utilizando enumeraciones (`enums`) en TypeScript.

## 1. Definición de Enumeraciones (Enums)

El código comienza definiendo dos estructuras clave para estandarizar los datos:

### `MovieGenre` (Género de Películas)
Se utiliza un `enum` de tipo string para asociar un nombre de variable en código (ej. `Action`) con su representación legible en español (ej. "Acción").

```typescript
enum MovieGenre {
    Action = "Acción",
    Comedy = "Comedia",
    // ... otros géneros
}
```
* **Por qué se usa:** Evita errores de escritura (typos) y asegura que solo se usen géneros válidos definidos en el sistema.

### `MovieCountry` (País de Origen)
Similar al género, este enum mapea códigos de países o nombres cortos a sus nombres completos en español.

```typescript
enum MovieCountry {
    USA = "Estados Unidos",
    UK = "Reino Unido",
    // ... otros países
}
```

## 2. Función Principal `showMovieInfo`

Se implementó una función reutilizable para mostrar los datos de manera ordenada.

```typescript
function showMovieInfo(title: string, genre: MovieGenre, country: MovieCountry) {
    // ... lógica de impresión
}
```
* **Parámetros:**
    * `title`: El nombre de la película (texto libre).
    * `genre`: Debe ser obligatoriamente uno de los valores del enum `MovieGenre`.
    * `country`: Debe ser obligatoriamente uno de los valores del enum `MovieCountry`.
* **Seguridad de Tipos:** Si intentamos pasar un género que no existe, TypeScript mostrará un error antes de ejecutar el código.

## 3. Listado de Géneros Disponibles

El código incluye un bloque que recorre el enum `MovieGenre` para mostrar todas las opciones disponibles en el sistema:

```typescript
for (const genre in MovieGenre) {
    console.log(genre);
}
```
Esto es útil para verificar qué categorías están registradas actualmente.

## 4. Ejecución y Ejemplos de Uso

Finalmente, se llama a la función `showMovieInfo` con datos reales para demostrar su funcionamiento:

* **Inception**: Ciencia Ficción, Estados Unidos.
* **Parasite**: Drama, Japón (Nota: en el ejemplo se usó Japón para ilustrar el enum, aunque la película es Corea del Sur).
* **El Laberinto del Fauno**: Terror, España.

Cada llamada imprime en la consola el formato estandarizado definido en la función.
