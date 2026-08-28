import Image from "next/image";

import Link from "next/link";
import Logo from "#/shared/logo";
import Form from "#/app/login/form";

import auth_illustration from "#/assets/auth-illustration.png";

import styles from "./page.module.css";

export const metadata = {
  title: "Вход | Tradify",
};

export default function Login() {
  return (
    <main className={styles.main}>
      <div className={styles.logo}>
        <Logo />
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
            <Link href="/register">Создайте аккаунт</Link>
          </span>
        </p>
        <Form />
      </div>
    </main>
  );
}
