
import { MapPin, UserRound, LogOut, Clapperboard } from "lucide-react";
import { Link, useNavigate, NavLink } from "react-router-dom";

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

    const navLinkClass = ({ isActive }) =>
        `transition-colors duration-200 ${
            isActive
                ? "text-red-500"
                : "text-gray-300 hover:text-red-400"
        }`;

    return (
        <nav className="sticky top-0 z-50 w-full bg-[#000814]/85 backdrop-blur-xs border-b border-white/10 shadow-lg shadow-black/20">

            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center gap-2 text-2xl font-extrabold tracking-wide text-white"
                >
                    <Clapperboard className="text-red-500" size={27} />
                    CINEMA<span className="text-red-500">.</span>
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-9 text-sm font-medium">

                    <NavLink to="/" className={navLinkClass}>
                        Home
                    </NavLink>

                    <NavLink to="/" className={navLinkClass}>
                        Movies
                    </NavLink>

                    {isAuthenticated && (
                        <NavLink
                            to="/my-bookings"
                            className={navLinkClass}
                        >
                            My Bookings
                        </NavLink>
                    )}

                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4 md:gap-6">

                    {/* City Selector */}
                    <div className="flex items-center gap-2 text-gray-300 bg-white/5 border border-white/10 rounded-lg px-3 py-2">

                        <MapPin size={17} className="text-red-400" />

                        <select
                            value={selectedCity}
                            onChange={(e) => setSelectedCity(e.target.value)}
                            disabled={loading || cities.length === 0}
                            className="max-w-[110px] bg-transparent text-sm text-white outline-none cursor-pointer"
                        >
                            {loading && <option className="bg-[#000814]">Loading cities...</option>}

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

                    {/* Authentication */}
                    {isAuthenticated ? (
                        <div className="flex items-center gap-4">

                            <span className="hidden lg:block text-sm text-gray-300">
                                Hi, {user?.fullName}
                            </span>

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-3 md:px-4 py-2 rounded-lg text-sm font-semibold text-white transition duration-200"
                            >
                                <LogOut size={17} />
                                <span className="hidden sm:inline">Logout</span>
                            </button>

                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-semibold text-white transition duration-200 shadow-lg shadow-red-600/20"
                        >
                            <UserRound size={17} />
                            Login
                        </Link>
                    )}

                </div>
            </div>
        </nav>
    );
};

export default Navbar;
