import Image from "next/image";

import Link from "next/link";

import Appbar from "#/shared/appbar";
import Logo from "#/shared/logo";

import Accordions from "./accordions";

import woman from "#/assets/woman-1.webp";

import styles from "./page.module.css";

export const metadata = {
  title: "FAQ | Tradify",
};

export default function FAQ() {
  return (
    <>
      <Appbar />
      <main>
        <section className={styles.window}>
          <div className={styles.container + " " + styles.overlay}>
            <div className={styles.text}>
              <h1 className={styles.h1}>FAQ</h1>
              <h6 className={styles.h6}>
                В этом справочном разделе вы найдёте всю основную информацию для
                понятия устройства сервиса
              </h6>
            </div>
            <Image
              alt="FAQ"
              src={woman}
              width={320}
              height={320}
              quality={100}
              priority
              className={styles.img}
            />
          </div>
        </section>
        <Accordions />
      </main>
      <footer className={styles.footer}>
        <div>
          <Logo />
          <div className="caption">© Все права защищены</div>
          <hr className={styles.divider} />
          <Link href="/policy">
            <div className={styles.link + " " + "subtitle2"}>
              Политика конфиденциальности
            </div>
          </Link>
        </div>
      </footer>
    </>
  );
}
