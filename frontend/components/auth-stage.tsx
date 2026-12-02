import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

export function AuthStage({ children, kind }: { children: ReactNode; kind: "login" | "register" }) {
  return (
    <main className="fc-auth-page">
      <div className="fc-auth-frame">
        <section className="fc-auth-story" aria-label="About FinCredit">
          <Link href="/" className="fc-brand"><span className="fc-monogram">f.</span><span>fincredit<span className="fc-brand-ai">AI</span></span></Link>
          <div className="fc-auth-story-inner">
            <div className="fc-auth-badge"><Sparkles size={14} /> AN INTELLIGENT RESEARCH SPACE <span> / 01</span></div>
            <h1>Clarity is a<br /><em>competitive edge.</em></h1>
            <p>Move from a first question to a considered view. Research the company, examine your exposure, and test the other side of the story.</p>
            <div className="fc-auth-visual" aria-hidden="true">
              <div className="fc-auth-visual-top"><span>THESIS / 01</span><span>THE OTHER SIDE ↗</span></div>
              <div className="fc-auth-orbit"><span>What supports<br /><strong>the case?</strong></span><span>What could<br /><strong>change it?</strong></span></div>
              <div className="fc-auth-visual-bottom"><span>Evidence first</span><span>Judgment stays yours</span></div>
            </div>
          </div>
          <div className="fc-auth-story-footer"><span><ShieldCheck size={15} /> Paper trading only</span><Link href="/">Explore FinCredit <ArrowUpRight size={15} /></Link></div>
        </section>
        <section className="fc-auth-form-side">
          <div className="fc-auth-form-top"><span>{kind === "login" ? "WELCOME BACK" : "A NEW PERSPECTIVE"}</span><span>FINCREDIT / RESEARCH</span></div>
          <div className="fc-auth-form-inner">{children}</div>
          <p className="fc-auth-legal">Research and education only. Model interpretations can be wrong; inspect the evidence.</p>
        </section>
      </div>
    </main>
  );
}
