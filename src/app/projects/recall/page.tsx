import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/ui/section";
import { BetaThemes } from "@/features/recall/beta-themes";
import { BetaFeedback } from "@/features/recall/beta-feedback";
import {
  betaDownload,
  betaIdentity,
  betaCertificate,
  betaTag,
  betaSource,
  betaEvidence,
} from "@/features/recall/beta-release";
import { continuumDownload } from "@/features/recall/continuum-release";
import {
  platinumModelRelease,
  platinumModelNotices,
  platinumModelLicense,
} from "@/features/recall/platinum-release";
import styles from "@/features/recall/beta.module.css";
const title = "Recall by Ladimus — Public Android Beta";
const description =
  "Some things are too important to forget. Your private second memory for notes, photos, screenshots and links. Explore Build 31: effortless saving, large photographs, visual Search and optional on-device AI. Download the Android beta.";
export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://ladimus-portfolio.vercel.app"),
  alternates: { canonical: "/projects/recall" },
  icons: {
    icon: "/images/recall/beta/icon.png",
    apple: "/images/recall/beta/icon.png",
  },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/projects/recall",
    images: [
      {
        url: "/images/recall/beta31/social.png",
        width: 1200,
        height: 630,
        alt: "Official Recall public beta icon and authentic synthetic Build 31 Home in a decorative composition.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/recall/beta31/social.png"],
  },
};
const chapters = [
  [
    "The foundation",
    "First, a place to keep it.",
    "Local notes and links, protected storage and a way back to what mattered. The first encrypted memory experience.",
  ],
  [
    "Teaching Recall to read",
    "Screenshots became searchable.",
    "OCR brought the words inside images into retrieval. A saved screen could become something you could find again.",
  ],
  [
    "Teaching Recall to understand",
    "Beyond the exact words.",
    "Local AI and source-grounded retrieval added meaning, with encrypted derived indexes and links back to the evidence.",
  ],
  [
    "Project Eidolon",
    "From words to the image itself.",
    "Visual understanding and independent pixel search arrived alongside original-source preservation and evolving theme personalization.",
  ],
  [
    "Platinum Ascension · Build 27",
    "More intelligence. Your choice.",
    "Verified optional model packs could be downloaded, installed and activated inside Recall.",
  ],
  [
    "Project Convergence · Build 28",
    "One place to Search.",
    "Find and Ask became unified Search. Automatic Vision gained a review experience: approve, edit or reject.",
  ],
  [
    "Project Continuum · Build 29",
    "Work that can find its way back.",
    "Recoverable analysis and optional, scoped background completion made Android’s interruptions part of the design.",
  ],
  [
    "First Impression · Build 30",
    "A more welcoming memory.",
    "Compact Home, meaningful previews, simpler Settings, refined accessibility and the official Emerald Memory Vault icon.",
  ],
  [
    "Public beta · The opening",
    "The next chapter includes you.",
    "Recall opens to its first public beta audience. Try it, tell us what works and help shape what comes next.",
  ],
  [
    "Operation Frictionless · Build 31",
    "Saving should feel this simple.",
    "We removed unnecessary limits on large photographs, brought notes, links and images into one Save experience, and made visual Search and full-screen viewing more natural. The current public beta is ready for you to explore.",
  ],
];
function Phone({
  file,
  alt,
  hero = false,
  current = false,
}: {
  file: string;
  alt: string;
  hero?: boolean;
  current?: boolean;
}) {
  return (
    <div className={styles.phone}>
      <Image
        src={`/images/recall/${current ? "beta31" : "beta"}/${file}.webp`}
        width={720}
        height={1600}
        alt={alt}
        sizes="(max-width: 600px) 76vw, (max-width: 1000px) 300px, 330px"
        preload={hero}
      />
    </div>
  );
}
export default function RecallPage() {
  const download = betaDownload(),
    historical = continuumDownload();
  return (
    <div className={styles.page}>
      <Section aria-labelledby="recall-title" className={styles.hero}>
        <a className={styles.back} href="/work">
          All work
        </a>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <div className={styles.brand}>
              <Image
                src="/images/recall/beta/icon.png"
                width={68}
                height={68}
                alt="Official Recall Emerald Memory Vault app icon"
                preload
              />
              <span>
                RECALL <small>BY LADIMUS</small>
              </span>
            </div>
            <p className={styles.eyebrow}>
              <span className={styles.dot} />
              RECALL BY LADIMUS · PUBLIC BETA
            </p>
            <h1 id="recall-title">
              Some things are too important <em>to forget.</em>
            </h1>
            <p className={styles.intro}>
              Your private second memory. Save notes, photos, screenshots and
              links, then find what matters with intelligent Search and
              on-device AI.
            </p>
            <div className={styles.actions}>
              {download ? (
                <a
                  className={styles.primary}
                  href={download}
                  aria-describedby="beta-summary"
                >
                  Download Recall Beta for Android
                </a>
              ) : (
                <a className={styles.secondary} href="#beta">
                  Download verification pending
                </a>
              )}
              <a className={styles.textLink} href="#inside">
                Explore What’s Inside
              </a>
            </div>
            <p id="beta-summary" className={styles.caption}>
              Build 31 · Android 7.0+ · ARM64 / x86_64 · 568.3 MB APK
              <br />
              Early access is here. Help shape the next chapter of Recall.
            </p>
            <a className={styles.textLink} href="#android-installation">
              Installation &amp; beta limitations
            </a>
          </div>
          <figure className={styles.heroVisual}>
            <span className={styles.orbit} aria-hidden="true" />
            <Phone
              file="home"
              current
              hero
              alt="Actual Build 31 Home with recent synthetic memories, image thumbnails, notes and links."
            />
            <figcaption className={styles.caption}>
              Build 31 Home · Synthetic fixture render
              <br />
              Real interface. No personal memories.
            </figcaption>
          </figure>
        </div>
        <nav className={styles.sectionNav} aria-label="Explore Recall">
          <a href="#inside">The experience</a>
          <a href="#themes">Four atmospheres</a>
          <a href="#journey">The journey</a>
          <a href="#beta">Join the beta</a>
        </nav>
      </Section>
      <Section aria-labelledby="beginning" className={styles.opening}>
        <p className={styles.eyebrow}>WHY RECALL EXISTS</p>
        <h2 id="beginning">
          Saving something isn’t the same
          <br />
          as <em>finding it again.</em>
        </h2>
        <div className={styles.openingCopy}>
          <p>
            It started with a simple problem. We save screenshots, photos, links
            and reminders because we know they’ll matter later. Then the moment
            comes, and the thing we saved is somewhere we can’t quite remember.
          </p>
          <p>
            Recall was built to close that gap. A private place to keep what
            matters, with more ways to find your way back.
          </p>
        </div>
      </Section>
      <Section id="inside" aria-labelledby="save-heading" className={styles.homeSection}>
        <div className={styles.featureGrid}>
          <figure className={styles.homeVisual}>
            <Phone current file="save-attachment" alt="Actual Build 31 universal Save composer with an attached synthetic photograph and a caption." />
            <figcaption className={styles.caption}>Build 31 · Real Save composer · Synthetic photograph</figcaption>
          </figure>
          <div className={styles.featureCopy}>
            <p className={styles.eyebrow}>01 / SAVE SOMETHING THAT MATTERS</p>
            <h2 id="save-heading">Saving memories should be <em>effortless.</em></h2>
            <p>Type something. Paste a link. Attach a photograph. Recall takes care of the rest.</p>
            <ul className={styles.featureList}>
              <li><strong><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m8 12 6-6a3 3 0 0 1 4 4l-8 8a5 5 0 0 1-7-7l9-9M6 14l8-8" /></svg> One place to Save.</strong> Use Attach images for one photograph or a batch; each keeps its own original and Search identity. Notes and standalone links are recognized automatically, without a content-type selector.</li>
              <li><strong>Your words give it meaning.</strong> Add an optional caption. Choose whether to use local AI descriptions, then approve, edit or reject them.</li>
              <li><strong>Right there on Home.</strong> Compact rows, recognizable thumbnails and evidence-based previews put recent memories within reach. Scrolling never starts expensive inference.</li>
            </ul>
            <h3>Your camera roll belongs in your memories.</h3>
            <p>Preserve large photographs at their original quality in encrypted storage. Recall creates bounded previews for display and analysis without replacing the saved original.</p>
            <p className={styles.caption}>Formats and previews depend on Android and the device. HEIC/AVIF preview or AI support can vary; import still has safety and resource limits.</p>
            <details className={styles.disclosure}>
              <summary>Start with a blank canvas</summary>
              <Phone current file="save-composer" alt="Actual Build 31 empty Save composer: type, paste or attach." />
            </details>
          </div>
        </div>
      </Section>
      <Section
        id="search"
        aria-labelledby="search-heading"
        className={styles.searchSection}
      >
        <div className={styles.featureGrid}>
          <div className={styles.featureCopy}>
            <p className={styles.eyebrow}>02 / SEARCH NATURALLY</p>
            <h2 id="search-heading">
              See what you were
              <br />
              <em>looking for.</em>
            </h2>
            <p className={styles.query}>“Afternoon ride”</p>
            <p>
              You don’t always remember a filename. Search can bring together
              saved text, screenshot OCR, semantic matches, Vision descriptions
              and independent visual matches from image pixels.
            </p>
            <p>
              Check why a result matched. Open its original. Stay connected to
              the source.
            </p>
            <p className={styles.caption}>
              Natural-language concept retrieval, not an unrestricted
              conversational answer engine. Advanced matches require optional
              models and indexing; results can be uncertain.
            </p>
          </div>
          <figure className={styles.screenFigure}>
            <Phone
              current
              file="search"
              alt="Actual Build 31 Search showing a synthetic photograph thumbnail and its saved caption."
            />
            <figcaption className={styles.caption}>
              Build 31 Search · Synthetic fixture · Saved-caption match
            </figcaption>
          </figure>
        </div>
      </Section>
      <Section id="viewer" aria-labelledby="viewer-heading" className={styles.homeSection}>
        <div className={styles.featureGrid}>
          <figure className={styles.screenFigure}>
            <Phone current file="image-viewer" alt="Actual Build 31 full-screen viewer displaying the original approved synthetic bicycle photograph." />
            <figcaption className={styles.caption}>Build 31 original viewer · Synthetic photograph</figcaption>
          </figure>
          <div className={styles.featureCopy}>
            <p className={styles.eyebrow}>A CLOSER LOOK</p>
            <h2 id="viewer-heading">Every detail, <em>right where you left it.</em></h2>
            <p>Open a saved photograph full screen. Pinch to zoom, double tap to enlarge or reset, and drag to pan. Portrait or landscape, your original remains preserved and protected by vault access.</p>
            <p>Go back to the memory for image details and AI review. The description can change; the original stays yours.</p>
            <p className={styles.caption}>This is a static capture of the real viewer. Gesture behavior is covered by qualified Android testing; the screenshot does not demonstrate a live gesture. Physical Fold 7 acceptance remains pending.</p>
          </div>
        </div>
      </Section>
      <Section
        id="vision"
        aria-labelledby="vision-heading"
        className={styles.visionSection}
      >
        <p className={styles.eyebrow}>03 / SEARCHABLE VISUAL MEMORIES</p>
        <h2 id="vision-heading">
          Save a photo.
          <br />
          <em>Let Recall understand it.</em>
        </h2>
        <div className={styles.featureGrid}>
          <figure className={styles.screenFigure}>
            <Phone
              file="vision"
              alt="Actual Build 30 Vision review of a synthetic photo, with labelled AI interpretation and user controls."
            />
            <figcaption className={styles.caption}>
              Actual Build 30 review · Synthetic fixture render
            </figcaption>
          </figure>
          <div className={styles.featureCopy}>
            <p>
              With the optional local Vision model, Recall can suggest a title,
              description and searchable visual concepts. Your photograph stays
              the original. The AI’s interpretation stays an interpretation.
            </p>
            <ol className={styles.reviewSteps}>
              <li>
                <span>01</span>
                <div>
                  <h3>Save the original.</h3>
                  <p>Your image is preserved before analysis begins.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Review what AI sees.</h3>
                  <p>Generated text is labelled and may be wrong.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Keep the final say.</h3>
                  <p>Approve, edit, reject or regenerate the description.</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </Section>
      <Section
        id="processing"
        aria-labelledby="processing-heading"
        className={styles.processingSection}
      >
        <div className={styles.processingGrid}>
          <div className={styles.featureCopy}>
            <p className={styles.eyebrow}>
              04 / INTELLIGENCE THAT RESPECTS YOUR TIME
            </p>
            <h2 id="processing-heading">
              Let it work
              <br />
              <em>while you live.</em>
            </h2>
            <p>
              Save first. Analyze in a recoverable queue. When eligible,
              optionally let an already-authorized photo finish while you step
              away.
            </p>
            <p>
              Automatic analysis is a separate choice from background
              continuation. The vault still locks, and protected results wait
              for your normal authentication.
            </p>
            <p className={styles.caption}>
              Background completion defaults Off on supported Android 15+
              devices, with notifications and informed opt-in. Android can stop
              it. Earlier Android pauses for recovery; uninterrupted execution
              is not guaranteed.
            </p>
          </div>
          <div
            className={styles.processFlow}
            aria-label="Recoverable analysis workflow"
          >
            <p className={styles.caption}>
              PROCESSING FLOW · PRODUCT ILLUSTRATION
            </p>
            <ol>
              <li>
                <span>01</span>
                <strong>Original safely saved</strong>
                <p>Analysis can wait.</p>
              </li>
              <li>
                <span>02</span>
                <strong>One authorized task</strong>
                <p>Queue, pause, cancel or recover.</p>
              </li>
              <li>
                <span>03</span>
                <strong>Vault locks</strong>
                <p>
                  The private worker has no vault key or general memory access.
                </p>
              </li>
              <li>
                <span>04</span>
                <strong>Return on your terms</strong>
                <p>Authenticate to review the result.</p>
              </li>
            </ol>
          </div>
        </div>
        <details className={styles.disclosure}>
          <summary>
            See the actual analysis queue and separate processing controls
          </summary>
          <div className={styles.proofScreens}>
            <figure className={styles.screenFigure}>
              <Phone
                file="queue"
                alt="Actual Build 30 queue: zero waiting, four descriptions ready for review. Completed work, not active inference."
              />
              <figcaption className={styles.caption}>
                Actual queue · 0 waiting / 4 reviews
                <br />
                Synthetic render; not a live background task.
              </figcaption>
            </figure>
            <figure className={styles.screenFigure}>
              <Phone
                file="settings"
                alt="Actual Build 30 Processing settings: automatic photo analysis On, separate background continuation Off."
              />
              <figcaption className={styles.caption}>
                Separate automatic/background controls
                <br />
                Actual Build 30 synthetic render.
              </figcaption>
            </figure>
          </div>
        </details>
      </Section>
      <Section
        id="privacy"
        aria-labelledby="privacy-heading"
        className={styles.privacySection}
      >
        <Image
          src="/images/recall/beta/icon.png"
          width={96}
          height={96}
          alt="Recall Emerald Memory Vault"
        />
        <p className={styles.eyebrow}>05 / PRIVACY BELONGS TO YOU</p>
        <h2 id="privacy-heading">
          Your memories.
          <br />
          Your device. <em>Your control.</em>
        </h2>
        <div className={styles.privacyGrid}>
          <div>
            <h3>A private encrypted vault.</h3>
            <p>
              SQLCipher protects local storage, with Android Keystore
              integration and optional authentication protection. App capture
              protection stays enabled.
            </p>
          </div>
          <div>
            <h3>Intelligence stays local.</h3>
            <p>
              AI analysis runs on your device. Optional model packs need a
              network download; your choices control which capabilities are
              installed.
            </p>
          </div>
          <div>
            <h3>Interpretations belong to you.</h3>
            <p>
              Inspect the original, review generated descriptions and decide
              what to keep. No claim of perfect protection or external security
              certification.
            </p>
          </div>
        </div>
      </Section>
      <Section
        id="themes"
        aria-labelledby="themes-heading"
        className={styles.themeSection}
      >
        <p className={styles.eyebrow}>06 / MAKE RECALL YOURS</p>
        <h2 id="themes-heading">
          One memory app.
          <br />
          <em>Your atmosphere.</em>
        </h2>
        <BetaThemes />
      </Section>
      <Section
        id="journey"
        aria-labelledby="journey-heading"
        className={styles.journeySection}
      >
        <p className={styles.eyebrow}>THE ROAD TO PUBLIC BETA</p>
        <h2 id="journey-heading">
          Built one memory
          <br />
          <em>at a time.</em>
        </h2>
        <p className={styles.journeyIntro}>
          First, save. Then read. Understand. Search. Recover. And finally,
          welcome people into a more refined experience. Each chapter made the
          next one possible.
        </p>
        <ol className={styles.timeline}>
          {chapters.map(([phase, heading, text], i) => (
            <li key={phase}>
              <span className={styles.chapterNumber}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className={styles.eyebrow}>{phase}</p>
                <h3>{heading}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className={styles.caption}>
          Authentic development phases, not a calendar of historical public
          releases. Progress is ongoing; the beta is an invitation to help
          refine it.
        </p>
      </Section>
      <Section
        id="beta"
        aria-labelledby="beta-heading"
        className={styles.betaSection}
      >
        <div className={styles.invitation}>
          <Image
            src="/images/recall/beta/icon.png"
            width={80}
            height={80}
            alt="Official Recall icon"
          />
          <p className={styles.eyebrow}>THE NEXT CHAPTER</p>
          <h2 id="beta-heading">
            Be part of what
            <br />
            <em>Recall becomes.</em>
          </h2>
          <p>
            Recall is entering public beta, and I’d love for you to try it. Save
            something you care about, see how it works, and tell us what could
            be better.
          </p>
          <p>Your feedback will help shape what comes next.</p>
          <div className={styles.actions}>
            {download ? (
              <a className={styles.primary} href={download}>
                Download Android Beta
              </a>
            ) : (
              <p role="status">
                Download unavailable: exact artifact verification is incomplete.
              </p>
            )}
            <a className={styles.secondary} href="#feedback">
              Share Feedback
            </a>
            <a className={styles.textLink} href="#android-installation">
              How to Install
            </a>
          </div>
          <p className={styles.caption}>
            Public Android Beta · Build 31 · 568,318,854 bytes (568.3 MB / 542.0
            MiB)
            <br />
            Direct APK from the official Ladimus GitHub release channel. No
            GitHub account needed.
          </p>
        </div>
        <div id="android-installation" className={styles.installation}>
          <p className={styles.eyebrow}>GETTING STARTED</p>
          <h3>From download to your first memory.</h3>
          <ol>
            <li>
              <strong>Download the official Build 31 APK.</strong> Use the
              button on this page. Android 7.0+ (API 24), ARM64 or x86_64; allow
              room for the 568.3 MB download and installation.
            </li>
            <li>
              <strong>Open the downloaded file.</strong> Use your browser’s
              download list or Android Files. Keep Play Protect enabled; you may see installation-source or Play Protect prompts. Allow
              installation from your chosen source only when Android prompts;
              you can turn that permission off afterward.
            </li>
            <li>
              <strong>Open Recall and set up your vault.</strong> Review
              Settings and optional app lock. Existing compatible QA users
              should authenticate normally after updating.
            </li>
            <li>
              <strong>Choose optional local AI.</strong> Settings → Platinum AI
              offers verified model downloads. Use Wi-Fi, check displayed
              storage requirements and keep sufficient battery. Packs need about
              2.42 GB of additional compressed downloads plus installation
              space. Full capabilities require the supported 6 GB memory tier,
              available resources and acceptable thermal state; core features
              remain available without them.
            </li>
            <li>
              <strong>Save something and try Search.</strong> Start with
              disposable test information. Open the matching source and review
              any AI interpretation.
            </li>
          </ol>
          <p>
            <strong>
              Already using a compatible QA build? Upgrade in place. Do not
              uninstall Recall or clear app data.
            </strong>{" "}
            Preserve your vault and models. Stop on signing or downgrade errors.
            Historical APK availability does not mean an updated vault can
            safely downgrade.
          </p>
          <details className={styles.disclosure}>
            <summary>Beta limitations &amp; data protection</summary>
            <p>
              This is beta software and may contain bugs. Software Gate A is
              GREEN; physical Z Fold 7 Gate B acceptance remains pending.
              Physical ARM64 execution, OEM interruptions, foldable behavior and
              battery/thermal performance require further hardware acceptance.
              No device-wide guarantee or independent security certification is
              claimed.
            </p>
            <p>
              Use disposable information while evaluating it. There is no
              qualified recovery/export or device-transfer path. Device/key
              loss, uninstalling or clearing data can permanently lose access.
              This direct-distribution beta retains the QA package and signer
              for compatible upgrades; future Google Play migration is not
              promised. Recall is not yet a Google Play release.
            </p>
            <p>
              AI can be inaccurate. Advanced capabilities depend on installed
              models, resources and Android version. Native model search
              currently scans up to 500 indexed memories; optional pixel
              indexing can take several minutes the first time. HEIC/AVIF previews and AI support vary by device. Unrestricted conversational
              answers and image chat remain disabled.
            </p>
            <p>
              Automatic analysis defaults On for eligible new photos when no
              preference exists; explicit Off is preserved. Background
              continuation defaults Off, requires informed opt-in and
              notifications on Android 15+, and holds only one authorized
              photo/task key for up to five minutes. Vault lock occurs after
              thirty seconds. Android can stop work; authentication is required
              to apply protected results.
            </p>
          </details>
          <details className={styles.disclosure}>
            <summary>Exact Build 31 identity &amp; verified download</summary>
            <dl className={styles.identity}>
              <dt>Version / build</dt>
              <dd>0.7.0-qa / 31 · public beta distribution</dd>
              <dt>Package</dt>
              <dd>engineering.ladimus.recall.qa.ascension</dd>
              <dt>APK</dt>
              <dd>{betaIdentity.filename}</dd>
              <dt>SHA-256</dt>
              <dd>
                <code>{betaIdentity.sha256}</code>
              </dd>
              <dt>Bytes</dt>
              <dd>{betaIdentity.bytes}</dd>
              <dt>Signing certificate SHA-256</dt>
              <dd>
                <code>{betaCertificate}</code>
              </dd>
              <dt>Release tag</dt>
              <dd>{betaTag}</dd>
              <dt>Product / qualification evidence</dt>
              <dd>
                <code>
                  {betaSource}
                  <br />
                  {betaEvidence}
                </code>
              </dd>
            </dl>
            <p>
              The exact signed APK is unchanged. Download availability requires
              a matching local signature, GitHub asset size/digest, explicit
              Directive 017 authorization and complete anonymous streamed
              checksum verification. Identity verification is not
              physical-device acceptance.
            </p>
            <p>
              <a href={platinumModelRelease}>Optional model information</a> ·{" "}
              <a href={platinumModelNotices}>Model provenance &amp; notices</a>{" "}
              · <a href={platinumModelLicense}>Apache-2.0 licenses</a>
            </p>
          </details>
          <details className={styles.disclosure}>
            <summary>Historical reference &amp; visual provenance</summary>
            <p>
              <a href="https://github.com/Wumbologist-1/recall-android-releases/releases/tag/v0.7.0-beta.30">Build 30 release history</a> remains preserved. Build 29 remains a historical QA artifact.{" "}
              {historical && <a href={historical}>Historical Build 29 APK</a>} —
              availability is not a safe downgrade instruction. Earlier release
              records remain preserved.
            </p>
            <p>
              Build 31 Home, Save, Search and viewer images are genuine renders of the exact signed qualified APK (459b4ec), using approved synthetic fixtures. No founder photographs are used. Theme images are genuine Build 30 synthetic-fixture
              renders from qualified source 9bd9a79. Final signed e476f24
              changes only three image-detail labels; Home and theme source is
              unchanged. Vision, queue and processing Settings are e476f24 renders. No
              personal vault content is shown. The separate authorized QA probe
              asserts FLAG_SECURE; production capture protection was never
              weakened. The process flow and phone framing are product
              illustrations/decorative compositions, not captured Android
              hardware. Older Build 10/14 media is not presented as Build 30.
            </p>
          </details>
        </div>
        <div id="feedback">
          <BetaFeedback />
        </div>
      </Section>
    </div>
  );
}
