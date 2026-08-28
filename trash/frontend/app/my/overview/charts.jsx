"use client";

import Skeleton from "@mui/material/Skeleton";

import ApexChart from "react-apexcharts";
import { Icon } from "@iconify/react";

import { useState, useEffect } from "react";

import formix from "#/utils/formix";
import { db } from "#/configs/db";
import big from "#/utils/big";

import styles from "./charts.module.css";
import "#/configs/apexcharts.css";

export default function Charts() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(
      process.env.NEXT_PUBLIC_BACKEND_URL +
        "/resources/trades?section=overview",
      {
        credentials: "include",
      }
    )
      .then((res) => res.json())
      .then((res) => setData([]));

    (async () => {
      const orders = await db.orders.toArray();
      console.log("Все записи из orders:", orders);

      const grouped = new Map();

      for (const order of orders) {
        const key = order.t;
        if (!grouped.has(key)) {
          grouped.set(key, []);
        }
        grouped.get(key).push(order);
      }

      // Оставляем только те группы, где больше одного объекта
      const duplicates = [];
      for (const [t, group] of grouped.entries()) {
        if (group.length > 1) {
          duplicates.push(...group);
        }
      }

      console.log("duplicates: ", duplicates);

      const isPersisted = await navigator.storage.persisted();
      if (!isPersisted) {
        const granted = await navigator.storage.persist();
        console.log(granted ? "Persistent storage granted" : "Denied");
      }
    })();
  }, []);

  return (
    <div className={styles.grid}>
      {data == null ? (
        <>
          <Skeleton height={163} className={styles.md4} />
          <Skeleton height={163} className={styles.md4} />
          <Skeleton height={163} className={styles.md4} />
          <Skeleton height={457} className={styles.md6_lg4} />
          <Skeleton height={457} className={styles.md6_lg8} />
        </>
      ) : (
        <>
          <div className={styles.card + " " + styles.md4 + " " + styles.item}>
            <div className={styles.grow}>
              <div className="subtitle2">Прибыль</div>
              <h3 className={styles.h3}>{formix(18765)}</h3>
              <div className={styles.stack}>
                <span
                  className={
                    styles.span +
                    " " +
                    (true ? styles.span_success : styles.span_error)
                  }
                >
                  <Icon
                    icon={
                      true ? "eva:trending-up-fill" : "eva:trending-down-fill"
                    }
                  />
                </span>
                <span className="subtitle2">
                  {(true ? "+" : "-") + formix(2.6)}%
                </span>
                <span className={styles.sec + " " + "body2"}>за 7 дней</span>
              </div>
            </div>
            <ApexChart
              type="line"
              width={120}
              height={100}
              series={[
                {
                  color: "var(--palette-primary-main)",
                  data: [15, 18, 12, 51, 68, 11, 39, 37],
                },
              ]}
              options={{
                chart: {
                  toolbar: {
                    show: false,
                  },
                  zoom: {
                    enabled: false,
                  },
                  dropShadow: {
                    enabled: false,
                  },
                  animations: {
                    enabled: false,
                  },
                },
                fill: {
                  type: "gradient",
                  gradient: {
                    stops: [0, 100],
                    type: "vertical",
                    gradientToColors: ["var(--palette-primary-light)"],
                  },
                },
                grid: {
                  show: false,
                },
                xaxis: {
                  labels: {
                    show: false,
                  },
                  axisBorder: {
                    show: false,
                  },
                  axisTicks: {
                    show: false,
                  },
                  tooltip: {
                    enabled: false,
                  },
                },
                yaxis: {
                  labels: {
                    show: false,
                  },
                  axisTicks: {
                    show: false,
                  },
                  axisBorder: {
                    show: false,
                  },
                },
                stroke: {
                  width: 2.5,
                  curve: "smooth",
                },
                tooltip: {
                  theme: "false",
                  style: { fontFamily: "Inter, Inter Fallback" },
                  y: {
                    formatter: (value) => value + "$",
                    title: {
                      formatter: () => "",
                    },
                  },
                },
                markers: {
                  strokeColors: "var(--palette-background-default)",
                },
              }}
            />
          </div>
          <div className={styles.card + " " + styles.md4 + " " + styles.item}>
            <div className={styles.grow}>
              <div className="subtitle2">Объём</div>
              <h3 className={styles.h3}>{formix(18765)}</h3>
              <div className={styles.stack}>
                <span
                  className={
                    styles.span +
                    " " +
                    (false ? styles.span_success : styles.span_error)
                  }
                >
                  <Icon
                    icon={
                      false ? "eva:trending-up-fill" : "eva:trending-down-fill"
                    }
                  />
                </span>
                <span className="subtitle2">
                  {(false ? "+" : "-") + formix(2.6)}%
                </span>
                <span className={styles.sec + " " + "body2"}>за 7 дней</span>
              </div>
            </div>
            <ApexChart
              type="line"
              width={120}
              height={100}
              series={[
                {
                  color: "var(--palette-secondary-main)",
                  data: [15, 18, 12, 51, 68, 11, 39, 37],
                },
              ]}
              options={{
                chart: {
                  toolbar: {
                    show: false,
                  },
                  zoom: {
                    enabled: false,
                  },
                  dropShadow: {
                    enabled: false,
                  },
                  animations: {
                    enabled: false,
                  },
                },
                fill: {
                  type: "gradient",
                  gradient: {
                    stops: [0, 100],
                    type: "vertical",
                    gradientToColors: ["var(--palette-secondary-light)"],
                  },
                },
                grid: {
                  show: false,
                },
                xaxis: {
                  labels: {
                    show: false,
                  },
                  axisBorder: {
                    show: false,
                  },
                  axisTicks: {
                    show: false,
                  },
                  tooltip: {
                    enabled: false,
                  },
                },
                yaxis: {
                  labels: {
                    show: false,
                  },
                  axisTicks: {
                    show: false,
                  },
                  axisBorder: {
                    show: false,
                  },
                },
                stroke: {
                  width: 2.5,
                  curve: "smooth",
                },
                tooltip: {
                  theme: "false",
                  style: { fontFamily: "Inter, Inter Fallback" },
                  y: {
                    formatter: (value) => value + "$",
                    title: {
                      formatter: () => "",
                    },
                  },
                },
              }}
            />
          </div>
          <div className={styles.card + " " + styles.md4 + " " + styles.item}>
            <div className={styles.grow}>
              <div className="subtitle2">Количество сделок</div>
              <h3 className={styles.h3}>{formix(18765)}</h3>
              <div className={styles.stack}>
                <span
                  className={
                    styles.span +
                    " " +
                    (true ? styles.span_success : styles.span_error)
                  }
                >
                  <Icon
                    icon={
                      true ? "eva:trending-up-fill" : "eva:trending-down-fill"
                    }
                  />
                </span>
                <span className="subtitle2">
                  {(true ? "+" : "-") + formix(2.6)}%
                </span>
                <span className={styles.sec + " " + "body2"}>за 7 дней</span>
              </div>
            </div>
            <ApexChart
              type="line"
              width={120}
              height={100}
              series={[
                {
                  color: "var(--palette-error-main)",
                  data: [15, 18, 12, 51, 68, 11, 39, 37],
                },
              ]}
              options={{
                chart: {
                  toolbar: {
                    show: false,
                  },
                  zoom: {
                    enabled: false,
                  },
                  dropShadow: {
                    enabled: false,
                  },
                  animations: {
                    enabled: false,
                  },
                },
                fill: {
                  type: "gradient",
                  gradient: {
                    stops: [0, 100],
                    type: "vertical",
                    gradientToColors: ["var(--palette-error-light)"],
                  },
                },
                grid: {
                  show: false,
                },
                xaxis: {
                  labels: {
                    show: false,
                  },
                  axisBorder: {
                    show: false,
                  },
                  axisTicks: {
                    show: false,
                  },
                  tooltip: {
                    enabled: false,
                  },
                },
                yaxis: {
                  labels: {
                    show: false,
                  },
                  axisTicks: {
                    show: false,
                  },
                  axisBorder: {
                    show: false,
                  },
                },
                stroke: {
                  width: 2.5,
                  curve: "smooth",
                },
                tooltip: {
                  theme: "false",
                  style: { fontFamily: "Inter, Inter Fallback" },
                  y: {
                    formatter: (value) => value + "$",
                    title: {
                      formatter: () => "",
                    },
                  },
                },
              }}
            />
          </div>
          <div className={styles.card + " " + styles.md6_lg4}>
            <h6 className={styles.h6}>Соотношение Long/Short</h6>
            <div className={styles.donut}>
              <ApexChart
                type="donut"
                width={260}
                height={260}
                series={[25, 75]}
                options={{
                  chart: {
                    toolbar: {
                      show: false,
                    },
                    zoom: {
                      enabled: false,
                    },
                    dropShadow: {
                      enabled: false,
                    },
                    animations: {
                      enabled: false,
                    },
                  },
                  stroke: {
                    width: 3,
                    colors: ["var(--palette-background-paper)"],
                  },
                  legend: {
                    show: false,
                  },
                  colors: [
                    "var(--palette-warning-main)",
                    "var(--palette-info-main)",
                  ],
                  tooltip: {
                    enabled: false,
                  },
                  dataLabels: {
                    enabled: false,
                  },
                  plotOptions: {
                    pie: {
                      donut: {
                        labels: {
                          show: true,
                          value: {
                            fontWeight: 700,
                            fontSize: "1.5rem",
                            fontFamily: "barlow",
                            color: "var(--palette-text-primary)",
                            formatter: (value) => formix(value),
                          },
                          total: {
                            show: true,
                            label: "Всего",
                            fontWeight: 600,
                            fontFamily: "Inter, Inter Fallback",
                            color: "var(--palette-text-secondary)",
                          },
                        },
                      },
                    },
                  },
                  labels: ["Short", "Long"],
                }}
              />
            </div>
            <hr className={styles.divider} />
            <ul className={styles.ledends}>
              <li className={styles.legend}>
                <span
                  className={styles.marker}
                  style={{ "--i": "var(--palette-info-main)" }}
                />
                Long
              </li>
              <li className={styles.legend}>
                <span
                  className={styles.marker}
                  style={{ "--i": "var(--palette-warning-main)" }}
                />
                Short
              </li>
            </ul>
          </div>
          <div className={styles.card + " " + styles.md6_lg8}>
            <h6 className={styles.h6}>Прибыль по дням</h6>
            <div className={styles.chart}>
              <ApexChart
                type="bar"
                height={390}
                series={[
                  {
                    type: "bar",
                    data: [
                      28, 42, -64, -72, 56, -80, 100, 28, 42, -52, -80, 100, 28,
                      42, -64, -72, 56, -80, 0, 0, 0, -64, -72, 56, -80, 100,
                      28, 42,
                    ],
                  },
                ]}
                options={{
                  chart: {
                    toolbar: {
                      show: false,
                    },
                    zoom: {
                      enabled: false,
                    },
                    dropShadow: {
                      enabled: false,
                    },
                    animations: {
                      enabled: false,
                    },
                  },
                  grid: {
                    strokeDashArray: 2.5,
                    borderColor: "var(--palette-divider)",
                  },
                  xaxis: {
                    axisBorder: {
                      show: false,
                    },
                    axisTicks: {
                      show: false,
                    },
                    labels: {
                      style: {
                        fontSize: 12,
                        fontFamily: "Inter, Inter Fallback",
                        colors: "var(--palette-text-disabled)",
                      },
                    },
                  },
                  yaxis: {
                    tickAmount: 6,
                    labels: {
                      style: {
                        fontSize: 12,
                        fontFamily: "Inter, Inter Fallback",
                        colors: "var(--palette-text-disabled)",
                      },
                      formatter: (value) => big(value),
                    },
                  },
                  legend: {
                    clusterGroupedSeriesOrientation: "horizontal",
                    clusterGroupedSeries: false,
                    horizontalAlign: "right",
                    showForZeroSeries: true,
                    showForNullSeries: true,
                    fontFamily: "Inter, Inter Fallback",
                    fontWeight: 500,
                    position: "top",
                    fontSize: 13,
                    labels: {
                      colors: "var(--palette-text-primary)",
                    },
                    itemMargin: {
                      horizontal: 15,
                      vertical: 5,
                    },
                    markers: {
                      offsetX: -5,
                    },
                  },
                  markers: {
                    strokeColors: "rgba(var(--palette-grey-900Channel) / 0.8)",
                  },
                  tooltip: {
                    theme: "false",
                    style: { fontFamily: "Inter, Inter Fallback" },
                    y: {
                      formatter: (value) => value + "$",
                      title: {
                        formatter: () => "",
                      },
                    },
                    // marker: {
                    //   show: false,
                    // },
                  },
                  dataLabels: {
                    enabled: false,
                  },
                  plotOptions: {
                    bar: {
                      borderRadius: 5,
                      borderRadiusApplication: "end",
                      colors: {
                        ranges: [
                          {
                            from: -Infinity,
                            to: -0.00000001,
                            color: "var(--palette-error-main)",
                          },
                          {
                            from: 0,
                            to: Infinity,
                            color: "var(--palette-primary-main)",
                          },
                        ],
                      },
                    },
                  },
                }}
              />
            </div>
          </div>
          <div className={styles.card + " " + styles.md4}>
            <h6 className={styles.h6}>Процент прибыльных сделок</h6>
            <div className={styles.radialBar}>
              <ApexChart
                type="radialBar"
                width={260}
                height={260}
                series={[75]}
                options={{
                  chart: {
                    toolbar: {
                      show: false,
                    },
                    animations: {
                      enabled: false,
                    },
                    sparkline: {
                      enabled: true,
                    },
                  },
                  fill: {
                    type: "gradient",
                    gradient: {
                      stops: [0, 100],
                      type: "vertical",
                      gradientToColors: ["var(--palette-primary-light)"],
                    },
                  },
                  stroke: { lineCap: "round" },
                  colors: ["var(--palette-primary-main)"],
                  states: {
                    hover: { filter: { type: "none" } },
                    active: { filter: { type: "none" } },
                  },
                  plotOptions: {
                    radialBar: {
                      startAngle: -90,
                      endAngle: 90,
                      hollow: {
                        size: "65%",
                        margin: 1000,
                      },
                      track: {
                        background: "var(--palette-background-neutral)",
                        strokeWidth: "50%",
                      },
                      dataLabels: {
                        name: {
                          offsetY: 7,
                        },
                        value: {
                          offsetY: -40,
                          fontWeight: 700,
                          fontSize: "1.25rem",
                          fontFamily: "Inter, Inter Fallback",
                          color: "var(--palette-text-primary)",
                        },
                        total: {
                          show: true,
                          fontWeight: 400,
                          fontSize: "0.75rem",
                          label: "75 сделок из 100",
                          fontFamily: "Inter, Inter Fallback",
                          color: "var(--palette-text-disabled)",
                        },
                      },
                    },
                  },
                }}
              />
            </div>
          </div>
          <div
            className={styles.card + " " + styles.md6_lg4 + " " + styles.box}
          >
            <div className={styles.sum + " " + "subtitle2"}>
              Суммарная прибыль
            </div>
            <div className={styles.flex}>
              <h3 className={styles.barlow}>${formix(187650)}</h3>
              <div className={styles.flexitem + " " + "body2"}>
                <span className={styles.sec}>Среднее плечо</span>
                <span>${formix(18765)}</span>
              </div>
              <div className={styles.flexitem + " " + "body2"}>
                <span className={styles.sec}>Процент к депозиту</span>
                <span>${formix(18765)}</span>
              </div>
              <div className={styles.flexitem + " " + "body2"}>
                <span className={styles.sec}>Коэффициент прибыли</span>
                <span>${formix(18765)}</span>
              </div>
            </div>
          </div>
          <div className={styles.md4 + " " + styles.column}>
            <div className={styles.card + " " + styles.mini}>
              <p className={styles.sec}>Объём</p>
              <h4 className={styles.barlow}>${formix(18765)}</h4>
            </div>
            <div className={styles.card + " " + styles.mini}>
              <p className={styles.sec}>Комиссия</p>
              <h4 className={styles.barlow}>${formix(18765)}</h4>
            </div>
          </div>
          <div className={styles.card + " " + styles.md6_lg8}>
            <h6 className={styles.h6}>Прибыль по дням недели</h6>
            <div className={styles.polarArea}>
              <ApexChart
                type="polarArea"
                width={260}
                height={260}
                series={[14, 23, 21, 17, 15, 10, 12]}
                options={{
                  chart: {
                    toolbar: {
                      show: false,
                    },
                    zoom: {
                      enabled: false,
                    },
                    dropShadow: {
                      enabled: false,
                    },
                    animations: {
                      enabled: false,
                    },
                  },
                  yaxis: {
                    tickAmount: 6,
                    labels: {
                      style: {
                        fontFamily: "Inter, Inter Fallback",
                        colors: "var(--palette-text-disabled)",
                      },
                    },
                  },
                  stroke: {
                    width: 3,
                    colors: ["var(--palette-background-paper)"],
                  },
                  legend: {
                    show: false,
                  },
                  colors: [
                    "var(--palette-primary-main)",
                    "var(--palette-secondary-main)",
                    "var(--palette-info-main)",
                    "var(--palette-success-main)",
                    "var(--palette-warning-main)",
                    "var(--palette-error-main)",
                    "var(--palette-grey-600)",
                  ],
                  tooltip: {
                    enabled: false,
                  },
                  plotOptions: {
                    polarArea: {
                      rings: {
                        strokeColor: "var(--palette-background-neutral)",
                      },
                      spokes: {
                        connectorColors: "var(--palette-background-neutral)",
                      },
                    },
                  },
                }}
              />
              <ul className={styles.ul}>
                <li className={styles.li}>
                  <span
                    className={styles.marker}
                    style={{ "--i": "var(--palette-grey-600)" }}
                  />
                  <span className={styles.label}>Понедельник</span>
                </li>
                <li className={styles.li}>
                  <span
                    className={styles.marker}
                    style={{ "--i": "var(--palette-error-main)" }}
                  />
                  <span className={styles.label}>Вторник</span>
                </li>
                <li className={styles.li}>
                  <span
                    className={styles.marker}
                    style={{ "--i": "var(--palette-warning-main)" }}
                  />
                  <span className={styles.label}>Среда</span>
                </li>
                <li className={styles.li}>
                  <span
                    className={styles.marker}
                    style={{ "--i": "var(--palette-success-main)" }}
                  />
                  <span className={styles.label}>Четверг</span>
                </li>
                <li className={styles.li}>
                  <span
                    className={styles.marker}
                    style={{ "--i": "var(--palette-info-main)" }}
                  />
                  <span className={styles.label}>Пятница</span>
                </li>
                <li className={styles.li}>
                  <span
                    className={styles.marker}
                    style={{ "--i": "var(--palette-secondary-main)" }}
                  />
                  <span className={styles.label}>Суббота</span>
                </li>
                <li className={styles.li}>
                  <span
                    className={styles.marker}
                    style={{ "--i": "var(--palette-primary-main)" }}
                  />
                  <span className={styles.label}>Воскресенье</span>
                </li>
              </ul>
            </div>
            <div className={styles.divider} />
            <div className={styles.extra}>
              <div className={styles.block + " " + styles.right}>
                <p className={styles.p + " " + "body2"}>
                  Винрейт в лучшем дне недели
                </p>
                <div className={styles.count}>52%</div>
              </div>
              <div className={styles.block}>
                <p className={styles.p + " " + "body2"}>
                  Наибольшая прибыль в лучшем дне недели
                </p>
                <div className={styles.count}>{formix(18765)}$</div>
              </div>
            </div>
          </div>
          <div className={styles.card + " " + styles.md6_lg4}>
            <h6 className={styles.h6}>Топ 5 ваших прибыльных монет</h6>
          </div>
        </>
      )}
    </div>
  );
}
