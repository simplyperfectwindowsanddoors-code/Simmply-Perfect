import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./CompanyHero.module.css";

interface CompanyHeroProps {
  id: string;
  name: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: { src: string; alt: string };
  caption: { title: string; description: string };
  actions: { label: string; href: string; external?: boolean; icon?: LucideIcon }[];
  tags: { label: string; icon: LucideIcon }[];
  statistics?: { value: string; label: string }[];
  visual?: ReactNode;
  onImageClick?: () => void;
}

/** Shared company-page hero, styled to match the existing Interiors reference. */
export default function CompanyHero({ id, name, eyebrow, title, description, image, caption, actions, tags, statistics, visual, onImageClick }: CompanyHeroProps) {
  const photo = <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1280px) 630px, (min-width: 640px) 50vw, 100vw" className={styles.cover} />;

  return (
    <section className={styles.hero} aria-labelledby={`${id}-title`}>
      <div className={styles.wrap}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link><ChevronRight size={12} aria-hidden="true" /><span aria-current="page">{name}</span>
        </nav>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h1 id={`${id}-title`}>{title}</h1>
            <p className={styles.intro}>{description}</p>
            <div className={styles.actions}>
              {actions.map((action, index) => {
                const Icon = action.icon || (action.href.startsWith("#") ? ArrowDown : ArrowUpRight);
                const className = `${index === 0 ? styles.primary : styles.secondary} ${index > 1 ? styles.extraAction : ""}`;
                const content = <>{action.label}<Icon size={16} aria-hidden="true" /></>;
                return action.external ? <a key={action.href} href={action.href} target="_blank" rel="noopener noreferrer" className={className}>{content}</a> : <Link key={action.href} href={action.href} className={className}>{content}</Link>;
              })}
            </div>
            <ul className={styles.tags} aria-label={`${name} specialisms`}>
              {tags.map(({ label, icon: Icon }) => <li key={label}><Icon size={14} aria-hidden="true" />{label}</li>)}
            </ul>
          </div>
          <div className={styles.visual}>
            <div className={styles.image}>
              {visual || (onImageClick ? <button type="button" className={styles.imageButton} onClick={onImageClick} aria-label={`Enlarge ${image.alt.toLowerCase()}`}>{photo}</button> : photo)}
            </div>
            <div className={styles.caption}><p>{caption.title}</p><span>{caption.description}</span></div>
          </div>
        </div>
        {statistics && <div className={styles.proof} aria-label={`${name} experience`}>
          {statistics.map((statistic) => <div key={statistic.label}><strong>{statistic.value}</strong><span>{statistic.label}</span></div>)}
        </div>}
      </div>
    </section>
  );
}
