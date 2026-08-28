"use client";

import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import { Icon } from "@iconify/react";

import { useState, useRef, use } from "react";

import { UserContext } from "#/app/my/layout";
import toaster from "#/shared/toaster";

import styles from "./page.module.css";

function Form() {
  const { setUser } = use(UserContext);

  const [passwordError, setPasswordError] = useState("");
  const [valueError, setValueError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(true);

  const passwordRef = useRef(null);
  const valueRef = useRef(null);

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();

        let passwordMessage = "";
        let valueMessage = "";

        const password = passwordRef.current.value;
        const value = valueRef.current.value;

        switch (true) {
          case password.length < 8:
            passwordMessage = "Не менее 8 символов";
            break;
          case password.length > 24:
            passwordMessage = "Не более 24 символов";
            break;
          default:
            break;
        }

        switch (true) {
          case value.length < 8:
            valueMessage = "Не менее 8 символов";
            break;
          case value.length > 24:
            valueMessage = "Не более 24 символов";
            break;
          case /\s/.test(value):
            valueMessage = "Пароль не должен содержать пробелы";
            break;
            break;
          default:
            break;
        }

        if (passwordMessage || valueMessage) {
          setPasswordError(passwordMessage);
          setValueError(valueMessage);
          return;
        }

        setLoading(true);

        fetch(
          process.env.NEXT_PUBLIC_BACKEND_URL +
            "/interface/users" +
            `?section=password&value=${value}&password=${password}`,
          {
            method: "PATCH",
            credentials: "include",
          }
        ).then((res) => {
          setLoading(false);
          if (res.status === 204) {
            setUser((prev) => ({ ...prev, password: value }));
            toaster("success", "Изменения сохранены");
            setPasswordError("");
            setValueError("");
            setShow(false);

            valueRef.current.value = "";
          } else {
            setPasswordError("Неверный пароль");
          }
        });
      }}
    >
      <TextField
        label="Текущий пароль"
        name="password"
        type="text"
        autoComplete="current-password"
        inputRef={passwordRef}
        onChange={() => setPasswordError("")}
        error={!!passwordError}
        helperText={passwordError}
      />
      <TextField
        label="Новый пароль"
        name="value"
        type={show ? "text" : "password"}
        autoComplete="new-password"
        inputRef={valueRef}
        onChange={() => setValueError("")}
        error={!!valueError}
        helperText={
          valueError || (
            <>
              <Icon icon="solar:info-circle-bold" width={16} />В пароле должно
              быть 8+ символов
            </>
          )
        }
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
                      show ? "solar:eye-bold" : "solar:eye-closed-bold-duotone"
                    }
                  />
                </IconButton>
              </InputAdornment>
            ),
          },
          formHelperText: {
            sx: !valueError && {
              gap: "4px",
              display: "flex",
              alignItems: "center",
              color: "var(--palette-text-secondary)",
            },
          },
        }}
      />
      <Button className={styles.button} type="submit" loading={loading}>
        Сохранить
      </Button>
    </form>
  );
}

export default function Security() {
  return (
    <div className={styles.card}>
      <h6>Изменение пароля</h6>
      <Form />
    </div>
  );
}
