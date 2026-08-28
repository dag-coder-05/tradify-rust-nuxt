<script setup>
import { onMounted, onUnmounted } from "vue";
import { init, dispose, registerOverlay } from "klinecharts";
// import { kline, round, convert } from "#/utils/klinecharts";

// import IconButton from "@mui/material/IconButton";
// import Tooltip from "@mui/material/Tooltip";
// import ButtonBase from "@mui/material/ButtonBase";
// import Dialog from "@mui/material/Dialog";
// import Switch from "@mui/material/Switch";
// import Select from "@mui/material/Select";
// import Popper from "@mui/material/Popper";
// import Grow from "@mui/material/Grow";

// import SimpleBar from "simplebar-react";
// import { Icon } from "@iconify/react";

// import { useState } from "react";

// import styles from "./klinecharts.module.css";

registerOverlay({
  name: "lineup",
  needDefaultPointFigure: true,
  needDefaultXAxisFigure: true,
  needDefaultYAxisFigure: true,
  totalStep: 3,
  createPointFigures: ({ coordinates, overlay }) => {
    if (coordinates.length === 2) {
      const x1 = Math.min(coordinates[0].x, coordinates[1].x);
      const y1 = Math.min(coordinates[0].y, coordinates[1].y);
      const x2 = Math.max(coordinates[0].x, coordinates[1].x);
      const y2 = Math.max(coordinates[0].y, coordinates[1].y);

      const verticalDown = coordinates[1].y > coordinates[0].y;
      const horizontalLeft = coordinates[1].x < coordinates[0].x;

      const centerX = (x1 + x2) / 2;
      const centerY = (y1 + y2) / 2;

      const currentColor = verticalDown
        ? "rgb(249, 40, 85)"
        : "rgb(22, 119, 255)";

      const styles = {
        color: currentColor,
      };

      return [
        {
          key: "lineup",
          type: "rect",
          attrs: {
            x: Math.min(x1, x2),
            y: Math.min(y1, y2),
            width: Math.abs(x2 - x1),
            height: Math.abs(y2 - y1),
          },
          styles: {
            color: verticalDown
              ? "rgba(249, 40, 85, .25)"
              : "rgba(22, 119, 255, .25)",
          },
        },
        {
          type: "line",
          attrs: {
            coordinates: [
              { x: x1, y: centerY },
              { x: x2, y: centerY },
            ],
          },
          styles,
        },
        {
          type: "line",
          attrs: {
            coordinates: [
              { x: horizontalLeft ? x1 + 10 : x2 - 10, y: centerY + 5 },
              { x: horizontalLeft ? x1 : x2, y: centerY },
            ],
          },
          styles,
        },
        {
          type: "line",
          attrs: {
            coordinates: [
              { x: horizontalLeft ? x1 + 10 : x2 - 10, y: centerY - 5 },
              { x: horizontalLeft ? x1 : x2, y: centerY },
            ],
          },
          styles,
        },
        {
          type: "line",
          attrs: {
            coordinates: [
              { x: centerX, y: y1 },
              { x: centerX, y: y2 },
            ],
          },
          styles,
        },
        {
          type: "line",
          attrs: {
            coordinates: [
              { x: centerX + 5, y: verticalDown ? y2 - 10 : y1 + 10 },
              { x: centerX, y: verticalDown ? y2 : y1 },
            ],
          },
          styles,
        },
        {
          type: "line",
          attrs: {
            coordinates: [
              { x: centerX - 5, y: verticalDown ? y2 - 10 : y1 + 10 },
              { x: centerX, y: verticalDown ? y2 : y1 },
            ],
          },
          styles,
        },
        {
          type: "text",
          attrs: {
            x: x1,
            y: y2 + 10,
            text: `${(
              overlay.points[1].value - overlay.points[0].value
            ).toFixed(4)} | ${(
              ((overlay.points[1].value - overlay.points[0].value) /
                overlay.points[0].value) *
              100
            ).toFixed(2)}%`,
          },
          styles: {
            family: "Inter",
            style: "stroke_fill",
            borderColor: currentColor,
            backgroundColor: currentColor,
          },
        },
      ];
    }
    return [];
  },
});

registerOverlay({
  name: "sampleEightWaves",
  needDefaultPointFigure: true,
  needDefaultXAxisFigure: true,
  needDefaultYAxisFigure: true,
  totalStep: 10,
  createPointFigures: ({ coordinates }) => {
    if (coordinates.length <= 10) {
      return {
        key: "sampleEightWaves",
        type: "line",
        attrs: {
          coordinates,
        },
        styles: {
          style: "dashed",
        },
      };
    }

    return [];
  },
});

