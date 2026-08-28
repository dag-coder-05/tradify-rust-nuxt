"use client";

import CircularProgress from "@mui/material/CircularProgress";
import ButtonBase from "@mui/material/ButtonBase";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";

import { Icon } from "@iconify/react";

import { useState, useContext } from "react";

import { UserContext } from "#/app/my/client";
import toaster from "#/shared/toaster";

import styles from "./form.module.css";

export default function Form() {
  const { user, setUser } = useContext(UserContext);

  const [publicError, setPublicError] = useState("");
  const [nameError, setNameError] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        const name = formData.get("username");
        const _public = formData.get("public");

        setLoading(true);

        fetch(
          process.env.NEXT_PUBLIC_BACKEND_URL +
            "/interface/users?section=social" +
            `&name=${name}&public=${_public}`,
          {
            method: "PATCH",
            credentials: "include",
          }
        )
          .finally(() => setLoading(false))
          .then((res) => {
            if (res.status === 204) {
              toaster("success", "Изменения сохранены");
              setUser((prev) => ({ ...prev, name, public: _public }));
            } else {
              res.json().then((data) => {
                setNameError(data.name ?? "");
                setPublicError(data.public ?? "");
              });
            }
          });
      }}
    >
      <div className={styles.grid}>
        <TextField
          name="username"
          type="text"
          label="Имя пользователя"
          error={!!nameError}
          helperText={nameError}
          defaultValue={user.name}
          onChange={() => setNameError("")}
        />
        <TextField
          name="public"
          id="public"
          type="text"
          label="Публичное имя"
          error={!!publicError}
          helperText={publicError}
          defaultValue={user.public}
          onChange={() => setPublicError("")}
          slotProps={{
            input: {
              startAdornment: (
                <div className="disabled">https://tradify.fun/u/</div>
              ),
              endAdornment: (
                <IconButton
                  className={styles.adornment}
                  onClick={() => {
                    toaster("info", "Ссылка скопирована");
                    navigator.clippanel.writeText(
                      "https://tradify.fun/u/" +
                        document.getElementById("public").value
                    );
                  }}
                >
                  <Icon icon="solar:copy-bold-duotone" className="disabled" />
                </IconButton>
              ),
            },
          }}
        />
        <TextField
          name="email"
          type="email"
          label="Эл. почта"
          disabled
          defaultValue={user.email}
          slotProps={{
            input: {
              className: "disabled",
            },
          }}
        />
      </div>
      <div className={styles.note + " " + "caption"}>
        <Icon icon="solar:info-circle-bold" width={16} />
        При необходимости сменить почту, обратитесь в службу поддержки.
      </div>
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
