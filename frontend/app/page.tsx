import Link from "next/link";
import { ArrowRight, ArrowUpRight, BarChart3, BookOpen, Check, CircleHelp, Layers3, LockKeyhole, MessageCircleMore, ShieldCheck, Sparkles } from "lucide-react";

const tools = [
  { number: "01", icon: BarChart3, title: "See the whole company", description: "Bring market context, available fundamentals and price history into one place.", href: "/stock/AAPL", label: "Explore stock research" },
  { number: "02", icon: Layers3, title: "Test a portfolio idea", description: "Build a paper portfolio and examine how a proposed change affects the mix.", href: "/portfolio", label: "Open portfolio" },
  { number: "03", icon: MessageCircleMore, title: "Ask a better question", description: "Get a research response that keeps sources, limits and the audit trail in view.", href: "/ask", label: "Ask FinCredit" },
];

export default function Home() {
  return (
    <main className="fc-next-home">
      <header className="fc-next-header">
        <Link href="/" className="fc-next-brand" aria-label="FinCredit AI home"><span className="fc-next-mark">f<span>.</span></span><span>fincredit<span className="fc-next-brand-ai">AI</span></span></Link>
        <nav aria-label="Main navigation">
          <a href="#platform">Platform</a><a href="#method">How it works</a>
          <a href="https://github.com/sreemaanshivkirth05/fincredit-ai" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a>
        </nav>
        <Link href="/login" className="fc-next-header-cta">Open workspace <ArrowUpRight size={16} /></Link>
      </header>

      <section className="fc-next-hero" data-testid="landing-hero">
        <div className="fc-next-hero-glow" aria-hidden="true" />
        <div className="fc-next-hero-inner">
          <div className="fc-next-hero-copy">
            <div className="fc-next-availability"><span className="fc-next-live-dot" /> YOUR INDEPENDENT RESEARCH DESK <span className="fc-next-availability-line" /></div>
            <h1>Invest with a <em>clearer head.</em></h1>
            <p>Learn stocks by researching the evidence. Explore a company, challenge your thesis, and test ideas in a paper portfolio—all in one calm workspace.</p>
            <div className="fc-next-hero-actions">
              <Link href="/login" className="fc-next-primary">Try Demo / Login <ArrowUpRight size={18} /></Link>
              <Link href="/register" className="fc-next-secondary">Create Account <ArrowRight size={17} /></Link>
            </div>
            <div className="fc-next-hero-proof"><span><Check size={15} /> Paper trading only</span><span><Check size={15} /> Inspectable evidence</span><span><Check size={15} /> Free model options</span></div>
          </div>
          <div className="fc-next-preview" aria-label="Illustration of the FinCredit research workspace">
            <div className="fc-next-preview-top"><span className="fc-next-preview-logo">f.</span><span>Research workspace</span><span className="fc-next-preview-dots"><i /><i /><i /></span></div>
            <div className="fc-next-preview-body">
              <div className="fc-next-preview-heading"><div><span>INVESTMENT COMMITTEE</span><h2>Every thesis<br />has another side.</h2></div><Sparkles size={21} /></div>
              <div className="fc-next-preview-question"><CircleHelp size={16} /><span>What could change the investment case?</span></div>
              <div className="fc-next-preview-cases">
                <div><span className="fc-next-case-icon"><ArrowUpRight size={18} /></span><small>THE CASE FOR</small><strong>Look for the upside.</strong><p>Map the evidence that supports the thesis.</p></div>
                <div><span className="fc-next-case-icon fc-next-case-icon-amber"><ShieldCheck size={18} /></span><small>THE CASE AGAINST</small><strong>Pressure-test the risk.</strong><p>Surface what could prove it wrong.</p></div>
              </div>
              <div className="fc-next-preview-bottom"><span><span className="fc-next-live-dot" /> Evidence before conviction</span><span>Illustrative preview · no live data</span></div>
            </div>
          </div>
        </div>
        <div className="fc-next-hero-index"><span>01 / 03 — RESEARCH WITHOUT THE NOISE</span><a href="#platform">SCROLL TO EXPLORE ↓</a></div>
      </section>

      <section className="fc-next-platform" id="platform" data-testid="landing-feature-grid">
        <div className="fc-next-section-heading"><div><p className="fc-next-overline">THE PLATFORM / 01</p><h2>From first question<br />to <em>informed conviction.</em></h2></div><p>Each tool has a job. Together they make room for a more considered decision.</p></div>
        <div className="fc-next-tool-grid">{tools.map((item) => <Link href={item.href} key={item.number} className="fc-next-tool-card"><div className="fc-next-tool-top"><span>{item.number} / RESEARCH TOOL</span><ArrowUpRight size={20} /></div><div className="fc-next-tool-icon"><item.icon size={26} strokeWidth={1.5} /></div><h3>{item.title}</h3><p>{item.description}</p><span className="fc-next-tool-link">{item.label} <ArrowRight size={15} /></span></Link>)}</div>
      </section>

      <section className="fc-next-method" id="method" data-testid="landing-how-it-works">
        <div className="fc-next-method-intro"><p className="fc-next-overline">THE METHOD / 02</p><h2>How it Works</h2><p>A simple loop for curious investors. No trading pressure, no black-box verdict.</p><Link href="/dashboard" data-testid="landing-open-app" className="fc-next-method-link">Open the workspace <ArrowUpRight size={17} /></Link></div>
        <div className="fc-next-method-steps"><div><span>01</span><BookOpen size={22} /><h3>Understand</h3><p>Start with company data and the sources behind it.</p></div><div><span>02</span><CircleHelp size={22} /><h3>Challenge</h3><p>Let opposing perspectives question your assumptions.</p></div><div><span>03</span><LockKeyhole size={22} /><h3>Practice</h3><p>Try an idea in a simulated portfolio before deciding for yourself.</p></div></div>
      </section>

      <section className="fc-next-final"><div className="fc-next-final-orbit" aria-hidden="true" /><p className="fc-next-overline">READY WHEN YOU ARE</p><h2>Make room for a<br /><em>second opinion.</em></h2><p>Financial research works better when you can see the reasoning, the risks, and the limits.</p><div><Link href="/register" className="fc-next-primary">Create your workspace <ArrowUpRight size={18} /></Link><Link href="/stock/AAPL" data-testid="landing-research-aapl" className="fc-next-final-link">Research AAPL</Link><Link href="/ask" data-testid="landing-ask-ai" className="fc-next-final-link">Ask AI</Link></div></section>
      <footer className="fc-next-footer"><span className="fc-next-brand"><span className="fc-next-mark">f<span>.</span></span><span>fincredit<span className="fc-next-brand-ai">AI</span></span></span><p data-testid="landing-disclaimer">FinCredit AI is for research and education. Simulated investing only; not financial advice. Model interpretations can be wrong—review the evidence.</p><a href="https://github.com/sreemaanshivkirth05/fincredit-ai" target="_blank" rel="noopener noreferrer">View source <ArrowUpRight size={14} /></a></footer>
    </main>
  );
}
