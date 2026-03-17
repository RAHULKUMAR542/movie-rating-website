const movieList = document.getElementById("movie-list");
const searchInput = document.getElementById("search");

let movies = [];
let originalMovies = [];


document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
});


window.toggleTheme = function() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
};

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    const themeToggleBtn = document.getElementById("theme-toggle");
    if (theme === 'light') {
        themeToggleBtn.innerHTML = '☀️ Light Mode';
    } else {
        themeToggleBtn.innerHTML = '🌙 Dark Mode';
    }
}


fetch("./movies.json")
    .then(res => res.json())
    .then(data => {
        movies = data.map(m => ({
            ...m,
            userRatings: []
        }));
        originalMovies = [...movies];
        
    
        const savedMovies = JSON.parse(localStorage.getItem('addedMovies') || '[]');
        movies = [...movies, ...savedMovies];
        originalMovies = [...movies];
        
        renderMovies(movies);
    });


searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = movies.filter(m =>
        m.title.toLowerCase().includes(value)
    );

    renderMovies(filtered);
});


function renderMovies(list) {
    movieList.innerHTML = "";

    list.forEach((movie, index) => {
        const div = document.createElement("div");
        div.className = "movie";

        const avgRating = getAverage(movie.userRatings);

        div.innerHTML = `
            <img src="${movie.poster}" 
            onerror="this.src='https://via.placeholder.com/250x300?text=No+Image'">

            <h3>${movie.title}</h3>
            <p>${movie.year}</p>

            <p>⭐ Avg: ${avgRating}</p>

            <div class="stars">
                ${createStars(index)}
            </div>
        `;

        movieList.appendChild(div);
    });
}


function createStars(movieIndex) {
    let starsHTML = "";

    for (let i = 1; i <= 5; i++) {
        starsHTML += `<span class="star" onclick="rateMovie(${movieIndex}, ${i})">★</span>`;
    }

    return starsHTML;
}


window.rateMovie = function(index, rating) {
    movies[index].userRatings.push(rating);
    renderMovies(movies);
};


function getAverage(arr) {
    if (arr.length === 0) return "0";
    const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
    return avg.toFixed(1);
}


window.sortMovies = function(criteria) {
    let sorted = [...movies];

    switch(criteria) {
        case 'title':
            sorted.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'year':
            sorted.sort((a, b) => b.year - a.year); 
            break;
        case 'rating':
            sorted.sort((a, b) => {
                const avgA = parseFloat(getAverage(a.userRatings));
                const avgB = parseFloat(getAverage(b.userRatings));
                return avgB - avgA; 
            });
            break;
    }

    movies = sorted;
    renderMovies(movies);
};


window.resetSort = function() {
    movies = [...originalMovies];
    renderMovies(movies);
};


window.showAddMovieForm = function() {
    document.getElementById('add-movie-form').style.display = 'block';
};


window.hideAddMovieForm = function() {
    document.getElementById('add-movie-form').style.display = 'none';
    
    document.getElementById('movie-title').value = '';
    document.getElementById('movie-year').value = '';
    document.getElementById('movie-poster').value = '';
};


window.addMovie = function() {
    const title = document.getElementById('movie-title').value.trim();
    const year = parseInt(document.getElementById('movie-year').value);
    const poster = document.getElementById('movie-poster').value.trim();
    
    if (!title || !year || !poster) {
        alert('Please fill in all fields');
        return;
    }
    
    const newMovie = {
        title,
        year,
        poster,
        userRatings: []
    };
    
    movies.push(newMovie);
    originalMovies.push(newMovie);
    
   
    const addedMovies = JSON.parse(localStorage.getItem('addedMovies') || '[]');
    addedMovies.push(newMovie);
    localStorage.setItem('addedMovies', JSON.stringify(addedMovies));
    
    renderMovies(movies);
    hideAddMovieForm();
};