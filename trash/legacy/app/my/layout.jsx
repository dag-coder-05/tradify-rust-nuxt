import ButtonBase from "@mui/material/ButtonBase";

import Image from "next/image";

import { Barlow } from "next/font/google";

import BLink from "#/shared/b-link";
import Logo from "#/shared/logo";

import Client, { SidebarLinks } from "./client";

import docs from "#/assets/docs.svg";

import styles from "./layout.module.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function MyLayout({ children }) {
  return (
    <>
      <div className={styles.sidebar}>
        <Logo className={styles.logo} />
        <nav className={styles.nav}>
          <header className={styles.header}>НАВИГАЦИЯ</header>
          <SidebarLinks />
        </nav>
        <div className={styles.grow} />
        <div className={styles.help}>
          <Image src={docs} alt="docs" priority />
          <h6 className={styles.hello + " " + "subtitle1"}>Привет 👋</h6>
          <p className={styles.question + " " + "body2"}>Нужна помощь?</p>
          <ButtonBase href="/faq" className={styles.faq} LinkComponent={BLink}>
            FAQ
          </ButtonBase>
        </div>
      </div>
      <Client>{children}</Client>
    </>
  );
}
