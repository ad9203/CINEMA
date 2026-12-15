
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieById } from "../services/movieService";
import { Star, Clock, ArrowLeft, Play, CalendarDays } from "lucide-react";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";

const MovieDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getMovieById(id);
                setMovie(data);
            } catch (err) {
                console.error(err);
                setError("Unable to load movie details.");
            } finally {
                setLoading(false);
            }
        };

        fetchMovie();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center text-gray-400">
                Loading movie details...
            </div>
        );
    }

    if (error || !movie) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
                <p className="text-red-500">
                    {error || "Movie not found."}
                </p>
                <button
                    onClick={() => navigate("/")}
                    className="text-gray-300 hover:text-white"
                >
                    Back to Movies
                </button>
            </div>
        );
    }

    const backdropUrl = movie.backdropPath
        ? `${IMAGE_BASE_URL}original${movie.backdropPath}`
        : null;

    const posterUrl = movie.posterPath
        ? `${IMAGE_BASE_URL}w500${movie.posterPath}`
        : null;

    return (
        <div className="min-h-screen bg-[#02040f] text-white">

            {/* Backdrop section */}
            <div className="relative min-h-[480px]">

                {backdropUrl && (
                    <img
                        src={backdropUrl}
                        alt={movie.title}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                )}

                <div className="absolute inset-0 bg-gradient-to-r from-[#02040f] via-[#02040f]/85 to-[#02040f]/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02040f] via-transparent to-[#02040f]/40" />

                <div className="relative max-w-7xl mx-auto px-6 py-8">

                    <button
                        onClick={() => navigate("/")}
                        className="flex items-center gap-2 text-gray-300 hover:text-white transition mb-12"
                    >
                        <ArrowLeft size={18} />
                        Back to Movies
                    </button>

                    <div className="flex flex-col md:flex-row gap-10 items-center md:items-end">

                        {/* Movie poster */}
                        <div className="w-56 shrink-0">
                            {posterUrl ? (
                                <img
                                    src={posterUrl}
                                    alt={movie.title}
                                    className="w-full rounded-xl shadow-2xl shadow-black/60"
                                />
                            ) : (
                                <div className="aspect-[2/3] rounded-xl bg-[#000814] flex items-center justify-center text-gray-500">
                                    Poster unavailable
                                </div>
                            )}
                        </div>

                        {/* Movie information */}
                        <div className="max-w-2xl pb-4">

                            <p className="text-red-500 uppercase tracking-[0.25em] text-sm font-semibold mb-3">
                                Now Showing
                            </p>

                            <h1 className="text-4xl md:text-6xl font-bold mb-6">
                                {movie.title}
                            </h1>

                            <div className="flex flex-wrap gap-5 text-gray-300 mb-6">

                                <span className="flex items-center gap-2">
                                    <Star size={18} className="text-yellow-400" />
                                    {movie.voteAverage != null
                                        ? Number(movie.voteAverage).toFixed(1)
                                        : "N/A"}
                                </span>

                                <span className="flex items-center gap-2">
                                    <Clock size={18} />
                                    {movie.durationMinutes
                                        ? `${movie.durationMinutes} min`
                                        : "Duration unavailable"}
                                </span>

                                <span className="flex items-center gap-2">
                                    <CalendarDays size={18} />
                                    {movie.releaseDate
                                        ? String(movie.releaseDate).slice(0, 10)
                                        : "Release date unavailable"}
                                </span>

                            </div>

                            <p className="text-gray-400 mb-3">
                                {movie.genres || "Genre unavailable"}
                            </p>

                            <p className="text-gray-300 leading-7">
                                {movie.overview || "No movie description available."}
                            </p>

                            <button
                                onClick={() => navigate(`/movies/${id}/shows`)}
                                className="mt-8 flex items-center gap-3 bg-red-600 hover:bg-red-700 px-7 py-3.5 rounded-lg font-semibold transition shadow-lg shadow-red-600/20"
                            >
                                <Play size={18} fill="currentColor" />
                                Book Tickets
                            </button>

                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default MovieDetailsPage;
