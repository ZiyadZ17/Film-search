const filmID = '';

const textNode = document.querySelector('.js-text');
const btnNode = document.querySelector('.js-btn');
const notFoundNode = document.querySelector('.js-not-found');
const filmListNode = document.querySelector('.js-film-list');

btnNode.addEventListener('click', renderFilm);

function renderFilm() {
  const text = textNode.value.trim();
  console.log(text);
  if (text) {
    notFoundNode.style.display = 'none';
      fetch(`http://www.omdbapi.com/?s=${text}&apikey=b56cfb2b`)
      .then(response => response.json())
      .then(data => {
        console.log(data);
      if (data.Response === 'True') {
        filmListNode.innerHTML = data.Search.map(film =>
          `<a class="film js-film" href="film.html?id=${film.imdbID}">
            <img src="${film.Poster}" alt="film-img" class="film-img">
            <div>
                <h3>${film.Title}</h3>
                <p>${film.Year}</p>
                <p>${film.Type}</p>
            </div>
          </a>
        `).join('');
      }  else if (data.Response === 'False') {
        notFoundNode.style.display = 'block';
        filmListNode.innerHTML = '';
      }
    })
  } else if (text === '') {
    notFoundNode.style.display = 'block';
    filmListNode.innerHTML = '';
  }
}