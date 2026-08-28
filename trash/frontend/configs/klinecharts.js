import ClickAwayListener from "@mui/material/ClickAwayListener";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Switch from "@mui/material/Switch";
import Select from "@mui/material/Select";
import Popper from "@mui/material/Popper";
import Grow from "@mui/material/Grow";
import Menu from "@mui/material/Menu";

import SimpleBar from "simplebar-react";
import { Icon } from "@iconify/react";

import { registerOverlay } from "klinecharts";
import { useState } from "react";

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

      const currentcolor = verticalDown
        ? "rgb(249, 40, 85)"
        : "rgb(22, 119, 255)";

      const styles = {
        color: currentcolor,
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
            borderColor: currentcolor,
            backgroundColor: currentcolor,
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

export const initTimestaps = {
  "1s": 1000,
  "1m": 60000,
  "3m": 180000,
  "5m": 300000,
  "1h": 3600000,
  "2h": 7200000,
  "6h": 21600000,
  "1d": 86400000,
  "1w": 604800000,
};

export const store = {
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

// ——————————————————————————————————————————————————————————————————————

export function convertInterval(eid, interval) {
  switch (eid) {
    case 21:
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

export function roundTimestamp(time, interval) {
  const s = {
    "1s": 1,
    "1m": 60,
    "3m": 180,
    "5m": 300,
    "1h": 3600,
    "2h": 7200,
    "6h": 21600,
    "1d": 86400,
    "1w": 604800,
  }[interval];

  return Math.floor(time / (s * 1000)) * s * 1000;
}

// ——————————————————————————————————————————————————————————————————————

export function Indicators({ styles, chartRef }) {
  const [indicators, setIndicators] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <>
      <Button
        className={styles.button}
        onClick={(e) => setAnchorEl(e.currentTarget)}
      >
        <Icon
          width={20}
          icon="solar:tuning-line-duotone"
          className={styles.indicator_icon}
        />
        Индикаторы
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      >
        <SimpleBar style={{ maxHeight: 48 * 4.5, width: "10ch" }}>
          {store["main"].map((value) => (
            <div
              key={value}
              className={
                indicators.some((indicator) => indicator === value)
                  ? styles.indicator_active
                  : styles.indicator
              }
              onClick={() => {
                if (indicators.some((indicator) => indicator === value)) {
                  chartRef.current.removeIndicator("candle_pane", value);
                  setIndicators((prev) => prev.filter((i) => i !== value));
                } else {
                  chartRef.current.createIndicator(value, true, {
                    id: "candle_pane",
                  });
                  setIndicators((prev) => [...prev, value]);
                }
              }}
            >
              {value}
            </div>
          ))}
          {Object.keys(store["sub"]).map((value) => (
            <div
              key={value}
              className={
                indicators.some((indicator) => indicator === value)
                  ? styles.indicator_active
                  : styles.indicator
              }
              onClick={() => {
                if (indicators.some((indicator) => indicator === value)) {
                  chartRef.current.removeIndicator(value, store["sub"][value]);
                  setIndicators((prev) => prev.filter((i) => i !== value));
                } else {
                  chartRef.current.createIndicator(value, false, {
                    id: store["sub"][value],
                  });
                  setIndicators((prev) => [...prev, value]);
                }
              }}
            >
              {value}
            </div>
          ))}
        </SimpleBar>
      </Menu>
    </>
  );
}

export function Settings({ styles, chartRef }) {
  const [openDialog, setOpenDialog] = useState(false);

  return (
    <>
      <Tooltip title="Настройки">
        <IconButton onClick={() => setOpenDialog(true)}>
          <Icon
            icon="solar:settings-minimalistic-bold-duotone"
            className={styles.sec}
          />
        </IconButton>
      </Tooltip>
      <Dialog
        fullWidth
        maxWidth="sm"
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        slotProps={{
          paper: {
            className: styles.dialog_paper,
          },
        }}
      >
        <div className={styles.dialog_stack}>
          <div className={styles.dialog_child_stack}>
            <p variant="subtitle1">Тип графика</p>
            <Select
              defaultValue={
                localStorage.getItem("candleType") ?? "candle_solid"
              }
              onChange={(e) => {
                chartRef.current.setStyles({
                  candle: {
                    type: e.target.value,
                  },
                });
                localStorage.setItem("candleType", e.target.value);
              }}
            >
              <div value="candle_solid">Сплошная</div>
              <div value="candle_stroke">Штрих</div>
              <div value="candle_up_stroke">Штрих вверх</div>
              <div value="candle_down_stroke">Штрих вниз</div>
              <div value="ohlc">OHLC</div>
              <div value="area">Area</div>
            </Select>
          </div>
          <div className={styles.divider} />
          <div className={styles.dialog_child_stack}>
            <p variant="subtitle1">Показать сетку</p>
            <div className={styles.box_switch}>
              <Switch
                defaultChecked={
                  JSON.parse(localStorage.getItem("grid_status")) ?? true
                }
                onChange={(e) => {
                  chartRef.current.setStyles({
                    grid: {
                      show: e.target.checked,
                    },
                  });
                  localStorage.setItem("grid_status", e.target.checked);
                }}
              />
            </div>
          </div>
        </div>
      </Dialog>
    </>
  );
}

export function Close({ styles, setStatus }) {
  return (
    <Tooltip title="Закрыть">
      <IconButton onClick={() => setStatus(null)}>
        <Icon icon="mingcute:close-line" className={styles.close} />
      </IconButton>
    </Tooltip>
  );
}

export function Tools({ styles, chartRef }) {
  return (
    <div className={styles.tools}>
      <Lines styles={styles} chartRef={chartRef} />
      <div className={styles.divider} />
      <Figures styles={styles} chartRef={chartRef} />
      <div className={styles.divider} />
      <Annotations styles={styles} chartRef={chartRef} />
      <div className={styles.divider} />
      <Cuts styles={styles} chartRef={chartRef} />
      <div className={styles.divider} />
      <Lineup styles={styles} chartRef={chartRef} />
    </div>
  );
}

export function Annotations({ styles, chartRef }) {
  const [anchorEl, setAnchorEl] = useState(null);

  const open = Boolean(anchorEl);

  return (
    <ClickAwayListener
      mouseEvent="onMouseDown"
      touchEvent="onTouchStart"
      onClickAway={() => setAnchorEl(null)}
    >
      <div>
        <Button
          className={styles.tools_button}
          onClick={(e) => setAnchorEl(open ? null : e.currentTarget)}
          // sx={{
          //   p: "4px",
          //   m: "0px 4px",
          //   borderRadius: "6px",
          //   "&:hover": {
          //     backgroundColor: "rgba(145, 158, 171, 0.08)",
          //   },
          // }}
        >
          <Icon icon="line-md:hash-small" width={20} />
        </Button>
        <Popper
          transition
          open={open}
          anchorEl={anchorEl}
          placement="right-start"
          modifiers={[
            {
              name: "offset",
              options: {
                offset: [0, 8],
              },
            },
          ]}
        >
          {({ TransitionProps }) => (
            <Grow
              {...TransitionProps}
              timeout={200}
              style={{
                transformOrigin: "top left",
              }}
            >
              <div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("simpleAnnotation");
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                  >
                    <g transform="rotate(-90 12 12)">
                      <g fill="none" fillRule="evenodd">
                        <path d="M24 0v24H0V0zM12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035c-.01-.004-.019-.001-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427c-.002-.01-.009-.017-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093c.012.004.023 0 .029-.008l.004-.014l-.034-.614c-.003-.012-.01-.02-.02-.022m-.715.002a.023.023 0 0 0-.027.006l-.006.014l-.034.614c0 .012.007.02.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
                        <path
                          fill="currentcolor"
                          d="M10.537 2.164a3 3 0 0 1 2.244.727l.15.14l7.822 7.823a3 3 0 0 1 .135 4.098l-.135.144l-5.657 5.657a3 3 0 0 1-4.098.135l-.144-.135L3.03 12.93a3 3 0 0 1-.878-2.188l.011-.205l.472-5.185a3 3 0 0 1 2.537-2.695l.179-.021zM8.024 8.025a2 2 0 1 0 2.829 2.829a2 2 0 0 0-2.829-2.829"
                        />
                      </g>
                    </g>
                  </svg>
                  Бирка
                </div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("simpleTag");
                  }}
                >
                  <Icon icon="line-md:hash-small" />
                  Линейная метка
                </div>
              </div>
            </Grow>
          )}
        </Popper>
      </div>
    </ClickAwayListener>
  );
}

export function Cuts({ styles, chartRef }) {
  const [anchorEl, setAnchorEl] = useState(null);

  const open = Boolean(anchorEl);

  return (
    <ClickAwayListener
      mouseEvent="onMouseDown"
      touchEvent="onTouchStart"
      onClickAway={() => setAnchorEl(null)}
    >
      <div>
        <Button
          className={styles.tools_button}
          onClick={(event) => setAnchorEl(open ? null : event.currentTarget)}
        >
          <Icon icon="ph:line-segments-fill" width={20} />
        </Button>
        <Popper
          transition
          open={open}
          anchorEl={anchorEl}
          placement="right-start"
          modifiers={[
            {
              name: "offset",
              options: {
                offset: [0, 8],
              },
            },
          ]}
        >
          {({ TransitionProps }) => (
            <Grow
              {...TransitionProps}
              timeout={200}
              style={{
                transformOrigin: "top left",
              }}
            >
              <div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("sampleThreeWaves");
                  }}
                >
                  <Icon icon="ph:line-segments-bold" />3 волны
                </div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("sampleFiveWaves");
                  }}
                >
                  <Icon icon="ph:line-segments-bold" />5 волн
                </div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("sampleEightWaves");
                  }}
                >
                  <Icon icon="ph:line-segments-bold" />8 волн
                </div>
              </div>
            </Grow>
          )}
        </Popper>
      </div>
    </ClickAwayListener>
  );
}

