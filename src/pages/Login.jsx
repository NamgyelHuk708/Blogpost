import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [signedUp, setSignedUp] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate("/");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name } },
        });
        if (error) throw error;
        setSignedUp(true);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (signedUp) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0f] px-margin-mobile">
        <div className="w-full max-w-md bg-surface-elevated border border-border-subtle rounded-xl p-8 flex flex-col items-center gap-6 text-center">
          <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-[28px]">mark_email_unread</span>
          </div>
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface mb-2">Check your inbox</h2>
            <p className="font-body-md text-body-md text-text-muted text-sm">
              We sent a confirmation link to <span className="text-on-surface font-bold">{email}</span>.
              Click it to activate your account, then come back and sign in.
            </p>
          </div>
          <button
            onClick={() => { setSignedUp(false); setMode("login"); }}
            className="font-label-caps text-label-caps text-primary hover:underline"
          >
            Back to Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0f] px-margin-mobile">
      <Link
        to="/"
        className="font-display-lg text-display-lg tracking-tighter text-on-surface !text-2xl font-['Inter'] mb-12"
      >
        Namgyel&apos;s Blog
      </Link>

      <div className="w-full max-w-md bg-surface-elevated border border-border-subtle rounded-xl p-8 glow-active">
        {/* Tabs */}
        <div className="flex rounded-lg overflow-hidden border border-border-subtle mb-8">
          {["login", "signup"].map((tab) => (
            <button
              key={tab}
              onClick={() => { setMode(tab); setError(null); }}
              className={`flex-1 font-label-caps text-label-caps py-2.5 transition-colors duration-150 capitalize ${
                mode === tab
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-transparent text-text-muted hover:text-on-surface"
              }`}
            >
              {tab === "login" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-5 px-4 py-3 rounded bg-error-container/30 border border-error/30">
            <p className="font-body-md text-body-md text-error text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {mode === "signup" && (
            <div className="flex flex-col gap-1.5">
              <label className="font-label-caps text-label-caps text-text-muted">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Namgyel Wangchuk"
                required
                className="bg-background border border-border-subtle rounded px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="font-label-caps text-label-caps text-text-muted">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="bg-background border border-border-subtle rounded px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-label-caps text-label-caps text-text-muted">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="bg-background border border-border-subtle rounded px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 bg-primary-container text-on-primary-container font-label-caps text-label-caps px-6 py-3 rounded hover:bg-inverse-primary transition-colors duration-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <p className="font-body-md text-body-md text-text-muted text-center mt-6 text-sm">
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(null); }}
            className="text-primary hover:underline"
          >
            {mode === "login" ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}
