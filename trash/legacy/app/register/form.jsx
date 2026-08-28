"use client";

import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import ButtonBase from "@mui/material/ButtonBase";

import { Icon } from "@iconify/react";

import { Progress } from "@bprogress/core";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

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
  const [nameError, setNameError] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(false);
  const [show, setShow] = useState(true);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        let nameMessage = "";
        let emailMessage = "";
        let passwordMessage = "";

        const formData = new FormData(e.target);

        const name = formData.get("username");
        const email = formData.get("email");
        const password = formData.get("password");

        switch (true) {
          case name.length === 0:
            nameMessage = "Имя пользователя не указано";
            break;
          case name.length > 100:
            nameMessage = "Не более 100 символов";
            break;
          default:
            break;
        }

        switch (true) {
          case email.length < 5:
            emailMessage = "Эл. почта не указана";
            break;
          case email.length > 255:
            emailMessage = "Не более 255 символов";
            break;
          default:
            break;
        }

        switch (true) {
          case password.length < 8:
            passwordMessage = "Не менее 8 символов";
            break;
          case password.length > 100:
            passwordMessage = "Не более 100 символов";
            break;
          default:
            break;
        }

        if (nameMessage || emailMessage || passwordMessage) {
          setNameError(nameMessage);
          setEmailError(emailMessage);
          setPasswordError(passwordMessage);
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
              Progress.done(true);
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
          name="username"
          type="text"
          label="Имя пользователя"
          error={!!nameError}
          helperText={nameError}
          onChange={() => setNameError("")}
        />
        <TextField
          name="email"
          type="email"
          label="Эл. почта"
          error={!!emailError}
          helperText={emailError}
          onChange={() => setEmailError("")}
        />
        <TextField
          name="password"
          type={show ? "text" : "password"}
          label="Пароль"
          error={!!passwordError}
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
      </div>
      <ButtonBase type="submit" loading={loading} className={styles.button}>
        Создать аккаунт
      </ButtonBase>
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
