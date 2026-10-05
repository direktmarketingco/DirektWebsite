import {
  siFacebook,
  siGoogleads,
  siGoogleanalytics,
  siGooglemaps,
  siInstagram,
  siMessenger,
  siMeta,
  siThreads,
  siTiktok,
  siWhatsapp,
  siYoutube,
  type SimpleIcon,
} from "simple-icons";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import styles from "./channels.module.css";

/** The platforms Direkt works on. Brand marks appear only here on the whole site. */
const channels: SimpleIcon[] = [
  siInstagram,
  siFacebook,
  siTiktok,
  siGoogleads,
  siYoutube,
  siMeta,
  siWhatsapp,
  siMessenger,
  siGooglemaps,
  siGoogleanalytics,
  siThreads,
];

function Mark({ icon }: { icon: SimpleIcon }) {
  return (
    <svg viewBox="0 0 24 24" focusable="false" className={styles.mark}>
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}

/**
 * The channel strip under the hero: the only marquee on the site. The moving
 * row is decorative (aria-hidden, two copies for a seamless loop); a visually
 * hidden list names every channel for screen readers.
 */
export function Channels({ dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="home-channels-title" className={styles.root}>
      <div className="page-x grid grid-cols-12 items-center gap-x-4 gap-y-7 md:gap-x-6">
        <h2
          id="home-channels-title"
          className="type-small col-span-12 max-w-[24ch] font-[560] text-muted md:col-span-4 lg:col-span-3"
        >
          {dict.home.channels.label}
        </h2>

        <ul className="sr-only">
          {channels.map((icon) => (
            <li key={icon.slug}>{icon.title}</li>
          ))}
        </ul>

        <div
          aria-hidden="true"
          className={`marquee col-span-12 -mr-5 -ml-5 md:col-span-8 md:-mr-8 md:ml-0 lg:col-span-9 xl:-mr-12 ${styles.viewport}`}
        >
          <div className={`marquee-track ${styles.track} text-ink/70`}>
            {[0, 1].map((copy) => (
              <div key={copy} data-copy={copy} className={styles.set}>
                {channels.map((icon) => (
                  <span
                    key={icon.slug}
                    className={`${styles.item} transition-colors duration-300 hover:text-ink`}
                  >
                    <Mark icon={icon} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
