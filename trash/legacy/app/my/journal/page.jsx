import Form from "./form";

import styles from "./page.module.css";

export const metadata = {
  title: "Тестирование | Tradify",
};

export default function Test() {
  return (
    <div className={styles.card}>
      <h6>Тестирование</h6>
      <Form />
    </div>
  );
}