export function Figures({ styles, chartRef }) {
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <ClickAwayListener
      mouseEvent="onMouseDown"
      touchEvent="onTouchStart"
      onClickAway={() => setAnchorEl(null)}
    >
      <div>
        <Button
          className={styles.tools_button}
          onClick={(e) =>
            setAnchorEl(Boolean(anchorEl) ? null : e.currentTarget)
          }
        >
          <Icon icon="line-md:circle" width={20} />
        </Button>
        <Popper
          transition
          anchorEl={anchorEl}
          placement="right-start"
          open={Boolean(anchorEl)}
          modifiers={[
            {
              name: "offset",
              options: {
                offset: [0, 8],
              },
            },
          ]}
        >
          {({ TransitionProps }) => (
            <Grow
              {...TransitionProps}
              timeout={200}
              style={{
                transformOrigin: "top left",
              }}
            >
              <div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("sampleCircle");
                  }}
                >
                  <Icon icon="line-md:circle" />
                  Круг
                </div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("sampleRect");
                  }}
                >
                  <Icon icon="line-md:square" />
                  Прямоугольник
                </div>
              </div>
            </Grow>
          )}
        </Popper>
      </div>
    </ClickAwayListener>
  );
}

export function Lines({ styles, chartRef }) {
  const [anchorEl, setAnchorEl] = useState(null);

  const open = Boolean(anchorEl);

  return (
    <ClickAwayListener
      mouseEvent="onMouseDown"
      touchEvent="onTouchStart"
      onClickAway={() => setAnchorEl(null)}
    >
      <div>
        <Button
          className={styles.tools_button}
          onClick={(e) => setAnchorEl(open ? null : e.currentTarget)}
        >
          <Icon icon="material-symbols:line-start" width={20} />
        </Button>
        <Popper
          transition
          open={open}
          anchorEl={anchorEl}
          placement="right-start"
          modifiers={[
            {
              name: "offset",
              options: {
                offset: [0, 8],
              },
            },
          ]}
        >
          {({ TransitionProps }) => (
            <Grow
              {...TransitionProps}
              timeout={200}
              style={{
                transformOrigin: "top left",
              }}
            >
              <div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("straightLine");
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g transform="rotate(130 12 12) translate(0 24) scale(1 -1)">
                      <path
                        fill="currentcolor"
                        d="M2 11h7.17c.41-1.17 1.52-2 2.83-2s2.42.83 2.83 2H22v2h-7.17A2.99 2.99 0 0 1 12 15a2.99 2.99 0 0 1-2.83-2H2z"
                      />
                    </g>
                  </svg>
                  Прямая линия
                </div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("horizontalStraightLine");
                  }}
                >
                  <Icon icon="mdi:ray-vertex" />
                  Горизонтальная прямая линия
                </div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("verticalStraightLine");
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g transform="rotate(90 12 12) translate(0 24) scale(1 -1)">
                      <path
                        fill="currentcolor"
                        d="M2 11h7.17c.41-1.17 1.52-2 2.83-2s2.42.83 2.83 2H22v2h-7.17A2.99 2.99 0 0 1 12 15a2.99 2.99 0 0 1-2.83-2H2z"
                      />
                    </g>
                  </svg>
                  Вертикальная прямая линия
                </div>
                <div className={styles.divider} />
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("rayLine");
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g transform="rotate(130 12 12) translate(0 24) scale(1 -1)">
                      <path
                        fill="currentcolor"
                        d="m1 12l4 4v-3h12.17c.41 1.17 1.52 2 2.83 2a3 3 0 0 0 3-3a3 3 0 0 0-3-3c-1.31 0-2.42.83-2.83 2H5V8z"
                      />
                    </g>
                  </svg>
                  <div sx={{ ml: 2 }}>Лучевая линия</div>
                </div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("horizontalRayLine");
                  }}
                >
                  <Icon icon="mdi:ray-end-arrow" />
                  Горизонтальная лучевая линия
                </div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("verticalRayLine");
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g transform="rotate(90 12 12) translate(0 24) scale(1 -1)">
                      <path
                        fill="currentcolor"
                        d="m1 12l4 4v-3h12.17c.41 1.17 1.52 2 2.83 2a3 3 0 0 0 3-3a3 3 0 0 0-3-3c-1.31 0-2.42.83-2.83 2H5V8z"
                      />
                    </g>
                  </svg>
                  Вертикальная лучевая линия
                </div>
                <div className={styles.divider} />
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("segment");
                  }}
                >
                  <Icon icon="tabler:line" />
                  Cегмент
                </div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("horizontalSegment");
                  }}
                >
                  <Icon icon="mdi:ray-start-end" />
                  Горизонтальный сегмент
                </div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("verticalSegment");
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g transform="rotate(90 12 12) translate(0 24) scale(1 -1)">
                      <path
                        fill="currentcolor"
                        d="M4 9c1.31 0 2.42.83 2.83 2h10.34c.41-1.17 1.52-2 2.83-2a3 3 0 0 1 3 3a3 3 0 0 1-3 3a2.99 2.99 0 0 1-2.83-2H6.83A2.99 2.99 0 0 1 4 15a3 3 0 0 1-3-3a3 3 0 0 1 3-3"
                      />
                    </g>
                  </svg>
                  Вертикальный сегмент
                </div>
                <div className={styles.divider} />
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("priceLine");
                  }}
                >
                  <Icon icon="material-symbols:line-start" />
                  Линия цены
                </div>
                <div
                  onClick={() => {
                    setAnchorEl(null);
                    chartRef.current.createOverlay("priceChannelLine");
                  }}
                >
                  <svg viewBox="0 0 24 24" width="24" height="24">
                    <path
                      fill="currentcolor"
                      d="M3.3367688759765626,12.63173C3.5320318759765623,12.82699,3.8486138759765627,12.82699,4.043876875976562,12.63173L11.822052875976562,4.853553C12.017312875976563,4.658291,12.017312875976563,4.341708,11.822052875976562,4.146446C11.626792875976562,3.9511843,11.310202875976563,3.9511843,11.114942875976563,4.146446L3.3367688759765626,11.92462C3.1415071759765625,12.11988,3.1415071759765625,12.43647,3.3367688759765626,12.63173ZM5.001492875976562,17.0351C4.806232875976562,16.8399,4.806232875976562,16.5233,5.001492875976562,16.328L7.304532875976562,14.025C7.210822875976563,13.82916,7.158352875976563,13.60984,7.158352875976563,13.37827C7.158352875976563,12.54984,7.829922875976562,11.87827,8.658352875976561,11.87827C8.889922875976563,11.87827,9.109232875976563,11.93075,9.305052875976562,12.02446L11.304532875976562,10.02498C11.210822875976563,9.82916,11.158352875976561,9.60984,11.158352875976561,9.37827C11.158352875976561,8.54984,11.829922875976562,7.8782700000000006,12.658352875976563,7.8782700000000006C12.889922875976563,7.8782700000000006,13.109232875976563,7.93075,13.305022875976562,8.024460000000001L15.608122875976562,5.72142C15.803322875976562,5.5261499999999995,16.119922875976563,5.5261499999999995,16.315222875976563,5.72142C16.510422875976563,5.9166799999999995,16.510422875976563,6.23326,16.315222875976563,6.42852L14.012122875976562,8.73156C14.105822875976562,8.92738,14.158322875976562,9.1467,14.158322875976562,9.37827C14.158322875976562,10.2067,13.486822875976562,10.87827,12.658352875976563,10.87827C12.426772875976562,10.87827,12.207452875976562,10.82579,12.011642875976563,10.73209L10.012162875976562,12.73156C10.105872875976562,12.92738,10.158352875976561,13.1467,10.158352875976561,13.37827C10.158352875976561,14.2067,9.486772875976563,14.8783,8.658352875976561,14.8783C8.426772875976562,14.8783,8.207452875976562,14.8258,8.011642875976563,14.7321L5.708602875976562,17.0351C5.513342875976562,17.2304,5.196752875976562,17.2304,5.001492875976562,17.0351ZM10.415712875976563,18.328C10.220452875976562,18.5233,9.903862875976563,18.5233,9.708602875976563,18.328C9.513342875976562,18.1328,9.513342875976562,17.816200000000002,9.708602875976563,17.6209L12.304532875976562,15.025C12.210822875976563,14.8292,12.158352875976563,14.6098,12.158352875976563,14.3783C12.158352875976563,13.54984,12.829922875976562,12.87827,13.658322875976562,12.87827C13.889922875976563,12.87827,14.109222875976563,12.93075,14.305022875976562,13.02446L17.486822875976564,9.84274C17.682022875976564,9.64747,17.99862287597656,9.64747,18.19392287597656,9.84274C18.38912287597656,10.038,18.38912287597656,10.35458,18.19392287597656,10.54984L15.012122875976562,13.73156C15.105822875976562,13.92738,15.158322875976562,14.1467,15.158322875976562,14.3783C15.158322875976562,15.2067,14.486822875976562,15.8783,13.658322875976562,15.8783C13.426822875976562,15.8783,13.207422875976562,15.8258,13.011642875976563,15.7321L10.415712875976563,18.328Z"
                      stroke-opacity="0"
                      stroke="none"
                    ></path>
                  </svg>
                  Линия ценового канала
                </div>
              </div>
            </Grow>
          )}
        </Popper>
      </div>
    </ClickAwayListener>
  );
}

export function Lineup({ styles, chartRef }) {
  return (
    <Button
      className={styles.tools_button}
      onClick={() => {
        chartRef.current.createOverlay("lineup");
      }}
    >
      <Icon icon="solar:ruler-angular-bold" width={20} />
    </Button>
  );
}
