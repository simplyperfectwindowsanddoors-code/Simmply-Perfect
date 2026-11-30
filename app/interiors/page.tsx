import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight, FileText, House, Layers, LayoutGrid, Monitor, Paintbrush, Phone, Quote, Store } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/home/Footer";
import CatalogueExplorer from "@/components/interiors/CatalogueExplorer";
import InteriorDesignGallery from "@/components/interiors/InteriorDesignGallery";
import styles from "@/components/interiors/Interiors.module.css";
import { commercialInteriors, faqData, interiorCatalogues, interiorFinishes, residentialDesigns, reviewsData } from "@/data/interiors";

export default function InteriorsPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero} aria-labelledby="interiors-title">
          <div className={styles.wrap}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><ChevronRight size={12} aria-hidden="true" /><span aria-current="page">Interiors</span></nav>
            <div className={styles.heroGrid}>
              <div>
                <p className={styles.eyebrow}>Simmply Perfect Interiors</p>
                <h1 id="interiors-title">Spaces designed<br />for the way<br /><em>you live.</em></h1>
                <p className={styles.intro}>From a room that feels like you to a workspace that works for your business. Explore considered layouts, custom furniture and the finishing details that bring everything together.</p>
                <div className={styles.actions}>
                  <a href="#catalogues" className={styles.primary}>Explore catalogues <ArrowDown size={16} aria-hidden="true" /></a>
                  <Link href="/contact" className={styles.secondary}>Discuss your project <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
                <div className={styles.heroTags}><span><House size={14} aria-hidden="true" />Residential</span><span><Store size={14} aria-hidden="true" />Commercial</span><span><Layers size={14} aria-hidden="true" />Custom furniture</span></div>
              </div>
              <div className={styles.heroVisual}>
                <div className={styles.heroImage}><Image src="/interiors/hero.jpg" alt="Warm interior with layered lighting, furniture and coordinated finishes" fill priority sizes="(min-width: 1280px) 630px, (min-width: 640px) 50vw, 100vw" className={styles.cover} /></div>
                <div className={styles.heroCaption}><p>Crafted for life.</p><span>Thoughtful spaces. Personal details. A place to belong.</span></div>
              </div>
            </div>
            <div className={styles.proof} aria-label="Interiors experience"><div><strong>1,200+</strong><span>Projects delivered</span></div><div><strong>10+</strong><span>Years of experience</span></div><div><strong>98.20%</strong><span>Client satisfaction</span></div></div>
          </div>
        </section>

        <nav aria-label="Explore interiors" className={styles.quickNav}><div className={`${styles.wrap} ${styles.navItems}`}>
          <a href="#catalogues"><FileText size={15} aria-hidden="true" />Design catalogues</a><a href="#designs"><House size={15} aria-hidden="true" />Residential interiors</a><a href="#commercial"><Monitor size={15} aria-hidden="true" />Commercial spaces</a><a href="#finishes"><Paintbrush size={15} aria-hidden="true" />Finishes & details</a><a href="#process"><LayoutGrid size={15} aria-hidden="true" />Our process</a>
        </div></nav>

        <section id="catalogues" className={styles.section} aria-labelledby="catalogues-title"><div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <div><p className={styles.eyebrow}>The design library</p><h2 id="catalogues-title" className={styles.title}>Find your room.<br />Discover your direction.</h2><p className={styles.sectionText}>Browse our living room, bedroom and balcony collections. Save the designs you love and share the catalogue page when discussing your space with us.</p></div>
            <p className={styles.headNote}>Preview a catalogue here, open the PDF in a new tab, or download it to keep your inspiration close.</p>
          </div>
          <CatalogueExplorer />
        </div></section>

        <section id="designs" className={`${styles.section} ${styles.soft}`} aria-labelledby="residential-title"><div className={styles.wrap}>
          <div className={styles.sectionHead}><div><p className={styles.eyebrow}>Room by room</p><h2 id="residential-title" className={styles.title}>A home that feels like you.</h2><p className={styles.sectionText}>From modular kitchens and wardrobes to bedrooms and living spaces, explore the layouts, furniture and details behind a considered home.</p></div><Link href="/contact" className={styles.textButton}>Plan your interiors <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
          <InteriorDesignGallery />
          <div className={styles.sectionHead} style={{ marginTop: 52 }}><div><p className={styles.eyebrow}>Storage, furniture & room collections</p><h2 className={styles.title}>Every part of your home, considered.</h2></div><p className={styles.headNote}>Explore the available PDFs or speak to us about the catalogue and design options for your room.</p></div>
          <div className={styles.serviceList}>{residentialDesigns.map((item) => {
            const catalogue = "catalogue" in item ? interiorCatalogues.find((entry) => entry.id === item.catalogue) : undefined;
            return <article key={item.title} className={styles.serviceItem}><div><h3>{item.title}</h3><p>{item.description}</p><a className={styles.textButton} href={catalogue ? catalogue.url : "/contact"} target={catalogue ? "_blank" : undefined} rel={catalogue ? "noopener noreferrer" : undefined}>{catalogue ? `Open ${catalogue.title} PDF` : item.request}<ArrowUpRight size={14} aria-hidden="true" /></a></div></article>;
          })}</div>
        </div></section>

        <section id="commercial" className={`${styles.section} ${styles.commercial}`} aria-labelledby="commercial-title"><div className={styles.wrap}>
          <div className={styles.commercialTop}>
            <div><p className={styles.eyebrow}>Spaces for business</p><h2 id="commercial-title" className={styles.title}>Designed to work.<br />Made to welcome.</h2><p className={styles.sectionText}>A commercial interior needs to support the people who use it. Bring your layout, brand direction and everyday requirements into the conversation.</p></div>
            <div className={styles.commercialImage}><Image src="/interiors/home-office/cover.jpg" alt="Office interior with a desk, storage and coordinated lighting" fill sizes="(min-width: 640px) 45vw, 90vw" className={styles.cover} /></div>
          </div>
          <div className={styles.commercialGrid}>{commercialInteriors.map((item, index) => {
            const Icon = index < 2 ? Store : Monitor;
            return <Link key={item.title} href="/contact" className={styles.commercialCard}><Icon size={22} aria-hidden="true" /><h3>{item.title}</h3><p>{item.description}</p><span className={styles.commercialLink}>Discuss your space <ArrowUpRight size={14} aria-hidden="true" /></span></Link>;
          })}</div>
        </div></section>

        <section id="finishes" className={styles.section} aria-labelledby="finishes-title"><div className={`${styles.wrap} ${styles.finishes}`}>
          <div className={styles.finishImage}><Image src="/interiors/false-ceiling/cover.jpg" alt="Interior ceiling with layered lighting and decorative finishes" fill sizes="(min-width: 640px) 45vw, 90vw" className={styles.cover} /></div>
          <div><p className={styles.eyebrow}>The finishing collection</p><h2 id="finishes-title" className={styles.title}>Details make<br />the difference.</h2><p className={styles.sectionText}>Connect the larger furniture pieces with the surfaces, lighting and textures around them. Compare your options together for a coordinated room.</p>
            <div className={styles.finishList}>{interiorFinishes.map((item) => <article key={item.title} className={styles.finish}><Layers size={19} aria-hidden="true" /><div><span className={styles.meta}>{item.detail}</span><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
            <Link href="/contact" className={styles.textButton}>Explore finishes with us <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div></section>

        <section id="process" className={`${styles.section} ${styles.soft}`} aria-labelledby="process-title"><div className={styles.wrap}>
          <div className={styles.sectionHead}><div><p className={styles.eyebrow}>From idea to interior</p><h2 id="process-title" className={styles.title}>A clear path to your space.</h2><p className={styles.sectionText}>Bring your inspiration, measurements and priorities. We’ll work through the layout, materials and details with you.</p></div></div>
          <div className={styles.process}>{[
            ["Consultation", "Discuss the space, your priorities and the way you want to use each room."],
            ["Space planning", "Consider furniture positions, storage, movement and practical room layouts."],
            ["3D design", "Review the design direction and coordinate finishes before execution."],
            ["Execution", "Bring the approved layout, materials and installation details together."],
            ["Handover", "Review the completed space, the details and your after-sales support needs."],
          ].map(([title, text], index) => <article key={title} className={styles.step}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
          <ul className={styles.assurances}>{["Personalized designs", "Premium materials", "3D visualization", "Expert execution", "Dedicated manager", "On-time delivery", "Quality assurance", "After-sales support"].map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>
        </div></section>

        <section className={styles.section} aria-labelledby="faq-title"><div className={styles.wrap}>
          <div className={styles.sectionHead}><div><p className={styles.eyebrow}>Before we begin</p><h2 id="faq-title" className={styles.title}>Your questions, answered.</h2></div><Link href="/contact" className={styles.textButton}>Have another question? <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
          <div className={styles.faqGrid}>{faqData.map((faq) => <details key={faq.q} className={styles.faq}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}</div>
        </div></section>

        <section className={`${styles.section} ${styles.soft}`} aria-labelledby="reviews-title"><div className={styles.wrap}>
          <div className={styles.sectionHead}><div><p className={styles.eyebrow}>From our clients</p><h2 id="reviews-title" className={styles.title}>The spaces. The people.</h2></div><p className={styles.headNote}>Browse client experiences with our interior design and execution work.</p></div>
          <div className={styles.reviews} role="region" aria-label="Client experiences, scroll for more" tabIndex={0}>{reviewsData.map((review) => <figure key={review.name} className={styles.review}><Quote size={22} color="#0a2e6f" aria-hidden="true" /><blockquote>{review.review}</blockquote><figcaption><p>{review.name}</p><span>{review.role}</span></figcaption></figure>)}</div>
        </div></section>

        <section className={styles.section}><div className={styles.wrap}><div className={styles.cta}>
          <div><p className={styles.eyebrow}>Let’s make it yours</p><h2 className={styles.title}>Your ideas. A space of your own.</h2><p>Tell us about your home or business. Share a catalogue page, a room measurement or a design you love, and let’s start planning.</p></div>
          <div className={styles.actions}><Link href="/contact" className={styles.primary}>Book a consultation <ArrowUpRight size={16} aria-hidden="true" /></Link><a href="tel:+919390719623" className={styles.secondary}><Phone size={15} aria-hidden="true" />Call us</a></div>
        </div></div></section>
      </main>
      <Footer />
    </>
  );
}
