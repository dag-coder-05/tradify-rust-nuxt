"use client";

import ClickAwayListener from "@mui/material/ClickAwayListener";
import IconButton from "@mui/material/IconButton";
import ButtonBase from "@mui/material/ButtonBase";
import Popper from "@mui/material/Popper";

import { Toaster } from "sonner";
import { Icon } from "@iconify/react";
import Link from "next/link";

import { useState, useEffect, createContext } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Progress } from "@bprogress/core";
import { motion } from "framer-motion";

import Settings from "#/shared/settings";
import Appbar from "#/shared/appbar";
import BLink from "#/shared/b-link";

import signature from "#/utils/signature";

import styles from "./client.module.css";
import "./shared.css";

export const UserContext = createContext();

function AppbarAction({ name, email }) {
  const router = useRouter();

  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <>
      <motion.div
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <IconButton
          className={styles.action}
          onClick={(e) => setAnchorEl(e.currentTarget)}
        >
          <div className={styles.avatar}>{name?.charAt(0).toUpperCase()}</div>
        </IconButton>
      </motion.div>
      <Popper open={!!anchorEl} anchorEl={anchorEl} placement="bottom-start">
        <ClickAwayListener onClickAway={() => setAnchorEl(null)}>
          <div className={styles.popper + " " + "dropdown-paper"}>
            <Link
              href="/my/account/general"
              className={styles.user}
              onClick={() => {
                setAnchorEl(null);
                Progress.done(true);
              }}
            >
              <h6 className={styles.name + " " + "subtitle2"}>{name}</h6>
              <p className={styles.email + " " + "body2"}>{email}</p>
            </Link>
            <hr className="divider" />
            <ButtonBase
              className={styles.signout}
              onClick={() => {
                router.prefetch("/login");

                fetch(process.env.NEXT_PUBLIC_AUTH_PROXY + "/logout", {
                  method: "POST",
                }).then((res) => {
                  if (res.status === 204) {
                    Progress.done(true);
                    router.push("/login");
                  }
                });
              }}
            >
              <Icon icon="line-md:logout" width={20} />
              Выйти
            </ButtonBase>
          </div>
        </ClickAwayListener>
      </Popper>
    </>
  );
}

export function SidebarLinks() {
  const pathname = usePathname();

  return (
    <>
      <ButtonBase
        href="/my/overview"
        LinkComponent={BLink}
        className={
          styles.link + (pathname === "/my/overview" ? " " + styles.active : "")
        }
      >
        <div
          className={styles.mask}
          style={{
            "--i": "url(/overview.svg)",
          }}
        />
        Главная
      </ButtonBase>
      <ButtonBase
        href="/my/trades"
        LinkComponent={BLink}
        className={
          styles.link + (pathname === "/my/trades" ? " " + styles.active : "")
        }
      >
        <div
          className={styles.mask}
          style={{
            "--i": "url(/trades.svg)",
          }}
        />
        Сделки
      </ButtonBase>
      <ButtonBase
        href="/my/journal"
        LinkComponent={BLink}
        className={
          styles.link + (pathname === "/my/journal" ? " " + styles.active : "")
        }
      >
        <div
          className={styles.mask}
          style={{
            "--i": "url(/journal.svg)",
          }}
        />
        Журнал
      </ButtonBase>
    </>
  );
}

export default function Client({ children }) {
  const router = useRouter();

  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(process.env.NEXT_PUBLIC_BACKEND_URL + "/resources/user", {
      credentials: "include",
    }).then((res) => {
      if (res.status === 200) {
        res.json().then((data) => setUser(data));
      } else {
        router.replace("/login");
      }
    });

    const params = `fromId=0&timestamp=${Date.now()}&recvWindow=60000`;

    fetch(
      "https://testnet.binancefuture.com/fapi/v1/userTrades?" +
        params +
        "&signature=" +
        signature(
          "635bfdb1b9e099d71f4befd9b45b8af628691719470d27abb904b5bf4db9daa6",
          params
        ),
      {
        headers: {
          "X-MBX-APIKEY":
            "428633216dd2c20650dead8f58a236c9ba8f5547a2b9ae9faa7d301d81d5a908",
        },
      }
    )
      .then((res) => res.json())
      .then((data) => {});
  }, []);

  return (
    <>
      <Appbar className={styles.appbar}>
        <Settings />
        <AppbarAction name={user?.name} email={user?.email} />
      </Appbar>
      <main className={styles.main}>
        <UserContext value={{ user, setUser }}>
          {user !== null && children}
        </UserContext>
        <Toaster
          expand
          offset={16}
          position="top-right"
          visibleToasts={4}
          toastOptions={{
            unstyled: true,
          }}
        />
      </main>
    </>
  );
}
