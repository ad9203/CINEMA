
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { resendVerificationEmail } from "../services/authService";
import { Film } from "lucide-react";

const LoginPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const [showResend, setShowResend] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const [resendMessage, setResendMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");
            setShowResend(false);
            setResendMessage("");

            await login(formData);

            navigate(location.state?.from?.pathname || "/", {
                replace: true
            });

        } catch (err) {
            console.error(err);

            const status = err.response?.status;
            const message =
                err.response?.data?.detail ||
                err.response?.data?.message ||
                err.response?.data?.title ||
                "";

            if (status === 403) {
                setError(
                    message || "Please verify your email before logging in."
                );
                setShowResend(true);
            } else {
                setError(
                    message || "Invalid email or password."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    const handleResendVerification = async () => {
        try {
            setResendLoading(true);
            setResendMessage("");
            setError("");

            const response = await resendVerificationEmail(
                formData.email.trim()
            );

            setResendMessage(
                response.message ||
                "If your account exists and is not verified, a verification email has been sent."
            );

        } catch (err) {
            console.error(err);

            setResendMessage(
                err.response?.data?.detail ||
                err.response?.data?.message ||
                "Unable to send verification email. Please try again later."
            );

        } finally {
            setResendLoading(false);
        }
    };

    return (
        <main className="min-h-[85vh] flex items-center justify-center px-6 py-12">

            <div className="w-full max-w-md bg-[#000814] border border-white/10 rounded-2xl p-8 shadow-2xl shadow-black/40">

                <div className="text-center mb-8">

                    <Film
                        size={40}
                        className="text-red-500 mx-auto mb-4"
                    />

                    <h1 className="text-3xl font-bold text-white">
                        Welcome Back
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Sign in to continue your movie experience.
                    </p>

                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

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
                            className="w-full bg-[#02040f] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-red-500 transition"
                        />
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="block text-sm text-gray-300">
                                Password
                            </label>

                            <Link
                                to="/forgot-password"
                                className="text-sm text-red-400 hover:text-red-300 transition font-medium"
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            required
                            className="w-full bg-[#02040f] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-red-500 transition"
                        />
                    </div>

                    {error && (
                        <p className="text-red-400 text-sm">
                            {error}
                        </p>
                    )}

                    {showResend && (
                        <div className="border border-yellow-500/30 bg-yellow-500/10 rounded-lg p-4 space-y-3">

                            <p className="text-yellow-300 text-sm">
                                Your email is not verified yet.
                                Please verify it before logging in.
                            </p>

                            <button
                                type="button"
                                onClick={handleResendVerification}
                                disabled={resendLoading || !formData.email.trim()}
                                className="w-full border border-yellow-500/50 text-yellow-300 hover:bg-yellow-500/10 disabled:opacity-50 py-2 rounded-lg font-semibold transition"
                            >
                                {resendLoading
                                    ? "Sending email..."
                                    : "Resend Verification Email"}
                            </button>

                            {resendMessage && (
                                <p className="text-green-400 text-sm">
                                    {resendMessage}
                                </p>
                            )}

                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-600 py-3 rounded-lg font-semibold text-white transition"
                    >
                        {loading ? "Signing in..." : "Login"}
                    </button>

                </form>

                <div className="border-t border-white/10 mt-7 pt-6">
                    <p className="text-center text-gray-400 text-sm">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="text-red-400 hover:text-red-300 font-semibold"
                        >
                            Register
                        </Link>
                    </p>
                </div>

            </div>

        </main>
    );
};

export default LoginPage;
