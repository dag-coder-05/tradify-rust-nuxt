<script setup>
useHead({
  title: "Сделки | Tradify",
});

import ToggleSwitch from "primevue/toggleswitch";
import ProgressBar from "primevue/progressbar";
import Popover from "primevue/popover";
import Dialog from "primevue/dialog";

import { DateTime } from "luxon";

import "~/assets/progressbar.css";
import "~/assets/text-field.css";
import "~/assets/checkbox.css";
import "~/assets/popover.css";
import "~/assets/dialog.css";
import "~/assets/switch.css";

const config = useRuntimeConfig();

const pagination = ref({ page: 1, size: 50 });
const selected = ref([]);
const expanded = ref(0);
const columns = ref(
  JSON.parse(localStorage.getItem("columns")) ?? {
    symbol: ["Тикер", "left", 200, true],
    entry_time: ["Вход", "right", 150, true],
    exit_time: ["Выход", "right", 150, true],
    long: ["Сторона", "center", 150, true],
    // tags: ["Причины входа", "center", 200, true],
    // leverage: ["Плечо", "center", 100, true],
    // mfe: ["МПП", "center", 100, true]
    // mae: ["МПУ", "center", 100, true],
    entry_price: ["Цена входа", "center", 125, true, "dollar"],
    exit_price: ["Цена выхода", "center", 125, true, "dollar"],
    duration: ["Длительность", "center", 150, true],
    price: ["PNL %", "center", 150, true],
    pnl: ["Доход", "right", 115, true, "dollar"],
    profit: ["Прибыль", "right", 125, true, "dollar"],
    // percent: ["Прибыль %", "right", 125, true],
    quantity: ["Оборот", "right", 125, true],
    volume: ["Объём", "right", 125, true, "dollar"],
    commission: ["Комиссия", "right", 125, true, "dollar"],
    // funding: ["Фандинг", "right", 125, true, "dollar"],
    // deposit: ["Депозит", "right", 125, true, "dollar"],
    kid: ["API-ключ", "right", 125, true, "disabled"],
    id: ["ID", "right", 125, true, "disabled"],
  },
);
const loading = ref(true);
const data = ref({});
const od = ref(false);
const op = ref();

const visible = computed(() =>
  Object.entries(columns.value).filter(([_, params]) => params[3]),
);

function trades() {
  fetch(
    config.public.backend +
      "/resources/trades" +
      `?page=${pagination.value.page}&size=${pagination.value.size}`,
    {
      method: "GET",
      credentials: "include",
      // body: JSON.stringify(visible.value.map((column) => column[0])),
    },
  ).then((res) =>
    res.json().then((json) => {
      loading.value = false;

      json.rows = json.rows.map((row) => ({
        ...row,
        // mfe: row.mae && row.mfe,
        duration: row.exit_time - row.entry_time,
        profit: row.pnl - row.commission,
        price:
          ((row.exit_price - row.entry_price) / row.entry_price) *
          (row.long ? 100 : -100),
        leverage:
          row.deposit === undefined
            ? "-"
            : row.deposit <= 0
              ? "⏳"
              : row.vol / row.deposit,
        percent:
          row.deposit === undefined
            ? "-"
            : row.deposit <= 0
              ? "⏳"
              : row.vol / row.deposit + "%",
        deposit:
          row.deposit === undefined
            ? null
            : row.deposit <= 0
              ? "⏳"
              : row.deposit,
      }));

      data.value = json;
    }),
  );
}

