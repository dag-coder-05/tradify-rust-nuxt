import TabsWrapper from "./tabs-wrapper";

import styles from "./layout.module.css";

export const metadata = {
  title: "Аккаунт | Tradify",
};

export default function AccountLayout({ children }) {
  return (
    <div className={styles.container}>
      <h4>Аккаунт</h4>
      <TabsWrapper>{children}</TabsWrapper>
    </div>
  );
}
