import Image from "next/image";
import {recallScreens, recallScreenPath} from "./screens";
import styles from "./recall.module.css";

export function RecallVisual({hero = false}: {hero?: boolean}) {
  return <figure className={`${styles.visual} ${hero ? styles.heroVisual : ""}`} aria-label="Recall Build 30 public Android beta">
    <div className={styles.visualLabel}><span>RECALL BY LADIMUS</span><span>Build 30 · Public Beta</span></div>
    <div className={styles.device}><Image src="/images/recall/beta/home-core.webp" width={720} height={1600} sizes={hero ? "(max-width:640px) 72vw, 280px" : "220px"} alt="Actual Build 30 compact Home with saved memories and Search. Synthetic QA fixture render." preload={hero}/></div>
    <figcaption>Build 30 · Synthetic fixture render · No personal memories</figcaption>
  </figure>;
}

export function RecallGallery() {
  return <div className={styles.gallery}>
    {recallScreens.slice(1).map(screen => <figure key={screen.id} id={`screen-${screen.id}`} className={styles.screen}>
      <a href={recallScreenPath(screen.file)} target="_blank" rel="noopener noreferrer" className={styles.screenLink} aria-label={`View full-size ${screen.id} capture`}>
        <div className={styles.device}><Image src={recallScreenPath(screen.file)} width={1080} height={2400} sizes="(max-width: 767px) 280px, (max-width: 1023px) 290px, 300px" alt={screen.alt} /></div>
      </a>
      <figcaption><h3>{screen.title}</h3><p>{screen.caption}</p><a href={recallScreenPath(screen.file)} target="_blank" rel="noopener noreferrer">Full-size capture ↗</a></figcaption>
    </figure>)}
  </div>;
}
