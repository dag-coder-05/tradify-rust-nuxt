"use client";

import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import { Icon } from "@iconify/react";

import { BProgress } from "@bprogress/core";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";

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
  const [nameError, setNameError] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(false);
  const [show, setShow] = useState(true);

  const passwordRef = useRef(null);
  const emailRef = useRef(null);
  const nameRef = useRef(null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        let nameErrorMessage = "";
        let emailErrorMessage = "";
        let passwordErrorMessage = "";

        const name = nameRef.current.value;
        const email = emailRef.current.value;
        const password = passwordRef.current.value;

        switch (true) {
          case name.length < 3:
            nameErrorMessage = "Не менее 3 символов";
            break;
          case name.length > 16:
            nameErrorMessage = "Не более 16 символов";
            break;
          case /\s/.test(name):
            nameErrorMessage = "Имя не должно содержать пробелы";
            break;
          default:
            break;
        }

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

        if (nameErrorMessage || emailErrorMessage || passwordErrorMessage) {
          setNameError(nameErrorMessage);
          setEmailError(emailErrorMessage);
          setPasswordError(passwordErrorMessage);
          return;
        }

        setLoading(true);
        setAlert(false);

        fetch(process.env.NEXT_PUBLIC_AUTH_PROXY + "/register", {
          method: "POST",
          body: JSON.stringify({ name, email, password }),
        })
          .finally(() => setLoading(false))
          .then((res) => {
            if (res.status === 201) {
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
              <div className={styles.head}>Ошибка</div>
              Пользователь с такой почтой уже существует
            </div>
          </div>
        )}
        <TextField
          label="Имя пользователя"
          name="firstName"
          type="text"
          inputRef={nameRef}
          onChange={() => setNameError("")}
          error={Boolean(nameError)}
          helperText={nameError}
        />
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
      <Button className={styles.button} loading={loading} type="submit">
        Создать аккаунт
      </Button>
      <div className={styles.policy + " " + "caption"}>
        Создавая аккаунт, вы соглашаетесь с{" "}
        <a className={styles.link} href="/policy" target="_blank">
          политикой конфиденциальности
        </a>
        .
      </div>
    </form>
  );
}
