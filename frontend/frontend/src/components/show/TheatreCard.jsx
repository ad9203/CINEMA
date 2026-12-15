
import { MapPin, Clock } from "lucide-react";

const TheatreCard = ({ theatre, onSelectShow }) => {
    return (
        <div className="bg-[#000814] border border-white/10 rounded-xl p-5">

            <div className="flex items-start gap-3">
                <MapPin className="text-red-500 mt-1" />

                <div>
                    <h2 className="text-lg font-semibold">
                        {theatre.theatreName}
                    </h2>

                    <p className="text-sm text-gray-400 mt-1">
                        {theatre.address}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                        {theatre.screenName} · {theatre.language}
                    </p>
                </div>
            </div>


            <div className="flex flex-wrap gap-3 mt-5">
                {theatre.showtimes.map((show) => (
                    <button
                        key={show.showId}
                        onClick={() => onSelectShow(show.showId)}
                        className="border border-green-500/50 text-green-400 hover:bg-green-500 hover:text-black px-4 py-2 rounded-lg transition"
                    >
                        <Clock size={14} className="inline mr-2" />

                        {new Date(show.startsAt).toLocaleTimeString(
                            "en-IN",
                            {
                                hour: "2-digit",
                                minute: "2-digit",
                                timeZone: "Asia/Kolkata"
                            }
                        )}
                    </button>
                ))}
            </div>


            <p className="text-sm text-gray-400 mt-4">
                Starting from ₹{theatre.minimumPrice}
            </p>

        </div>
    );
};

export default TheatreCard;
