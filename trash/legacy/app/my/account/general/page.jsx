import Form from "./form.jsx";
import View from "./view.jsx";

import styles from "./page.module.css";

export default function General() {
  return (
    <div className={styles.grid}>
      <div className={styles.card + " " + styles.md4 + " " + styles.center}>
        <View />
      </div>
      <div className={styles.card + " " + styles.md8}>
        <Form />
      </div>
    </div>
  );
}