onMounted(() => {
  trades();

  // (async () => {
  //   const apiKeys = [
  //     "LHWcHmtPDnayATthhtxycsCsk7mziTp77g2xvmhV5bmiS0Gb0GDgcl0FJjl9u1Tl",
  //     "5Vf1lpZdKMUPzzWo1HcoXeigpAs37WoSAVAlsVJkWZhI9IgLszYOMTdVjxXT7iwf",
  //     // "MTahz0Jr6E1E9n8hrTdnR29rwyZOxHCO6L3bQnRZQ8TuaQKtLsv3M1Gai8aQMa7P",
  //     // "TFc0j2PX5Uq1lRskXe2DHO9Z9J3oH8sRNxS9yRGNBjanYlHRU7cGZuBUNQNeAtNb",
  //   ];

  //   const listenKeys = [];

  //   for (const apiKey of apiKeys) {
  //     const res = await fetch("https://fapi.binance.com/fapi/v1/listenKey", {
  //       method: "POST",
  //       headers: {
  //         "X-MBX-APIKEY": apiKey,
  //       },
  //     });

  //     const json = await res.json();

  //     console.log(apiKey, json);

  //     listenKeys.push({
  //       apiKey,
  //       listenKey: json.listenKey,
  //     });
  //   }

  //   // function randomListenKey() {
  //   //   const chars =
  //   //     "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  //   //   return Array.from(
  //   //     { length: 64 },
  //   //     () => chars[Math.floor(Math.random() * chars.length)],
  //   //   ).join("");
  //   // }

  //   for (let i = 0; i < 1; i++) {
  //     const ws = new WebSocket("wss://fstream.binance.com/private/stream");

  //     let counter = 0;
  //     let pendingId = null;
  //     let lastMessageAt = Date.now();
  //     let watchdog;

  //     function sendNextSubscribe() {
  //       if (
  //         ws.readyState !== WebSocket.OPEN ||
  //         pendingId !== null ||
  //         counter >= 1
  //       ) {
  //         return;
  //       }

  //       pendingId = counter;

  //       ws.send(
  //         JSON.stringify({
  //           method: "SUBSCRIBE",
  //           params: [
  //             `${listenKeys[0].listenKey}@ORDER_TRADE_UPDATE`,
  //             `${listenKeys[1].listenKey}@ORDER_TRADE_UPDATE`,
  //           ],
  //           // params: Array.from(
  //           //   { length: 93 },
  //           //   () => `${randomListenKey()}@ORDER_TRADE_UPDATE`,
  //           // ),
  //           id: counter,
  //         }),
  //       );
  //     }

  //     ws.onopen = () => {
  //       console.log(`[WS ${i}] open`);

  //       sendNextSubscribe();

  //       watchdog = setInterval(() => {
  //         if (ws.readyState !== WebSocket.OPEN) {
  //           return;
  //         }

  //         const silenceMs = Date.now() - lastMessageAt;

  //         // Если Binance молчит больше 5 сек,
  //         // пинаем LIST_SUBSCRIPTIONS

  //         if (silenceMs > 5000) {
  //           ws.send(
  //             JSON.stringify({
  //               method: "UNSUBSCRIBE",
  //               params: [],
  //               id: Date.now(),
  //             }),
  //           );
  //         }
  //       }, 1000);
  //     };

  //     ws.onmessage = (event) => {
  //       const data = JSON.parse(event.data);

  //       lastMessageAt = Date.now();

  //       console.log(`[WS ${i}]`, data);

  //       if (data.result === null && data.id === pendingId) {
  //         pendingId = null;
  //         counter++;

  //         if (counter < 1) {
  //           sendNextSubscribe();
  //         } else {
  //           // После всех 11 батчей
  //           // один раз запросим список

  //           ws.send(
  //             JSON.stringify({
  //               method: "LIST_SUBSCRIPTIONS",
  //               id: Date.now(),
  //             }),
  //           );

  //           clearInterval(watchdog);
  //         }
  //       }
  //     };

  //     ws.onerror = (event) => {
  //       console.log(`[WS ${i}] error`, event);
  //     };

  //     ws.onclose = (event) => {
  //       console.log(`[WS ${i}] close`, event.code, event.reason);

  //       clearInterval(watchdog);
  //     };
  //   }
  // })();
});

