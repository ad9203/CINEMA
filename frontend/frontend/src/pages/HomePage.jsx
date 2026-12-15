
import { useEffect, useState } from "react";
import { useCity } from "../context/CityContext";
import { getMovies } from "../services/movieService";
import MovieGrid from "../components/movie/MovieGrid";
import MovieSearch from "../components/movie/MovieSearch";

const HomePage = () => {
    const { selectedCity } = useCity();

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        if (!selectedCity) return;

        const fetchMovies = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getMovies(selectedCity);
                setMovies(data);
            } catch (err) {
                console.error(err);
                setError("Unable to load movies.");
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, [selectedCity]);

    const filteredMovies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );


    return (
        <main className="max-w-7xl mx-auto px-6 py-10">
            <h1 className="text-3xl font-bold">Now Showing</h1>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
            <MovieSearch
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                />
            </div>

            <p className="text-gray-400 mt-2 mb-8">
                Explore movies playing in {selectedCity}.
            </p>

            {loading && <p>Loading movies...</p>}
            {error && <p className="text-red-500">{error}</p>}

           {!loading && !error && filteredMovies.length === 0 && (
                <p className="text-gray-400">
                    {searchTerm
                        ? "No movies match your search."
                        : "No movies available in this city."}
                </p>
            )}

            {!loading && !error && filteredMovies.length > 0 && (
                <MovieGrid movies={filteredMovies} />
            )}
        </main>
    );
};

export default HomePage;
