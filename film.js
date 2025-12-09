const filmNode = document.getElementsByTagName('body');
const filmTitleNode = document.getElementsByTagName('title');

const params = new URLSearchParams(window.location.search);
const filmId = params.get('id');

fetch(`http://www.omdbapi.com/?i=${filmId}&apikey=b56cfb2b`)
    .then(response => response.json())
    .then(data => {
    filmTitleNode[0].innerHTML = data.Title;
    filmNode[0].innerHTML = `
        <div class="container">

            <a class="back" href="index.html">Поиск</a>

            <div class="film">
        
                <img src="${data.Poster}" alt="film-img" class="film-img">

                <div class="film-description">
                    <h3>${data.Title}</h3>
                    <p>Year: ${data.Year}</p>
                    <p>Film rank: ${data.imdbRating}</p>
                    <p>Film release date: ${data.Released}</p>
                    <p>Film duration: ${data.Runtime}</p>
                    <p>Film genre: ${data.Genre}</p>
                    <p>Film director: ${data.Director}</p>
                </div>

            </div>

            <div class="film-plot">${data.Plot}</div>

        </div>
    `;
});