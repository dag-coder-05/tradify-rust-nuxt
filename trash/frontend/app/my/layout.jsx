"use client";

import IconButton from "@mui/material/IconButton";
import Popover from "@mui/material/Popover";
import Button from "@mui/material/Button";

import { Icon } from "@iconify/react";
import { Toaster } from "sonner";
import Image from "next/image";

import { useState, useEffect, createContext } from "react";
import { usePathname, useRouter } from "next/navigation";
import { BProgress } from "@bprogress/core";
import { Barlow } from "next/font/google";
import { motion } from "framer-motion";

import BProgressLink from "#/shared/bprogress-link";
import Settings from "#/shared/settings";
import AppLogo from "#/shared/app-logo";

import docs from "#/public/svg/docs.svg";

import styles from "./layout.module.css";

export const UserContext = createContext();
export const KeysContext = createContext();

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

function HeaderAction({ name, email }) {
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
          className={styles.icon_button}
          onClick={(e) => setAnchorEl(!!anchorEl ? null : e.currentTarget)}
        >
          <div className={styles.avatar}>{name?.charAt(0).toUpperCase()}</div>
        </IconButton>
      </motion.div>
      <Popover
        open={!!anchorEl}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
          paper: {
            className: styles.popover_paper,
          },
        }}
      >
        <BProgressLink path="/my/account/general">
          <div className={styles.user_text} onClick={() => setAnchorEl(null)}>
            <h6 className="subtitle2">{name}</h6>
            <p className={styles.sec + " " + "body2"}>{email}</p>
          </div>
        </BProgressLink>
        <hr className={styles.divider} />
        <Button
          className={styles.signout}
          onClick={() => {
            router.prefetch("/login");

            fetch(process.env.NEXT_PUBLIC_AUTH_PROXY + "/logout", {
              method: "POST",
            }).then((res) => {
              if (res.status === 204) {
                BProgress.done(true);
                router.push("/login");
              }
            });
          }}
        >
          <Icon icon="line-md:logout" width={20} />
          Выйти
        </Button>
      </Popover>
    </>
  );
}

function SidebarLinks() {
  const pathname = usePathname();

  return (
    <>
      <li>
        <BProgressLink path="/my/overview">
          <Button
            className={
              styles.nav_button +
              " " +
              (pathname === "/my/overview" ? styles.active : "")
            }
          >
            <span
              className={styles.nav_button_icon}
              style={{
                "--i": "url(/svg/overview.svg)",
              }}
            />
            Главная
          </Button>
        </BProgressLink>
      </li>
      <li>
        <BProgressLink path="/my/trades">
          <Button
            className={
              styles.nav_button +
              " " +
              (pathname === "/my/trades" ? styles.active : "")
            }
          >
            <span
              className={styles.nav_button_icon}
              style={{
                "--i": "url(/svg/trades.svg)",
              }}
            />
            Сделки
          </Button>
        </BProgressLink>
      </li>
      {/* <li>
        <BProgressLink path="/my/journal">
          <Button
            className={
              styles.nav_button +
              " " +
              (pathname === "/my/journal" ? styles.active : "")
            }
          >
            <span
              className={styles.nav_button_icon}
              style={{
                "--i": "url(/svg/journal.svg)",
              }}
            />
            Журнал
          </Button>
        </BProgressLink>
      </li>
      <li>
        <BProgressLink path="/my/analytics">
          <Button
            className={
              styles.nav_button +
              " " +
              (pathname === "/my/analytics" ? styles.active : "")
            }
          >
            <span
              className={styles.nav_button_icon}
              style={{
                "--i": "url(/svg/analytics.svg)",
              }}
            />
            Аналитика
          </Button>
        </BProgressLink>
      </li> */}
    </>
  );
}

