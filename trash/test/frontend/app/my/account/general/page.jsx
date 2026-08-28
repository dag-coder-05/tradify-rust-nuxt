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

function ViewItem() {
  const { user } = use(UserContext);

  return (
    <>
      <div className={styles.avatar}>{user.name.charAt(0).toUpperCase()}</div>
      <h6>{user.name}</h6>
    </>
  );
}

function EditItem() {
  const { user, setUser } = use(UserContext);

  const [publicError, setPublicError] = useState("");
  const [nameError, setNameError] = useState("");
  const [loading, setLoading] = useState(false);

  const nameRef = useRef(null);
  const publicRef = useRef(null);

  function handleSubmit() {
    let nameMessage = "";
    let publicMessage = "";

    const name = nameRef.current.value;
    const _public = publicRef.current.value;

    switch (true) {
      case name.length < 3:
        nameMessage = "Не менее 3 символов";
        break;
      case name.length > 30:
        nameMessage = "Не более 30 символов";
        break;
    }

    switch (true) {
      case _public.length > 40:
        publicMessage = "Не более 40 символов";
        break;
    }

    if (nameMessage || publicMessage) {
      setNameError(nameMessage);
      setPublicError(publicMessage);
      return;
    }

    setLoading(true);

    fetch(
      process.env.NEXT_PUBLIC_BACKEND_URL +
        "/interface/users?section=social" +
        `&name=${name}&public=${_public}`,
      {
        method: "PATCH",
        credentials: "include",
      }
    ).then((res) => {
      setLoading(false);
      if (res.status === 204) {
        setUser((prev) => ({ ...prev, name, public: _public }));
        toaster("success", "Изменения сохранены");
      } else {
        setPublicError("Такое публичное имя уже существует");
      }
    });
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        handleSubmit();
      }}
    >
      <div className={styles.stack}>
        <TextField
          label="Имя пользователя"
          name="firstName"
          type="text"
          inputRef={nameRef}
          defaultValue={user.name}
          onChange={() => setNameError("")}
          error={Boolean(nameError)}
          helperText={nameError}
        />

        <TextField
          label="Публичное имя"
          name="_public"
          type="text"
          inputRef={publicRef}
          defaultValue={user.public}
          onChange={() => setPublicError("")}
          error={Boolean(publicError)}
          helperText={publicError}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment className={styles.sec}>
                  https://tradify.app/u/
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end" style={{ marginRight: 4 }}>
                  <IconButton
                    edge="end"
                    onClick={() =>
                      navigator.clippanel
                        .writeText(
                          "https://tradify.app/u/" + publicRef.current.value
                        )
                        .then(() => {
                          toaster("info", "Ссылка скопирована");
                        })
                    }
                  >
                    <Icon
                      icon="solar:copy-bold-duotone"
                      className={styles.dis}
                    />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          label="Эл. почта"
          name="email"
          type="email"
          disabled
          defaultValue={user.email}
          slotProps={{
            input: {
              className: styles.dis,
            },
          }}
        />
      </div>
      <div className={styles.note + " " + "caption"}>
        При необходимости сменить почту, обратитесь в службу поддержки.
      </div>
      <div style={{ display: "flex" }}>
        <Button className={styles.button} type="submit" loading={loading}>
          Сохранить
        </Button>
      </div>
    </form>
  );
}

export default function General() {
  return (
    <div className={styles.flex}>
      <div className={styles.card} style={{ flexBasis: "30%" }}>
        <ViewItem />
      </div>
      <div className={styles.card} style={{ flexBasis: "60%" }}>
        <EditItem />
      </div>
    </div>
  );
}
