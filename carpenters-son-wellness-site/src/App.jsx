import React from "react";
import { motion } from "framer-motion";
import "./styles.css";

const BRAND = {
  nameTop: "CARPENTER’S SON",
  nameBottom: "WELLNESS",
  descriptor: "Faith-Based Wellness & Mentorship for Men",
  statement:
    "Carpenter’s Son Wellness helps men build steady lives through faith, vulnerability, and intentional growth.",
  email: "sanhillenterprises@gmail.com",
  price: "$90",
  introPrice: "Free",
};

function IconBase({ children, className = "" }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function MailIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </IconBase>
  );
}

function HammerIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m15 12-8.5 8.5a2.1 2.1 0 0 1-3-3L12 9" />
      <path d="m17 4 3 3" />
      <path d="m14 7 3-3 3 3-3 3" />
      <path d="m9 12 3 3" />
    </IconBase>
  );
}

function UsersIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </IconBase>
  );
}

function MessageIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5A8.5 8.5 0 0 1 21 11v.5Z" />
    </IconBase>
  );
}

function ShieldIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-5" />
    </IconBase>
  );
}

function CalendarIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4" />
      <path d="M8 2v4" />
      <path d="M3 10h18" />
    </IconBase>
  );
}

function Button({ children, href, variant = "solid" }) {
  const className = variant === "outline" ? "btn btn-outline" : "btn";
  return <a className={className} href={href}>{children}</a>;
}

function Card({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}

export default function App() {
  const trustCards = [
    { Icon: ShieldIcon, title: "Confidential", text: "Conversations are treated with privacy, respect, and discretion." },
    { Icon: CalendarIcon, title: "Simple Start", text: "Begin with a free introductory conversation and see if it fits." },
    { Icon: HammerIcon, title: "Practical Growth", text: "No hype. No performance. Just faith, honesty, and steady work." },
  ];

  return (
    <div className="site">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-top">{BRAND.nameTop}</div>
            <div className="brand-bottom">{BRAND.nameBottom}</div>
          </div>
          <nav className="nav">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#groups">Groups</a>
            <a href="#contact">Contact</a>
          </nav>
          <Button href="#contact">Start Here</Button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="grid-bg" />
          <div className="container hero-grid">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <p className="eyebrow">{BRAND.descriptor}</p>
              <h1>Build a steady life.</h1>
              <p className="lead">{BRAND.statement}</p>
              <div className="button-row">
                <Button href="#contact">Schedule a Free Intro Conversation</Button>
                <Button href="#services" variant="outline">View Services</Button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
              <Card className="hero-card">
                <HammerIcon className="big-icon" />
                <h2>Built for men carrying real weight.</h2>
                <p>
                  Work. Marriage. Fatherhood. Pressure. Isolation. Spiritual exhaustion. This is a place to stop pretending, speak honestly, and begin building a steadier inner life rooted in Christ.
                </p>
              </Card>
            </motion.div>
          </div>
        </section>

        <section id="services" className="section container">
          <div className="section-intro">
            <p className="eyebrow">Services</p>
            <h2>One-on-One Wellness & Men’s Groups</h2>
            <p>Grounded, practical, Christ-centered support for men who want to grow without pretending they have everything together.</p>
          </div>

          <div className="two-col">
            <Card>
              <MessageIcon className="icon" />
              <h3>One-on-One Mentorship</h3>
              <p>
                Private faith-based conversations focused on emotional wellness, stress, burnout, spiritual struggles, relationships, identity, purpose, and intentional growth.
              </p>
              <div className="price-box">
                <p><strong>60-minute sessions</strong></p>
                <p>First introductory meeting: <span>{BRAND.introPrice}</span></p>
                <p>Standard sessions: <span>{BRAND.price}</span></p>
              </div>
            </Card>

            <Card className="anchor-card" id="groups">
              <UsersIcon className="icon" />
              <h3>Men’s Brotherhood Meetings</h3>
              <p>
                Group meetings for men looking for brotherhood, accountability, honest conversation, prayer, support, and spiritual grounding.
              </p>
              <div className="price-box">
                <p><strong>Built around trust</strong></p>
                <p>Discussion, reflection, encouragement, and shared growth in a steady, judgment-free environment.</p>
              </div>
            </Card>
          </div>
        </section>

        <section className="band">
          <div className="container three-col">
            {trustCards.map(({ Icon, title, text }) => (
              <Card key={title} className="small-card">
                <Icon className="icon" />
                <h3>{title}</h3>
                <p>{text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="about" className="section container about-grid">
          <div>
            <p className="eyebrow">About</p>
            <h2>Steadiness over performance.</h2>
          </div>
          <div className="about-text">
            <p>Carpenter’s Son Wellness was built for men carrying real weight. Long hours. Responsibility. Pressure. The kind of stress most men learn to bury instead of process.</p>
            <p>This work is rooted in the belief that strength is not pretending you’re fine. Strength is learning to be honest, grounded, and willing to grow.</p>
            <p>Inspired by Jesus, the Carpenter’s Son, this brand helps men build a steadier inner life through faith, vulnerability, intentional growth, and practical support.</p>
          </div>
        </section>

        <section className="band">
          <div className="container notice">
            <h2>Important Information</h2>
            <p>
              Carpenter’s Son Wellness provides faith-based wellness mentorship and supportive conversations. Services are not medical treatment, psychiatric care, psychotherapy, or emergency mental health services. If you are experiencing a mental health emergency or crisis, contact emergency services or a licensed mental health professional immediately.
            </p>
          </div>
        </section>

        <section id="contact" className="section container">
          <div className="cta">
            <p className="eyebrow">Start Here</p>
            <h2>You don’t have to carry everything alone.</h2>
            <p>Schedule a free introductory conversation. No pressure. No obligation. Just an honest first step.</p>
            <div className="contact-grid">
              <div className="contact-box">
                <p><strong>Contact</strong></p>
                <p className="email"><MailIcon className="mail-icon" /> <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></p>
              </div>
              <a className="btn" href={`mailto:${BRAND.email}?subject=Free Intro Conversation Request`}>Schedule Free Intro</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Carpenter’s Son Wellness. {BRAND.descriptor}.</p>
      </footer>
    </div>
  );
}
