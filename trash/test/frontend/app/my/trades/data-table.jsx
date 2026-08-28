"use client";

import ClickAwayListener from "@mui/material/ClickAwayListener";
import CircularProgress from "@mui/material/CircularProgress";
import Autocomplete from "@mui/material/Autocomplete";
import MuiPagination from "@mui/material/Pagination";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Popover from "@mui/material/Popover";
import Dialog from "@mui/material/Dialog";
import Slider from "@mui/material/Slider";
import Popper from "@mui/material/Popper";
import Switch from "@mui/material/Switch";
import Button from "@mui/material/Button";
import Grow from "@mui/material/Grow";

import { Icon } from "@iconify/react";
import Image from "next/image";
import {
  DataGridPro,
  useGridApiRef,
  GridPagination,
  GridToolbarExport,
  GridToolbarContainer,
  GridColumnMenuSortItem,
  GridColumnMenuHideItem,
  GridToolbarFilterButton,
  GridColumnMenuContainer,
  GridToolbarColumnsButton,
  GridColumnMenuManageItem,
  GridColumnMenuFilterItem,
  GridColumnMenuPinningItem,
  GridToolbarDensitySelector,
  GRID_CHECKBOX_SELECTION_COL_DEF,
} from "@mui/x-data-grid-pro";

import { useState, useEffect, use } from "react";
import { ruRU } from "@mui/x-data-grid/locales";
import { DateTime } from "luxon";

import { KeysContext } from "#/app/my/layout";
import daysFormatter from "#/utils/days-formatter";
import signature from "#/utils/signature";
import toaster from "#/shared/toaster";
import formix from "#/utils/formix";

import styles from "./data-table.module.css";
import "./data-table.css";

