"use client";

import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

import { AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

import { usePathname } from "next/navigation";

import BLink from "#/shared/b-link";

import styles from "./layout.module.css";

const paths = ["general", "keys", "security"];

const tabs = [
  ["general", "Основное", "user-id-bold"],
  ["keys", "Ключи", "key-minimalistic-square-bold"],
  ["security", "Безопасность", "lock-keyhole-bold"],
];

export default function Wrapper({ children }) {
  const pathname = usePathname().split("/").at(-1);

  return (
    <>
      <Tabs value={paths.indexOf(pathname)} className={styles.tabs}>
        {tabs.map((tab) => (
          <Tab
            key={tab[0]}
            href={tab[0]}
            label={tab[1]}
            className={styles.tab}
            LinkComponent={BLink}
            icon={
              <Icon
                icon={"solar:" + tab[2]}
                width={24}
                className={styles.icon}
              />
            }
            style={
              pathname === tab[0]
                ? {
                    color: "var(--palette-text-primary)",
                  }
                : null
            }
          />
        ))}
      </Tabs>
      <AnimatePresence mode="wait">{children}</AnimatePresence>
    </>
  );
}
