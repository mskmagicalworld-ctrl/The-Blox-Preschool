import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { ArrowUp, ArrowUpRight, ChevronDown, Clock3, MapPin, Phone, Star, Facebook, Instagram, MessageCircle } from "lucide-react";
import "@/App.css";
import { announcementBar, brand, branches, contact, events, faqs, features, googleFormUrl, hero, navigation, programmes, reviews } from "@/data/siteData";

const reveal = { hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } } };
const openForm = () => window.open(googleFormUrl, "_blank", "noopener,noreferrer");
function Logo({ inverse = false }) {
  return (
    <a className={`logo ${inverse ? "logo-inverse" : ""}`} href="#top" data-testid="brand-logo">
      <img
        src="/blox-logo-trans.png"
        alt={`${brand.name} ${brand.descriptor}`}
        style={{ height: inverse ? "54px" : "46px", width: "auto", objectFit: "contain", borderRadius: "8px" }}
      />
    </a>
  );
}
function SectionHeading({ kicker, title, light = false }) { return <motion.div className={`section-heading ${light ? "heading-light" : ""}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}><span className="kicker">{kicker}</span><h2>{title}</h2></motion.div>; }

function App() {
  const [openFaq, setOpenFaq] = useState(0); const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

useEffect(() => {
  const onScroll = () => setShowTop(window.scrollY > 500);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  return () => window.removeEventListener("scroll", onScroll);
}, []);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] }); const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  useEffect(() => { const lenis = new Lenis({ duration: 1.15, smoothWheel: true }); let frame; const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf); }; frame = requestAnimationFrame(raf); return () => { cancelAnimationFrame(frame); lenis.destroy(); }; }, []);
  return <div className="site-shell" id="top">
   {announcementBar.enabled && (
  <div
    className="announcement relative flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 px-4 py-2 text-center"
    data-testid="announcement-bar"
  >
    <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 sm:pr-16">
      <span>{announcementBar.text}</span>
      <span>✳</span>
      <span>Free tours every Saturday</span>
    </div>

    <div className="flex items-center gap-3 sm:absolute sm:right-4 sm:top-1/2 sm:-translate-y-1/2">
      <a
        href={contact.instagram}
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="text-inherit flex items-center hover:opacity-70 transition-opacity"
      >
        <Instagram size={15} />
      </a>
      <a
        href={contact.facebook}
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className="text-inherit flex items-center hover:opacity-70 transition-opacity"
      >
        <Facebook size={15} />
      </a>
    </div>
  </div>
)}

    <nav className="navbar" data-testid="main-navigation"><Logo /><div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>{navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} data-testid={`nav-link-${item.label.toLowerCase().replaceAll(" ", "-")}`}>{item.label}</a>)}<button className="nav-cta" onClick={openForm} data-testid="nav-book-tour-button">Book a tour <ArrowUpRight size={16} /></button></div><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} data-testid="mobile-menu-button"><span /><span /></button></nav>
    <main>
      <section className="hero" ref={heroRef} data-testid="hero-section"><div className="hero-grain" /><div className="hero-inner"><motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } }, hidden: {} }}><motion.span className="eyebrow light-eyebrow" variants={reveal}>{hero.eyebrow}</motion.span><motion.h1 variants={reveal}>{hero.title.split("\n").map((line) => <span key={line}>{line}</span>)}</motion.h1><motion.p variants={reveal}>{hero.description}</motion.p><motion.div className="hero-highlights">{hero.highlights.map((item) => <motion.div key={item} variants={reveal} className="highlight"><span>↗</span>{item}</motion.div>)}</motion.div></motion.div><motion.div className="hero-visual" style={{ y: heroY }} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: .3 }}><div className="hero-image-wrap"><img src={hero.image} alt={hero.imageAlt} data-testid="hero-image" /><div className="image-stamp">THE<br />BLOX<br /><span>✳</span></div></div><div className="hero-caption"><span>PLAY / MAKE / GROW</span><span>29.4° N · 76.9° E</span></div></motion.div></div><div className="hero-bottom"><span>Scroll to explore</span><span className="scroll-line" /><span>Est. 2017</span></div></section>
      <section className="intro section-pad" id="story" data-testid="story-section"><div className="intro-grid"><SectionHeading kicker="01 — The feeling" title={<>Childhood is not a race.<br /><em>It’s a landscape.</em></>} /><motion.div className="intro-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><p>We make space for the muddy knees, the big questions, the quiet observers and the tiny rebels. At The Blox, learning starts with feeling safe enough to wonder.</p><a href="#programmes" className="text-link" data-testid="explore-programmes-link">Find your child’s rhythm <ArrowUpRight size={16} /></a></motion.div></div><div className="marquee" aria-hidden="true"><div>PLAY WITH PURPOSE <span>✳</span> GROW WITH JOY <span>✳</span> MAKE A LITTLE MAGIC <span>✳</span> PLAY WITH PURPOSE <span>✳</span></div></div></section>
      <section className="programmes section-pad pale" id="programmes" data-testid="programmes-section"><div className="section-topline"><SectionHeading kicker="02 — Find your rhythm" title={<>A place for every<br /><em>kind of little.</em></>} /><p className="section-note">Our days are intentionally unhurried, with thoughtful programmes for every stage of early childhood.</p></div><div className="programme-grid">{programmes.map((program, index) => <motion.article className="programme-card" key={program.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} transition={{ delay: index * .1 }}><div className="card-image"><img src={program.image} alt={program.title} /><span className="card-index">0{index + 1}</span></div><div className="card-content"><div className="card-meta"><span>{program.age}</span><span>●</span></div><h3>{program.title}</h3><p>{program.description}</p><div className="fees">{program.fees.map((fee) => <div key={fee.label}><span>{fee.label}</span><strong>{fee.value}</strong></div>)}</div></div></motion.article>)}</div></section>
      <section className="spaces section-pad teal-section" id="spaces" data-testid="spaces-section"><SectionHeading kicker="03 — Our little world" title={<>Designed for<br /><em>discovery.</em></>} light /><div className="feature-grid">{features.map((feature, index) => <motion.article className={`feature-card feature-${index + 1}`} key={feature.number} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}><img src={feature.image} alt={feature.title} /><div className="feature-overlay"><span>{feature.number}</span><h3>{feature.title}</h3><p>{feature.text}</p></div></motion.article>)}</div><div className="event-row"><div className="event-date"><strong>{events[0].date}</strong><span>{events[0].month}</span></div><img src={events[0].image} alt={events[0].title} /><div className="event-copy"><span className="kicker">Next up</span><h3>{events[0].title}</h3><p>{events[0].text}</p></div><button className="circle-arrow" onClick={openForm} data-testid="event-enquire-button"><ArrowUpRight /></button></div></section>
      <section className="branches section-pad" id="branches" data-testid="branches-section"><div className="section-topline"><SectionHeading kicker="04 — Come say hello" title={<>Three doors.<br /><em>One feeling.</em></>} /><p className="section-note">Find your nearest little corner of The Blox in Panipat.</p></div><div className="branch-grid">{branches.map((branch, index) => <motion.article className="branch-card" key={branch.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * .1 }}><div className="branch-top"><span>0{index + 1}</span><div className="rating"><Star size={14} fill="currentColor" /> {branch.rating} <small>({branch.reviews})</small></div></div><h3>{branch.name}</h3><div className="branch-detail"><MapPin size={15} /><span>{branch.address}</span></div><div className="branch-detail"><Clock3 size={15} /><span>{branch.hours}</span></div><div className="branch-actions"><a href={`tel:${branch.phone.replaceAll(" ", "")}`} className="phone-link" data-testid={`branch-phone-${index}`}><Phone size={15} /> {branch.phone}</a><a href={branch.mapUrl} target="_blank" rel="noreferrer" className="map-link" data-testid={`branch-map-${index}`}>Map <ArrowUpRight size={15} /></a></div><button className="outline-button" onClick={openForm} data-testid={`branch-tour-${index}`}>Enquire / book tour <ArrowUpRight size={16} /></button></motion.article>)}</div></section>
      <section className="voices section-pad pale" data-testid="voices-section"><SectionHeading kicker="05 — Kind words" title={<>The village<br /><em>speaks.</em></>} /><div className="reviews-grid">{reviews.map((review, index) => <motion.blockquote key={review.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * .1 }}><div className="stars">★★★★★</div><p>“{review.quote}”</p><footer><strong>{review.name}</strong><span>{review.role}</span></footer></motion.blockquote>)}</div><div className="faq-wrap"><div><span className="kicker">Questions, answered</span><h3>Wondering<br /><em>about something?</em></h3></div><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${openFaq === index ? "faq-open" : ""}`} key={faq.question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} data-testid={`faq-question-${index}`}><span>0{index + 1}</span>{faq.question}<ChevronDown size={18} /></button>{openFaq === index && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} data-testid={`faq-answer-${index}`}>{faq.answer}</motion.p>}</div>)}</div></div></section>
    </main>
    <footer className="footer">
  <div className="footer-top">
    <Logo inverse />
    <div className="footer-cta">
      <span>Ready when you are.</span>
      <button onClick={openForm} data-testid="footer-tour-button">
        Book a free tour <ArrowUpRight />
      </button>
    </div>
  </div>

  <div className="footer-bottom flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
    <div className="flex flex-col items-center sm:items-start gap-1">
      <span>© 2026 The Blox Preschool</span>
      <span className="text-[11px] opacity-70">
        Developed by{" "}
        <a
          href="https://www.linkedin.com/in/meghaa-salluja-33228118/"
          target="_blank"
          rel="noreferrer"
          className="underline hover:opacity-100 transition-opacity"
        >
          MSK
        </a>
      </span>
    </div>

    <span>Made for little worlds ✳</span>

    <div className="flex items-center gap-4">
      <a
        href={contact.instagram}
        target="_blank"
        rel="noreferrer"
        data-testid="instagram-link"
        className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
      >
        <Instagram size={17} /> Instagram
      </a>
      <a
        href={contact.facebook}
        target="_blank"
        rel="noreferrer"
        data-testid="facebook-link"
        className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
      >
        <Facebook size={17} /> Facebook
      </a>
    </div>
  </div>
</footer>

    <button className="edge-enquire" onClick={openForm} data-testid="floating-enquire-button">Enquire now <ArrowUpRight size={16} /></button><a className="float-call" href={`tel:${contact.call}`} data-testid="floating-call-button"><Phone size={18} /></a><a className="float-whatsapp" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" data-testid="floating-whatsapp-button"><MessageCircle size={20} /></a>
    {showTop && (
  <button
    type="button"
    className="float-top"
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    aria-label="Back to top"
    data-testid="floating-top-button"
  >
    <ArrowUp size={18} />
  </button>
)}
  </div>;
}
export default App;
