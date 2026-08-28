"use client";

import ClickAwayListener from "@mui/material/ClickAwayListener";
import Pagination from "@mui/material/Pagination";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Dialog from "@mui/material/Dialog";
import Popper from "@mui/material/Popper";

import SpeedDial from "@mui/material/SpeedDial";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import SpeedDialAction from "@mui/material/SpeedDialAction";

import { Icon } from "@iconify/react";
import Image from "next/image";
import {
  DataGridPro,
  useGridApiRef,
  GridPagination,
  GRID_CHECKBOX_SELECTION_FIELD,
  GRID_DETAIL_PANEL_TOGGLE_COL_DEF,
} from "@mui/x-data-grid-pro";

import { useState, useEffect, useRef } from "react";
import { DateTime } from "luxon";

import daysFormatter from "#/utils/days-formatter";
import formix from "#/utils/formix";

import styles from "./table.module.css";

export function ToolbarСolumns() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Tooltip title="Столбцы">
        <IconButton
          onClick={() => setOpen(true)}
          className={styles.toolbar__button}
        >
          <Icon icon="solar:filters-bold-duotone" />
        </IconButton>
      </Tooltip>
      <Dialog
        open={open}
        scroll="paper"
        fullWidth
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            className: styles.dialog + " " + "dropdown-paper",
          },
        }}
      >
        <h6>Столбцы</h6>
      </Dialog>
    </>
  );
}

export function ToolbarFilters() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Tooltip title="Фильтры">
        <IconButton
          onClick={() => setOpen(true)}
          className={styles.toolbar__button}
        >
          <Icon icon="solar:filter-bold-duotone" />
        </IconButton>
      </Tooltip>
      <Dialog
        open={open}
        scroll="paper"
        fullWidth
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            className: styles.dialog + " " + "dropdown-paper",
          },
        }}
      >
        <h6>Фильтры</h6>
      </Dialog>
    </>
  );
}

export function ToolbarDensity() {
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <>
      <Tooltip title="Высота строки">
        <IconButton
          onClick={(e) => setAnchorEl(e.currentTarget)}
          className={styles.toolbar__button}
        >
          <Icon icon="solar:slider-horizontal-bold-duotone" />
        </IconButton>
      </Tooltip>
      <Popper open={!!anchorEl} anchorEl={anchorEl}>
        <ClickAwayListener onClickAway={() => setAnchorEl(null)}>
          <div className={styles.popper + " " + "dropdown-paper"}>
            <div>Компактная</div>
            <div>Стандартная</div>
            <div>Комфортная</div>
          </div>
        </ClickAwayListener>
      </Popper>
    </>
  );
}

export function ToolbarExport() {
  return (
    <Tooltip title="Экспорт">
      <IconButton className={styles.toolbar__button}>
        <Icon icon="solar:export-bold-duotone" />
      </IconButton>
    </Tooltip>
  );
}

