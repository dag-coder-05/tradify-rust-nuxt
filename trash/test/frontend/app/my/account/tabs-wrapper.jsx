"use client";

import { AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Link from "next/link";

import { usePathname } from "next/navigation";

import styles from "./layout.module.css";

const paths = {
  "/my/account/general": 0,
  "/my/account/keys": 1,
  "/my/account/security": 2,
};

export default function TabsWrapper({ children }) {
  const pathname = usePathname();

  return (
    <>
      <Tabs
        value={paths[pathname]}
        className={styles.tabs}
        slotProps={{ indicator: { className: styles.indicator } }}
      >
        <Tab
          label="Основное"
          iconPosition="start"
          LinkComponent={Link}
          className={styles.tab}
          href="/my/account/general"
          replace
          icon={
            <Icon
              icon="solar:user-id-bold"
              style={{ marginRight: 8 }}
              width={24}
            />
          }
          style={{
            color:
              pathname === "/my/account/general"
                ? "var(--palette-text-primary)"
                : "var(--palette-text-secondary)",
          }}
        />
        <Tab
          label="Ключи"
          iconPosition="start"
          LinkComponent={Link}
          className={styles.tab}
          href="/my/account/keys"
          replace
          icon={
            <Icon
              icon="solar:key-minimalistic-square-bold"
              style={{ marginRight: 8 }}
              width={24}
            />
          }
          style={{
            color:
              pathname === "/my/account/keys"
                ? "var(--palette-text-primary)"
                : "var(--palette-text-secondary)",
          }}
        />
        <Tab
          label="Безопасность"
          iconPosition="start"
          LinkComponent={Link}
          className={styles.tab}
          href="/my/account/security"
          replace
          icon={
            <Icon
              icon="solar:lock-keyhole-bold"
              style={{ marginRight: 8 }}
              width={24}
            />
          }
          style={{
            color:
              pathname === "/my/account/security"
                ? "var(--palette-text-primary)"
                : "var(--palette-text-secondary)",
          }}
        />
      </Tabs>
      <AnimatePresence mode="wait">{children}</AnimatePresence>
    </>
  );
}