function unixToDate(value, isTime) {
  if (value !== null) {
    return DateTime.fromMillis(value).toLocaleString(
      isTime
        ? {
            hour: "numeric",
            minute: "numeric",
            second: "numeric",
          }
        : {
            year: "2-digit",
            month: "short",
            day: "numeric",
          },
    );
  }
}

const totalPages = computed(() =>
  Math.ceil((data.value.total ?? 0) / pagination.value.size),
);

const paginationItems = computed(() => {
  const current = pagination.value.page;
  const total = totalPages.value;

  if (total <= 7) {
    // если страниц мало — показываем все
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  // первые 4 страницы
  if (current <= 4) {
    return [1, 2, 3, 4, 5, "...", total];
  }

  // последние 4 страницы
  if (current >= total - 3) {
    return [1, "...", total - 4, total - 3, total - 2, total - 1, total];
  }

  // середина
  return [1, "...", current - 1, current, current + 1, "...", total];
});
</script>

<template>
  <div :class="['card', $style.card]">
    <div :class="$style.header">
      <h4>Таблица сделок</h4>
      <IconButton :class="$style.management" @click="od = true">
        <Icon name="solar:filters-bold-duotone" :size="20" />
      </IconButton>
      <Dialog v-model:visible="od" modal>
        <template #container="{ closeCallback }">
          <h6>Управление столбцами</h6>
          <div v-for="column in columns" :key="column.title">
            <ToggleSwitch
              :modelValue="column[3]"
              @change="column[3] = $event.target.checked"
            />
            {{ column[0] }}
          </div>
          <div :class="$style.actions">
            <button
              :class="['button-root', 'outlined']"
              @click="closeCallback()"
            >
              Отмена
            </button>
            <button>Сохранить</button>
          </div>
        </template>
      </Dialog>
      <IconButton>
        <Icon name="solar:filter-bold-duotone" :size="20" />
      </IconButton>
      <IconButton>
        <Icon name="solar:slider-horizontal-bold-duotone" :size="20" />
      </IconButton>
      <IconButton>
        <Icon name="solar:export-bold-duotone" :size="20" />
      </IconButton>
    </div>
    <div :class="$style.wrapper">
      <table>
        <thead>
          <tr>
            <th width="50">
              <Checkbox
                binary
                :class="$style['checkbox-button']"
                @change="
                  selected = $event.target.checked
                    ? data.rows.map((row) => row.id)
                    : []
                "
              />
            </th>
            <th
              v-for="field in visible"
              :key="field[0]"
              :class="field[1][1]"
              :width="field[1][2]"
            >
              {{ field[1][0] }}
            </th>
          </tr>
        </thead>
        <tbody>
          <div v-if="loading" :class="$style.overlay">
            <ProgressBar mode="indeterminate" />
          </div>
          <div v-else-if="!data.total" :class="$style.overlay">
            <NuxtImg src="/empty.svg" />
            <h6 class="disabled">Нет данных</h6>
          </div>
          <template v-else v-for="row in data.rows" :key="row.id">
            <tr :class="[$style.row, 'body2']">
              <td :class="$style.checkbox">
                <Checkbox
                  binary
                  :class="$style['checkbox-button']"
                  :modelValue="!!selected.find((v) => v === row.id)"
                  @change="
                    (event) => {
                      if (event.target.checked) {
                        selected.push(row.id);
                      } else {
                        selected = selected.filter((v) => v !== row.id);
                      }
                    }
                  "
                />
              </td>
              <FieldCell
                v-for="field in visible"
                :key="field[0]"
                :cell="[field[1][1], field[1][4]]"
                :field="field[0]"
                :value="row[field[0]]"
              >
                <template #symbol>
                  <td
                    :class="[$style.symbol, 'subtitle1']"
                    @click="expanded = expanded === row.id ? 0 : row.id"
                  >
                    {{ row.symbol }}
                  </td>
                </template>
                <template #tags>
                  <td>
                    <div v-for="tag in row.tags" :class="$style.chip">
                      {{ tag }}
                    </div>
                    <input
                      autocomplete="off"
                      :id="row.id"
                      :class="['text-input', $style.autocomplete]"
                    />
                  </td>
                </template>
                <template #entry_time>
                  <td class="right">
                    {{ unixToDate(row.entry_time) }}
                    <div :class="$style.time">
                      {{ unixToDate(row.entry_time, true) }}
                    </div>
                  </td>
                </template>
                <template #exit_time>
                  <td class="right">
                    {{ unixToDate(row.exit_time) }}
                    <div :class="$style.time">
                      {{ unixToDate(row.exit_time, true) }}
                    </div>
                  </td>
                </template>
                <template #long>
                  <td
                    :class="[
                      'center',
                      'subtitle1',
                      row.long ? $style.long : $style.short,
                    ]"
                  >
                    {{ row.long ? "LONG" : "SHORT" }}
                  </td>
                </template>
                <template #price>
                  <td>
                    <div
                      :class="[
                        $style.price,
                        row.price < 0 ? $style.minus : $style.plus,
                      ]"
                    >
                      {{ row.price < 0 ? "" : "+"
                      }}{{ row.price.toPrecision(2) }}%
                    </div>
                  </td>
                </template>
                <template #duration>
                  <td>
                    <div :class="$style.duration">
                      <div
                        v-if="
                          (days = Math.floor(row.duration / 1000 / 86400)) > 0
                        "
                      >
                        {{ days }}
                        <div :class="$style.timerange">дн</div>
                      </div>
                      <div
                        v-if="
                          (hours = Math.floor(
                            (row.duration / 1000 / 3600) % 24,
                          )) > 0
                        "
                      >
                        {{ hours }}
                        <div :class="$style.timerange">час</div>
                      </div>
                      <div
                        v-if="
                          (minutes = Math.floor(
                            (row.duration / 1000 / 60) % 60,
                          )) > 0
                        "
                      >
                        {{ minutes }}
                        <div :class="$style.timerange">мин</div>
                      </div>
                      <div>
                        {{
                          ((row.duration / 1000) % 60).toFixed(
                            row.duration < 10000 ? 1 : 0,
                          )
                        }}
                        <div :class="$style.timerange">сек</div>
                      </div>
                    </div>
                  </td>
                </template>
              </FieldCell>
            </tr>
            <td v-if="expanded === row.id" :colspan="99">
              <div :class="$style.panel">
                Панель для {{ row.symbol }}
                <Klinechart :row="row" />
              </div>
            </td>
          </template>
        </tbody>
      </table>
    </div>
    <div :class="$style.footer">
      <div :class="$style.size" @click="op.toggle($event)">
        {{ pagination.size }}
        <Icon name="eva:arrow-ios-downward-fill" class="secondary" :size="16" />
      </div>
      <Popover ref="op">
        <template #container>
          <button
            v-for="size in [10, 25, 50, 100]"
            class="menuitem"
            @click="
              () => {
                pagination.page = Math.min(
                  pagination.page,
                  Math.floor((data.total + size - 1) / size),
                );
                pagination.size = size;
                trades();
              }
            "
          >
            {{ size }}
          </button>
        </template>
      </Popover>
      {{ (pagination.page - 1) * pagination.size + 1 }}-{{
        Math.min(pagination.page * pagination.size, data.total)
      }}
      из
      {{ data.total }}

      <div :class="$style.pagination">
        <IconButton
          v-for="page in paginationItems"
          :key="page"
          :class="[$style.page, { [$style.active]: pagination.page === page }]"
          @click="
            () => {
              if (page !== '...') {
                pagination.page = page;
                trades();
              }
            }
          "
        >
          {{ page }}
        </IconButton>
      </div>
    </div>
  </div>
