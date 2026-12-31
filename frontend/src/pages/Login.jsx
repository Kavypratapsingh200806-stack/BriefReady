
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Layers3,
  LockKeyhole,
  Mail,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.email.trim() || !form.password) {
      toast.error("Please enter your email and password.");
      return;
    }

    try {
      setSubmitting(true);

      await login({
        email: form.email.trim(),
        password: form.password,
      });

      toast.success("Welcome back!");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-white">

      {/* Left Side */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-[#17152b] p-12 text-white lg:flex">
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#635bff]/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />

        <Link to="/" className="relative flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#635bff]">
            <Layers3 size={21} />
          </div>
          <span className="font-display text-xl font-extrabold">
            BriefReady<span className="text-violet-400">.</span>
          </span>
        </Link>

        <div className="relative max-w-lg">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-violet-300">
            <Sparkles size={24} />
          </div>

          <h1 className="font-display text-5xl leading-tight font-bold">
            Great projects start with{" "}
            <span className="text-violet-400">clear thinking.</span>
          </h1>

          <p className="mt-6 text-base leading-8 text-neutral-300">
            Transform unclear ideas into structured requirements and
            professional project briefs.
          </p>
        </div>

        <p className="relative text-xs text-neutral-400">
          © 2026 BriefReady. All rights reserved.
        </p>
      </div>

      {/* Right Side */}
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-[420px]">

          <Link
            to="/"
            className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition hover:text-[#635bff]"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div className="mb-8">
            <p className="text-sm font-semibold text-[#635bff]">
              Welcome back
            </p>

            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-neutral-900">
              Log in to BriefReady
            </h2>

            <p className="mt-3 text-sm leading-6 text-neutral-500">
              Enter your account details to continue working on your projects.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">
                Email address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-neutral-200 px-4 transition focus-within:border-[#635bff] focus-within:ring-4 focus-within:ring-[#635bff]/10">
                <Mail size={18} className="text-neutral-400" />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-neutral-200 px-4 transition focus-within:border-[#635bff] focus-within:ring-4 focus-within:ring-[#635bff]/10">
                <LockKeyhole size={18} className="text-neutral-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-neutral-400 hover:text-neutral-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="primary-button w-full justify-center py-3.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Logging in..." : "Log in to your account"}
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-neutral-500">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-[#635bff] hover:underline"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