export default function DataTable({ setStatus }) {
  const { keys } = use(KeysContext);
  const apiRef = useGridApiRef();

  const [loading, setLoading] = useState(true);
  const [hidden, setHidden] = useState(true);
  const [active, setActive] = useState(null);
  const [opens, setOpens] = useState([]);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [rows, setRows] = useState([]);

  useEffect(() => {
    fetch(
      process.env.NEXT_PUBLIC_BACKEND_URL +
        "/resources/trades?section=table&page=1&size=100",
      {
        credentials: "include",
      }
    )
      .then((res) => res.json())
      .then((res) => {
        setLoading(false);
        setRows(res.data);
        setPages(res.pages);
        setTotal(res.total);

        const gts = Date.now();

        keys.forEach((key) => {
          const params = [
            `startTime=${
              res.data.filter((d) => d.kid === key.id)[0]?.exit_time ??
              gts - 86400000 * 7
            }&limit=1000&timestamp=${gts}&recvWindow=60000`,
            `timestamp=${gts}&recvWindow=60000`,
          ];

          fetch(
            "https://fapi.binance.com/fapi/v1/userTrades?" +
              params[0] +
              `&signature=${signature(key.secret, params[0])}`,
            {
              headers: { "X-MBX-APIKEY": key.public },
            }
          ).then((res) => res.json());

          fetch(
            "https://fapi.binance.com/fapi/v3/account?" +
              params[1] +
              "&signature=" +
              signature(key.secret, params[1]),
            {
              headers: { "X-MBX-APIKEY": key.public },
            }
          ).then((res) => res.json());
        });
      });
  }, []);

  useEffect(() => {
    console.log("opens: ", opens);
  }, [opens]);

  return (
    <div style={{ height: window.screen.height }}>
      <DataGridPro
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        onRowSelectionModelChange={(n) => setHidden(!!n.length)}
        pageSizeOptions={[10, 25, 50, 100]}
        keepNonExistentRowsSelected
        getRowHeight={() => "auto"}
        className={styles.datagrid}
        disableRowSelectionOnClick
        paginationMode="server"
        checkboxSelection
        loading={loading}
        rowCount={total}
        apiRef={apiRef}
        rows={rows}
        pagination
        initialState={{
          pagination: {
            paginationModel: {
              page: 0,
              pageSize: 100,
            },
          },
          sorting: {
            sortModel: [{ field: "exit_time", sort: "desc" }],
          },
          pinnedColumns: {
            left: [GRID_CHECKBOX_SELECTION_COL_DEF.field, "symbol"],
          },
        }}
        slotProps={{
          pagination: {
            pagesCount: pages,
          },
        }}
        columns={[
          {
            width: 200,
            type: "string",
            field: "symbol",
            headerName: "Тикер",
            renderCell: ({ value, row }) => (
              <div
                className={
                  styles.symbol +
                  " " +
                  // (active === row.id ? styles.active : "") +
                  // " " +
                  "subtitle1"
                }
                onClick={() => {
                  window.scrollTo(0, 0);
                  // setActive(row.id);
                  setStatus({
                    id: row.id,
                    kid: row.kid,
                    eid: row.eid,
                    pnl: row.pnl,
                    long: row.long,
                    price:
                      ((row.exit_price - row.entry_price) / row.entry_price) *
                      (row.long ? 100 : -100),
                    symbol: row.symbol,
                    exit_time: row.exit_time,
                    entry_time: row.entry_time,
                    commission: row.commission,
                  });
                }}
              >
                {value}
              </div>
            ),
          },
          {
            width: 200,
            field: "tags",
            headerName: "Причины входа",
            renderCell: ({ value, row }) => (
              <Autocomplete
                multiple
                fullWidth
                disableCloseOnSelect
                noOptionsText="Нет данных"
                value={value ?? []}
                options={
                  JSON.parse(localStorage.getItem("tags")) ?? [
                    "BEBROO",
                    "заточка",
                    "нож",
                    "пробой",
                    "пробой в шорт",
                    "разъедание",
                    "длинношеее",
                    "sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2",
                  ]
                }
                onChange={(e, n) => {
                  apiRef.current.updateRows([{ id: row.id, tags: n }]);
                  fetch(
                    process.env.NEXT_PUBLIC_BACKEND_URL +
                      "/interface/trades?" +
                      `section=tags&id=${row.id}`,
                    {
                      method: "PATCH",
                      credentials: "include",
                      body: JSON.stringify(n.length === 0 ? null : n),
                    }
                  );
                }}
                renderOption={(props, option) => (
                  <li {...props} key={props.id} className={styles.option}>
                    {option}
                  </li>
                )}
                slotProps={{
                  chip: {
                    className: styles.chip,
                    deleteIcon: <div />,
                  },
                }}
                popupIcon={
                  <Icon icon="eva:arrow-ios-downward-fill" width={18} />
                }
                clearIcon={<Icon icon="eva:close-fill" width={18} />}
                renderInput={(params) => (
                  <TextField {...params} size="small" className="BEBROOO" />
                )}
              />
            ),
          },
          {
            width: 150,
            align: "right",
            field: "entry_time",
            headerAlign: "right",
            headerName: "Время входа",
            cellClassName: styles.time,
            headerClassName: styles.sec,
            renderCell: ({ value }) => (
              <>
                {DateTime.fromMillis(value).toLocaleString({
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
                <div className={styles.sec + " " + "caption"}>
                  {DateTime.fromMillis(value).toLocaleString({
                    hour: "numeric",
                    minute: "numeric",
                    second: "numeric",
                  })}
                </div>
              </>
            ),
          },
          {
            width: 150,
            align: "right",
            field: "exit_time",
            headerAlign: "right",
            headerName: "Время выхода",
            cellClassName: styles.time,
            headerClassName: styles.sec,
            renderCell: ({ value }) => (
              <>
                {DateTime.fromMillis(value).toLocaleString({
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
                <div className={styles.sec + " " + "caption"}>
                  {DateTime.fromMillis(value).toLocaleString({
                    hour: "numeric",
                    minute: "numeric",
                    second: "numeric",
                  })}
                </div>
              </>
            ),
          },
          {
            width: 150,
            field: "long",
            type: "boolean",
            align: "center",
            headerName: "Сторона",
            headerAlign: "center",
            cellClassName: "subtitle1",
            renderCell: ({ value }) => (
              <div className={value ? styles.long : styles.short}>
                {value ? "LONG" : "SHORT"}
              </div>
            ),
          },
          {
            width: 100,
            type: "number",
            align: "center",
            field: "leverage",
            headerName: "Плечо",
            headerAlign: "center",
            cellClassName: "body2",
            valueGetter: (_, row) => {
              if (row.deposit === undefined) {
                return "-";
              } else if (row.deposit <= 0) {
                return "⏳";
              } else {
                return row.vol / row.deposit;
              }
            },
            valueFormatter: (value) =>
              typeof value === "number" ? "x" + formix(value) : value,
          },
          {
            width: 100,
            field: "mfe",
            type: "number",
            align: "center",
            headerName: "МПП",
            headerAlign: "center",
            cellClassName: "body2",
            valueGetter: (value, row) => (row.mae === undefined ? null : value),
            valueFormatter: (value) => (value === null ? null : value),
          },
          {
            width: 100,
            field: "mae",
            type: "number",
            align: "center",
            headerName: "МПУ",
            headerAlign: "center",
            cellClassName: "body2",
            valueFormatter: (value) => (value === undefined ? null : value),
          },
          {
            width: 150,
            align: "center",
            field: "duration",
            headerAlign: "center",
            cellClassName: "caption",
            headerName: "Длительность",
            valueGetter: (_, row) => row.exit_time - row.entry_time,
            renderCell: ({ value }) => {
              const days = Math.floor(value / 1000 / 86400);
              const hours = Math.floor(((value / 1000) % 86400) / 3600);
              const minutes = Math.floor(((value / 1000) % 3600) / 60);

              return (
                <div className={styles.duration}>
                  {days > 0 && (
                    <>
                      <div>
                        {days}
                        <div className={styles.timerange}>
                          {daysFormatter(days)}
                        </div>
                      </div>
                      <div className={styles.separator}>:</div>
                    </>
                  )}
                  {hours > 0 && (
                    <>
                      <div>
                        {hours}
                        <div className={styles.timerange}>час</div>
                      </div>
                      <div className={styles.separator}>:</div>
                    </>
                  )}
                  {minutes > 0 && (
                    <>
                      <div>
                        {minutes}
                        <div className={styles.timerange}>мин</div>
                      </div>
                      <div className={styles.separator}>:</div>
                    </>
                  )}
                  <div>
                    {((value / 1000) % 60).toFixed(value < 10000 ? 1 : 0)}
                    <div className={styles.timerange}>сек</div>
                  </div>
                </div>
              );
            },
          },
          {
            width: 125,
            align: "center",
            field: "entry_price",
            headerAlign: "center",
            headerName: "Цена входа",
            cellClassName: styles.dollar + " " + "body2",
            valueFormatter: (value) => formix(value),
          },
          {
            width: 125,
            align: "center",
            field: "exit_price",
            headerAlign: "center",
            headerName: "Цена выхода",
            cellClassName: styles.dollar + " " + "body2",
            valueFormatter: (value) => formix(value),
          },
          {
            width: 150,
            type: "number",
            field: "price",
            align: "center",
            headerName: "PnL %",
            headerAlign: "center",
            valueGetter: (_, row) =>
              ((row.exit_price - row.entry_price) / row.entry_price) *
              (row.long ? 100 : -100),
            renderCell: ({ value }) => (
              <div
                className={
                  styles.price +
                  " " +
                  (value >= 0 ? styles.profit : styles.loss)
                }
              >
                {(value >= 0 ? "+" : "") + formix(value)}%
              </div>
            ),
          },

          {
            width: 115,
            field: "pnl",
            type: "number",
            headerName: "PnL",
            cellClassName: styles.dollar + " " + "body2",
            valueFormatter: (value) => formix(value),
          },
          {
            width: 125,
            type: "number",
            field: "profit",
            headerName: "Прибыль",
            cellClassName: styles.dollar + " " + "body2",
            valueFormatter: (value) => formix(value),
          },
          {
            width: 125,
            type: "number",
            field: "percent",
            cellClassName: "body2",
            headerName: "Прибыль %",
            valueGetter: (_, row) => {
              if (row.deposit === undefined) {
                return "-";
              } else if (row.deposit <= 0) {
                return "⏳";
              } else {
                return (row.profit / row.deposit) * 100;
              }
            },
            valueFormatter: (value) =>
              typeof value === "number" ? (
                <div
                  className={
                    styles.percent +
                    " " +
                    (value >= 0 ? styles.percent_plus : styles.percent_minus)
                  }
                >
                  {(value >= 0 ? "+" : "") + formix(value)}%
                </div>
              ) : (
                value
              ),
          },
          {
            width: 125,
            field: "vol",
            type: "number",
            headerName: "Объём",
            cellClassName: styles.dollar + " " + "body2",
            valueFormatter: (value) => formix(value),
          },
          {
            width: 125,
            field: "qty",
            type: "number",
            headerName: "Оборот",
            cellClassName: "body2",
          },
          {
            width: 125,
            type: "number",
            field: "commission",
            headerName: "Комиссия",
            cellClassName: styles.dollar + " " + "body2",
            valueFormatter: (value) => formix(value),
          },
          {
            width: 125,
            type: "number",
            field: "funding",
            headerName: "Фандинг",
            cellClassName: "body2",
            renderCell: ({ value }) =>
              value === undefined ? (
                "-"
              ) : (
                <>
                  {formix(value)}
                  <span className={styles.dollar} />
                </>
              ),
          },
          {
            width: 125,
            type: "number",
            field: "deposit",
            headerName: "Депозит",
            cellClassName: "body2",
            renderCell: ({ value }) => {
              if (value === undefined) {
                return "-";
              } else if (value <= 0) {
                return "⏳";
              } else {
                return (
                  <>
                    {value.toFixed()}
                    <span className={styles.dollar} />
                  </>
                );
              }
            },
          },
          {
            width: 125,
            field: "kid",
            type: "number",
            headerName: "API-ключ",
            cellClassName: styles.dis,
          },
          {
            width: 125,
            field: "id",
            type: "number",
            headerName: "ID",
            cellClassName: styles.dis,
          },
        ]}
        slots={{
          loadingOverlay: () => (
            <div className={styles.loading}>
              <CircularProgress disableShrink />
            </div>
          ),
          noRowsOverlay: () => (
            <div className={styles.norows}>
              <Image
                src="/svg/empty.svg"
                height={240}
                width={320}
                alt="empty"
                priority
              />
              <h4>Нет сделок</h4>
            </div>
          ),
          columnMenu: ({ hideMenu, colDef }) => (
            <GridColumnMenuContainer hideMenu={hideMenu} colDef={colDef}>
              <GridColumnMenuSortItem onClick={hideMenu} colDef={colDef} />
              <div className={styles.divider} />
              <GridColumnMenuPinningItem onClick={hideMenu} colDef={colDef} />
              <GridColumnMenuHideItem onClick={hideMenu} colDef={colDef} />
              <div className={styles.divider} />
              <GridColumnMenuFilterItem onClick={hideMenu} colDef={colDef} />
              <GridColumnMenuManageItem onClick={hideMenu} colDef={colDef} />
            </GridColumnMenuContainer>
          ),
          pagination: ({ pagesCount, ...props }) => (
            <GridPagination
              {...props}
              ActionsComponent={({ page, onPageChange, className }) => (
                <MuiPagination
                  className={className}
                  count={pagesCount}
                  page={page + 1}
                  onChange={(event, newPage) => {
                    onPageChange(event, newPage - 1);
                  }}
                />
              )}
            />
          ),
          toolbar: () => (
            <GridToolbarContainer className={styles.toolbar}>
              <GridToolbarColumnsButton
                slotProps={{
                  button: {
                    className: styles.toolbar_button,
                    startIcon: (
                      <Icon icon="solar:filters-bold-duotone" width={20} />
                    ),
                  },
                }}
              />
              <GridToolbarFilterButton
                slotProps={{
                  button: {
                    className: styles.toolbar_button,
                    startIcon: (
                      <Icon icon="solar:filter-bold-duotone" width={20} />
                    ),
                  },
                }}
              />
              <GridToolbarDensitySelector
                slotProps={{
                  button: {
                    className: styles.toolbar_button,
                    startIcon: (
                      <Icon
                        icon="solar:slider-horizontal-bold-duotone"
                        width={20}
                      />
                    ),
                  },
                }}
              />
              <GridToolbarExport
                slotProps={{
                  button: {
                    className: styles.toolbar_button,
                    startIcon: (
                      <Icon icon="solar:export-bold-duotone" width={20} />
                    ),
                  },
                }}
              />
            </GridToolbarContainer>
          ),
        }}
        onPaginationModelChange={({ page, pageSize }) => {
          setLoading(true);

          fetch(
            process.env.NEXT_PUBLIC_BACKEND_URL +
              "/resources/trades?section=table" +
              `&page=${page + 1}&size=${pageSize}`,
            {
              credentials: "include",
            }
          )
            .then((res) => res.json())
            .then((result) => {
              setLoading(false);
              setRows(result.data);
              setPages(result.pages);
              setTotal(result.total);
            });
        }}
      />
    </div>
  );
}
