
import { MapPin, UserRound, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useCity } from "../../context/CityContext";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
    const { cities, selectedCity, setSelectedCity, loading } = useCity();

    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <nav className="w-full bg-[#000814] border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link to="/" className="text-2xl font-bold tracking-wide">
                    CINEMA<span className="text-red-500">.</span>
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-8 text-gray-300">

                    <Link to="/" className="hover:text-red-500 transition">
                        Home
                    </Link>

                    <Link to="/" className="hover:text-red-500 transition">
                        Movies
                    </Link>

                    {isAuthenticated && (
                        <Link
                            to="/my-bookings"
                            className="hover:text-red-500 transition"
                        >
                            My Bookings
                        </Link>
                    )}

                </div>

                {/* Right Section */}
                <div className="flex items-center gap-5">

                    {/* City Selector */}
                    <div className="flex items-center gap-2 text-gray-300">
                        <MapPin size={18} />

                        <select
                            value={selectedCity}
                            onChange={(e) => setSelectedCity(e.target.value)}
                            disabled={loading || cities.length === 0}
                            className="bg-transparent outline-none cursor-pointer"
                        >
                            {loading && <option>Loading cities...</option>}

                            {!loading && cities.map((city) => (
                                <option
                                    key={city}
                                    value={city}
                                    className="bg-[#000814]"
                                >
                                    {city}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Authentication Section */}
                    {isAuthenticated ? (
                        <div className="flex items-center gap-4">

                            <span className="hidden sm:block text-gray-300">
                                Hi, {user?.fullName}
                            </span>

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
                            >
                                <LogOut size={18} />
                                <span>Logout</span>
                            </button>

                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
                        >
                            <UserRound size={18} />
                            <span>Login</span>
                        </Link>
                    )}

                </div>
            </div>
        </nav>
    );
};

export default Navbar;
