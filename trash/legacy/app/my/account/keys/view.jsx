"use client";

import ClickAwayListener from "@mui/material/ClickAwayListener";
import IconButton from "@mui/material/IconButton";
import Popper from "@mui/material/Popper";
import ButtonBase from "@mui/material/ButtonBase";

import { Icon } from "@iconify/react";
import Image from "next/image";

import { useState, useContext } from "react";

import toaster from "#/shared/toaster";
import { db } from "#/configs/db";

import { UserContext } from "#/app/my/client";

import styles from "./view.module.css";

const EXCHANGES = ["Binance Futures", "Bybit Linear Futures"];

function Item({ id, eid, title }) {
  const [anchorEl, setAnchorEl] = useState(false);

  return (
    <div className={styles.paper}>
      <Image
        alt="tiktok"
        src="/images/tiktok.png"
        width={48}
        height={48}
        className={styles.img}
      />
      <IconButton
        className={styles.action}
        onClick={(e) => {
          setAnchorEl(e.currentTarget);
        }}
      >
        <Icon icon="solar:menu-dots-bold-duotone" />
      </IconButton>
      <Popper open={!!anchorEl} anchorEl={anchorEl} placement="bottom-end">
        <ClickAwayListener onClickAway={() => setAnchorEl(null)}>
          <div className={styles.popper}>
            <span className={styles.span} />
            <ButtonBase
              className={styles.menuitem}
              onClick={() => {
                setAnchorEl(null);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={20}
                height={20}
                viewBox="0 0 24 24"
                className="secondary"
              >
                <path
                  fill="currentColor"
                  d="M20.849 8.713a3.932 3.932 0 0 0-5.562-5.561l-.887.887l.038.111a8.75 8.75 0 0 0 2.093 3.32a8.75 8.75 0 0 0 3.43 2.13z"
                  opacity={0.5}
                ></path>
                <path
                  fill="currentColor"
                  d="m14.439 4l-.039.038l.038.112a8.75 8.75 0 0 0 2.093 3.32a8.75 8.75 0 0 0 3.43 2.13l-8.56 8.56c-.578.577-.867.866-1.185 1.114a6.6 6.6 0 0 1-1.211.748c-.364.174-.751.303-1.526.561l-4.083 1.361a1.06 1.06 0 0 1-1.342-1.341l1.362-4.084c.258-.774.387-1.161.56-1.525q.309-.646.749-1.212c.248-.318.537-.606 1.114-1.183z"
                ></path>
              </svg>
              <div className="body2">изменить</div>
            </ButtonBase>
            <ButtonBase
              className={styles.menuitem}
              onClick={() => {
                setAnchorEl(null);

                fetch(
                  process.env.NEXT_PUBLIC_BACKEND_URL +
                    "/interface/keys?" +
                    `id=${id}`,
                  {
                    method: "DELETE",
                    credentials: "include",
                  }
                )
                  .then(() => {
                    setKeys((prev) => prev.filter((k) => k.id !== id));
                  })
                  .catch(() => {
                    toaster("error", "Ошибка на стороне сервера");
                  });

                db.orders
                  .where("k")
                  .equals(id)
                  .delete()
                  .then((count) => {
                    console.log(`Удалено ${count} записей с k = ${id}`);
                  })
                  .catch((err) => {
                    console.error("Ошибка удаления:", err);
                  });
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={20}
                height={20}
                viewBox="0 0 24 24"
                className={styles.error}
              >
                <path
                  fill="currentColor"
                  d="M3 6.386c0-.484.345-.877.771-.877h2.665c.529-.016.996-.399 1.176-.965l.03-.1l.115-.391c.07-.24.131-.45.217-.637c.338-.739.964-1.252 1.687-1.383c.184-.033.378-.033.6-.033h3.478c.223 0 .417 0 .6.033c.723.131 1.35.644 1.687 1.383c.086.187.147.396.218.637l.114.391l.03.1c.18.566.74.95 1.27.965h2.57c.427 0 .772.393.772.877s-.345.877-.771.877H3.77c-.425 0-.77-.393-.77-.877"
                ></path>
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="M11.596 22h.808c2.783 0 4.174 0 5.08-.886c.904-.886.996-2.339 1.181-5.245l.267-4.188c.1-1.577.15-2.366-.303-2.865c-.454-.5-1.22-.5-2.753-.5H8.124c-1.533 0-2.3 0-2.753.5s-.404 1.288-.303 2.865l.267 4.188c.185 2.906.277 4.36 1.182 5.245c.905.886 2.296.886 5.079.886m-1.35-9.811c-.04-.434-.408-.75-.82-.707c-.413.043-.713.43-.672.864l.5 5.263c.04.434.408.75.82.707c.413-.043.713-.43.672-.864zm4.329-.707c.412.043.713.43.671.864l-.5 5.263c-.04.434-.409.75-.82.707c-.413-.043-.713-.43-.672-.864l.5-5.263c.04-.434.409-.75.82-.707"
                  clipRule="evenodd"
                ></path>
              </svg>
              <div className={styles.error + " " + "button"}>удалить</div>
            </ButtonBase>
          </div>
        </ClickAwayListener>
      </Popper>
      <p>{title}</p>
      <p className={styles.exchange + " " + "overline"}>{EXCHANGES[eid]}</p>
    </div>
  );
}

export default function View() {
  const { user } = useContext(UserContext);

  return user.keys.length > 0 ? (
    <div className={styles.grid}>
      {keys.map((key) => (
        <Item key={key.id} id={key.id} eid={key.eid} title={key.title} />
      ))}
    </div>
  ) : (
    <p className={"secondary" + " " + "caption"}>Нет данных</p>
  );
}
