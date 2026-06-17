const movies = [

{
name:"Avengers Endgame",
genre:"Action",
language:"English"
},

{
name:"KGF",
genre:"Action",
language:"Hindi"
},

{
name:"Dangal",
genre:"Drama",
language:"Hindi"
},

{
name:"Interstellar",
genre:"Sci-Fi",
language:"English"
},

{
name:"Master",
genre:"Action",
language:"Tamil"
},

{
name:"3 Idiots",
genre:"Comedy",
language:"Hindi"
},

{
name:"Jailer",
genre:"Action",
language:"Tamil"
},

{
name:"The Martian",
genre:"Sci-Fi",
language:"English"
}

];

const movieList =
document.getElementById("movieList");

const count =
document.getElementById("count");

renderMovies(movies);

document
.querySelectorAll(
".genre,.language"
)
.forEach(input => {

input.addEventListener(
"change",
applyFilters
);

});

document
.getElementById("sort")
.addEventListener(
"change",
applyFilters
);

function applyFilters()
{

const selectedGenres =
[...document.querySelectorAll(
".genre:checked"
)]
.map(x => x.value);

const selectedLanguages =
[...document.querySelectorAll(
".language:checked"
)]
.map(x => x.value);

let filtered =
movies.filter(movie => {

const genreMatch =
selectedGenres.length === 0
||
selectedGenres.includes(
movie.genre
);

const languageMatch =
selectedLanguages.length === 0
||
selectedLanguages.includes(
movie.language
);

return (
genreMatch &&
languageMatch
);

});

const sortValue =
document
.getElementById("sort")
.value;

if(sortValue === "az")
{
filtered.sort(
(a,b)=>
a.name.localeCompare(
b.name
)
);
}
else
{
filtered.sort(
(a,b)=>
b.name.localeCompare(
a.name
)
);
}

renderMovies(filtered);

}

function renderMovies(data)
{

movieList.innerHTML = "";

count.innerHTML =
"Movies Found: " +
data.length;

data.forEach(movie => {

movieList.innerHTML += `

<div class="movie">

<h3>${movie.name}</h3>

<p>
Genre:
${movie.genre}
</p>

<p>
Language:
${movie.language}
</p>

</div>

`;

});

}