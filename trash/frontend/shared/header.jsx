"use client";

import Button from "@mui/material/Button";

import BProgressLink from "#/shared/bprogress-link";
import Settings from "#/shared/settings";
import AppLogo from "#/shared/app-logo";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import styles from "./header.module.css";

function HeaderLinks() {
  const pathname = usePathname();

  return (
    <>
      <BProgressLink path="/">
        <div
          className={
            styles.link +
            " " +
            (pathname === "/" ? styles.active : styles.disable)
          }
          style={
            pathname === "/"
              ? { color: "var(--palette-primary-main)" }
              : { color: "inherit" }
          }
        >
          Главная
        </div>
      </BProgressLink>
      {/* <BProgressLink path="/faq">
        <div
          className={
            styles.link +
            " " +
            (pathname === "/faq" ? styles.active : styles.disable)
          }
          style={
            pathname === "/faq" ? { color: "#0C68E9" } : { color: "inherit" }
          }
        >
          FAQ
        </div>
      </BProgressLink> */}
    </>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={styles.appbar + " " + (scrolled ? styles.shadow : "")}>
      <div
        className={styles.toolbar}
        style={
          scrolled
            ? {
                backdropFilter: "blur(6px)",
                backgroundColor:
                  "rgba(var(--palette-background-defaultChannel) / 0.8)",
              }
            : {}
        }
      >
        <div className={styles.container}>
          <AppLogo />
          <div style={{ flexGrow: 1 }} />
          <nav className={styles.nav + " " + "subtitle2"}>
            <HeaderLinks />
          </nav>
          <div className={styles.buttons}>
            <Settings />
            <BProgressLink path="/login">
              <Button className={styles.outlined}>Войти</Button>
            </BProgressLink>
            <BProgressLink path="/register">
              <Button className={styles.contained}>Создать аккаунт</Button>
            </BProgressLink>
          </div>
        </div>
      </div>
    </header>
  );
}