</template>

<style module>
.card {
  padding: 0;
}

.header {
  gap: 8px;
  display: flex;
  padding: 24px;
  align-items: center;
}

.management {
  margin-left: auto;
}

.wrapper {
  height: 1000px;
  overflow: auto;
  scrollbar-color: #63738166 #63738114;
}

table {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
}

thead {
  top: 0;
  color: var(--text-secondary);
  height: 56px;
  z-index: 1;
  position: sticky;
  font-size: 0.875rem;
  font-weight: 600;
  border-bottom: 1px solid #919eab33;
  background-color: var(--background-neutral);
}

tr {
  border-bottom: 1px dashed #919eab33;
}

tbody {
  font-variant-numeric: tabular-nums;
}

.overlay {
  gap: 20px;
  width: calc(100vw - 405px);
  margin: 16px;
  height: 900px;
  border: dashed 1px var(--background-neutral);
  display: flex;
  position: absolute;
  align-items: center;
  border-radius: 8px;
  flex-direction: column;
  justify-content: center;
  background-color: var(--background-modern);
}

.checkbox {
  left: 0;
  position: sticky;
  background-color: var(--background-paper);
}

.checkbox-button {
  /* margin-top: 1px; */
  margin-left: auto;
  margin-right: auto;
}

.row {
  height: 62px;
}

