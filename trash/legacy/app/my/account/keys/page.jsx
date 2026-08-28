import Form from "./form.jsx";
import View from "./view.jsx";

import styles from "./page.module.css";

export default function Keys() {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <p className={"secondary" + " " + "overline"}>ВАШИ API-КЛЮЧИ</p>
        <Form />
      </div>
      <View />
    </div>
  );
}
