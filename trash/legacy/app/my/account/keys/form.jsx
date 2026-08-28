"use client";

import TextField from "@mui/material/TextField";
import ButtonBase from "@mui/material/ButtonBase";
import Dialog from "@mui/material/Dialog";
import Radio from "@mui/material/Radio";

import { Icon } from "@iconify/react";

import { useState, useRef, useContext } from "react";

import { UserContext } from "#/app/my/client";
import normalize from "#/utils/normalize";
import signature from "#/utils/signature";
import toaster from "#/shared/toaster";
import { db } from "#/configs/db";

import styles from "./form.module.css";

const EXCHANGES = ["Binance Futures", "Bybit Linear Futures"];

const LOGOS = {
  Binance: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={120}
      height={24}
      viewBox="0 0 120 24"
      style={{ marginTop: 8, marginLeft: "auto" }}
    >
      <path
        fill="#F0B90B"
        d="M5.41406 12L2.71875 14.6953L0 12L2.71875 9.28125L5.41406 12ZM12 5.41406L16.6406 10.0547L19.3594 7.33594L12 0L4.64062 7.35938L7.35938 10.0781L12 5.41406ZM21.2812 9.28125L18.5859 12L21.3047 14.7188L24.0234 12L21.2812 9.28125ZM12 18.5859L7.35938 13.9219L4.64062 16.6406L12 24L19.3594 16.6406L16.6406 13.9219L12 18.5859ZM12 14.6953L14.7188 11.9766L12 9.28125L9.28125 12L12 14.6953ZM40.5938 14.9766V14.9297C40.5938 13.1719 39.6562 12.2812 38.1328 11.6953C39.0703 11.1797 39.8672 10.3359 39.8672 8.85938V8.8125C39.8672 6.75 38.2031 5.41406 35.5312 5.41406H29.4141V18.5625H35.6719C38.6484 18.5859 40.5938 17.3672 40.5938 14.9766ZM36.9844 9.35156C36.9844 10.3359 36.1875 10.7344 34.8984 10.7344H32.2266V7.94531H35.0859C36.3047 7.94531 36.9844 8.4375 36.9844 9.30469V9.35156ZM37.7109 14.6016C37.7109 15.5859 36.9375 16.0312 35.6719 16.0312H32.2266V13.1484H35.5781C37.0547 13.1484 37.7109 13.6875 37.7109 14.5781V14.6016ZM46.6641 18.5625V5.41406H43.7578V18.5625H46.6641ZM62.2266 18.5859V5.41406H59.3672V13.5234L53.2031 5.41406H50.5312V18.5625H53.3906V10.2188L59.7656 18.5859H62.2266ZM78.2578 18.5859L72.6094 5.34375H69.9375L64.2891 18.5859H67.2656L68.4609 15.6328H74.0156L75.2109 18.5859H78.2578ZM72.9844 13.0781H69.4922L71.25 8.8125L72.9844 13.0781ZM92.0625 18.5859V5.41406H89.2031V13.5234L83.0391 5.41406H80.3672V18.5625H83.2266V10.2188L89.6016 18.5859H92.0625ZM106.992 16.4531L105.141 14.6016C104.109 15.5391 103.195 16.1484 101.672 16.1484C99.4219 16.1484 97.8516 14.2734 97.8516 12.0234V11.9531C97.8516 9.70312 99.4453 7.85156 101.672 7.85156C102.984 7.85156 104.016 8.41406 105.047 9.32812L106.898 7.19531C105.68 6 104.203 5.15625 101.719 5.15625C97.6875 5.15625 94.8516 8.22656 94.8516 11.9531V12C94.8516 15.7734 97.7344 18.7734 101.602 18.7734C104.133 18.7969 105.633 17.9062 106.992 16.4531ZM119.344 18.5625V16.0078H112.195V13.2422H118.406V10.6641H112.195V7.99219H119.25V5.41406H109.336V18.5625H119.344Z"
      ></path>
    </svg>
  ),
  Bybit: (
    <svg
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width={87}
      height={34}
      viewBox="0 0 87 34"
      style={{ marginLeft: "auto" }}
    >
      <path d="M62.0083 25.3572V3H66.5022V25.3572H62.0083Z" fill="#F7A600" />
      <path
        d="M9.63407 31.9983H0V9.64111H9.24666C13.7406 9.64111 16.3591 12.0903 16.3591 15.9214C16.3591 18.4013 14.6774 20.0039 13.5134 20.5375C14.9028 21.1652 16.6813 22.5779 16.6813 25.5624C16.6813 29.7373 13.7406 31.9983 9.63407 31.9983ZM8.89096 13.5355H4.4939V18.6852H8.89096C10.7981 18.6852 11.8652 17.6488 11.8652 16.1095C11.8652 14.5719 10.7981 13.5355 8.89096 13.5355ZM9.18151 22.6104H4.4939V28.1056H9.18151C11.2189 28.1056 12.1874 26.8503 12.1874 25.3418C12.1874 23.835 11.2171 22.6104 9.18151 22.6104Z"
        fill="var(--palette-text-primary)"
      />
      <path
        d="M30.3882 22.8293V31.9983H25.926V22.8293L19.0073 9.64111H23.8886L28.1888 18.6527L32.4239 9.64111H37.3052L30.3882 22.8293Z"
        fill="var(--palette-text-primary)"
      />
      <path
        d="M50.0457 31.9983H40.4116V9.64111H49.6583C54.1522 9.64111 56.7707 12.0903 56.7707 15.9214C56.7707 18.4013 55.089 20.0039 53.925 20.5375C55.3144 21.1652 57.093 22.5779 57.093 25.5624C57.093 29.7373 54.1522 31.9983 50.0457 31.9983ZM49.3026 13.5355H44.9055V18.6852H49.3026C51.2097 18.6852 52.2768 17.6488 52.2768 16.1095C52.2768 14.5719 51.2097 13.5355 49.3026 13.5355ZM49.5931 22.6104H44.9055V28.1056H49.5931C51.6305 28.1056 52.599 26.8503 52.599 25.3418C52.599 23.835 51.6305 22.6104 49.5931 22.6104Z"
        fill="var(--palette-text-primary)"
      />
      <path
        d="M80.986 13.5355V32H76.4921V13.5355H70.4785V9.64111H86.9996V13.5355H80.986Z"
        fill="var(--palette-text-primary)"
      />
    </svg>
  ),
};

