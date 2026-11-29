import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Hammer, KeyRound, Layers, MapPin, MessageCircle, PanelsTopLeft, ShoppingCart, Sofa, Users, Wrench } from "lucide-react";
import styles from "./ReferenceHero.module.css";

const divisions = [
  { title: "Windows & Doors", detail: "uPVC | Aluminium | Glass", href: "/windows-doors", image: "/windows-doors.jpg", icon: PanelsTopLeft },
  { title: "Interiors", detail: "Residential | Commercial | Modular", href: "/interiors", image: "/interiors.jpg", icon: Sofa },
  { title: "Renovation", detail: "Home | Office | Commercial", href: "/renovation", image: "/renovation.jpg", icon: Hammer },
  { title: "Metal Works", detail: "Fabrication | Railings | Structures", href: "/metal-works", image: "/metal-works.jpg", icon: Wrench },
  { title: "Hardwares", detail: "Handles | Locks | Hinges | Fittings", href: "/hardwares", image: "/hardwares/door-handle.webp", icon: KeyRound },
];
const facts = [
  { value: "3000+", label: "Projects Delivered", icon: Layers },
  { value: "18+", label: "Years Experience", icon: CalendarDays },
  { value: "99.12%", label: "Client Satisfaction", icon: Users },
  { value: "Hyderabad", label: "Our Base", icon: MapPin },
];

export default function ReferenceHero() {
  return (
    <section aria-labelledby="hero-heading" className={styles.hero}>
      <div className={styles.stage}>
        <div className={styles.film}>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/videos/simmply-perfect-hero-clear-poster.jpg"
            width={1278}
            height={568}
            aria-label="Simmply Perfect Group brand film"
          >
            <source src="/videos/simmply-perfect-hero-clear.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Simmply Perfect Group <span /></p>
          <h1 id="hero-heading">Transforming<br />Spaces Into<br /><em>Experiences</em></h1>
          <p className={styles.description}>Premium solutions in uPVC Windows &amp; Doors, Luxury Interiors, Custom Metal Fabrication, Renovations, and Quality Hardware for modern living and commercial spaces.</p>
          <div className={styles.actions}>
            <Link
              href="/contact"
              className={`${styles.action} ${styles.primaryAction}`}
            >
              <MessageCircle size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>Get In Touch</span>
            </Link>
            <Link
              href="/#general-services"
              className={`${styles.action} ${styles.secondaryAction}`}
            >
              <Layers size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>Explore Services</span>
            </Link>
            <a
              href="https://shop.simmplyperfect.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buy Simmply Perfect products online"
              className={`${styles.action} ${styles.shopAction}`}
            >
              <ShoppingCart size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>Buy Online</span>
            </a>
          </div>
        </div>
      </div>
      <div className={styles.facts}>
        {facts.map(({ value, label, icon: Icon }) => <div key={label} className={styles.fact}><Icon size={32} strokeWidth={1.65} aria-hidden="true" /><div><strong>{value}</strong><span>{label}</span></div></div>)}
      </div>
      <div id="hero-divisions" className={styles.divisions}>
        <p className={styles.divisionLabel}><span />Our Divisions<span /></p>
        <h2>5 Expert Domains Under One Roof</h2>
        <div className={styles.cards}>
          {divisions.map(({ title, detail, href, image, icon: Icon }) => <Link key={href} href={href} className={styles.card}>
            <div className={styles.cardImage}><Image src={image} alt={title === "Hardwares" ? "Door handle and lock hardware" : `${title} from Simmply Perfect Group`} fill sizes="(min-width: 1024px) 20vw, (min-width: 600px) 33vw, 50vw" className={styles.image} /><span className={styles.icon}><Icon size={27} strokeWidth={1.7} aria-hidden="true" /></span></div>
            <div className={styles.cardCopy}><div><h3>{title}</h3><p>{detail}</p></div><span className={styles.cardArrow}><ArrowRight size={16} aria-hidden="true" /></span></div>
          </Link>)}
        </div>
      </div>
    </section>
  );
}
