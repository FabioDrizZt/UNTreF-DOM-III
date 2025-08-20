//ETAPA 1 ✅
//Deberán modificar el HTML para hacer unos pequeños ajustes. Ahora necesitamos que las etiquetas de imágenes estén envueltas en etiquetas de link. Con la condición de que estas deben tener una clase para luego poder seleccionarlas desde nuestro JavaScript. Ejemplo: Así de sencillo, sin ningún atributo porque se lo agregaremos dinámicamente.

//ETAPA 2
// Sin sus correspondientes “href” nuestros links no van a funcionar, por lo que debemos identificar en nuestro script el momento en que agregamos los “src” a nuestras imágenes. Es ahí donde debemos aprovechar y también indicar los “href” de nuestras . Obviamente tenemos que haberlos captado con su selector previamente.
const datosImagenes = [
  'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/5.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/6.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/7.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/8.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/9.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/10.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/11.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/12.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/13.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/14.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/15.jpeg',
  'https://rickandmortyapi.com/api/character/avatar/16.jpeg',
]

/* const imagenes = document.querySelectorAll('.imagen')
imagenes.forEach((imagen, index) => {
  imagen.src = datosImagenes[index]
  imagen.alt = datosNombres[index]
}) */

// Concluida la primera parte de esta etapa, deberán hacer que los links abran las imágenes en una pestaña nueva. Para eso deberán recordar qué atributo es el que determina esta acción e implementarlo. Obviamente esto de manera dinámica, desde el archivo js, no debemos hacerlo en el html.

/* const enlaces = document.querySelectorAll('.enlace')
console.log(enlaces)
enlaces.forEach((enlace, index) => {
  enlace.href = datosImagenes[index]
  enlace.target = '_blank'
  // enlace.setAttribute('target', '_blank') 
  enlace.querySelector('.imagen').src = datosImagenes[index]
  enlace.querySelector('.imagen').alt = datosNombres[index]
}) */



// ETAPA 3.1 Crear todo con template literals

/* function crearTarjeta(url) {
  return `
  <div class="tarjeta">
    <a target = "_blank" class="enlace" href="${url}">
      <img src="${url}" alt="imagen generica de rick y morty" class="imagen">
    </a>
  </div>
  `
}

const contenedor = document.querySelector('.contenedor')
datosImagenes.forEach(url => {
  contenedor.innerHTML += crearTarjeta(url)
}) */
/* for (let index = 1; index < 100; index++) {
  contenedor.innerHTML += crearTarjeta(`https://rickandmortyapi.com/api/character/avatar/${index}.jpeg`)
} */

/* ETAPA 3.2 Crear todo con nodos

- Nodo padre: un contenedor de tipo div, aunque no es el padre directo. Este contiene divs que dan estilo a la tarjeta contenedora del link
- Nodo hijo repetitivo: a (dentro de un div)
- Explicación: crear todo el contenido del contenedor o del body inclusive y luego ubicar las fuentes con variables.
se puede inclusive crear una variable para cada uno de los atributos de las etiquetas para crear un DOM dinamico.
*/

function crearNodoTarjeta(url) {
  const tarjeta = document.createElement('div')
  tarjeta.classList.add('tarjeta')
  const enlace = document.createElement('a')
  enlace.target = '_blank'
  enlace.classList.add('enlace')
  enlace.href = url
  const imagen = document.createElement('img')
  imagen.src = url
  imagen.alt = 'imagen generica de rick y morty'
  imagen.classList.add('imagen')
  enlace.appendChild(imagen)
  tarjeta.appendChild(enlace)
  return tarjeta
}

const contenedor = document.querySelector('.contenedor')
datosImagenes.forEach(url => {
  contenedor.appendChild(crearNodoTarjeta(url))
})