registerOverlay({
  name: "sampleFiveWaves",
  needDefaultPointFigure: true,
  needDefaultXAxisFigure: true,
  needDefaultYAxisFigure: true,
  totalStep: 7,
  createPointFigures: ({ coordinates }) => {
    if (coordinates.length <= 7) {
      return {
        key: "sampleFiveWaves",
        type: "line",
        attrs: {
          coordinates,
        },
        styles: {
          style: "dashed",
        },
      };
    }

    return [];
  },
});

registerOverlay({
  name: "sampleThreeWaves",
  needDefaultPointFigure: true,
  needDefaultXAxisFigure: true,
  needDefaultYAxisFigure: true,
  totalStep: 5,
  createPointFigures: ({ coordinates }) => {
    if (coordinates.length <= 5) {
      return {
        key: "sampleThreeWaves",
        type: "line",
        attrs: {
          coordinates,
        },
        styles: {
          style: "dashed",
        },
      };
    }

    return [];
  },
});

registerOverlay({
  name: "sampleParallelogram",
  needDefaultPointFigure: true,
  needDefaultXAxisFigure: true,
  needDefaultYAxisFigure: true,
  totalStep: 5,
  createPointFigures: ({ coordinates }) => {
    if (coordinates.length === 2) {
      return {
        key: "sampleParallelogram",
        type: "line",
        attrs: {
          coordinates,
        },
      };
    }

    if (coordinates.length === 3 || coordinates.length === 4) {
      return {
        key: "sampleParallelogram",
        type: "polygon",
        attrs: {
          coordinates,
        },
        styles: {
          style: "stroke_fill",
        },
      };
    }

    return [];
  },
});

registerOverlay({
  name: "sampleTriangle",
  needDefaultPointFigure: true,
  needDefaultXAxisFigure: true,
  needDefaultYAxisFigure: true,
  totalStep: 4,
  createPointFigures: ({ coordinates }) => {
    if (coordinates.length === 2) {
      return {
        key: "sampleTriangle",
        type: "line",
        attrs: {
          coordinates,
        },
      };
    }

    if (coordinates.length === 3) {
      return {
        key: "sampleTriangle",
        type: "polygon",
        attrs: {
          coordinates,
        },
        // styles: {
        //   style: "stroke_fill",
        // },
      };
    }
    return [];
  },
});

registerOverlay({
  name: "sampleRect",
  needDefaultPointFigure: true,
  needDefaultXAxisFigure: true,
  needDefaultYAxisFigure: true,
  totalStep: 3,
  createPointFigures: ({ coordinates }) => {
    if (coordinates.length === 2) {
      const x1 = Math.min(coordinates[0].x, coordinates[1].x);
      const y1 = Math.min(coordinates[0].y, coordinates[1].y);
      const x2 = Math.max(coordinates[0].x, coordinates[1].x);
      const y2 = Math.max(coordinates[0].y, coordinates[1].y);
      return {
        key: "sampleRect",
        type: "rect",
        attrs: {
          x: Math.min(x1, x2),
          y: Math.min(y1, y2),
          width: Math.abs(x2 - x1),
          height: Math.abs(y2 - y1),
        },
        styles: {
          style: "stroke_fill",
        },
      };
    }
    return [];
  },
});

registerOverlay({
  name: "sampleCircle",
  needDefaultPointFigure: true,
  needDefaultXAxisFigure: true,
  needDefaultYAxisFigure: true,
  totalStep: 3,
  createPointFigures: ({ coordinates }) => {
    if (coordinates.length === 2) {
      const xDis = Math.abs(coordinates[0].x - coordinates[1].x);
      const yDis = Math.abs(coordinates[0].y - coordinates[1].y);
      return {
        key: "sampleCircle",
        type: "circle",
        attrs: {
          ...coordinates[0],
          r: Math.sqrt(xDis * xDis + yDis * yDis),
        },
        styles: {
          style: "stroke_fill",
        },
      };
    }
    return [];
  },
});

// ——————————————————————————————————————————————————————————————————————

const kline = {
  "1minute": 60000,
  "3minute": 180000,
  "5minute": 300000,
  "1hour": 3600000,
  "2hour": 7200000,
  "6hour": 21600000,
  "1day": 86400000,
  "1week": 604800000,
};

