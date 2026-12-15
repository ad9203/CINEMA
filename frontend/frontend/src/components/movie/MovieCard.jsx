
import { Star, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieCard = ({ movie }) => {

    const navigate = useNavigate();

    const posterUrl = movie.posterPath
        ? `${IMAGE_BASE_URL}${movie.posterPath}`
        : null;

    return (
        <div className="group bg-[#000814] rounded-xl overflow-hidden border border-white/10 hover:border-red-500/50 transition duration-300">

            {/* Movie Poster */}
            <div className="relative h-80 bg-[#212529] overflow-hidden">

                {posterUrl ? (
                    <img
                        src={posterUrl}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                        <span className="text-5xl font-bold">C.</span>
                    </div>
                )}

                {/* Rating */}
                <div className="absolute top-3 right-3 bg-black/80 px-3 py-1 rounded-full flex items-center gap-1">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-sm">
                        {movie.voteAverage ?? "N/A"}
                    </span>
                </div>
            </div>

            {/* Movie Details */}
            <div className="p-4">

                <h2 className="text-lg font-bold truncate">
                    {movie.title}
                </h2>

                <p className="text-sm text-gray-400 mt-1">
                    {movie.genres || "Genre unavailable"}
                </p>

                <div className="flex items-center justify-between mt-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                        <Clock size={15} />
                        <span>
                            {movie.durationMinutes
                                ? `${movie.durationMinutes} min`
                                : "Duration N/A"}
                        </span>
                    </div>

                    <span className="uppercase">
                        {movie.originalLanguage || "N/A"}
                    </span>
                </div>

                <button 
                    className="w-full mt-5 bg-red-600 hover:bg-red-700 py-2 rounded-lg font-semibold transition"
                    onClick={() => navigate(`/movies/${movie.id}`)}
                >
                    View Details
                </button>

            </div>
        </div>
    );
};

export default MovieCard;
