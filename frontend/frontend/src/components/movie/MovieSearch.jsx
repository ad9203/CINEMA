
import { Search, X } from "lucide-react";

const MovieSearch = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className="relative w-full max-w-md">

            <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search movies..."
                className="w-full bg-[#000814] border border-white/10 rounded-lg pl-11 pr-11 py-3 text-white outline-none focus:border-red-500 transition"
            />

            {searchTerm && (
                <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                    <X size={18} />
                </button>
            )}

        </div>
    );
};

export default MovieSearch;