export default function MyLayout({ children }) {
  const router = useRouter();

  const [keys, setKeys] = useState([]);
  const [user, setUser] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    fetch(process.env.NEXT_PUBLIC_BACKEND_URL + "/resources/user", {
      credentials: "include",
    }).then((res) => {
      if (res.status === 200) {
        res.json().then((res) => {
          setUser(res[0]);
          setKeys(res[1] ?? []);

          const listenKeys = [];

          Promise.all([
            fetch("https://fapi.binance.com/fapi/v1/listenKey", {
              method: "POST",
              headers: {
                "X-MBX-APIKEY":
                  "LHWcHmtPDnayATthhtxycsCsk7mziTp77g2xvmhV5bmiS0Gb0GDgcl0FJjl9u1Tl",
              },
            })
              .then((res) => res.json())
              .then((data) => {
                listen;
                listenKeys.push(data.listenKey);
              }),
            fetch("https://fapi.binance.com/fapi/v1/listenKey", {
              method: "POST",
              headers: {
                "X-MBX-APIKEY":
                  "5Vf1lpZdKMUPzzWo1HcoXeigpAs37WoSAVAlsVJkWZhI9IgLszYOMTdVjxXT7iwf",
              },
            })
              .then((res) => res.json())
              .then((data) => {
                listenKeys.push(data.listenKey);
              }),
          ]).then(() => {
            console.log("listenKeys: ", listenKeys);

            const socket = new WebSocket(
              `wss://fstream.binance.com/stream?streams=${[
                ...Array(251).fill(listenKeys[1]),
              ].join("/")}`
            );

            socket.onmessage = (event) => {
              const data = JSON.parse(event.data);
              console.log("Обновление:", data);

              // if (data.e === "TRADE_LITE") {
              //   const { s, q } = data;
              //   const i = opens.findIndex(
              //     (o) => o.length > 0 && o[0].symbol === s
              //   );
              //   if (i === -1) {
              //     setOpens((prev) => [...prev, [{ s, q }]]);
              //     console.log(`Создана новая позиция по ${s}:`, [{ s, q }]);
              //   } else {
              //     setOpens((prev) => prev[i].push({ s, q }));
              //     console.log(`Добавлена сделка в позицию ${s}:`, {
              //       s,
              //       q,
              //     });
              //   }
              // } else if (data.e === "ACCOUNT_UPDATE") {
              //   console.log("Обновление аккаунта:", data);
              // } else if (data.e === "ORDER_TRADE_UPDATE") {
              //   console.log("Обновление ордера:", data);
              // }
            };
            socket.onerror = (err) => {
              console.error("WebSocket error:", err);
            };
          });
        });
      } else {
        router.replace("/login");
      }
    });

    function handleScroll() {
      if (window.scrollY > 0) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    }

    function handleMessage(event) {
      if (event.data.isTradify) {
        window.BINANCE_WEIGHT_1M = event.data.value;

        console.log("🔔: ", window.BINANCE_WEIGHT_1M);
      }
    }

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  useEffect(() => {
    console.log("keys: ", keys);
  }, [keys]);

  return (
    <>
      <div className={styles.sidebar}>
        <div className={styles.logo}>
          <AppLogo />
        </div>
        <nav className={styles.nav}>
          <div className={styles.header}>НАВИГАЦИЯ</div>
          <ul>
            <SidebarLinks />
          </ul>
        </nav>
        <div className={styles.grow} />
        <div className={styles.faq}>
          <Image src={docs} alt="docs" priority />
          <h6 className={styles.h6 + " " + "subtitle1"}>Привет 👋</h6>
          <p className={styles.p + " " + "body2"}>
            Нужна помощь?
            <br />
            Посмотри наш FAQ
          </p>
          <BProgressLink path="/faq">
            <Button className={styles.button}>FAQ</Button>
          </BProgressLink>
        </div>
      </div>
      <div className={styles.root}>
        <header className={styles.appbar}>
          <div
            className={styles.toolbar + (scrolled ? " " + styles.scrolled : "")}
          >
            <div className={styles.actions}>
              <Settings />
              <HeaderAction name={user?.name} email={user?.email} />
            </div>
          </div>
        </header>
        <main className={styles.main}>
          <UserContext value={{ user, setUser }}>
            <KeysContext value={{ keys, setKeys }}>
              {user === null ? null : children}
              <Toaster
                expand
                offset={16}
                visibleToasts={4}
                position="top-right"
                toastOptions={{
                  unstyled: true,
                }}
              />
            </KeysContext>
          </UserContext>
        </main>
      </div>
    </>
  );
}