// ——————————————————————————————————————————————————————————————————————

function convert(eid, interval) {
  switch (eid) {
    case 0:
      return {
        "1minute": "1m",
        "3minute": "3m",
        "5minute": "5m",
        "1hour": "1h",
        "2hour": "2h",
        "6hour": "6h",
        "1day": "1d",
        "1week": "1w",
      }[interval];

    case 1:
      return {
        "1minute": 1,
        "3minute": 3,
        "5minute": 5,
        "1hour": 60,
        "2hour": 120,
        "6hour": 360,
        "1day": "D",
        "1week": "W",
      }[interval];

    default:
      break;
  }
}

function round(time, interval) {
  const s = {
    "1second": 1,
    "1minute": 60,
    "3minute": 180,
    "5minute": 300,
    "1hour": 3600,
    "2hour": 7200,
    "6hour": 21600,
    "1day": 86400,
    "1week": 604800,
  }[interval];

  return Math.floor(time / (s * 1000)) * s * 1000;
}

// ——————————————————————————————————————————————————————————————————————

const store = {
  main: ["MA", "EMA", "SMA", "BBI"],
  sub: {
    VOL: "pane_1",
    BIAS: "pane_2",
    MACD: "pane_3",
    BOLL: "pane_4",
    KDJ: "pane_5",
    RSI: "pane_6",
    BRAR: "pane_7",
    CCI: "pane_8",
    DMI: "pane_9",
    CR: "pane_10",
    PSY: "pane_11",
    DMA: "pane_12",
    TRIX: "pane_13",
    OBV: "pane_14",
    VR: "pane_15",
    WR: "pane_16",
    MTM: "pane_17",
    EMV: "pane_18",
    SAR: "pane_19",
    AO: "pane_20",
    ROC: "pane_21",
    SAR: "pane_22",
    PVT: "pane_23",
  },
};

const config = useRuntimeConfig();

const { row } = defineProps(["row"]);

onMounted(() => {
  console.log(row);
  console.log(row.entry_time);

  fetch(config.public.backend + "/resources/fills" + `?tid=${row.id}`, {
    method: "GET",
    credentials: "include",
  }).then((res) => res.json());

  const chart = init("klinechart");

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
    ticker: row.symbol,
    pricePrecision: 4,
  });
  chart.setPeriod({ span: 1, type: "minute" });
  chart.setDataLoader({
    getBars: ({ type, period, timestamp, callback }) => {
      if (period.type === "second") {
        switch (type) {
          case "init":
            fetch(
              config.public.backend +
                "/resources/sekundka?" +
                `eid=${row.eid}&symbol=${row.symbol}&start=${
                  entry_time - 75000
                }&end=${entry_time + 75000}`,
            )
              .then((res) => res.json())
              .then((data) => callback(data, true));
            break;

          case "backward":
            fetch(
              config.public.backend +
                "/resources/sekundka?" +
                `eid=${row.eid}&symbol=${row.symbol}&start=${entry_time + 500}&end=${
                  entry_time + 500000
                }`,
            )
              .then((res) => res.json())
              .then((data) => callback(data, true));
            break;

          case "forward":
            fetch(
              config.public.backend +
                "/resources/sekundka?" +
                `symbol=${row.symbol}&start=${entry_time - 500000}&end=${
                  entry_time - 500
                }&eid=${row.eid}`,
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
            switch (row.eid) {
              case 0:
                fetch(
                  `https://fapi.binance.com/fapi/v1/klines?symbol=${row.symbol}&startTime=${
                    row.entry_time - kline[interval] * 75
                  }&endTime=${
                    row.entry_time + kline[interval] * 75
                  }&interval=${convert(0, interval)}&limit=150`,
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
                      true,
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
                  `https://api.bybit.com/v5/market/kline?category=linear&symbol=${row.symbol}&start=${
                    entry_time - kline[interval] * 75
                  }&end=${
                    entry_time + kline[interval] * 75
                  }&interval=${convert(1, interval)}&limit=1500`,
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
                      true,
                    ),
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
});

onUnmounted(() => {
  dispose("klinechart");
});
</script>

<template>
  <div id="klinechart" :class="$style.klinechart" />
</template>

<style module>
.klinechart {
  width: calc(100vw - 300px);
  margin: 12px;
  height: 540px;
  background-color: var(--background-paper);
}
</style>
