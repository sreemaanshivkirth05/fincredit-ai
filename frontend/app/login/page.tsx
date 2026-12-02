"use client";

import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { AuthStage } from "@/components/auth-stage";
import { loginUser } from "@/lib/api";

export default function LoginPage() {
  return <Suspense fallback={<main className="fc-auth-page"><div className="fc-auth-loading"><Loader2 className="animate-spin" /> Opening your workspace…</div></main>}><LoginContent /></Suspense>;
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedPath = searchParams.get("next") || "/dashboard";
  const nextPath = requestedPath.startsWith("/") && !requestedPath.startsWith("//") ? requestedPath : "/dashboard";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      await loginUser({ email, password });
      router.replace(nextPath);
    } catch {
      setError("We couldn't sign you in. Check your details and try again.");
    } finally {
      setLoading(false);
    }
  }
  return <AuthStage kind="login">
    <div className="fc-auth-step">01 <span /> YOUR WORKSPACE</div>
    <h2>Welcome <em>back.</em></h2>
    <p className="fc-auth-subtitle">Pick up where your research left off.</p>
    <form onSubmit={handleLogin} className="fc-auth-form">
      <div className="fc-field"><input id="login-email" data-testid="login-email" value={email} onChange={e => setEmail(e.target.value)} type="email" autoComplete="email" placeholder=" " required /><label htmlFor="login-email">Email address</label></div>
      <div className="fc-field"><input id="login-password" data-testid="login-password" value={password} onChange={e => setPassword(e.target.value)} type={visible ? "text" : "password"} autoComplete="current-password" placeholder=" " required /><label htmlFor="login-password">Password</label><button type="button" className="fc-password-toggle" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
      {error && <p role="alert" className="fc-auth-error">{error}</p>}
      <button type="submit" data-testid="login-submit" className="fc-auth-submit" disabled={loading}>{loading ? <Loader2 size={18} className="animate-spin" /> : <>Enter workspace <ArrowRight size={19} /></>}</button>
    </form>
    <p className="fc-auth-switch">New to FinCredit? <Link href="/register">Create an account <ArrowUpRight size={15} /></Link></p>
  </AuthStage>;
}
