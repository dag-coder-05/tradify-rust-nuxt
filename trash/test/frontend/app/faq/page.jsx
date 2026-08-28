import Image from "next/image";

import Header from "#/shared/header";
import Footer from "#/shared/footer";

import Accordions from "./accordions";

import styles from "./page.module.css";

import woman from "#/public/images/woman-1.webp";

export const metadata = {
  title: "FAQ | Tradify",
};

export default function FAQ() {
  return (
    <>
      <Header />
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
              className={styles.img}
              quality={100}
              height={320}
              width={320}
              src={woman}
              alt="FAQ"
              priority
            />
          </div>
        </section>
        <Accordions />
      </main>
      <Footer />
    </>
  );
}
