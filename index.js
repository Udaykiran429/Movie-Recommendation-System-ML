const fs = require("fs");
const Papa = require("papaparse");
const readline = require("readline");

// Load movies dataset
const file = fs.readFileSync("movies.csv", "utf8");

const parsed = Papa.parse(file, {
    header: true,
    skipEmptyLines: true
});

const movies = parsed.data;

console.log("Movies Loaded:", movies.length);

// Recommendation Function
function recommendMovie(movieName) {

    const selectedMovie = movies.find(movie =>
        movie.title.toLowerCase().includes(movieName.toLowerCase())
    );

    if (!selectedMovie) {
        console.log("\nMovie not found!");
        return;
    }

    console.log("\nSelected Movie:");
    console.log(selectedMovie.title);

    console.log("\nGenres:");
    console.log(selectedMovie.genres);

    const targetGenres =
        selectedMovie.genres.split("|");

    const recommendations = movies.filter(movie => {

        if (movie.movieId === selectedMovie.movieId)
            return false;

        const genres =
            movie.genres.split("|");

        const commonGenres =
            genres.filter(g =>
                targetGenres.includes(g)
            );

        return commonGenres.length >= 2;
    });

    console.log("\nRecommended Movies:");
    console.log("----------------------");

    recommendations
        .slice(0, 10)
        .forEach((movie, index) => {

            console.log(
                `${index + 1}. ${movie.title}`
            );

        });
}

// User Input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(
    "\nEnter Movie Name:\n\n> ",
    (movieName) => {

        recommendMovie(movieName);

        rl.close();
    }
);