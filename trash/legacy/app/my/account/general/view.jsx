"use client";

import { useContext } from "react";

import { UserContext } from "#/app/my/client";

import styles from "./view.module.css";

export default function View() {
  const { user } = useContext(UserContext);

  return (
    <>
      <div className={styles.box}>
        <div className={styles.avatar}>{user.name.charAt(0).toUpperCase()}</div>
      </div>
      <h6 className={styles.h6}>{user.name}</h6>
    </>
  );
}