function Item({ exchange }) {
  const [open, setOpen] = useState(false);

  const [name, ...rest] = exchange.split(" ");
  const type = rest.join(" ");

  return (
    <div
      key={exchange}
      className={styles.item}
      onClick={() => {
        setOpen(false);
        clear();
      }}
    >
      <div>
        <Radio
          size="small"
          checked={value === exchange}
          style={{
            color:
              value === exchange
                ? "var(--palette-primary-main)"
                : "var(--palette-text-disabled)",
          }}
        />
      </div>
      <div>
        <div className={styles.title + " " + "subtitle1"}>
          {name}
          <span className={styles.subtitle + " " + "body1"}>:: {type}</span>
        </div>
        {exchange === value && (
          <div className={styles.stack}>
            <TextField
              name="title"
              type="text"
              size="small"
              label="Название ключа"
              error={!!keyTitleError}
              fullWidth
              autoFocus
              helperText={keyTitleError}
              onChange={(e) => {
                setKeyTitleError("");
                keyTitleRef.current = e.target.value;
              }}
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
                    width: 315,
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
            {!keyPublicError && (
              <div className={styles.note + " " + "caption"}>
                <Icon icon="solar:info-circle-bold" width={16} />
                Ключ должен быть доступен с любого IP-адреса.
              </div>
            )}
            <TextField
              name="api"
              type="text"
              size="small"
              label="Публичный ключ"
              error={!!keyPublicError}
              fullWidth
              helperText={keyPublicError}
              onChange={(e) => {
                setKeyPublicError("");
                keyPublicRef.current = e.target.value;
              }}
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
              }}
            />
            <TextField
              name="secret"
              type="text"
              size="small"
              label="Cекретный ключ"
              error={!!keySecretError}
              fullWidth
              helperText={keySecretError}
              onChange={(e) => {
                setKeySecretError("");
                keySecretRef.current = e.target.value;
              }}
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
          </div>
        )}
      </div>
      {LOGOS[name]}
    </div>
  );
}

