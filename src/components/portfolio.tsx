import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Download, Github, Home, Linkedin, Mail, Menu, Moon, MoreHorizontal, Sun, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { navigation, person } from "@/lib/portfolio";
export const portrait = "/Jagadeesh.png";
export const heroPortrait = "/Jagadeesh-cutout.png";
export const resume = "/Nityaranjan_Nayak.pdf";
export const internCertificate = "/NITYARANJAN_NAYAK_INTERN_CERTIFICATE.pdf";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { el.classList.add("is-visible"); observer.unobserve(el); }
    }, { threshold: 0.08 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function ArrowLink({ to, children, className = "" }: { to: (typeof navigation)[number]["href"]; children: ReactNode; className?: string }) {
  return <Link to={to} className={`arrow-link ${className}`}>{children}<ArrowUpRight size={19} strokeWidth={1.7} /></Link>;
}

export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`arrow-link ${className}`}>{children}<ArrowUpRight size={19} strokeWidth={1.7} /></a>;
}

function getStoredTheme() {
  if (typeof window === "undefined") return "light";
  return window.localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light";
}

const headerTabs = [
  { label: "Home", to: "/" },
  { label: "Experience", to: "/experience" },
  { label: "Projects", to: "/projects" },
  { label: "My Work", to: "/my-work" },
  { label: "Skills", to: "/skills" },
  { label: "About", to: "/about" },
] as const;

export function PortfolioShell({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState("light");
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => { setTheme(getStoredTheme()); }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    if (theme === "dark" || window.localStorage.getItem("portfolio-theme")) window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isDarkBanner = pathname === "/";

  return <div className={`site-shell ${isDarkBanner ? "site-shell-home" : ""}`}>
    <header className={`site-header ${isDarkBanner ? "site-header-home" : ""}`}>
      <Link to="/" className="brand" aria-label="Jagadeesh Yadav, home"><span className="brand-mark">Jagadeesh Yadav<span></span></span></Link>
      <div className="header-right">
        <nav className="header-tabs" aria-label="Primary navigation">
          {headerTabs.map((tab) => {
            const isActive = pathname === tab.to;
            return (
              <Link
                key={tab.to}
                to={tab.to}
                className={`header-tab ${isActive ? "active" : ""}`}
              >
                {tab.to === "/" && <Home size={13} strokeWidth={2.2} aria-hidden="true" />}
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="header-actions">
          <Button variant="ghost" size="icon" className="header-icon" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Light mode" : "Dark mode"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun /> : <Moon />}</Button>
          <Button variant="ghost" size="icon" className="header-icon menu-trigger" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} title="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <MoreHorizontal />}</Button>
        </div>
      </div>
    </header>
    <div className={`menu-overlay ${open ? "menu-open" : ""}`} aria-hidden={!open}>
      <div className="menu-inner"><div className="menu-label">EXPLORE / {String(navigation.length).padStart(2, "0")}</div><nav aria-label="Main navigation">{navigation.map((item, i) => <Link key={item.href} to={item.href} tabIndex={open ? 0 : -1} className={`menu-link ${pathname === item.href ? "active" : ""}`} onClick={() => setOpen(false)}><span className="menu-index">0{i + 1}</span><span>{item.label}</span><ArrowUpRight className="menu-arrow" /></Link>)}</nav><div className="menu-bottom"><span>LET'S BUILD SOMETHING MEANINGFUL.</span><a href={`mailto:${person.email}`}>{person.email} <ArrowUpRight size={15} /></a></div></div>
    </div>
    <main id="main-content">{children}</main>
    <footer className="footer"><div className="footer-top"><span className="footer-kicker">HAVE AN IDEA IN MIND?</span><a href={`mailto:${person.email}`} className="footer-cta">Let's talk <ArrowUpRight strokeWidth={1.2} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} JAGADEESH YADAV </span><div><a href={person.github} target="_blank" rel="noopener noreferrer">GITHUB ↗</a><a href={person.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a><a href={`mailto:${person.email}`}>EMAIL ↗</a></div><span></span></div></footer>
  </div>;
}

export function PageIntro({ index, eyebrow, title, lead }: { index: string; eyebrow: string; title: string; lead: string }) {
  return <section className="page-intro wrap"><Reveal><div className="section-kicker"><span className="asterisk">✳</span> {index} / {eyebrow}</div><h1 className="page-title">{title}<span className="period">.</span></h1><p className="page-lead">{lead}</p></Reveal><div className="intro-rule" /></section>;
}

export function NextPage({ to, label, title }: { to: (typeof navigation)[number]["href"]; label: string; title: string }) {
  return <section className="next-section"><div className="wrap"><span className="small-label">UP NEXT / {label}</span><Link className="next-link" to={to}><span>{title}</span><ArrowUpRight strokeWidth={1.1} /></Link></div></section>;
}

export function SocialLinks({ className = "" }: { className?: string }) {
  return <div className={`social-links ${className}`}><a href={person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><Github size={19} /></a><a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={19} /></a><a href={`mailto:${person.email}`} aria-label="Email" title="Email"><Mail size={19} /></a></div>;
}

export { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Download, Menu };