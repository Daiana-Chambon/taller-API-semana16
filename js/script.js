const gallery = document.getElementById('gallery');
const apiKey = 'live_kHqkYiRwMQxr2BnoTsY1qo6AJFbiXGtCXGdkGz2BJZntMRSdbvjec65rURJRJ4Yr';

//peticion a la API de perros
fetch('https://api.thedogapi.com/v1/images/search?limit=20', {
  headers: {
    'x-api-key': apiKey
  }
})
  .then(response => response.json())
  .then(data => {
     data.forEach(dog => {
      //contenedor de cada img
      const container = document.createElement('div');
      container.className = 'photo-container';

      const img = document.createElement('img');
      img.src = dog.url;
      img.alt = 'Perro';

      container.appendChild(img);
      gallery.appendChild(container);
    });
  })
  .catch(error => console.error('Error al cargar las imágenes:', error));