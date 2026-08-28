import Image from "next/image";

import BProgressLink from "#/shared/bprogress-link";
import AppLogo from "#/shared/app-logo";
import Form from "#/app/register/form";

import auth_illustration from "#/public/images/auth-illustration.png";

import styles from "./page.module.css";

export const metadata = {
  title: "Регистрация | Tradify",
};

export default function Register() {
  return (
    <main className={styles.main}>
      <div className={styles.logo}>
        <AppLogo />
      </div>
      <div className={styles.left}>
        <h3 className={styles.h3}>
          Зарегистрируйтесь и начните управлять своими сделками
        </h3>
        <Image
          src={auth_illustration}
          alt="auth_illustration"
          quality={100}
          priority
        />
      </div>
      <div className={styles.right}>
        <h4 className={styles.h4}>Регистрация в Tradify</h4>
        <p className={styles.p + " " + "body2"}>
          Уже есть аккаунт?
          <span className={styles.link + " " + "subtitle2"}>
            <BProgressLink path="/login">Войти</BProgressLink>
          </span>
        </p>
        <Form />
      </div>
    </main>
  );
}