export default function Table() {
  const apiRef = useGridApiRef();

  const [loading, setLoading] = useState(true);
  const [hidden, setHidden] = useState(true);
  const [status, setStatus] = useState(null);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [rows, setRows] = useState([]);

  const statusRef = useRef(null);

  useEffect(() => {
    fetch(
      process.env.NEXT_PUBLIC_BACKEND_URL +
        "/resources/trades?section=table&page=1&size=25",
      {
        credentials: "include",
      }
    )
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        setRows(data.data);
        setPages(data.pages);
        setTotal(data.total);

        // const gts = Date.now();

        // keys.forEach((key) => {
        //   const at =
        //     data.data.filter((d) => d.kid === key.id)[0]?.exit_time + 1 ??
        //     gts - 86400000 * 7;

        //   switch (key.eid) {
        //     case 0:
        //       const params = [
        //         `startTime=${at}&limit=1000&timestamp=${gts}&recvWindow=60000`,
        //         `incomeType=FUNDING_FEE&startTime=${at}&timestamp=${gts}&recvWindow=60000`,
        //       ];

        //       fetch(
        //         "https://fapi.binance.com/fapi/v1/userTrades?" +
        //           params[0] +
        //           "&signature=" +
        //           signature(key.secret, params[0]),
        //         {
        //           headers: { "X-MBX-APIKEY": key.public },
        //         }
        //       ).then((res) => res.json());

        //       fetch(
        //         "https://fapi.binance.com/fapi/v1/income?" +
        //           params[1] +
        //           "&signature=" +
        //           signature(key.secret, params[1]),
        //         {
        //           headers: { "X-MBX-APIKEY": key.public },
        //         }
        //       ).then((res) => res.json());
        //       break;

        //     default:
        //       break;
        //   }
        // });
      });
  }, []);

  const columns = [
    "Тикер",
    "Время входа",
    "Время выхода",
    "Сторона",
    "Причины входа",
    "Плечо",
    "МПП",
    "МПУ",
    "Длительность",
    "Цена входа",
    "Цена выхода",
    "PnL %",
    "PnL",
    "Прибыль",
    "Прибыль %",
    "Объём",
    "Оборот",
    "Комиссия",
    "Фандинг",
    "Депозит",
    "API-ключ",
    "ID",
  ];

  return (
    <div style={{ height: window.screen.height }}>
      <DataGridPro
        rows={rows}
        apiRef={apiRef}
        loading={loading}
        rowCount={total}
        className={styles.datagrid}
        pagination
        getRowHeight={() => "auto"}
        paginationMode="server"
        pageSizeOptions={[10, 25, 50, 100]}
        checkboxSelection
        disableColumnMenu
        disableRowSelectionOnClick
        keepNonExistentRowsSelected
        slots={{
          noRowsOverlay: () => (
            <div className={styles.norows}>
              <Image alt="empty" src="/empty.svg" width={320} height={240} />
              <h4>Нет сделок</h4>
            </div>
          ),
          pagination: () => (
            <GridPagination
              ActionsComponent={({ page, onPageChange, className }) => (
                <Pagination
                  page={page + 1}
                  count={pages}
                  className={className + " " + styles.pagination}
                  onChange={(event, newPage) =>
                    onPageChange(event, newPage - 1)
                  }
                />
              )}
            />
          ),
        }}
        columns={[
          {
            ...GRID_DETAIL_PANEL_TOGGLE_COL_DEF,
            width: 200,
            renderHeader: () => "Тикер",
            renderCell: ({ _, row }) => (
              <div
                className={styles.symbol + " " + "subtitle1"}
                onClick={() => {
                  console.log(row);

                  apiRef.current.toggleDetailPanel(row.id);
                  console.log(apiRef.current.getExpandedDetailPanels());
                  statusRef.current = {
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
                  };
                  // setStatus({
                  //   id: row.id,
                  //   kid: row.kid,
                  //   eid: row.eid,
                  //   pnl: row.pnl,
                  //   long: row.long,
                  //   price:
                  //     ((row.exit_price - row.entry_price) / row.entry_price) *
                  //     (row.long ? 100 : -100),
                  //   symbol: row.symbol,
                  //   exit_time: row.exit_time,
                  //   entry_time: row.entry_time,
                  //   commission: row.commission,
                  // });
                  console.log(1);
                }}
              >
                {row.symbol}
              </div>
            ),
          },
          {
            width: 150,
            align: "right",
            field: "entry_time",
            headerName: "Время входа",
            headerAlign: "right",
            cellClassName: styles.date,
            renderCell: ({ value }) => (
              <>
                {DateTime.fromMillis(value).toLocaleString({
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
                <div className={"secondary" + " " + "caption"}>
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
            headerName: "Время выхода",
            headerAlign: "right",
            cellClassName: styles.date,
            renderCell: ({ value }) => (
              <>
                {DateTime.fromMillis(value).toLocaleString({
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
                <div className={"secondary" + " " + "caption"}>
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
            type: "boolean",
            width: 150,
            field: "long",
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
            width: 200,
            field: "tags",
            headerName: "Причины входа",
            renderCell: ({ value, row }) => {
              const [anchorEl, setAnchorEl] = useState(null);

              return (
                <>
                  <div
                    className={styles.tags__input}
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                  >
                    {value}
                  </div>
                  <Popper open={!!anchorEl} anchorEl={anchorEl}>
                    <ClickAwayListener onClickAway={() => setAnchorEl(null)}>
                      <div className={styles.popper + " " + "dropdown-paper"}>
                        {[
                          "BEBROO",
                          "заточка",
                          "нож",
                          "пробой",
                          "пробой в шорт",
                          "разъедание",
                          "длинношеее",
                          "sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2sdkkdvdvdvxzczxcsdqwd2",
                        ].map((value) => (
                          <div key={value}>{value}</div>
                        ))}
                      </div>
                    </ClickAwayListener>
                  </Popper>
                </>
              );
            },
          },
          {
            type: "number",
            width: 100,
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
            type: "number",
            width: 100,
            field: "mfe",
            align: "center",
            headerName: "МПП",
            headerAlign: "center",
            cellClassName: "body2",
            valueGetter: (value, row) => (row.mae === undefined ? null : value),
            valueFormatter: (value) => (value === null ? null : value),
          },
          {
            type: "number",
            width: 100,
            field: "mae",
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
            headerName: "Длительность",
            headerAlign: "center",
            cellClassName: "caption",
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
            type: "number",
            width: 150,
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
                  (value >= 0
                    ? styles.plus + " " + styles.plus__channel
                    : styles.minus + " " + styles.minus__channel)
                }
              >
                {formix(value)}%
              </div>
            ),
          },

          {
            type: "number",
            width: 115,
            field: "pnl",
            headerName: "PnL",
            cellClassName: styles.dollar + " " + "body2",
            valueFormatter: (value) => formix(value),
          },
          {
            type: "number",
            width: 125,
            field: "profit",
            headerName: "Прибыль",
            cellClassName: styles.dollar + " " + "body2",
            valueFormatter: (value) => formix(value),
          },
          {
            type: "number",
            width: 125,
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
                    (value >= 0 ? styles.plus : styles.minus)
                  }
                >
                  {(value >= 0 ? "+" : "") + formix(value)}%
                </div>
              ) : (
                value
              ),
          },
          {
            type: "number",
            width: 125,
            field: "vol",
            headerName: "Объём",
            cellClassName: styles.dollar + " " + "body2",
            valueFormatter: (value) => formix(value),
          },
          {
            type: "number",
            width: 125,
            field: "qty",
            headerName: "Оборот",
            cellClassName: "body2",
          },
          {
            type: "number",
            width: 125,
            field: "commission",
            headerName: "Комиссия",
            cellClassName: styles.dollar + " " + "body2",
            valueFormatter: (value) => formix(value),
          },
          {
            type: "number",
            width: 125,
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
            type: "number",
            width: 125,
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
            type: "number",
            width: 125,
            field: "kid",
            headerName: "API-ключ",
            cellClassName: "disabled",
          },
          {
            type: "number",
            width: 125,
            field: "id",
            headerName: "ID",
            cellClassName: "disabled",
          },
        ]}
        localeText={{
          MuiTablePagination: {
            labelRowsPerPage: "Строк на странице:",
            labelDisplayedRows: ({ from, to, count }) => {
              return `${from}-${to} из ${count}`;
            },
          },
          columnHeaderSortIconLabel: "Сортировать",
        }}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 25,
            },
          },
          sorting: {
            sortModel: [{ field: "exit_time", sort: "desc" }],
          },
          pinnedColumns: {
            left: [
              GRID_CHECKBOX_SELECTION_FIELD,
              GRID_DETAIL_PANEL_TOGGLE_COL_DEF.field,
            ],
          },
        }}
        getDetailPanelHeight={() => 400}
        getDetailPanelContent={({ row }) => <div>Row ID: {row.id}</div>}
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
        onRowSelectionModelChange={(n) => {
          if (n.length === 0) {
            setHidden(true);
          } else {
            setHidden(false);
          }
        }}
      />

      <SpeedDial hidden={hidden} icon={<SpeedDialIcon />}>
        {[
          { icon: <Icon icon="solar:export-bold-duotone" />, name: "Copy" },
          { icon: <Icon icon="solar:export-bold-duotone" />, name: "Save" },
          { icon: <Icon icon="solar:export-bold-duotone" />, name: "Print" },
          { icon: <Icon icon="solar:export-bold-duotone" />, name: "Share" },
        ].map((action) => (
          <SpeedDialAction key={action.name} icon={action.icon} />
        ))}
      </SpeedDial>
    </div>
  );
}
