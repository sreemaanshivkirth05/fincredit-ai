"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { AuthStage } from "@/components/auth-stage";
import { registerUser } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== confirmPassword) { setError("Passwords do not match."); return; }
    try {
      setLoading(true);
      setError("");
      await registerUser({ email, password, fullName });
      router.replace("/dashboard");
    } catch {
      setError("We couldn't create your account. Check your details or try another email.");
    } finally {
      setLoading(false);
    }
  }
  return <AuthStage kind="register">
    <div className="fc-auth-step">01 <span /> BEGIN HERE</div>
    <h2>Make space for <em>clarity.</em></h2>
    <p className="fc-auth-subtitle">Your research space starts with a few details.</p>
    <form onSubmit={handleRegister} className="fc-auth-form">
      <div className="fc-field"><input id="register-name" data-testid="register-full-name" value={fullName} onChange={e => setFullName(e.target.value)} autoComplete="name" placeholder=" " required /><label htmlFor="register-name">Full name</label></div>
      <div className="fc-field"><input id="register-email" data-testid="register-email" value={email} onChange={e => setEmail(e.target.value)} type="email" autoComplete="email" placeholder=" " required /><label htmlFor="register-email">Email address</label></div>
      <div className="fc-field"><input id="register-password" data-testid="register-password" value={password} onChange={e => setPassword(e.target.value)} type={visible ? "text" : "password"} autoComplete="new-password" placeholder=" " required /><label htmlFor="register-password">Create password</label><button type="button" className="fc-password-toggle" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
      <div className="fc-field"><input id="register-confirm" data-testid="register-confirm-password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} type={visible ? "text" : "password"} autoComplete="new-password" placeholder=" " required /><label htmlFor="register-confirm">Confirm password</label></div>
      {error && <p role="alert" className="fc-auth-error">{error}</p>}
      <button type="submit" data-testid="register-submit" className="fc-auth-submit" disabled={loading}>{loading ? <Loader2 size={18} className="animate-spin" /> : <>Create your workspace <ArrowRight size={19} /></>}</button>
    </form>
    <p className="fc-auth-switch">Already have an account? <Link href="/login">Sign in <ArrowUpRight size={15} /></Link></p>
  </AuthStage>;
}
