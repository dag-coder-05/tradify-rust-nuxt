"use client";

import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Popover from "@mui/material/Popover";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Radio from "@mui/material/Radio";

import { Icon } from "@iconify/react";
import Image from "next/image";

import CounterBox from "#/shared/counter-box";

import { useEffect, useState, useRef, use } from "react";

import { KeysContext } from "#/app/my/layout";
import normalize from "#/utils/normalize";
import signature from "#/utils/signature";
import toaster from "#/shared/toaster";
import { db } from "#/configs/db";

import styles from "./page.module.css";

const EXCHANGES = {
  11: "Binance",
  21: "Bybit",
};

const CARDS = [
  { id: 11, title: "BINANCE" },
  { id: 21, title: "BYBIT" },
];

function KeyItem({ item }) {
  const { setKeys } = use(KeysContext);

  const [anchorEl, setAnchorEl] = useState(false);

  return (
    <div className={styles.key_item_paper}>
      <div className={styles.key_item_actions}>
        <Image
          width={48}
          height={48}
          alt="tiktok"
          className={styles.img}
          src="/images/tiktok.png"
        />
        <div>
          <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
            <Icon icon="solar:menu-dots-bold-duotone" />
          </IconButton>
          <Popover
            open={!!anchorEl}
            anchorEl={anchorEl}
            onClose={() => setAnchorEl(null)}
            anchorOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            slotProps={{
              paper: {
                className: styles.popover_paper,
              },
            }}
          >
            <Button
              className={styles.menuitem}
              onClick={() => setAnchorEl(null)}
            >
              <Icon icon="solar:pen-bold" className={styles.sec} width={20} />
              <div className="body2">изменить</div>
            </Button>
            <Button
              className={styles.menuitem}
              onClick={() => {
                setAnchorEl(null);

                const { id } = item;

                fetch(
                  process.env.NEXT_PUBLIC_BACKEND_URL +
                    "/interface/keys?" +
                    `id=${id}`,
                  {
                    method: "DELETE",
                    credentials: "include",
                  }
                )
                  .then(() =>
                    setKeys((prev) => prev.filter((k) => k.id !== id))
                  )
                  .catch(() => toaster("error", "Ошибка на стороне сервера"));

                db.orders
                  .where("k")
                  .equals(id)
                  .delete()
                  .then((count) => {
                    console.log(`Удалено ${count} записей с k = ${id}`);
                  })
                  .catch((err) => {
                    console.error("Ошибка удаления:", err);
                  });
              }}
            >
              <Icon
                width={20}
                className={styles.err}
                icon="solar:trash-bin-trash-bold"
              />
              <div className={styles.err + " " + "button"}>удалить</div>
            </Button>
          </Popover>
        </div>
      </div>
      <div>
        {item.title}
        <p className={styles.sec + " " + "overline"} style={{ marginTop: 8 }}>
          {EXCHANGES[item.eid]}
        </p>
      </div>
    </div>
  );
}

