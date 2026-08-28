import Image from "next/image";

import BProgressLink from "#/shared/bprogress-link";
import AppLogo from "#/shared/app-logo";
import Form from "#/app/login/form";

import auth_illustration from "#/public/images/auth-illustration.png";

import styles from "./page.module.css";

export const metadata = {
  title: "Вход | Tradify",
};

export default function Login() {
  return (
    <main className={styles.main}>
      <div className={styles.logo}>
        <AppLogo />
      </div>
      <div className={styles.left}>
        <h3 className={styles.h3}>Привет, с возвращением</h3>
        <Image
          src={auth_illustration}
          alt="auth_illustration"
          quality={100}
          priority
        />
      </div>
      <div className={styles.right}>
        <h4 className={styles.h4}>Вход в Tradify</h4>
        <p className={styles.p + " " + "body2"}>
          Новый пользователь?
          <span className={styles.link + " " + "subtitle2"}>
            <BProgressLink path="/register">Создайте аккаунт</BProgressLink>
          </span>
        </p>
        <Form />
      </div>
    </main>
  );
}
