"use client";

import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import Radio from "@mui/material/Radio";

import { init, dispose, registerIndicator } from "klinecharts";
import { useEffect, useRef, useContext } from "react";

import { Toolbar, Close, Settings, Indicators } from "#/configs/klinecharts";

import { kline, round, convert } from "#/configs/klinecharts";
import { UserContext } from "#/app/my/client";
import normalize from "#/utils/normalize";
import signature from "#/utils/signature";
import { db } from "#/configs/db";
import "#/configs/klinecharts";

import styles from "./klinechart.module.css";

export default function KlineChart({ status, setStatus }) {
  const { user } = useContext(UserContext);

  const chartRef = useRef(null);

  const {
    id,
    kid,
    eid,
    pnl,
    long,
    price,
    symbol,
    exit_time,
    entry_time,
    commission,
  } = status ?? {};

  useEffect(() => {
    const chart = init("klinechart");

    chartRef.current = chart;

    db.orders
      .where("k")
      .equals(kid)
      .and((order) => order.t >= entry_time && order.t <= exit_time)
      .toArray()
      .then((orders) => {
        console.log("orders: ", orders);

        const summary = normalize(pnl + commission);
        const reduce = normalize(orders.reduce((a, o) => a + o.r + o.c, 0));

        const error = summary !== reduce;

        console.log("summary: ", summary);
        console.log("reduce: ", reduce);
        console.log("error: ", error);

        if (error) {
          const key = keys.find((k) => k.id === kid);

          switch (eid) {
            case 0:
              async function recursiveFetchTrades(start, end) {
                const params = `symbol=${symbol}&startTime=${start}&endTime=${end}&limit=1000&timestamp=${Date.now()}&recvWindow=60000`;

                await fetch(
                  "https://fapi.binance.com/fapi/v1/userTrades?" +
                    params +
                    "&signature=" +
                    signature(key.secret, params),
                  {
                    headers: { "X-MBX-APIKEY": key.public },
                  }
                )
                  .then((res) => res.json())
                  .then(async (data) => {
                    console.log("recursive fetch (trades): ", data);

                    orders.push(...data);

                    if (data.length === 1000) {
                      await recursiveFetchTrades(data.at(-1).time, end);
                    } else if (
                      orders.reduce(
                        (acc, order) =>
                          acc + +order.commission + +order.realizedPnl,
                        0
                      ) === summary
                    ) {
                      db.orders
                        .bulkPut(
                          data.map((o) => ({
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
                    }
                  });
              }

              const promises = [];

              for (
                let start = entry_time;
                start < exit_time;
                start += 86400000 * 7
              ) {
                const end = Math.min(start + 86400000 * 7, exit_time);

                const params = `symbol=${symbol}&startTime=${start}&endTime=${end}&limit=1000&timestamp=${Date.now()}&recvWindow=60000`;

                promises.push(
                  fetch(
                    "https://fapi.binance.com/fapi/v1/userTrades?" +
                      params +
                      "&signature=" +
                      signature(key.secret, params),
                    {
                      headers: { "X-MBX-APIKEY": key.public },
                    }
                  )
                    .then((res) => res.json())
                    .then(async (data) => {
                      orders.push(...data);

                      if (data.length === 1000) {
                        await recursiveFetchTrades(data.at(-1).time, end);
                      }
                    })
                );
              }

              Promise.all(promises).then(() => {
                console.log("Promise.all: ", orders);

                if (
                  normalize(
                    orders.reduce(
                      (acc, order) =>
                        acc + +order.commission + +order.realizedPnl,
                      0
                    )
                  ) === summary
                ) {
                  db.orders
                    .bulkPut(
                      orders.map((o) => ({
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
                }
              });
              break;

            case 21:
              break;

            default:
              break;
          }
        }

        registerIndicator({
          name: "",
          calc: (kLineDataList) =>
            kLineDataList.map((kLineData) => kLineData.timestamp),
          draw: ({ ctx, indicator, xAxis, yAxis }) => {
            const { result } = indicator;

            const period = chart.getPeriod();
            const interval = period.span + period.type;

            let o;

            if (error) {
              switch (eid) {
                case 0:
                  o = orders.map((order) => ({
                    t: round(order.time, interval),
                    l: order.side === "BUY",
                    p: +order.price,
                  }));

                case 21:
                  break;

                default:
                  break;
              }
            } else {
              o = orders.map((order) => ({
                t: round(order.t, interval),
                l: order.l,
                p: order.p,
              }));
            }

            const v = chart.getVisibleRange();

            for (let i = v.from; i < v.to; i++) {
              o.filter((order) => order.t === result[i]).forEach((orr) => {
                const x = xAxis.convertToPixel(i);
                const y = yAxis.convertToPixel(orr.p);

                const side = orr.l ? 10 : -10;

                ctx.fillStyle = orr.l ? "#00B8D9" : "#FFAB00";
                ctx.beginPath();
                ctx.moveTo(x - 10, y + side);
                ctx.lineTo(x, y - side);
                ctx.lineTo(x + 10, y + side);
                ctx.lineTo(x, y);
                ctx.closePath();
                ctx.fill();
              });
            }

            return false;
          },
        });

        chart.createIndicator("", true, {
          id: "candle_pane",
        });
      });

    chart.setStyles({
      grid: {
        show: JSON.parse(localStorage.getItem("grid")) ?? false,
        horizontal: {
          color: "#919eab33",
        },
        vertical: {
          color: "#919eab33",
        },
      },
      overlay: {
        polygon: {
          style: "fill",
          borderSize: 1,
          color: "#28323d",
          borderStyle: "solid",
          borderColor: "#1677FF",
          borderDashedValue: [2, 2],
        },
        text: {
          family: "Inter",
        },
        rectText: {
          family: "Inter",
        },
      },
      candle: {
        type: localStorage.getItem("candle") ?? "candle_solid",
        priceMark: {
          high: {
            textFamily: "Inter",
          },
          low: {
            textFamily: "Inter",
          },
          last: {
            show: false,
          },
        },
        tooltip: {
          title: { show: false },
          legend: {
            family: "barlow",
            template: [
              { title: "", value: "{time}" },
              { title: "O ", value: "{open}" },
              { title: "H ", value: "{high}" },
              { title: "L ", value: "{low}" },
              { title: "C ", value: "{close}" },
              { title: "V ", value: "{volume}" },
            ],
          },
        },
      },
      indicator: {
        tooltip: {
          title: {
            family: "Inter",
          },
        },
      },
      xAxis: {
        axisLine: {
          color: "#637381",
        },
        tickLine: {
          color: "#637381",
        },
        tickText: {
          family: "Inter",
        },
      },
      yAxis: {
        axisLine: {
          color: "#637381",
        },
        tickLine: {
          color: "#637381",
        },
        tickText: {
          family: "Inter",
        },
      },
      crosshair: {
        horizontal: {
          text: {
            family: "Inter",
          },
        },
        vertical: {
          text: {
            family: "Inter",
          },
        },
      },
    });

    chart.setSymbol({
      ticker: symbol,
      pricePrecision: 4,
    });
    chart.setPeriod({ span: 1, type: "minute" });
    chart.setDataLoader({
      getBars: ({ type, period, timestamp, callback }) => {
        if (period.type === "second") {
          switch (type) {
            case "init":
              fetch(
                process.env.NEXT_PUBLIC_BACKEND_URL +
                  "/resources/sekundka?" +
                  `eid=${eid}&symbol=${symbol}&start=${
                    entry_time - 75000
                  }&end=${entry_time + 75000}`
              )
                .then((res) => res.json())
                .then((data) => callback(data, true));
              break;

            case "backward":
              fetch(
                process.env.NEXT_PUBLIC_BACKEND_URL +
                  "/resources/sekundka?" +
                  `eid=${eid}&symbol=${symbol}&start=${entry_time + 500}&end=${
                    entry_time + 500000
                  }`
              )
                .then((res) => res.json())
                .then((data) => callback(data, true));
              break;

            case "forward":
              fetch(
                process.env.NEXT_PUBLIC_BACKEND_URL +
                  "/resources/sekundka?" +
                  `symbol=${symbol}&start=${entry_time - 500000}&end=${
                    entry_time - 500
                  }&eid=${eid}`
              )
                .then((res) => res.json())
                .then((data) => callback(data, true));
              break;

            default:
              break;
          }
        } else {
          const interval = period.span + period.type;

          switch (type) {
            case "init":
              switch (eid) {
                case 0:
                  fetch(
                    `https://fapi.binance.com/fapi/v1/klines?symbol=${symbol}&startTime=${
                      entry_time - kline[interval] * 75
                    }&endTime=${
                      entry_time + kline[interval] * 75
                    }&interval=${convert(11, interval)}&limit=150`
                  )
                    .then((res) => res.json())
                    .then((data) => {
                      callback(
                        data.map((kline) => ({
                          timestamp: kline[0],
                          open: +kline[1],
                          high: +kline[2],
                          low: +kline[3],
                          close: +kline[4],
                          volume: +kline[5],
                          turnover: +kline[7],
                        })),
                        true
                      );
                      // fetch(
                      //   process.env.NEXT_PUBLIC_BACKEND_URL +
                      //     "/interface/trades?" +
                      //     `section=klinechart&id=${id}`,
                      //   {
                      //     method: "PATCH",
                      //     credentials: "include",
                      //     body: JSON.stringify([14, 88]),
                      //   }
                      // );
                    });
                  break;

                case 21:
                  fetch(
                    `https://api.bybit.com/v5/market/kline?category=linear&symbol=${symbol}&start=${
                      entry_time - kline[interval] * 75
                    }&end=${
                      entry_time + kline[interval] * 75
                    }&interval=${convert(21, interval)}&limit=1500`
                  )
                    .then((res) => res.json())
                    .then(({ result }) =>
                      callback(
                        result.list.reverse().map((kline) => ({
                          timestamp: kline[0],
                          open: +kline[1],
                          high: +kline[2],
                          low: +kline[3],
                          close: +kline[4],
                          volume: +kline[5],
                          turnover: +kline[7],
                        })),
                        true
                      )
                    );
                  break;

                default:
                  break;
              }
              break;

            // case "backward":
            //   switch (eid) {
            //     case 0:
            //       fetch(
            //         `https://fapi.binance.com/fapi/v1/klines?symbol=${symbol}&startTime=${
            //           timestamp + kline[interval]
            //         }&endTime=${
            //           timestamp + kline[interval] * 499
            //         }&interval=${convert(11, interval)}&limit=499`
            //       )
            //         .then((res) => res.json())
            //         .then((data) =>
            //           callback(
            //             data.map((kline) => ({
            //               timestamp: kline[0],
            //               open: +kline[1],
            //               high: +kline[2],
            //               low: +kline[3],
            //               close: +kline[4],
            //               volume: +kline[5],
            //               turnover: +kline[7],
            //             })),
            //             true
            //           )
            //         );
            //       break;

            //     case 21:
            //       break;

            //     default:
            //       break;
            //   }
            //   break;

            // case "forward":
            //   switch (eid) {
            //     case 0:
            //       fetch(
            //         `https://fapi.binance.com/fapi/v1/klines?symbol=${symbol}&startTime=${
            //           timestamp - kline[interval] * 499
            //         }&endTime=${timestamp - kline[interval]}&interval=${convert(
            //           11,
            //           interval
            //         )}&limit=499`
            //       )
            //         .then((res) => res.json())
            //         .then((data) =>
            //           callback(
            //             data.map((kline) => ({
            //               timestamp: kline[0],
            //               open: +kline[1],
            //               high: +kline[2],
            //               low: +kline[3],
            //               close: +kline[4],
            //               volume: +kline[5],
            //               turnover: +kline[7],
            //             })),
            //             true
            //           )
            //         );
            //       break;

            //     case 21:
            //       break;

            //     default:
            //       break;
            //   }
            //   break;

            default:
              break;
          }
        }
      },
    });

    let xrange;

    chart.setPaneOptions({
      id: "candle_pane",
      axis: {
        gap: { top: 0, bottom: 0 },
        createTicks: ({ defaultTicks, range }) => {
          xrange = range;
          return defaultTicks;
        },
      },
    });

    chart.getDom("candle_pane", "yAxis").addEventListener("wheel", (e) => {
      const center = (xrange.realFrom + xrange.realTo) / 2;
      const range =
        ((xrange.realTo - xrange.realFrom) * (e.deltaY < 0 ? 0.9 : 1.1)) / 2;

      chart.setPaneOptions({
        id: "candle_pane",
        axis: {
          createRange: () => ({
            realFrom: center - range,
            realTo: center + range,
          }),
        },
      });
    });
    return () => {
      dispose("klinechart");
    };
  }, [status]);

  return (
    <>
      <div className={styles.header}>
        <h4>{(long ? "LONG" : "SHORT") + " " + symbol}</h4>
        <FormControl>
          <RadioGroup
            row
            defaultValue="1m"
            onChange={(e) =>
              chartRef.current.setPeriod(
                {
                  "1s": { span: 1, type: "second" },
                  "1m": { span: 1, type: "minute" },
                  "3m": { span: 3, type: "minute" },
                  "5m": { span: 5, type: "minute" },
                  "1h": { span: 1, type: "hour" },
                  "2h": { span: 2, type: "hour" },
                  "6h": { span: 6, type: "hour" },
                  "1d": { span: 1, type: "day" },
                  "1w": { span: 1, type: "week" },
                }[e.target.value]
              )
            }
          >
            <FormControlLabel value="1s" control={<Radio />} label="1S" />
            <FormControlLabel value="1m" control={<Radio />} label="1M" />
            <FormControlLabel value="3m" control={<Radio />} label="3M" />
            <FormControlLabel value="5m" control={<Radio />} label="5M" />
            <FormControlLabel value="1h" control={<Radio />} label="1H" />
            <FormControlLabel value="2h" control={<Radio />} label="2H" />
            <FormControlLabel value="6h" control={<Radio />} label="6H" />
            <FormControlLabel value="1d" control={<Radio />} label="1D" />
            <FormControlLabel value="1w" control={<Radio />} label="1W" />
          </RadioGroup>
        </FormControl>
        <div className={styles.row}>
          <Indicators chartRef={chartRef} />
          <Settings chartRef={chartRef} />
          <Close setStatus={setStatus} />
        </div>
      </div>
      <div className={styles.container}>
        <Toolbar chartRef={chartRef} />
        <div id="klinechart" className={styles.klinechart} />
      </div>
    </>
  );
}
