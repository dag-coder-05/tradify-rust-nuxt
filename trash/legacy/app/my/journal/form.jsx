"use client";

import CircularProgress from "@mui/material/CircularProgress";
import ButtonBase from "@mui/material/ButtonBase";
import TextField from "@mui/material/TextField";

import { useState } from "react";

import toaster from "#/shared/toaster";

import styles from "./form.module.css";

export default function Form() {
  const [loading, setLoading] = useState(false);

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();

        setLoading(true);

        const formData = new FormData(e.target);

        const symbol = formData.get("symbol");
        const side = formData.get("side");
        const qty = formData.get("qty");

        console.log(symbol);
        console.log(side);
        console.log(qty);

        fetch(
          process.env.NEXT_PUBLIC_BACKEND_URL +
            "/interface/order?" +
            `symbol=${symbol}&side=${side}&qty=${qty}`,
          {
            method: "POST",
            credentials: "include",
          }
        )
          .finally(() => setLoading(false))
          .then((res) => {
            if (res.status === 201) {
              toaster("success", "Изменения сохранены");
            } else {
              toaster("error", "Ошибка нахуй");
            }
          });
      }}
    >
      <TextField
        name="symbol"
        type="text"
        label="Тикер"
        defaultValue="BTCUSDT"
      />
      <TextField
        name="qty"
        type="text"
        label="Количество"
        defaultValue={0.001}
      />
      <div>
        SELL
        <input
          name="side"
          type="radio"
          value="SELL"
          style={{ width: 36, height: 36 }}
        />
        <input
          name="side"
          type="radio"
          value="BUY"
          defaultChecked
          style={{ width: 36, height: 36 }}
        />
        BUY
      </div>
      <ButtonBase
        type="submit"
        className={
          styles.create + " " + "contained" + (loading ? " " + "loading" : "")
        }
      >
        Создать ордер
        {loading && <CircularProgress />}
      </ButtonBase>
    </form>
  );
}
