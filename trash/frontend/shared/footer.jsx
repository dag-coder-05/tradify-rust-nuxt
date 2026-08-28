import BProgressLink from "#/shared/bprogress-link";
import AppLogo from "#/shared/app-logo";

import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <AppLogo />
        <div className="caption">© Все права защищены</div>
        <hr className={styles.divider} />
        <BProgressLink path="/policy">
          <div className={styles.link + " " + "subtitle2"}>
            Политика конфиденциальности
          </div>
        </BProgressLink>
      </div>
    </footer>
  );
}
