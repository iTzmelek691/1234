// Static movie data array
const movies = [
    {
      title: "Inception",
      year: 2010,
      poster: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg"
    },
    {
      title: "The Matrix",
      year: 1999,
      poster: "https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg"
    },
    {
      title: "Interstellar",
      year: 2014,
      poster: "https://m.media-amazon.com/images/I/71nR1df2YUL._AC_SY679_.jpg"
    },
    {
      title: "Parasite",
      year: 2019,
      poster: "https://m.media-amazon.com/images/I/91Su5U8iDUL._AC_SY679_.jpg"
    },
    {
      title: "The Dark Knight",
      year: 2008,
      poster: "https://m.media-amazon.com/images/I/51EbJjlLf4L._AC_.jpg"
    }
  ];
  
  const gallery = document.getElementById('movie-gallery');
  
  function displayMovies(movies) {
    gallery.innerHTML = ''; // Clear existing
  
    movies.forEach(movie => {
      const card = document.createElement('div');
      card.classList.add('card');
  
      card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title} Poster" />
        <div class="card-content">
          <h2>${movie.title}</h2>
          <p>Year: ${movie.year}</p>
        </div>
      `;
  
      gallery.appendChild(card);
    });
  }
  
  // Initialize app
  displayMovies(movies);
  