function AddItem() {
  const { keys, setKeys } = use(KeysContext);

  const [keyPhraseError, setKeyPhraseError] = useState("");
  const [keySecretError, setKeySecretError] = useState("");
  const [keyPublicError, setKeyPublicError] = useState("");
  const [keyTitleError, setKeyTitleError] = useState("");
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);

  const keyTitleRef = useRef("");
  const keyPublicRef = useRef("");
  const keySecretRef = useRef("");
  const keyPhraseRef = useRef("");

  useEffect(() => {
    setKeyTitleError("");
    setKeyPublicError("");
    setKeySecretError("");
    setKeyPhraseError("");
    keyTitleRef.current = "";
    keyPublicRef.current = "";
    keySecretRef.current = "";
    keyPhraseRef.current = "";
  }, [value, open]);

  function handleSubmit() {
    let keyTitleMessage = "";
    let keyPublicMessage = "";
    let keySecretMessage = "";

    const keyTitle = keyTitleRef.current;
    const keyPublic = keyPublicRef.current;
    const keySecret = keySecretRef.current;
    const keyPhrase = keyPhraseRef.current;

    switch (true) {
      case keyPublic.length < 8:
        keyPublicMessage = "Слишком короткий ключ";
        break;
      case keyPublic.length > 255:
        keyPublicMessage = "Слишком длинный ключ";
        break;
      case /\s/.test(keyPublic):
        keyPublicMessage = "Ключ не должен содержать пробелы";
        break;
      default:
        break;
    }

    switch (true) {
      case keySecret.length < 8:
        keySecretMessage = "Слишком короткий ключ";
        break;
      case keySecret.length > 255:
        keySecretMessage = "Слишком длинный ключ";
        break;
      case /\s/.test(keySecret):
        keySecretMessage = "Ключ не должен содержать пробелы";
        break;
      default:
        break;
    }

    switch (true) {
      case keyTitle.length < 3:
        keyTitleMessage = "Не менее 3 символов";
        break;
      case keyTitle.length > 32:
        keyTitleMessage = "Не более 32 символов";
        break;
      default:
        break;
    }

    if (keyPublicMessage || keySecretMessage || keyTitleMessage) {
      setKeyPublicError(keyPublicMessage);
      setKeyTitleError(keyTitleMessage);
      setKeySecretError(keySecretMessage);
      return;
    }

    setLoading(true);

    switch (value) {
      case "BINANCE":
        fetch(process.env.NEXT_PUBLIC_BACKEND_URL + "/interface/keys", {
          method: "POST",
          credentials: "include",
          body: JSON.stringify({
            eid: 11,
            title: keyTitle,
            public: keyPublic,
            secret: keySecret,
          }),
        })
          .then((res) => {
            setLoading(false);
            if (res.status === 201) {
              res.json().then((kid) => {
                setOpen(false);
                setKeys((prev) => [
                  ...prev,
                  {
                    id: kid,
                    eid: 11,
                    title: keyTitle,
                    public: keyPublic,
                    secret: keySecret,
                    phrase: keyPhrase,
                  },
                ]);

                toaster("info", "По окончании загрузки вам придёт уведомление");

                async function recursiveFetchTrades(start, end) {
                  const params = `startTime=${start}&endTime=${end}&limit=1000&timestamp=${Date.now()}&recvWindow=60000`;

                  await fetch(
                    "https://fapi.binance.com/fapi/v1/userTrades?" +
                      params +
                      "&signature=" +
                      signature(keySecret, params),
                    {
                      headers: { "X-MBX-APIKEY": keyPublic },
                    }
                  )
                    .then((res) => res.json())
                    .then(async (data) => {
                      console.log("recursive fetch (trades): ", data);

                      trades.push(...data);

                      if (data.length === 1000) {
                        await recursiveFetchTrades(data.at(-1).time, end);
                      }
                    });
                }

                async function recursiveFetchFundings(start, page) {
                  const params = `incomeType=FUNDING_FEE&startTime=${start}&page=${page}&limit=1000&timestamp=${Date.now()}&recvWindow=60000`;

                  await fetch(
                    "https://fapi.binance.com/fapi/v1/income?" +
                      params +
                      "&signature=" +
                      signature(keySecret, params),
                    {
                      headers: { "X-MBX-APIKEY": keyPublic },
                    }
                  )
                    .then((res) => res.json())
                    .then(async (data) => {
                      console.log("recursive fetch (fundings): ", data);

                      fundings.push(...data);

                      if (data.length === 1000) {
                        await recursiveFetchFundings(start, page + 1);
                      }
                    });
                }

                const gts = Date.now();

                let fundings = [];
                let incomes = [];
                let trades = [];

                let balance;

                const params = [
                  `fromId=0&limit=1000&timestamp=${gts}&recvWindow=60000`,
                  `incomeType=FUNDING_FEE&startTime=${
                    gts - 2592000000 * 3
                  }&limit=1000&timestamp=${gts}&recvWindow=60000`,
                  `timestamp=${gts}&recvWindow=60000`,
                ];

                Promise.all([
                  fetch(
                    "https://fapi.binance.com/fapi/v1/userTrades?" +
                      params[0] +
                      "&signature=" +
                      signature(keySecret, params[0]),
                    {
                      headers: { "X-MBX-APIKEY": keyPublic },
                    }
                  )
                    .then((res) => res.json())
                    .then(async (data) => {
                      trades = data;

                      if (data.length === 1000) {
                        const promises = [];

                        for (
                          let start = data.at(-1).time;
                          start < gts;
                          start += 86400000 * 7
                        ) {
                          const end = Math.min(start + 86400000 * 7, gts);

                          const params = `startTime=${start}&endTime=${end}&limit=1000&timestamp=${Date.now()}&recvWindow=60000`;

                          promises.push(
                            fetch(
                              "https://fapi.binance.com/fapi/v1/userTrades?" +
                                params +
                                "&signature=" +
                                signature(keySecret, params),
                              {
                                headers: { "X-MBX-APIKEY": keyPublic },
                              }
                            )
                              .then((res) => res.json())
                              .then(async (data) => {
                                trades.push(...data);

                                if (data.length === 1000) {
                                  await recursiveFetchTrades(
                                    data.at(-1).time,
                                    end
                                  );
                                }
                              })
                          );
                        }

                        await Promise.all(promises);
                      }
                    }),
                  fetch(
                    "https://fapi.binance.com/fapi/v1/income?" +
                      params[1] +
                      "&signature=" +
                      signature(keySecret, params[1]),
                    {
                      headers: { "X-MBX-APIKEY": keyPublic },
                    }
                  )
                    .then((res) => res.json())
                    .then(async (data) => {
                      fundings = data;

                      if (data.length === 1000) {
                        await recursiveFetchFundings(gts - 2592000000 * 3, 2);
                      }
                    }),
                  fetch(
                    "https://fapi.binance.com/fapi/v3/account?" +
                      params[2] +
                      "&signature=" +
                      signature(keySecret, params[2]),
                    {
                      headers: { "X-MBX-APIKEY": keyPublic },
                    }
                  )
                    .then((res) => res.json())
                    .then(async (data) => {
                      balance = data.totalWalletBalance;
                    }),
                  ...[
                    "TRANSFER",
                    "INTERNAL_TRANSFER",
                    "INSURANCE_CLEAR",
                    "AUTO_EXCHANGE",
                  ].map((type) => {
                    const params = `incomeType=${type}&startTime=${
                      gts - 2592000000 * 3
                    }&endTime=${gts}&limit=1000&timestamp=${gts}&recvWindow=60000`;

                    return fetch(
                      "https://fapi.binance.com/fapi/v1/income?" +
                        params +
                        "&signature=" +
                        signature(keySecret, params),
                      {
                        headers: { "X-MBX-APIKEY": keyPublic },
                      }
                    )
                      .then((res) => res.json())
                      .then((data) => {
                        incomes.push(...data);
                      });
                  }),
                ]).then(() => {
                  console.log("before: ", trades);
                  const set = new Set();
                  let counter = 0;
                  for (let i = 0; i < trades.length; i++) {
                    const id = trades[i].id;
                    if (!set.has(id)) {
                      set.add(id);
                      trades[counter++] = trades[i];
                    }
                  }
                  trades.length = counter;
                  trades.sort((a, b) => a.time - b.time || a.id - b.id);
                  console.log("after: ", trades);
                  const sorted = trades.reduce((a, d) => {
                    if (!a[d.symbol]) {
                      a[d.symbol] = [];
                    }
                    a[d.symbol].push(d);
                    return a;
                  }, {});
                  console.log("sorted: ", sorted);
                  let positions = [];
                  Object.keys(sorted).forEach((symbol) => {
                    const sort = Object.values(
                      sorted[symbol].slice(
                        sorted[symbol].findIndex((t) => +t.realizedPnl === 0)
                      )
                    );
                    let counter = 0;
                    let current = [];
                    for (let i = 0; i < sort.length; i++) {
                      const a = sort[i];
                      const n = +(
                        counter +
                        +a.qty * (a.side === "BUY" ? 1 : -1)
                      ).toFixed(8);
                      if (
                        n !== 0 &&
                        counter !== 0 &&
                        Math.sign(n) !== Math.sign(counter)
                      ) {
                        current.push({
                          ...a,
                          qty: Math.abs(counter),
                        });
                        positions.push([...current]);
                        current = [
                          {
                            ...a,
                            qty: Math.abs(n),
                            commission: 0,
                            realizedPnl: 0,
                          },
                        ];
                      } else {
                        current.push(a);
                      }
                      counter = n;
                      if (counter === 0) {
                        positions.push([...current]);
                        current = [];
                      }
                    }
                  });
                  positions.forEach((p, i) => {
                    const m = new Map();
                    for (const d of p) {
                      const k = d.orderId;
                      (m.has(k) ? m.get(k) : m.set(k, []).get(k)).push(d);
                    }
                    positions[i] = Array.from(m.values()).map((g) =>
                      g.length === 1
                        ? g[0]
                        : {
                            ...g.reduce((a, b) => (+a.id > +b.id ? a : b)),
                            qty: normalize(g.reduce((s, d) => s + +d.qty, 0)),
                            commission: normalize(
                              g.reduce((s, d) => s + +d.commission, 0)
                            ),
                            realizedPnl: normalize(
                              g.reduce((s, d) => s + +d.realizedPnl, 0)
                            ),
                            price: normalize(
                              g.reduce((s, d) => s + +d.price * +d.qty, 0) /
                                g.reduce((s, d) => s + +d.qty, 0)
                            ),
                          }
                    );
                  });
                  console.log("positions: ", positions);

                  fetch(
                    process.env.NEXT_PUBLIC_BACKEND_URL +
                      "/interface/trades?" +
                      `eid=11&kid=${kid}`,
                    {
                      method: "POST",
                      credentials: "include",
                      body: JSON.stringify(
                        positions.map((p) => {
                          const o = p[0];
                          const c = p.at(-1);
                          const ot = p.filter((t) => t.side === o.side);
                          const ct = p.filter((t) => t.side === c.side);
                          let ov = 0;
                          let oc = 0;
                          let oq = 0;
                          ot.forEach((o) => {
                            ov += +o.price * +o.qty;
                            oc += +o.commission;
                            oq += +o.qty;
                          });
                          let cv = 0;
                          let cp = 0;
                          let cc = 0;
                          let cq = 0;
                          ct.forEach((c) => {
                            cv += +c.price * +c.qty;
                            cp += +c.realizedPnl;
                            cc += +c.commission;
                            cq += +c.qty;
                          });

                          return {
                            pnl: normalize(cp),
                            vol: normalize(ov),
                            qty: normalize(oq),
                            long: o.side === "BUY",
                            volume: normalize(ov + cv),
                            symbol: o.symbol,
                            turnover: normalize(oq + cq),
                            exit_time: c.time,
                            entry_time: o.time,
                            commission: normalize(oc + cc),
                            exit_price: normalize(cv / cq),
                            entry_price: normalize(ov / oq),
                            funding:
                              normalize(
                                fundings
                                  .filter(
                                    (f) =>
                                      f.symbol === o.symbol &&
                                      o.time < f.time &&
                                      f.time < c.time
                                  )
                                  .reduce((acc, f) => acc + +f.income, 0)
                              ) || null,
                            deposit:
                              o.time >= gts - 2592000000 * 3 ? -oc : null,
                          };
                        })
                      ),
                    }
                  ).then((res) => {
                    if (res.status === 201) {
                      toaster("success", "Сделки успешно загружены");
                    } else {
                      toaster("error", "Ошибка на стороне сервера");
                    }
                  });

                  const flat = positions.flat();

                  console.log("flat: ", flat);

                  db.orders
                    .bulkPut(
                      flat.map((o) => ({
                        k: kid,
                        t: o.time,
                        l: o.side === "BUY",
                        s: o.symbol,
                        q: +o.qty,
                        p: +o.price,
                        c: +o.commission,
                        r: +o.realizedPnl,
                      }))
                    )
                    .then(() => {
                      console.log(true);
                    })
                    .catch((err) => {
                      console.error(false, err);
                    });

                  const bebra = [
                    ...flat
                      .filter(
                        (t) =>
                          t.time >= gts - 2592000000 * 3 &&
                          t.commission !== "0" &&
                          t.realizedPnl !== "0"
                      )
                      .map((t) => ({
                        income: normalize(+t.realizedPnl - +t.commission),
                        symbol: t.symbol,
                        time: t.time,
                      })),
                    ...fundings.map((income) => ({
                      income: +income.income,
                      symbol: income.symbol,
                      time: income.time,
                    })),
                    ...incomes.map((income) => ({
                      income: +income.income,
                      symbol: income.symbol,
                      time: income.time,
                    })),
                  ].sort((a, b) => b.time - a.time);

                  bebra.forEach((income) => {
                    balance -= +income.income;

                    income.deposit = normalize(balance);
                  });

                  console.log("bebra: ", bebra);

                  fetch(
                    process.env.NEXT_PUBLIC_BACKEND_URL +
                      "/interface/trades?section=incomes&" +
                      `kid=${kid}`,
                    {
                      method: "PATCH",
                      credentials: "include",
                      body: JSON.stringify(
                        [
                          ...flat
                            .filter((t) => t.time >= gts - 2592000000 * 3)
                            .map((t) => ({
                              income: normalize(+t.realizedPnl - +t.commission),
                              symbol: t.symbol,
                              time: t.time,
                            })),
                          ...fundings.map((income) => ({
                            income: +income.income,
                            symbol: income.symbol,
                            time: income.time,
                          })),
                        ]
                          .filter((obj) => obj.income !== 0)
                          .sort((a, b) => b.time - a.time)
                      ),
                    }
                  );
                });
              });
            } else if (res.status === 400) {
              setKeyPublicError("Некорректный ключ");
              setKeySecretError("Некорректный ключ");
            } else if (res.status === 409) {
              setKeyPublicError("Такой ключ уже существует в системе");
            } else {
              toaster("warning", "Ошибка на стороне биржи");
            }
          })
          .catch(() => {
            setLoading(false);
            toaster("error", "Ошибка на стороне сервера");
          });
        break;

      case "BYBIT":
        fetch("https://api.bybit.com/v5/market/time", {})
          .then((res) => res.json())
          .then((result) => {
            setLoading(false);
            console.log("bybit: ", result);
          });
        fetch("https://fapi.binance.com/fapi/v1/time", {})
          .then((res) => res.json())
          .then((result) => {
            setLoading(false);
            console.log("binance: ", result);
          });

      default:
        // fetch(
        //   `https://fapi.binance.com/fapi/v1/trade/asyn?startTime=${
        //     gts - 31449600000
        //   }&endTime=${gts}&timestamp=${gts}&recvWindow=60000&signature=${createHmac(
        //     "sha256",
        //     keySecret
        //   )
        //     .update(
        //       `startTime=${
        //         gts - 31449600000
        //       }&endTime=${gts}&timestamp=${gts}&recvWindow=60000`
        //     )
        //     .digest("hex")}`,
        //   {
        //     headers: {
        //       "X-MBX-APIKEY": keyPublic,
        //     },
        //   }
        // )
        //   .then((res) => res.json())
        //   .then((res) => {
        //     console.log("asyn: ", res);

        //     const interval = setInterval(() => {
        //       const ts = DateTime.now().ts;

        //       fetch(
        //         `https://fapi.binance.com/fapi/v1/trade/asyn/id?downloadId=${
        //           res.downloadId
        //         }&timestamp=${ts}&recvWindow=60000&signature=${createHmac(
        //           "sha256",
        //           keySecret
        //         )
        //           .update(
        //             `downloadId=${res.downloadId}&timestamp=${ts}&recvWindow=60000`
        //           )
        //           .digest("hex")}`,
        //         {
        //           headers: {
        //             "X-MBX-APIKEY": keyPublic,
        //           },
        //         }
        //       )
        //         .then((res) => res.json())
        //         .then((res) => {
        //           console.log("id: ", res);

        //           window.open(res.url, "_blank");

        //           if (res.status === "completed") {
        //             clearInterval(interval);

        //             // 💾 Скачивание файла
        //             const a = document.createElement("a");
        //             a.href = res.url;
        //             a.download = "binance_futures_trades.zip"; // имя файла
        //             document.body.appendChild(a);
        //             a.click();
        //             document.body.removeChild(a);
        //           } else {
        //             console.log("Ждём генерацию архива...");
        //           }
        //         });
        //     }, 60000); // Проверяем каждые 3 секунды
        //   });

        break;
    }
  }

  return (
    <>
      <CounterBox variant="info" style={{ marginTop: 24 }}>
        {keys.length} из 3
      </CounterBox>
      <Button
        onClick={() => setOpen(true)}
        className={styles.contained + " " + styles.new}
      >
        <Icon width={20} icon="line-md:plus" className={styles.icon} />
        Новый ключ
      </Button>
      <Dialog
        fullWidth
        open={open}
        scroll="paper"
        slotProps={{ paper: { className: styles.dialog_paper } }}
      >
        <h6>Новый API-ключ</h6>
        {CARDS.map((card) => (
          <div
            key={card.id}
            className={styles.exchange_card}
            onClick={() => setValue(card.title)}
          >
            <div>
              <Radio
                size="small"
                value={card.title}
                checked={card.title === value}
                onChange={(e) => setValue(e.target.value)}
                style={{
                  color:
                    card.title === value
                      ? "var(--palette-primary-main)"
                      : "var(--palette-text-secondary)",
                }}
              />
            </div>
            <div>
              <span className={styles.img_span}>
                <Image
                  width={48}
                  height={48}
                  alt="tiktok"
                  className={styles.img}
                  src="/images/tiktok.png"
                />
              </span>
              <p className="overline" style={{ marginTop: 11 }}>
                {card.title}
              </p>
              {card.title === value && (
                <div className={styles.stack}>
                  <TextField
                    label="Публичный ключ"
                    name="api"
                    type="text"
                    fullWidth
                    autoFocus
                    size="small"
                    onChange={(e) => {
                      setKeyPublicError("");
                      keyPublicRef.current = e.target.value;
                    }}
                    error={Boolean(keyPublicError)}
                    helperText={
                      keyPublicError || (
                        <>
                          <Icon icon="solar:info-circle-bold" width={16} />
                          Ключ должен быть доступен с любого IP-адреса.
                        </>
                      )
                    }
                    slotProps={{
                      inputLabel: {
                        sx: {
                          "&.Mui-focused:not(.Mui-error)": {
                            color: "var(--palette-warning-main)",
                          },
                        },
                      },
                      input: {
                        sx: {
                          "&.Mui-focused:not(.Mui-error) > fieldset": {
                            borderColor: "var(--palette-warning-main)",
                          },
                          ":hover:not(.Mui-error) fieldset": {
                            borderColor: "var(--palette-warning-main)",
                          },
                        },
                      },
                      formHelperText: {
                        sx: !keyPublicError && {
                          gap: "4px",
                          display: "flex",
                          userSelect: "none",
                          alignItems: "center",
                          color: "var(--palette-text-secondary)",
                        },
                      },
                    }}
                  />
                  <TextField
                    label="Cекретный ключ"
                    name="secret"
                    type="text"
                    fullWidth
                    size="small"
                    onChange={(e) => {
                      setKeySecretError("");
                      keySecretRef.current = e.target.value;
                    }}
                    error={Boolean(keySecretError)}
                    helperText={keySecretError}
                    slotProps={{
                      inputLabel: {
                        sx: {
                          "&.Mui-focused:not(.Mui-error)": {
                            color: "var(--palette-secondary-main)",
                          },
                        },
                      },
                      input: {
                        sx: {
                          "&.Mui-focused:not(.Mui-error) > fieldset": {
                            borderColor: "var(--palette-secondary-main)",
                          },
                          ":hover:not(.Mui-error) fieldset": {
                            borderColor: "var(--palette-secondary-main)",
                          },
                        },
                      },
                    }}
                  />
                  <TextField
                    label="Название ключа"
                    name="title"
                    type="text"
                    fullWidth
                    size="small"
                    onChange={(e) => {
                      setKeyTitleError("");
                      keyTitleRef.current = e.target.value;
                    }}
                    error={Boolean(keyTitleError)}
                    helperText={keyTitleError}
                    slotProps={{
                      inputLabel: {
                        sx: {
                          "&.Mui-focused:not(.Mui-error)": {
                            color: "var(--palette-info-main) ",
                          },
                        },
                      },
                      input: {
                        sx: {
                          "&.Mui-focused:not(.Mui-error) > fieldset": {
                            borderColor: "var(--palette-info-main) ",
                          },
                          ":hover:not(.Mui-error) fieldset": {
                            borderColor: "var(--palette-info-main)",
                          },
                        },
                      },
                    }}
                  />
                  {card.id === 3.1 && (
                    <TextField
                      label="Кодовая фраза"
                      name="phrase"
                      type="text"
                      fullWidth
                      size="small"
                      onChange={(e) => {
                        setKeyPhraseError("");
                        keyPhraseRef.current = e.target.value;
                      }}
                      error={Boolean(keyPhraseError)}
                      helperText={keyPhraseError}
                      slotProps={{
                        inputLabel: {
                          sx: {
                            "&.Mui-focused:not(.Mui-error)": {
                              color: "var(--palette-primary-main)",
                            },
                          },
                        },
                        input: {
                          sx: {
                            "&.Mui-focused:not(.Mui-error) > fieldset": {
                              borderColor: "var(--palette-primary-main)",
                            },
                            ":hover:not(.Mui-error) fieldset": {
                              borderColor: "var(--palette-primary-main)",
                            },
                          },
                        },
                      }}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        <div className={styles.dialog_actions}>
          <Button onClick={() => setOpen(false)} className={styles.outlined}>
            Отмена
          </Button>
          <Button
            loading={loading}
            onClick={handleSubmit}
            disabled={value === ""}
            className={styles.contained}
          >
            Добавить
          </Button>
        </div>
      </Dialog>
    </>
  );
}

function ViewItem() {
  const { keys } = use(KeysContext);

  return keys.length > 0 ? (
    <div className={styles.grid}>
      {keys.map((key) => (
        <KeyItem key={key.id} item={key} />
      ))}
    </div>
  ) : (
    <p className={styles.sec + " " + "caption"}>Нет данных</p>
  );
}

export default function Keys() {
  return (
    <>
      <div className={styles.card}>
        <p
          className={styles.sec + " " + "overline"}
          style={{ paddingBottom: 12 }}
        >
          ДОБАВИТЬ API-КЛЮЧ
        </p>
        <AddItem />
      </div>
      <div className={styles.card}>
        <p
          className={styles.sec + " " + "overline"}
          style={{ marginBottom: 24 }}
        >
          ВАШИ API-КЛЮЧИ
        </p>
        <ViewItem />
      </div>
    </>
  );
}
