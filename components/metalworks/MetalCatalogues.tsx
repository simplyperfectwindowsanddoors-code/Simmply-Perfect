import CatalogueExplorer from "@/components/interiors/CatalogueExplorer";
import { metalworkCatalogues } from "@/data/metalwork-catalogues";
import styles from "@/components/interiors/Interiors.module.css";

export default function MetalCatalogues() {
  return (
    <section id="catalogues" className={`${styles.page} ${styles.section} ${styles.metalSection}`} aria-labelledby="metal-catalogues-title">
      <div className={styles.wrap}>
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.eyebrow}>The metalwork design library</p>
            <h2 id="metal-catalogues-title" className={styles.title}>Find the right design.</h2>
            <p className={styles.sectionText}>Explore our MS main gate, MS safety door and window grill catalogues. Shortlist the designs you like, then share the page numbers and your opening measurements with us.</p>
          </div>
          <p className={styles.headNote}>Read a catalogue here, open the PDF in a new tab or download a copy for your project.</p>
        </div>
        <CatalogueExplorer catalogues={metalworkCatalogues} context="metalworks" />
      </div>
    </section>
  );
}
