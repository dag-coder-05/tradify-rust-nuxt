"use client";

import { useEffect, useState } from "react";

import styles from "./appbar.module.css";

export default function Appbar({ className, children }) {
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
    <div
      className={
        styles.default +
        " " +
        className +
        " " +
        (scrolled ? styles.scrolled : "")
      }
    >
      {children}
    </div>
  );
}
