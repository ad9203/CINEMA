
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import apiClient from "../services/apiClient";

const VerifyEmailPage = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");

    const [status, setStatus] = useState("loading");
    const [message, setMessage] = useState("Verifying your email...");

    // Prevent the same token from being submitted twice.
    const verificationStarted = useRef(null);

    useEffect(() => {
        if (!token) {
            setStatus("error");
            setMessage("Verification token is missing.");
            return;
        }

        // StrictMode may run this effect twice in development.
        if (verificationStarted.current === token) {
            return;
        }

        verificationStarted.current = token;

        const verifyEmail = async () => {
            try {
                const response = await apiClient.get(
                    "/auth/verify-email",
                    { params: { token } }
                );

                setStatus("success");
                setMessage(response.data.message);
            } catch (error) {
                setStatus("error");
                setMessage(
                    error.response?.data?.detail ||
                    "This verification link is invalid or has expired."
                );
            }
        };

        verifyEmail();
    }, [token]);

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b1020] p-8 text-center shadow-xl">

                {status === "loading" && (
                    <div className="mb-5 text-4xl animate-pulse">✉️</div>
                )}

                {status === "success" && (
                    <div className="mb-5 text-4xl">✓</div>
                )}

                {status === "error" && (
                    <div className="mb-5 text-4xl">!</div>
                )}

                <h1 className="text-2xl font-bold mb-3">
                    {status === "loading" && "Verifying Email"}
                    {status === "success" && "Email Verified!"}
                    {status === "error" && "Verification Failed"}
                </h1>

                <p className="text-gray-400 mb-7">{message}</p>

                {status === "success" && (
                    <Link
                        to="/login"
                        className="inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700 transition"
                    >
                        Continue to Login
                    </Link>
                )}

                {status === "error" && (
                    <Link
                        to="/login"
                        className="inline-block rounded-lg bg-white/10 px-6 py-3 font-semibold text-white hover:bg-white/20 transition"
                    >
                        Back to Login
                    </Link>
                )}
            </div>
        </div>
    );
};

export default VerifyEmailPage;
