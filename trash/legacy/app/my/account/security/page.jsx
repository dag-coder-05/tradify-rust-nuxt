import Form from "./form.jsx";

import styles from "./page.module.css";

export default function Security() {
  return (
    <div className={styles.card}>
      <h6>Изменение пароля</h6>
      <Form />
    </div>
  );
}
