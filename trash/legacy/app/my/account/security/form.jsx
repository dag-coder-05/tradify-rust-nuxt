"use client";

import CircularProgress from "@mui/material/CircularProgress";
import ButtonBase from "@mui/material/ButtonBase";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";

import { Icon } from "@iconify/react";

import { useContext, useState } from "react";

import { UserContext } from "#/app/my/client";
import toaster from "#/shared/toaster";

import styles from "./form.module.css";

export default function Form() {
  const { setUser } = useContext(UserContext);

  const [passwordError, setPasswordError] = useState("");
  const [valueError, setValueError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(true);

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        const password = formData.get("new-password");

        setLoading(true);

        fetch(
          process.env.NEXT_PUBLIC_BACKEND_URL +
            "/interface/users?section=password" +
            `&value=${password}&password=${formData.get("old-password")}`,
          {
            method: "PATCH",
            credentials: "include",
          }
        )
          .finally(() => setLoading(false))
          .then((res) => {
            if (res.status === 204) {
              toaster("success", "Изменения сохранены");
              setUser((prev) => ({ ...prev, password }));
            } else {
              setPasswordError("Неверный пароль");
            }
          });
      }}
    >
      <TextField
        name="old-password"
        type="text"
        label="Текущий пароль"
        error={!!passwordError}
        helperText={passwordError}
        autoComplete="current-password"
        onChange={() => setPasswordError("")}
      />
      <TextField
        name="new-password"
        type={show ? "text" : "password"}
        label="Новый пароль"
        error={!!valueError}
        helperText={valueError}
        autoComplete="new-password"
        onChange={() => setValueError("")}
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
      {!valueError && (
        <div className={styles.note + " " + "caption"}>
          <Icon icon="solar:info-circle-bold" width={16} />В пароле должно быть
          8+ символов
        </div>
      )}
      <ButtonBase
        type="submit"
        className={
          styles.save + " " + "contained" + (loading ? " " + "loading" : "")
        }
      >
        Сохранить
        {loading && <CircularProgress />}
      </ButtonBase>
    </form>
  );
}
