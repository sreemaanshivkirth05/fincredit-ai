import Link from "next/link";
import { ArrowDown, ArrowUpRight, BookOpen, Layers3, ScanEye, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const steps = [
  { number: "01", icon: ScanEye, title: "See the whole company", body: "Explore available market history, filings and news in one place.", href: "/stock/AAPL" },
  { number: "02", icon: Layers3, title: "Understand your exposure", body: "Put a company in the context of your paper portfolio and its scenarios.", href: "/portfolio" },
  { number: "03", icon: BookOpen, title: "Challenge your thesis", body: "Invite a bull case and a bear case to examine the same saved evidence.", href: "/committee" },
];

export default function Home() {
  return <main className="fc-home fc-home-v2">
    <header className="fc-public-header">
      <Link href="/" className="fc-brand" aria-label="FinCredit AI home"><span className="fc-monogram">f.</span><span>fincredit<span className="fc-brand-ai">AI</span></span></Link>
      <nav aria-label="Main navigation"><a href="#how-it-works">The approach</a><a href="#inside">Inside the workspace</a><Link href="/login" className="fc-public-signin">Sign in <ArrowUpRight size={15} /></Link><Link href="/register" className="fc-solid-button">Get started <ArrowUpRight size={16} /></Link></nav>
    </header>
    <section className="fc-hero fc-hero-v2">
      <Reveal className="fc-hero-content">
        <div className="fc-live-label"><span className="fc-pulse-dot" /> YOUR SPACE TO THINK CLEARER <span className="fc-label-index">/ FINCREDIT AI</span></div>
        <h1>Good investing<br />starts with <em>better<br />questions.</em></h1>
        <p className="fc-hero-copy">Go beyond the headline. Explore a company, see how it fits your paper portfolio, and put every investment thesis through a thoughtful second opinion.</p>
        <div className="fc-hero-actions"><Link href="/register" className="fc-solid-button">Start your research <ArrowUpRight size={18} /></Link><a className="fc-text-link" href="#how-it-works">See how it works <ArrowDown size={16} /></a></div>
        <div className="fc-hero-footnote"><span><ShieldCheck size={15} /> Paper trading only</span><span>Evidence you can inspect</span><span>Human decisions, always</span></div>
      </Reveal>
      <Reveal className="fc-hero-stage" delay={0.15}>
        <SpotlightCard className="fc-research-card">
          <div className="fc-card-header"><span><span className="fc-small-sun" /> RESEARCH NOTE</span><span>001 / A DIFFERENT VIEW</span></div>
          <div className="fc-card-center"><p>THE QUESTION</p><h2>What if the<br /><em>other side</em><br />is right?</h2><div className="fc-card-rings"><span className="fc-ring-a" /><span className="fc-ring-b" /><span className="fc-ring-c" /></div></div>
          <div className="fc-card-footer"><span>COMPANY <i /> CONTEXT <i /> CONVICTION</span><ArrowUpRight size={24} /></div>
        </SpotlightCard>
        <div className="fc-float-note"><Sparkles size={17} /><span>Hold your thesis<br /><strong>up to the light.</strong></span></div><span className="fc-stage-mark" aria-hidden="true">FC / 26</span>
      </Reveal>
    </section>
    <div className="fc-marquee" aria-hidden="true"><div>SEE THE WHOLE STORY <span>✳</span> QUESTION THE THESIS <span>✳</span> THINK FOR YOURSELF <span>✳</span> SEE THE WHOLE STORY <span>✳</span> QUESTION THE THESIS <span>✳</span> THINK FOR YOURSELF <span>✳</span></div></div>
    <section id="how-it-works" className="fc-journey">
      <Reveal className="fc-journey-heading"><p className="fc-kicker">THE RESEARCH PROCESS / 01—03</p><h2>Follow the evidence.<br /><em>Find your perspective.</em></h2><p>One connected workspace for the questions that matter before you make a simulated move.</p></Reveal>
      <div className="fc-journey-grid">{steps.map((step, index) => <Reveal key={step.number} delay={index * 0.08}><Link href={step.href} className="fc-journey-card"><div className="fc-journey-card-top"><span>{step.number} / 03</span><step.icon size={23} strokeWidth={1.5} /></div><div><h3>{step.title}</h3><p>{step.body}</p></div><span className="fc-journey-link">Explore <ArrowUpRight size={17} /></span></Link></Reveal>)}</div>
    </section>
    <section id="inside" className="fc-inside"><Reveal className="fc-inside-copy"><p className="fc-kicker">THINK IN BOTH DIRECTIONS</p><h2>One thesis.<br /><em>Two honest sides.</em></h2><p>The Investment Committee saves the context behind each review, brings a bull and bear interpretation together, and keeps the source evidence close. You decide what to make of it.</p><Link href="/committee" className="fc-solid-button">Explore the committee <ArrowUpRight size={17} /></Link></Reveal><Reveal className="fc-inside-visual" delay={0.12}><div className="fc-perspective-card"><span>01 / THE CASE FOR</span><p>What supports the thesis?</p><div className="fc-perspective-lines"><i/><i/><i/></div></div><div className="fc-perspective-card second"><span>02 / THE CASE AGAINST</span><p>What could change your mind?</p><div className="fc-perspective-lines"><i/><i/><i/></div></div><div className="fc-perspective-caption">SAME EVIDENCE. A WIDER VIEW. ↗</div></Reveal></section>
    <section className="fc-home-cta"><Reveal><p className="fc-kicker">YOUR NEXT QUESTION STARTS HERE</p><h2>Look closer. <em>Think further.</em></h2><p>Make room for a second opinion before making a simulated move.</p><Link href="/register" className="fc-solid-button">Create your workspace <ArrowUpRight size={18} /></Link></Reveal></section>
    <footer className="fc-public-footer"><Link href="/" className="fc-brand"><span className="fc-monogram">f.</span><span>fincredit<span className="fc-brand-ai">AI</span></span></Link><span>Research and paper trading. No real orders.</span><a href="https://github.com/sreemaanshivkirth05/fincredit-ai/tree/feat/experience-refresh-20261202" target="_blank" rel="noreferrer">View the source <ArrowUpRight size={14}/></a></footer>
  </main>;
}
