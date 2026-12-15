
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, CalendarDays, Clapperboard, ArrowLeft } from "lucide-react";

import { useCity } from "../context/CityContext";
import { getShows } from "../services/showService";
import TheatreCard from "../components/show/TheatreCard";

const getTodayDate = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const ShowSelectionPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { selectedCity } = useCity();

    const [date, setDate] = useState(getTodayDate());
    const [shows, setShows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!selectedCity) return;

        const fetchShows = async () => {
            try {
                setLoading(true);
                setError("");
                setShows([]);

                const data = await getShows(id, selectedCity, date);
                setShows(data);
            } catch (err) {
                console.error(err);
                setError("Unable to load showtimes. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchShows();
    }, [id, selectedCity, date]);

    const groupedShows = Object.values(
        shows.reduce((groups, show) => {
            const key = `${show.theatreName}-${show.screenName}-${show.language}`;

            if (!groups[key]) {
                groups[key] = {
                    ...show,
                    showtimes: []
                };
            }

            groups[key].showtimes.push(show);

            return groups;
        }, {})
    );

    return (
        <main className="min-h-screen max-w-7xl mx-auto px-6 py-10 text-white">
            <button
                onClick={() => navigate(`/movies/${id}`)}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-8"
            >
                <ArrowLeft size={18} />
                Back to Movie Details
            </button>
            {/* Page heading */}
            <div className="mb-10">
                <div className="flex items-center gap-3 mb-3">
                    <Clapperboard className="text-red-500" size={28} />
                    <h1 className="text-3xl font-bold">
                        Select Showtime
                    </h1>
                </div>

                <p className="text-gray-400">
                    Choose your preferred theatre and showtime.
                </p>

                <div className="flex items-center gap-2 mt-3 text-gray-300">
                    <MapPin size={17} className="text-red-500" />
                    <span>{selectedCity || "Select a city"}</span>
                </div>
            </div>

            {/* Date selection */}
            <div className="bg-[#000814] border border-white/10 rounded-xl p-5 mb-8 max-w-sm">

                <label className="flex items-center gap-2 text-gray-300 mb-3 font-medium">
                    <CalendarDays size={18} className="text-red-500" />
                    Select Date
                </label>

                <input
                    type="date"
                    value={date}
                    min={getTodayDate()}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#02040f] border border-white/20 rounded-lg px-4 py-3 text-white outline-none focus:border-red-500 transition"
                />

            </div>

            {/* Show count */}
            {!loading && !error && shows.length > 0 && (
                <p className="text-gray-400 mb-5">
                    {shows.length} showtime{shows.length !== 1 ? "s" : ""} available
                </p>
            )}

            {/* Loading */}
            {loading && (
                <div className="flex items-center gap-3 text-gray-400 py-10">
                    <div className="w-5 h-5 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                    Loading showtimes...
                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 text-red-400">
                    {error}
                    <button
                        onClick={() => setDate((current) => current)}
                        className="block mt-3 text-white underline"
                    >
                        Select another date to retry
                    </button>
                </div>
            )}

            {/* No shows */}
            {!loading && !error && shows.length === 0 && (
                <div className="bg-[#000814] border border-white/10 rounded-xl p-10 text-center">
                    <CalendarDays
                        size={40}
                        className="mx-auto text-gray-600 mb-4"
                    />

                    <h2 className="text-xl font-semibold mb-2">
                        No Shows Available
                    </h2>

                    <p className="text-gray-400">
                        No shows are available for {selectedCity} on this date.
                        Try selecting another date.
                    </p>
                </div>
            )}

            {/* Theatre cards */}
            {!loading && !error && (
                <div className="space-y-5">
                    {groupedShows.map((theatre) => (
                        <TheatreCard
                            key={`${theatre.theatreName}-${theatre.screenName}-${theatre.language}`}
                            theatre={theatre}
                            onSelectShow={(showId) =>
                                navigate(`/shows/${showId}/seats`, {
                                    state: {
                                        movieId: id,
                                        date: date
                                    }
                                })
                            }
                        />
                    ))}
                </div>
            )}

        </main>
    );
};

export default ShowSelectionPage;
