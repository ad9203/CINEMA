
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Film, Mail, CheckCircle } from "lucide-react";

const RegisterPage = () => {
    const { register } = useAuth();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [successEmail, setSuccessEmail] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await register(formData);

            // Registration is complete, but the user is not logged in.
            setSuccessEmail(response.email || formData.email);

        } catch (err) {
            console.error("Registration error:", err);

            setError(
                err.response?.data?.detail ||
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // Email verification confirmation screen
    if (successEmail) {
        return (
            <main className="min-h-[85vh] flex items-center justify-center px-6 py-12">

                <div className="w-full max-w-md bg-[#000814] border border-white/10 rounded-2xl p-8 shadow-xl text-center">

                    <Mail
                        size={48}
                        className="text-red-500 mx-auto mb-5"
                    />

                    <CheckCircle
                        size={32}
                        className="text-green-500 mx-auto mb-4"
                    />

                    <h1 className="text-2xl font-bold">
                        Verify Your Email
                    </h1>

                    <p className="text-gray-400 mt-4">
                        Your CINEMA account has been created successfully.
                    </p>

                    <p className="text-gray-300 mt-4">
                        We've sent a verification link to:
                    </p>

                    <p className="text-red-400 font-semibold mt-2 break-all">
                        {successEmail}
                    </p>

                    <p className="text-gray-400 text-sm mt-5">
                        Please check your inbox and click the verification
                        link to activate your account. The link expires
                        in 30 minutes.
                    </p>

                    <Link
                        to="/login"
                        className="inline-block w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold transition mt-7"
                    >
                        Go to Login
                    </Link>

                    <p className="text-gray-500 text-xs mt-4">
                        Already verified? You can now log in.
                    </p>

                </div>

            </main>
        );
    }

    return (
        <main className="min-h-[85vh] flex items-center justify-center px-6 py-12">

            <div className="w-full max-w-md bg-[#000814] border border-white/10 rounded-2xl p-8 shadow-xl">

                <div className="text-center mb-8">

                    <Film
                        size={40}
                        className="text-red-500 mx-auto mb-4"
                    />

                    <h1 className="text-3xl font-bold">
                        Create Account
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Join CINEMA and book your favourite movies.
                    </p>

                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm text-gray-300 mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                            className="w-full bg-[#02040f] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-300 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full bg-[#02040f] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-300 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Minimum 8 characters"
                            minLength={8}
                            required
                            className="w-full bg-[#02040f] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-red-500"
                        />
                    </div>

                    {error && (
                        <p className="text-red-400 text-sm">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-600 py-3 rounded-lg font-semibold transition"
                    >
                        {loading ? "Creating Account..." : "Register"}
                    </button>

                </form>

                <p className="text-center text-gray-400 mt-7 text-sm">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-red-400 hover:text-red-300 font-semibold"
                    >
                        Login
                    </Link>
                </p>

            </div>

        </main>
    );
};

export default RegisterPage;
