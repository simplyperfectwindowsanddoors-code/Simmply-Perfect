import Link from "next/link";
import LaminatedFramePreview from "./LaminatedFramePreview";
import SolidColourCarousel, { type SolidColour } from "./SolidColourCarousel";
import styles from "./FrameColours.module.css";

type Finish = { name: string; image: string } | SolidColour;

const solidFinishes: SolidColour[] = [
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
        {!solid && <p id="laminated-colour-zoom-hint" className={styles.zoomHint}><span className={styles.desktopZoomHint}>Hover over a frame edge, or tap a frame, for a closer look. Use arrow keys to inspect each edge.</span><span className={styles.mobileZoomHint}>Tap a frame corner for a closer look. Use arrow keys to move across the finish.</span></p>}
        {solid ? <SolidColourCarousel colours={finishes.filter((finish): finish is SolidColour => "colour" in finish)} /> : <ul className={styles.grid} aria-label="Laminated frame colour options">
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
                <figcaption><span>{finish.name}</span><span className={styles.mobileInspectHint}>Tap the frame for a closer look.</span><span className={styles.mobileDetail}>Corner close-up</span></figcaption>
              </figure>
            </li>
          ))}
        </ul>}
      </div>
    </section>
  );
}
