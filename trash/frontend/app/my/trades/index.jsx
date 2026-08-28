"use client";

import KlineChart from "./klinechart";
import DataTable from "./data-table";

import { useState } from "react";

import styles from "./data-table.module.css";

export default function Index() {
  const [status, setStatus] = useState(null);

  return (
    <>
      <KlineChart status={status} setStatus={setStatus} />
      <div className={styles.card}>
        <h6 className={styles.h6}>Таблица сделок</h6>
        <DataTable setStatus={setStatus} />
      </div>
    </>
  );
}