export default function Form() {
  const { user } = useContext(UserContext);

  const [open, setOpen] = useState(false);

  const [keyPublicError, setKeyPublicError] = useState("");
  const [keySecretError, setKeySecretError] = useState("");
  const [keyTitleError, setKeyTitleError] = useState("");
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState();

  const keyPublicRef = useRef("");
  const keySecretRef = useRef("");
  const keyTitleRef = useRef("");
  const valueRef = useRef("");

  function clear() {
    setKeyPublicError("");
    setKeySecretError("");
    setKeyTitleError("");
    keyPublicRef.current = "";
    keySecretRef.current = "";
    keyTitleRef.current = "";
  }

  return (
    <>
      <ButtonBase
        disabled={user.keys.length > 1}
        className="contained"
        onClick={() => setOpen(true)}
      >
        <Icon icon="line-md:plus" />
        Новый ключ
      </ButtonBase>
      <Dialog open={open} fullWidth>
        <h6>Новый API-ключ</h6>
        {EXCHANGES.map((exchange) => (
          <Item key={exchange} exchange={exchange} valueRef={valueRef} />
        ))}
        <div className={styles.divider + " " + "divider"} />
        <div className={styles.actions}>
          <ButtonBase
            className="outlined"
            onClick={() => {
              setOpen(false);
              // clear();
            }}
          >
            Отмена
          </ButtonBase>
          <ButtonBase
            loading={loading}
            className="contained"
            onClick={() => {
              let keyPublicMessage = "";
              let keySecretMessage = "";
              let keyTitleMessage = "";

              const keyPublic = keyPublicRef.current;
              const keySecret = keySecretRef.current;
              const keyTitle = keyTitleRef.current;

              switch (true) {
                case keyPublic === "":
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
                case keySecret === "":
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
                case keyTitle === "":
                  keyTitleMessage = "Слишком короткое название";
                  break;
                case keyTitle.length > 40:
                  keyTitleMessage = "Не более 40 символов";
                  break;
                default:
                  break;
              }

              if (keyPublicMessage || keySecretMessage || keyTitleMessage) {
                setKeyPublicError(keyPublicMessage);
                setKeySecretError(keySecretMessage);
                setKeyTitleError(keyTitleMessage);
                return;
              }

              setLoading(true);

              const eid = EXCHANGES.findIndex((v) => v === value);

              fetch(process.env.NEXT_PUBLIC_BACKEND_URL + "/interface/keys", {
                method: "POST",
                credentials: "include",
                body: JSON.stringify({
                  eid,
                  title: keyTitle,
                  public: keyPublic,
                  secret: keySecret,
                }),
              })
                .finally(() => setLoading(false))
                .then((res) => {
                  if (res.status === 201) {
                    setOpen(false);
                    clear();

                    toaster(
                      "info",
                      "По окончании загрузки вам придёт уведомление"
                    );

                    res.json().then((kid) => {
                      setKeys((prev) => [
                        ...prev,
                        {
                          id: kid,
                          eid,
                          title: keyTitle,
                          public: keyPublic,
                          secret: keySecret,
                        },
                      ]);

                      switch (eid) {
                        case 0:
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
                                  await recursiveFetchTrades(
                                    data.at(-1).time,
                                    end
                                  );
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
                                console.log(
                                  "recursive fetch (fundings): ",
                                  data
                                );

                                fundings.push(...data);

                                if (data.length === 1000) {
                                  await recursiveFetchFundings(start, page + 1);
                                }
                              });
                          }

                          const gts = Date.now();

                          let fundings = [];
                          let trades = [];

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
                                    const end = Math.min(
                                      start + 86400000 * 7,
                                      gts
                                    );

                                    const params = `startTime=${start}&endTime=${end}&limit=1000&timestamp=${Date.now()}&recvWindow=60000`;

                                    promises.push(
                                      fetch(
                                        "https://fapi.binance.com/fapi/v1/userTrades?" +
                                          params +
                                          "&signature=" +
                                          signature(keySecret, params),
                                        {
                                          headers: {
                                            "X-MBX-APIKEY": keyPublic,
                                          },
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
                                  await recursiveFetchFundings(
                                    gts - 2592000000 * 3,
                                    2
                                  );
                                }
                              }),
                          ]).then(() => {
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
                            trades.sort(
                              (a, b) => a.time - b.time || a.id - b.id
                            );
                            console.log("trades: ", trades);
                            const sorted = trades.reduce((a, d) => {
                              if (!a[d.symbol]) {
                                a[d.symbol] = [];
                              }
                              a[d.symbol].push(d);
                              return a;
                            }, {});
                            let positions = [];
                            Object.keys(sorted).forEach((symbol) => {
                              const sort = Object.values(
                                sorted[symbol].slice(
                                  sorted[symbol].findIndex(
                                    (t) => +t.realizedPnl === 0
                                  )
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
                                (m.has(k)
                                  ? m.get(k)
                                  : m.set(k, []).get(k)
                                ).push(d);
                              }
                              positions[i] = Array.from(m.values()).map((g) =>
                                g.length === 1
                                  ? g[0]
                                  : {
                                      ...g.reduce((a, b) =>
                                        +a.id > +b.id ? a : b
                                      ),
                                      qty: normalize(
                                        g.reduce((s, d) => s + +d.qty, 0)
                                      ),
                                      commission: normalize(
                                        g.reduce((s, d) => s + +d.commission, 0)
                                      ),
                                      realizedPnl: normalize(
                                        g.reduce(
                                          (s, d) => s + +d.realizedPnl,
                                          0
                                        )
                                      ),
                                      price: normalize(
                                        g.reduce(
                                          (s, d) => s + +d.price * +d.qty,
                                          0
                                        ) / g.reduce((s, d) => s + +d.qty, 0)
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
                                    const ot = p.filter(
                                      (t) => t.side === o.side
                                    );
                                    const ct = p.filter(
                                      (t) => t.side === c.side
                                    );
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
                                      mfe: +o.price,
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
                                            .reduce(
                                              (acc, f) => acc + +f.income,
                                              0
                                            )
                                        ) || null,
                                      deposit:
                                        o.time >= gts - 2592000000 * 3
                                          ? -oc
                                          : null,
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

                            db.orders
                              .bulkPut(
                                [
                                  ...positions.flat().map((o) => ({
                                    k: kid,
                                    t: o.time,
                                    l: o.side === "BUY",
                                    s: o.symbol,
                                    q: +o.qty,
                                    p: +o.price,
                                    c: +o.commission,
                                    r: +o.realizedPnl,
                                  })),
                                  ...fundings.map((f) => ({
                                    k: kid,
                                    t: f.time,
                                    l: false,
                                    s: f.symbol,
                                    q: 0,
                                    p: 0,
                                    c: 0,
                                    r: +f.income,
                                  })),
                                ].sort((a, b) => b.time - a.time)
                              )
                              .then(() => console.log(false))
                              .catch((err) => console.log(true, err));
                          });
                          break;

                        case 1:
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
                  toaster("error", "Ошибка на стороне сервера");
                });
            }}
          >
            Добавить
          </ButtonBase>
        </div>
      </Dialog>
    </>
  );
}
