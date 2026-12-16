
import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Lock, Eye, EyeOff } from "lucide-react";
import apiClient from "../services/apiClient";

const ResetPasswordPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("token");

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!token) {
            setError("Password reset token is missing.");
            return;
        }

        if (newPassword.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await apiClient.post("/auth/reset-password", {
                token,
                newPassword
            });

            setSuccess(response.data.message);

            setTimeout(() => {
                navigate("/login", { replace: true });
            }, 2000);

        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to reset password. The link may be invalid or expired."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b1020] p-8 shadow-xl">

                <div className="text-center mb-7">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-600/10">
                        <Lock className="text-red-500" size={28} />
                    </div>

                    <h1 className="text-2xl font-bold text-white">
                        Reset Password
                    </h1>

                    <p className="mt-2 text-gray-400">
                        Create a new password for your CINEMA account.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="mb-2 block text-sm text-gray-300">
                            New Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="Enter new password"
                                required
                                minLength={8}
                                className="w-full rounded-lg border border-white/10 bg-[#02040f] px-4 py-3 pr-12 text-white outline-none focus:border-red-500"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                            >
                                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-gray-300">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm new password"
                            required
                            minLength={8}
                            className="w-full rounded-lg border border-white/10 bg-[#02040f] px-4 py-3 text-white outline-none focus:border-red-500"
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-red-400">{error}</p>
                    )}

                    {success && (
                        <p className="text-sm text-green-400">{success}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading || !!success}
                        className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
                    >
                        {loading ? "Updating Password..." : "Reset Password"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-400">
                    Remember your password?{" "}
                    <Link to="/login" className="text-red-500 hover:text-red-400">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
