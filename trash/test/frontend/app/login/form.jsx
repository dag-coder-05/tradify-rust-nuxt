"use client";

import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import { Icon } from "@iconify/react";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { BProgress } from "@bprogress/core";

import BProgressLink from "#/shared/bprogress-link";

import styles from "./form.module.css";

export default function Form() {
  const router = useRouter();

  useEffect(() => {
    router.prefetch("/my/overview");

    fetch(process.env.NEXT_PUBLIC_BACKEND_URL + "/auth/check", {
      credentials: "include",
    }).then((res) => {
      if (res.status === 204) {
        BProgress.done(true);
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
              BProgress.done(true);
              router.push("/my/overview");
            } else {
              setAlert(true);
            }
          });
      }}
    >
      <div className={styles.stack}>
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
          label="Эл. почта"
          name="email"
          type="email"
          inputRef={emailRef}
          onChange={() => setEmailError("")}
          error={Boolean(emailError)}
          helperText={emailError}
        />
        <TextField
          label="Пароль"
          name="password"
          type={show ? "text" : "password"}
          inputRef={passwordRef}
          onChange={() => setPasswordError("")}
          error={Boolean(passwordError)}
          helperText={passwordError}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    className={styles.icon_button}
                    onClick={() => setShow((prev) => !prev)}
                  >
                    <Icon
                      icon={
                        show
                          ? "solar:eye-bold"
                          : "solar:eye-closed-bold-duotone"
                      }
                    />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      </div>
      <div className={styles.help}>
        <BProgressLink path="/restore">Забыли пароль?</BProgressLink>
      </div>
      <Button className={styles.button} loading={loading} type="submit">
        Войти
      </Button>
    </form>
  );
}
