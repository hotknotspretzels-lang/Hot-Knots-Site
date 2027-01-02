import Image from "next/image";
import Link from "next/link";
import {
  EXTRA_DIP,
  MENU_BOARD,
  TAX_NOTE,
  formatMenuPrice,
} from "@/lib/menu";
import { pageMetadata } from "@/lib/seo";
import styles from "./menu.module.css";

export const metadata = pageMetadata({
  title: "Menu",
  description:
    "Every Hot Knots pretzel is hand tied and dipped in hot butter. See the savory and sweet menu, from Salted w/ Cheese Dip to Strawberry Cheesecake.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <Image
          src="/logo-mark-pretzel.png"
          alt="Hot Knots Pretzels"
          width={176}
          height={176}
          className={styles.logo}
          loading="eager"
        />
        <p className={styles.kicker}>Fresh-baked · Hand Tied soft pretzels</p>
        <h1 className={styles.title}>The full pretzel menu</h1>
        <p className={styles.butterNote}>
          Every pretzel is hand tied and dipped in hot butter.
        </p>
        <p className={styles.brandLine}>Hand Tied. Real Butter.</p>
        <div className={styles.actions}>
          <Link href="/catering" className={styles.primaryButton}>
            Request Catering
          </Link>
          <Link href="/find-the-trailer" className={styles.secondaryButton}>
            Find the Trailer
          </Link>
        </div>
      </section>

      <section className={styles.board}>
        {MENU_BOARD.map((category) => (
          <div key={category.name} className={styles.section}>
            <div className={styles.sectionHead}>
              <span className={styles.rule} aria-hidden="true" />
              <h2 className={styles.sectionTitle}>{category.name}</h2>
              <span className={styles.rule} aria-hidden="true" />
            </div>
            <div className={styles.grid}>
              {category.items.map((item) => (
                <article key={item.name} className={styles.item}>
                  <div className={styles.photoWrap}>
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1100px) 260px, (min-width: 768px) 230px, 280px"
                      className={styles.photo}
                      loading="eager"
                    />
                  </div>
                  <div className={styles.copy}>
                    <h3 className={styles.itemName}>{item.name}</h3>
                    <p className={styles.price}>{formatMenuPrice(item.price)}</p>
                    <p className={styles.description}>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}

        <div className={styles.dipRow}>
          <div>
            <p className={styles.itemName}>{EXTRA_DIP.name}</p>
            <p className={styles.dipNote}>{EXTRA_DIP.note}</p>
          </div>
          <p className={styles.price}>{formatMenuPrice(EXTRA_DIP.price)}</p>
        </div>
        <p className={styles.taxNote}>{TAX_NOTE}</p>
      </section>

      <section className={styles.closer}>
        <div className={styles.closerRule} aria-hidden="true" />
        <h2 className={styles.closerTitle}>Feeding a crowd?</h2>
        <p className={styles.closerCopy}>
          Drop-Off Boxes are $6 per person with 1 pretzel per person. The
          On-Site Food Trailer is $8–$9 per person, depending on the pretzels
          chosen from this menu.
        </p>
        <p className={styles.closerFine}>
          Catering estimates are before tax. Tax is added on the final invoice.
        </p>
        <div className={styles.actions}>
          <Link href="/catering" className={styles.primaryButton}>
            See catering options
          </Link>
        </div>
      </section>
    </div>
  );
}
