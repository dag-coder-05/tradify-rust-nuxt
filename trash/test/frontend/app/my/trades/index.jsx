"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import DataTable from "./data-table";

import styles from "./data-table.module.css";

const KlineChart = dynamic(() => import("./klinechart"), { ssr: false });

export default function Index() {
  const [status, setStatus] = useState(null);

  return (
    <>
      {status !== null && <KlineChart status={status} setStatus={setStatus} />}
      <div className={styles.card}>
        <h6 className={styles.h6}>Таблица сделок</h6>
        <DataTable setStatus={setStatus} />
      </div>
    </>
  );
}
