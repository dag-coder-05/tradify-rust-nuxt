"use client";

import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import ButtonBase from "@mui/material/ButtonBase";

import { Icon } from "@iconify/react";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Progress } from "@bprogress/core";

import Link from "next/link";

import styles from "./form.module.css";

export default function Form() {
  const router = useRouter();

  useEffect(() => {
    router.prefetch("/my/overview");

    fetch(process.env.NEXT_PUBLIC_BACKEND_URL + "/auth/check", {
      credentials: "include",
    }).then((res) => {
      if (res.status === 204) {
        Progress.done(true);
        router.push("/my/overview");
      }
    });
  }, []);

  const [passwordError, setPasswordError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(false);
  const [show, setShow] = useState(true);

  const passwordRef = useRef(null);
  const emailRef = useRef(null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        let emailErrorMessage = "";
        let passwordErrorMessage = "";

        const email = emailRef.current.value;
        const password = passwordRef.current.value;

        switch (true) {
          case email.length < 5:
            emailErrorMessage = "Эл. почта не указана";
            break;
          case email.length > 255:
            emailErrorMessage = "Не более 255 символов";
            break;
          default:
            break;
        }

        switch (true) {
          case password.length < 8:
            passwordErrorMessage = "Не менее 8 символов";
            break;
          case password.length > 32:
            passwordErrorMessage = "Не более 32 символов";
            break;
          case /\s/.test(password):
            passwordErrorMessage = "Пароль не должен содержать пробелы";
            break;
          default:
            break;
        }

        if (emailErrorMessage || passwordErrorMessage) {
          setEmailError(emailErrorMessage);
          setPasswordError(passwordErrorMessage);
          return;
        }

        setLoading(true);
        setAlert(false);

        fetch(process.env.NEXT_PUBLIC_AUTH_PROXY + "/login", {
          method: "POST",
          body: JSON.stringify({ email, password }),
        })
          .finally(() => setLoading(false))
          .then((res) => {
            if (res.status === 204) {
              Progress.done(true);
              router.push("/my/overview");
            } else {
              setAlert(true);
            }
          });
      }}
    >
      {alert && (
        <div className={styles.alert} role="alert">
          <div className={styles.icon}>
            <Icon icon="solar:danger-bold" width={24} />
          </div>
          <div className={styles.message}>
            <div className={styles.head}>Неверные данные</div>
            Проверьте правильность почты и пароля
          </div>
        </div>
      )}
      <TextField
        name="email"
        type="email"
        label="Эл. почта"
        error={!!emailError}
        inputRef={emailRef}
        fullWidth
        helperText={emailError}
        onChange={() => setEmailError("")}
      />
      <TextField
        name="password"
        type={show ? "text" : "password"}
        label="Пароль"
        error={!!passwordError}
        inputRef={passwordRef}
        fullWidth
        helperText={passwordError}
        onChange={() => setPasswordError("")}
        slotProps={{
          input: {
            endAdornment: (
              <IconButton
                className={styles.adornment}
                onClick={() => setShow((prev) => !prev)}
              >
                <Icon
                  icon={
                    show ? "solar:eye-bold" : "solar:eye-closed-bold-duotone"
                  }
                />
              </IconButton>
            ),
          },
        }}
      />
      <div className={styles.daun}>
        <Link href="/restore">Забыли пароль?</Link>
      </div>
      <ButtonBase type="submit" loading={loading} className={styles.button}>
        Войти
      </ButtonBase>
    </form>
  );
}
