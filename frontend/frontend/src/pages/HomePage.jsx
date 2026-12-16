
import { useEffect, useState } from "react";
import { Search, Film, Clapperboard, Sparkles } from "lucide-react";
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
        <main className="min-h-screen bg-[#02040f]">

            {/* Hero Section */}
            <section className="relative overflow-hidden border-b border-white/5">

                <div className="absolute inset-0 bg-gradient-to-r from-red-950/30 via-[#02040f] to-[#02040f]" />

                <div className="absolute -top-32 -left-20 h-96 w-96 rounded-full bg-red-600/10 blur-[120px]" />

                <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">

                    <div className="max-w-3xl">

                        <div className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-400 mb-7">
                            <Sparkles size={16} />
                            Your movie experience starts here
                        </div>

                        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                            Every Movie.
                            <br />
                            Every Moment.
                            <br />
                            <span className="text-red-500">
                                One CINEMA.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-gray-400 text-base md:text-lg leading-relaxed">
                            Discover the latest movies, explore showtimes
                            and book your favourite seats for an
                            unforgettable cinematic experience.
                        </p>

                        <div className="flex items-center gap-3 mt-8 text-gray-300">
                            <Film className="text-red-500" size={20} />
                            <span className="text-sm">
                                Now exploring movies in
                                <span className="text-white font-semibold ml-1">
                                    {selectedCity || "your city"}
                                </span>
                            </span>
                        </div>

                    </div>
                </div>
            </section>

            {/* Movie Listing */}
            <section className="max-w-7xl mx-auto px-6 py-14">

                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9">

                    <div>
                        <div className="flex items-center gap-2 text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">
                            <Clapperboard size={17} />
                            Discover
                        </div>

                        <h2 className="text-3xl md:text-4xl font-bold text-white">
                            Now Showing
                        </h2>

                        <p className="text-gray-400 mt-3">
                            Explore movies playing in {selectedCity}.
                        </p>
                    </div>

                    <div className="w-full md:max-w-sm">
                        <MovieSearch
                            searchTerm={searchTerm}
                            setSearchTerm={setSearchTerm}
                        />
                    </div>

                </div>

                {loading && (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="h-10 w-10 rounded-full border-4 border-white/10 border-t-red-500 animate-spin" />
                        <p className="text-gray-400 mt-4">
                            Discovering movies...
                        </p>
                    </div>
                )}

                {error && (
                    <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5 text-center">
                        <p className="text-red-400">{error}</p>
                    </div>
                )}

                {!loading && !error && filteredMovies.length === 0 && (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] py-16 text-center">
                        <Search size={35} className="mx-auto text-gray-600 mb-4" />

                        <h3 className="text-xl font-semibold text-white">
                            {searchTerm ? "No movies found" : "No movies available"}
                        </h3>

                        <p className="text-gray-400 mt-2">
                            {searchTerm
                                ? "Try searching with a different movie title."
                                : "There are currently no movies available in this city."}
                        </p>
                    </div>
                )}

                {!loading && !error && filteredMovies.length > 0 && (
                    <>
                        <div className="mb-5 text-sm text-gray-500">
                            Showing {filteredMovies.length} movies
                        </div>

                        <MovieGrid movies={filteredMovies} />
                    </>
                )}

            </section>
        </main>
    );
};

export default HomePage;
