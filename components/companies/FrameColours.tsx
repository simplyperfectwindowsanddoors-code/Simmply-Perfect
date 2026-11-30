import Link from "next/link";
import LaminatedFramePreview from "./LaminatedFramePreview";
import styles from "./FrameColours.module.css";

type Finish = { name: string; image: string } | { name: string; colour: string };

const solidFinishes: Finish[] = [
  { name: "White", colour: "#ffffff" },
  { name: "Brown", colour: "#604234" },
  { name: "Gun Metal Grey", colour: "#19363e" },
  { name: "Black", colour: "#111111" },
];

const laminatedFinishes: Finish[] = [
  { name: "Walnut", image: "walnut" },
  { name: "Golden Oak", image: "golden-oak" },
  { name: "Red Oak", image: "red-oak" },
  { name: "Gun Metal Grey", image: "gun-metal-grey" },
  { name: "Jet Black", image: "jet-black" },
];

export default function FrameColours() {
  return (
    <>
      <ColourCollection
        id="solid-frame-colours"
        title="Solid frame colours."
        description="Explore White, Brown, Gun Metal Grey and Black for your window and door frames."
        finishes={solidFinishes}
        solid
      />
      <ColourCollection
        id="frame-colours"
        title="Laminated frame colours."
        description="Explore five frame finishes, from wood-grain tones to Gun Metal Grey and Jet Black."
        finishes={laminatedFinishes}
      />
    </>
  );
}

function ColourCollection({ id, title, description, finishes, solid = false }: {
  id: string;
  title: string;
  description: string;
  finishes: Finish[];
  solid?: boolean;
}) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={styles.wrap}>
        <div className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>The finish collection</p>
            <h2 id={`${id}-title`}>{title}</h2>
            <p className={styles.intro}>{description}</p>
          </div>
          <Link href="/contact" className={styles.contact}>Discuss frame colours</Link>
        </div>
        {!solid && <p id="laminated-colour-zoom-hint" className={styles.zoomHint}>Hover over a frame edge, or tap a frame, for a closer look. Use arrow keys to inspect each edge.</p>}
        <ul className={`${styles.grid} ${solid ? styles.solidGrid : ""}`} aria-label={solid ? "Solid frame colour options" : "Laminated frame colour options"}>
          {finishes.map((finish) => (
            <li key={finish.name} className={styles.card}>
              <figure>
                {"colour" in finish ? (
                  <div className={`${styles.image} ${styles.swatch}`} style={{ backgroundColor: finish.colour }} aria-hidden="true" />
                ) : (
                  <div className={styles.image}>
                    <LaminatedFramePreview name={finish.name} image={finish.image} imageClassName={styles.photo} />
                  </div>
                )}
                <figcaption>{finish.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
