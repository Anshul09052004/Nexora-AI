
import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import axios from "axios";
import { auth, googleProvider } from "../firebase.js";
import { useDispatch } from "react-redux";
import { setUserData } from "../Redux/userSlice.js";


export default function Example()
{
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const dispatch = useDispatch();

    const login = async (firebaseToken) =>
    {
        const result = await axios.post(
            "http://localhost:8000/api/v1/user/login",
            {
                firebaseToken
            },
            {
                withCredentials: true
            }
        );

        return result.data;
    };

    const handleGoogleSignIn = async () =>
    {
        try
        {
            setLoading(true);
            setError("");

            const result = await signInWithPopup(auth, googleProvider);

            const token = await result.user.getIdToken();

            const data = await login(token);
            dispatch(setUserData(data.user));
           

        }
        catch (error)
        {
            console.log("Login Error:", error);

            setError(
                error.response?.data?.message ||
                error.message ||
                "Something went wrong"
            );
        }
        finally
        {
            setLoading(false);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080D1C] px-5 py-10">

            {/* Background Effects */}
            <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]"></div>
            <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]"></div>

            {/* Login Card */}
            <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-[#11182A] shadow-2xl md:grid-cols-2">

                {/* Left Section */}
                <div className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-800 to-purple-900 p-12 md:flex">

                    <div className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
                            backgroundSize: "25px 25px"
                        }}
                    ></div>

                    <div className="relative z-10 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-xl font-bold text-white backdrop-blur">
                            N
                        </div>

                        <span className="text-xl font-bold tracking-wide text-white">
                            Nexora AI
                        </span>
                    </div>

                    <div className="relative z-10">
                        <div className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-blue-100 backdrop-blur">
                            ✨ Your AI Journey Starts Here
                        </div>

                        <h1 className="text-5xl font-bold leading-tight tracking-tight text-white">
                            Build.
                            <br />
                            Create.
                            <br />
                            <span className="text-blue-200">
                                Innovate.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-sm text-base leading-7 text-blue-100/80">
                            Welcome to Nexora AI. Experience a smarter
                            way to work, create and bring your ideas to life.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center justify-between text-xs text-blue-100/70">
                        <span>© 2026 Nexora AI</span>
                        <span>Secure Authentication</span>
                    </div>

                </div>

                {/* Right Section */}
                <div className="flex min-h-[620px] flex-col items-center justify-center px-7 py-12 sm:px-12">

                    {/* Mobile Logo */}
                    <div className="mb-12 flex items-center gap-3 md:hidden">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-xl font-bold text-white">
                            N
                        </div>

                        <span className="text-xl font-bold text-white">
                            Nexora AI
                        </span>
                    </div>

                    <div className="w-full max-w-sm">

                        {/* Icon */}
                        <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10">
                            <svg
                                className="h-8 w-8 text-blue-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5m5 5H3"
                                />
                            </svg>
                        </div>

                        <h2 className="text-3xl font-bold tracking-tight text-white">
                            Welcome back!
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-slate-400">
                            Sign in to your account and continue
                            where you left off.
                        </p>

                        {/* Login Form */}
                        <div className="mt-10">

                            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
                                Continue with
                            </p>

                            <button
                                onClick={handleGoogleSignIn}
                                disabled={loading}
                                type="button"
                                className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-[#1A2338] px-5 text-sm font-semibold text-white transition-all duration-300 hover:border-blue-500/60 hover:bg-[#222E48] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                                        Signing in...
                                    </>
                                ) : (
                                    <>
                                        <img
                                            className="h-5 w-5"
                                            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleLogo.svg"
                                            alt="Google"
                                        />

                                        Continue with Google

                                        <svg
                                            className="ml-auto h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M5 12h14m-7-7l7 7-7 7"
                                            />
                                        </svg>
                                    </>
                                )}
                            </button>

                            {error && (
                                <p className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                                    {error}
                                </p>
                            )}

                        </div>

                        {/* Divider */}
                        <div className="my-9 flex items-center gap-4">
                            <div className="h-px flex-1 bg-slate-700"></div>
                            <span className="text-xs text-slate-500">
                                SECURE LOGIN
                            </span>
                            <div className="h-px flex-1 bg-slate-700"></div>
                        </div>

                        {/* Security Info */}
                        <div className="flex items-start gap-3 rounded-xl border border-slate-700/70 bg-[#151F33] p-4">
                            <svg
                                className="mt-0.5 h-5 w-5 shrink-0 text-green-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 12l2 2 4-4m5-1a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>

                            <div>
                                <p className="text-sm font-semibold text-slate-200">
                                    Your security matters
                                </p>

                                <p className="mt-1 text-xs leading-5 text-slate-400">
                                    Authentication secured by Firebase
                                    and JWT token verification.
                                </p>
                            </div>
                        </div>

                        <p className="mt-10 text-center text-xs text-slate-500">
                            By continuing, you agree to our
                            <span className="mx-1 text-blue-400">
                                Terms of Service
                            </span>
                            and
                            <span className="ml-1 text-blue-400">
                                Privacy Policy.
                            </span>
                        </p>

                    </div>
                </div>
            </div>
        </div>
    );
}
