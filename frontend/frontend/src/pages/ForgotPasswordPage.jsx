
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, CheckCircle } from "lucide-react";
import apiClient from "../services/apiClient";

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");
            setSuccess(false);

            await apiClient.post("/auth/forgot-password", {
                email
            });

            setSuccess(true);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to process your request. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-[85vh] flex items-center justify-center px-6 py-12">

            <div className="w-full max-w-md bg-[#000814] border border-white/10 rounded-2xl p-8 shadow-2xl shadow-black/40">

                <div className="text-center mb-8">

                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-600/10">
                        {success ? (
                            <CheckCircle size={29} className="text-green-400" />
                        ) : (
                            <Mail size={29} className="text-red-500" />
                        )}
                    </div>

                    <h1 className="text-2xl font-bold text-white">
                        {success ? "Check Your Email" : "Forgot Password?"}
                    </h1>

                    <p className="text-gray-400 mt-3 leading-relaxed">
                        {success
                            ? "If an account exists with this email, a password reset link has been sent."
                            : "Enter your registered email address and we'll send you a link to reset your password."}
                    </p>

                </div>

                {!success && (
                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your registered email"
                                required
                                className="w-full bg-[#02040f] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-red-500 transition"
                            />
                        </div>

                        {error && (
                            <p className="text-sm text-red-400">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-600 py-3 rounded-lg font-semibold text-white transition"
                        >
                            {loading ? "Sending..." : "Send Reset Link"}
                        </button>

                    </form>
                )}

                <div className="mt-7 text-center">

                    <Link
                        to="/login"
                        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-red-400 transition"
                    >
                        <ArrowLeft size={16} />
                        Back to Login
                    </Link>

                </div>

            </div>

        </main>
    );
};

export default ForgotPasswordPage;