.row:hover {
  background-color: light-dark(#eceff2, #1e252c);
}

.row:has(input:checked) {
  background-color: light-dark(#cde9fd, #003768);
}

.symbol ~ td input:checked {
  background-color: light-dark(#cde9fd, #003768);
}

.symbol {
  left: 50px;
  cursor: pointer;
  position: sticky;
  transition: color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
  box-shadow: -3px 1px 0 -2px #919eab33 inset;
  background-color: var(--background-paper);
}
.symbol:hover {
  color: #0c68e9;
}

.autocomplete {
  width: calc(100% - 20px);
  height: 40px;
  margin: 10px;

  --p-inputtext-padding-y: 10px;
}

.time {
  color: var(--text-secondary);
  font-size: 0.75rem;
  margin-top: 2px;
  line-height: 1.5;
}

.long {
  color: #00b8d9;
}

.short {
  color: #ffab00;
}

.chip {
  margin: 3px;
  padding: 4px 8px;
  word-break: break-word;
  white-space: normal;
  border-radius: 8px;
  background-color: #919eab29;
}

.price {
  width: 100px;
  height: 26px;
  font-size: 0.925rem;
  text-align: center;
  font-weight: 500;
  font-family: "Barlow";
  margin-left: auto;
  padding-top: 1px;
  margin-right: auto;
  border-radius: 6px;
}

.plus {
  color: light-dark(#118d57, #77ed8b);
  background-color: #22c55e1f;
}
.minus {
  color: light-dark(#b71d18, #ffac82);
  background-color: #ff56301f;
}

.duration {
  gap: 12.5px;
  display: flex;
  font-size: 1rem;
  text-align: center;
  font-weight: 600;
  line-height: 1.33;
  font-family: "Barlow";
  align-items: center;
  justify-content: center;
}

.duration > div {
  position: relative;
}
.duration > div:not(:last-child)::after {
  top: 0;
  right: -8px;
  color: var(--text-secondary);
  content: ":";
  position: absolute;
}

.separator {
  color: var(--text-secondary);
  margin-left: 4px;
  margin-right: 4px;
}

.timerange {
  color: var(--text-secondary);
  font-size: 0.75rem;
  font-weight: 400;
  font-family: "Inter";
}

.footer {
  gap: 20px;
  display: flex;
  padding: 20px;
  align-items: center;
  justify-content: end;
}

.size {
  gap: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.pagination {
  gap: 8px;
  display: flex;
}

.page {
  width: 32px;
  justify-content: center;
}

.active {
  color: #fff;
  background-color: #5119b7;
}
.active:hover {
  background-color: #5119b7;
}

.panel {
  height: 600px;
  background-color: var(--background-neutral);
}
</style>

<style>
.left {
  text-align: left;
}

.center {
  text-align: center;
}

.right {
  text-align: right;
}

.dollar:not(:empty)::after {
  color: var(--text-secondary);
  content: "$";
  margin-left: 3px;
}
</style>
