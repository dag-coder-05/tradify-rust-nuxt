import Table from "./table";
import {
  ToolbarСolumns,
  ToolbarFilters,
  ToolbarDensity,
  ToolbarExport,
} from "./table";

import styles from "./page.module.css";

export const metadata = {
  title: "Сделки | Tradify",
};

export default function Trades() {
  return (
    <div className={styles.card}>
      <h6 className={styles.h6}>
        Таблица сделок
        <div className={styles.toolbar}>
          <ToolbarСolumns />
          <ToolbarFilters />
          <ToolbarDensity />
          <ToolbarExport />
        </div>
      </h6>
      <Table />
    </div>
  );
}
