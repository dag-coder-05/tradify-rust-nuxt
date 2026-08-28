<script setup>
import RadioButton from "primevue/radiobutton";
import Popover from "primevue/popover";
import Dialog from "primevue/dialog";

import { sha256 } from "js-sha256";

import toaster from "~/utils/toaster";

import Binance from "~/assets/logos/binance.vue";
import Bybit from "~/assets/logos/bybit.vue";
import Okx from "~/assets/logos/okx.vue";

import "~/assets/radio-button.css";
import "~/assets/text-field.css";
import "~/assets/dialog.css";

const config = useRuntimeConfig();

const user = inject("user");

const loading = ref(false);
const markets = ref([]);
const errors = ref({});
const select = ref("");
const od = ref(false);
const op = ref();

const EXCHANGES = [
  { name: "Binance", logo: Binance, markets: [0, 3] },
  { name: "Bybit", logo: Bybit, markets: [1] },
  { name: "OKX", logo: Okx, markets: [2] },
];

const MARKETS = ["Фьючерсы", "Фьючерсы", "Фьючерсы", "Тест"];

let sid = null;

function onPopover(event, id) {
  op.value.toggle(event);
  sid = id;
}

function onSelect(name) {
  if (name !== select.value) {
    errors.value = {};
    markets.value = [];
  }

  select.value = name;
}

function onSubmit(event) {
  event.preventDefault();

  loading.value = true;

  const form = new FormData(event.target);

  const keyTitle = form.get("title-key");
  const keyPublic = form.get("public-key");
  const keySecret = form.get("secret-key");

  Promise.all(
    markets.value.map((market) => {
      switch (market) {
        case 0:
          console.log("incomes Binance futures");

          return Promise.all(
            [
              // "TRANSFER",
              // "WELCOME_BONUS",
              // "FUNDING_FEE",
              // "INSURANCE_CLEAR",
              // "COMMISSION_REBATE",
              // "AUTO_EXCHANGE",
              // "FEE_RETURN",
              // "INTERNAL_TRANSFER",
              // "REFERRAL_KICKBACK",
              // "API_REBATE",
              // "CONTEST_REWARD",
              // "CROSS_COLLATERAL_TRANSFER",
              // "OPTIONS_PREMIUM_FEE",
              // "OPTIONS_SETTLE_PROFIT",
              // "DELIVERED_SETTELMENT",
              // "COIN_SWAP_DEPOSIT",
              // "COIN_SWAP_WITHDRAW",
              // "POSITION_LIMIT_INCREASE_FEE",
              // "STRATEGY_UMFUTURES_TRANSFER",
              // "BFUSD_REWARD",
            ].map((type) => {
              const params = `incomeType=${type}&startTime=${Date.now() - 30000000000}&limit=1000&timestamp=${Date.now()}`;

              return fetch(
                "https://fapi.binance.com/fapi/v1/income?" +
                  params +
                  "&signature=" +
                  sha256.hmac(keySecret, params),
                {
                  headers: { "X-MBX-APIKEY": keyPublic },
                },
              )
                .then((res) => res.json())
                .then((json) => {
                  console.log("incomes binance futures: ", json);
                  return json;
                });
            }),
          ).then((arrays) => arrays.flat());

        case 1:
          console.log("incomes Bybit linear futures");

          return Promise.all(
            ["FUNDING_FEE", "INSURANCE_CLEAR"].map((type) => {
              const params = `incomeType=${type}&startTime=${Date.now() - 30000000000}&limit=1000&timestamp=${Date.now()}`;

              return fetch("https://api.bybit.com/v5/execution/list")
                .then((res) => res.json())
                .then((json) => {
                  console.log("incomes bybit: ", [1, 2, 3]);
                  return [1, 2, 3];
                });
            }),
          );

        case 2:
          console.log("incomes OKX futures");

          return Promise.all(
            ["FUNDING_FEE", "INSURANCE_CLEAR"].map((type) => {
              const params = `incomeType=${type}&startTime=${Date.now() - 30000000000}&limit=1000&timestamp=${Date.now()}`;

              return fetch("https://api.okx.com/v5/execution/list")
                .then((res) => res.json())
                .then((json) => {
                  console.log("incomes OKX: ", [1, 2, 3]);
                  return [1, 2, 3];
                });
            }),
          );

        case 3:
          console.log("incomes Binance futures testnet");

          return Promise.all(
            ["FUNDING_FEE", "INSURANCE_CLEAR"].map((type) => {
              const params = `incomeType=${type}&startTime=${Date.now() - 30000000000}&limit=1000&timestamp=${Date.now()}`;

              return fetch(
                "https://demo-fapi.binance.com/fapi/v1/income?" +
                  params +
                  "&signature=" +
                  sha256.hmac(keySecret, params),
                {
                  headers: { "X-MBX-APIKEY": keyPublic },
                },
              )
                .then((res) => res.json())
                .then((json) => {
                  console.log("incomes binance futures test: ", json);
                  return json;
                });
            }),
          ).then((arrays) => arrays.flat());
      }
    }),
  ).then((incomes) => {
    console.log("incomes: ", incomes);
    console.log("markets: ", markets.value);

    fetch(config.public.backend + "/interface/keys", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: keyTitle,
        public: keyPublic,
        secret: keySecret,
        markets: markets.value,
        incomes,
      }),
    })
      .finally(() => (loading.value = false))
      .then((res) => {
        if (res.status === 201) {
          od.value = false;
          toaster("success", "Подключено");

          return res.json();
        } else {
          res.json().then((json) => {
            errors.value = json;
          });
        }
      })
      .catch(() => toaster("error", "Сервер упал"))
      .then((json) => {
        json.forEach((kid, index) => {
          const eid = markets.value[index];

          user.value.keys.push({
            id: kid,
            eid,
            title: keyTitle,
            public: keyPublic,
            secret: keySecret,
          });

          // на проде убрать загрузку сделок на клиенте

          // console.log(1);

          // let trades = [];

          // switch (eid) {
          //   case 0: {
          //     async function recursiveFetchTrades(start, end) {
          //       const params = `startTime=${start}&endTime=${end}&limit=1000&timestamp=${Date.now()}&recvWindow=60000`;

          //       await fetch(
          //         "https://fapi.binance.com/fapi/v1/userTrades?" +
          //           params +
          //           "&signature=" +
          //           sha256.hmac(keySecret, params),
          //         {
          //           headers: { "X-MBX-APIKEY": keyPublic },
          //         },
          //       )
          //         .then((res) => res.json())
          //         .then(async (json) => {
          //           console.log("recursive fetch (trades): ", json);

          //           trades.push(...json);

          //           if (json.length === 1000) {
          //             await recursiveFetchTrades(json.at(-1).time, end);
          //           }
          //         });
          //     }

          //     const params = `fromId=0&limit=1000&timestamp=${Date.now()}`;

          //     fetch(
          //       "https://fapi.binance.com/fapi/v1/userTrades?" +
          //         params +
          //         "&signature=" +
          //         sha256.hmac(keySecret, params),
          //       {
          //         headers: { "X-MBX-APIKEY": keyPublic },
          //       },
          //     )
          //       .then((res) => res.json())
          //       .then((json) => {
          //         trades = json;

          //         function obrabotka(trades) {
          //           const set = new Set();
          //           let counter = 0;
          //           for (let i = 0; i < trades.length; i++) {
          //             const id = trades[i].id;
          //             if (!set.has(id)) {
          //               set.add(id);
          //               trades[counter++] = trades[i];
          //             }
          //           }
          //           trades.length = counter;
          //           trades.sort((a, b) => a.time - b.time || a.id - b.id);
          //           console.log("trades: ", trades);
          //           const sorted = trades.reduce((a, d) => {
          //             if (!a[d.symbol]) {
          //               a[d.symbol] = [];
          //             }
          //             a[d.symbol].push(d);
          //             return a;
          //           }, {});
          //           let positions = [];
          //           Object.keys(sorted).forEach((symbol) => {
          //             const sort = Object.values(
          //               sorted[symbol].slice(
          //                 sorted[symbol].findIndex((t) => +t.realizedPnl === 0),
          //               ),
          //             );
          //             let counter = 0;
          //             let current = [];
          //             for (let i = 0; i < sort.length; i++) {
          //               const a = sort[i];
          //               const n = +(
          //                 counter +
          //                 +a.qty * (a.side === "BUY" ? 1 : -1)
          //               ).toFixed(8);
          //               if (
          //                 n !== 0 &&
          //                 counter !== 0 &&
          //                 Math.sign(n) !== Math.sign(counter)
          //               ) {
          //                 current.push({
          //                   ...a,
          //                   qty: Math.abs(counter),
          //                 });
          //                 positions.push([...current]);
          //                 current = [
          //                   {
          //                     ...a,
          //                     qty: Math.abs(n),
          //                     commission: 0,
          //                     realizedPnl: 0,
          //                   },
          //                 ];
          //               } else {
          //                 current.push(a);
          //               }
          //               counter = n;
          //               if (counter === 0) {
          //                 positions.push([...current]);
          //                 current = [];
          //               }
          //             }
          //           });
          //           positions.forEach((p, i) => {
          //             const m = new Map();
          //             for (const d of p) {
          //               const k = d.orderId;
          //               (m.has(k) ? m.get(k) : m.set(k, []).get(k)).push(d);
          //             }
          //             positions[i] = Array.from(m.values()).map((g) =>
          //               g.length === 1
          //                 ? g[0]
          //                 : {
          //                     ...g.reduce((a, b) => (+a.id > +b.id ? a : b)),
          //                     qty: normalize(g.reduce((s, d) => s + +d.qty, 0)),
          //                     commission: normalize(
          //                       g.reduce((s, d) => s + +d.commission, 0),
          //                     ),
          //                     realizedPnl: normalize(
          //                       g.reduce((s, d) => s + +d.realizedPnl, 0),
          //                     ),
          //                     price: normalize(
          //                       g.reduce((s, d) => s + +d.price * +d.qty, 0) /
          //                         g.reduce((s, d) => s + +d.qty, 0),
          //                     ),
          //                   },
          //             );
          //           });
          //           console.log("positions: ", positions);

          //           const gts = Date.now();

          //           console.log(
          //             "Финальная версия сделок пользователей: ",
          //             positions.map((p) => {
          //               const o = p[0];
          //               const c = p.at(-1);
          //               const ot = p.filter((t) => t.side === o.side);
          //               const ct = p.filter((t) => t.side === c.side);
          //               let ov = 0;
          //               let oc = 0;
          //               let oq = 0;
          //               ot.forEach((o) => {
          //                 ov += +o.price * +o.qty;
          //                 oc += +o.commission;
          //                 oq += +o.qty;
          //               });
          //               let cv = 0;
          //               let cp = 0;
          //               let cc = 0;
          //               let cq = 0;
          //               ct.forEach((c) => {
          //                 cv += +c.price * +c.qty;
          //                 cp += +c.realizedPnl;
          //                 cc += +c.commission;
          //                 cq += +c.qty;
          //               });

          //               return {
          //                 mfe: +o.price,
          //                 pnl: normalize(cp),
          //                 vol: normalize(ov),
          //                 qty: normalize(oq),
          //                 long: o.side === "BUY",
          //                 volume: normalize(ov + cv),
          //                 symbol: o.symbol,
          //                 turnover: normalize(oq + cq),
          //                 exit_time: c.time,
          //                 entry_time: o.time,
          //                 commission: normalize(oc + cc),
          //                 exit_price: normalize(cv / cq),
          //                 entry_price: normalize(ov / oq),
          //                 deposit: o.time >= gts - 2592000000 * 3 ? -oc : null,
          //               };
          //             }),
          //           );
          //         }

          //         if (json.length === 1000) {
          //           const promises = [];

          //           const gts = Date.now();

          //           for (
          //             let start = json.at(-1).time;
          //             start < gts;
          //             start += 86400000 * 7
          //           ) {
          //             const end = Math.min(start + 86400000 * 7, gts);

          //             const params = `startTime=${start}&endTime=${end}&limit=1000&timestamp=${Date.now()}`;

          //             promises.push(
          //               fetch(
          //                 "https://fapi.binance.com/fapi/v1/userTrades?" +
          //                   params +
          //                   "&signature=" +
          //                   sha256.hmac(keySecret, params),
          //                 {
          //                   headers: {
          //                     "X-MBX-APIKEY": keyPublic,
          //                   },
          //                 },
          //               )
          //                 .then((res) => res.json())
          //                 .then(async (json) => {
          //                   trades.push(...json);

          //                   if (json.length === 1000) {
          //                     await recursiveFetchTrades(json.at(-1).time, end);
          //                   }
          //                 }),
          //             );
          //           }

          //           Promise.all(promises).then(() => {
          //             obrabotka(trades);
          //           });
          //         } else {
          //           obrabotka(trades);
          //         }
          //       });
          //     break;
          //   }

          //   case 1: {
          //     //bybit linear futures
          //     break;
          //   }

          //   case 7: {
          //     async function recursiveFetchTrades(start, end) {
          //       const params = `startTime=${start}&endTime=${end}&limit=1000&timestamp=${Date.now()}&recvWindow=60000`;

          //       await fetch(
          //         "https://demo-fapi.binance.com/fapi/v1/userTrades?" +
          //           params +
          //           "&signature=" +
          //           sha256.hmac(keySecret, params),
          //         {
          //           headers: { "X-MBX-APIKEY": keyPublic },
          //         },
          //       )
          //         .then((res) => res.json())
          //         .then(async (json) => {
          //           console.log("recursive fetch (trades): ", json);

          //           trades.push(...json);

          //           if (json.length === 1000) {
          //             await recursiveFetchTrades(json.at(-1).time, end);
          //           }
          //         });
          //     }

          //     const params = `fromId=0&limit=1000&timestamp=${Date.now()}`;

          //     fetch(
          //       "https://demo-fapi.binance.com/fapi/v1/userTrades?" +
          //         params +
          //         "&signature=" +
          //         sha256.hmac(keySecret, params),
          //       {
          //         headers: { "X-MBX-APIKEY": keyPublic },
          //       },
          //     )
          //       .then((res) => res.json())
          //       .then((json) => {
          //         trades = json;

          //         function obrabotka(trades) {
          //           const set = new Set();
          //           let counter = 0;
          //           for (let i = 0; i < trades.length; i++) {
          //             const id = trades[i].id;
          //             if (!set.has(id)) {
          //               set.add(id);
          //               trades[counter++] = trades[i];
          //             }
          //           }
          //           trades.length = counter;
          //           trades.sort((a, b) => a.time - b.time || a.id - b.id);
          //           console.log("trades: ", trades);
          //           const sorted = trades.reduce((a, d) => {
          //             if (!a[d.symbol]) {
          //               a[d.symbol] = [];
          //             }
          //             a[d.symbol].push(d);
          //             return a;
          //           }, {});
          //           let positions = [];
          //           Object.keys(sorted).forEach((symbol) => {
          //             const sort = Object.values(
          //               sorted[symbol].slice(
          //                 sorted[symbol].findIndex((t) => +t.realizedPnl === 0),
          //               ),
          //             );
          //             let counter = 0;
          //             let current = [];
          //             for (let i = 0; i < sort.length; i++) {
          //               const a = sort[i];
          //               const n = +(
          //                 counter +
          //                 +a.qty * (a.side === "BUY" ? 1 : -1)
          //               ).toFixed(8);
          //               if (
          //                 n !== 0 &&
          //                 counter !== 0 &&
          //                 Math.sign(n) !== Math.sign(counter)
          //               ) {
          //                 current.push({
          //                   ...a,
          //                   qty: Math.abs(counter),
          //                 });
          //                 positions.push([...current]);
          //                 current = [
          //                   {
          //                     ...a,
          //                     qty: Math.abs(n),
          //                     commission: 0,
          //                     realizedPnl: 0,
          //                   },
          //                 ];
          //               } else {
          //                 current.push(a);
          //               }
          //               counter = n;
          //               if (counter === 0) {
          //                 positions.push([...current]);
          //                 current = [];
          //               }
          //             }
          //           });
          //           positions.forEach((p, i) => {
          //             const m = new Map();
          //             for (const d of p) {
          //               const k = d.orderId;
          //               (m.has(k) ? m.get(k) : m.set(k, []).get(k)).push(d);
          //             }
          //             positions[i] = Array.from(m.values()).map((g) =>
          //               g.length === 1
          //                 ? g[0]
          //                 : {
          //                     ...g.reduce((a, b) => (+a.id > +b.id ? a : b)),
          //                     qty: normalize(g.reduce((s, d) => s + +d.qty, 0)),
          //                     commission: normalize(
          //                       g.reduce((s, d) => s + +d.commission, 0),
          //                     ),
          //                     realizedPnl: normalize(
          //                       g.reduce((s, d) => s + +d.realizedPnl, 0),
          //                     ),
          //                     price: normalize(
          //                       g.reduce((s, d) => s + +d.price * +d.qty, 0) /
          //                         g.reduce((s, d) => s + +d.qty, 0),
          //                     ),
          //                   },
          //             );
          //           });
          //           console.log("positions: ", positions);

          //           const gts = Date.now();

          //           console.log(
          //             "Финальная версия сделок пользователей: ",
          //             positions.map((p) => {
          //               const o = p[0];
          //               const c = p.at(-1);
          //               const ot = p.filter((t) => t.side === o.side);
          //               const ct = p.filter((t) => t.side === c.side);
          //               let ov = 0;
          //               let oc = 0;
          //               let oq = 0;
          //               ot.forEach((o) => {
          //                 ov += +o.price * +o.qty;
          //                 oc += +o.commission;
          //                 oq += +o.qty;
          //               });
          //               let cv = 0;
          //               let cp = 0;
          //               let cc = 0;
          //               let cq = 0;
          //               ct.forEach((c) => {
          //                 cv += +c.price * +c.qty;
          //                 cp += +c.realizedPnl;
          //                 cc += +c.commission;
          //                 cq += +c.qty;
          //               });

          //               return {
          //                 mfe: +o.price,
          //                 pnl: normalize(cp),
          //                 vol: normalize(ov),
          //                 qty: normalize(oq),
          //                 long: o.side === "BUY",
          //                 volume: normalize(ov + cv),
          //                 symbol: o.symbol,
          //                 turnover: normalize(oq + cq),
          //                 exit_time: c.time,
          //                 entry_time: o.time,
          //                 commission: normalize(oc + cc),
          //                 exit_price: normalize(cv / cq),
          //                 entry_price: normalize(ov / oq),
          //                 deposit: o.time >= gts - 2592000000 * 3 ? -oc : null,
          //               };
          //             }),
          //           );
          //         }

          //         if (json.length === 1000) {
          //           const promises = [];

          //           const gts = Date.now();

          //           for (
          //             let start = json.at(-1).time;
          //             start < gts;
          //             start += 86400000 * 7
          //           ) {
          //             const end = Math.min(start + 86400000 * 7, gts);

          //             const params = `startTime=${start}&endTime=${end}&limit=1000&timestamp=${Date.now()}`;

          //             promises.push(
          //               fetch(
          //                 "https://fapi.binance.com/fapi/v1/userTrades?" +
          //                   params +
          //                   "&signature=" +
          //                   sha256.hmac(keySecret, params),
          //                 {
          //                   headers: {
          //                     "X-MBX-APIKEY": keyPublic,
          //                   },
          //                 },
          //               )
          //                 .then((res) => res.json())
          //                 .then(async (json) => {
          //                   trades.push(...json);

          //                   if (json.length === 1000) {
          //                     await recursiveFetchTrades(json.at(-1).time, end);
          //                   }
          //                 }),
          //             );
          //           }

          //           Promise.all(promises).then(() => {
          //             obrabotka(trades);
          //           });
          //         } else {
          //           obrabotka(trades);
          //         }
          //       });
          //     break;
          //   }
          // }
        });
      });
  });
}

function onDelete() {
  user.value.keys.splice(
    user.value.keys.findIndex((key) => key.id === sid),
    1,
  );
  fetch(config.public.backend + "/interface/keys?" + `id=${sid}`, {
    method: "DELETE",
    credentials: "include",
  });
}
</script>

<template>
  <div :class="['card', $style.card]">
    <div :class="$style.header">
      <p class="secondary overline">ВАШИ API-КЛЮЧИ</p>
      <button
        :class="['button-root', 'contained', $style.open]"
        @click="od = true"
      >
        <Icon name="line-md:plus" class="start-icon" :size="20" />
        Новый ключ
      </button>
      <Dialog v-model:visible="od" modal>
        <template #container="{ closeCallback }">
          <form @submit="onSubmit">
            <h6>Новый API-ключ</h6>
            <div
              v-for="exchange in EXCHANGES"
              :class="[
                'card',
                $style['dialog-item'],
                { [$style.selected]: select === exchange.name },
              ]"
              @click="onSelect(exchange.name)"
            >
              <div :class="$style.row">
                <div :class="$style.name">
                  <IconButton type="button">
                    <RadioButton
                      name="exchange"
                      v-model="select"
                      :value="exchange.name"
                    />
                  </IconButton>
                  {{ exchange.name }}
                </div>
                <component :is="exchange.logo" />
              </div>
              <div :class="$style.stack" v-if="select === exchange.name">
                <div class="text-field">
                  <input
                    id="title-key"
                    name="title-key"
                    class="text-input"
                    required
                    :maxlength="100"
                  />
                  <label for="title-key" class="float-label">
                    Название ключа
                  </label>
                </div>
                <div class="text-field">
                  <input
                    id="public-key"
                    name="public-key"
                    required
                    autocomplete="on"
                    :class="['text-input', { 'invalid-input': errors.public }]"
                  />
                  <label for="public-key" class="float-label">
                    Публичный ключ
                  </label>
                </div>
                <span v-if="errors.public" class="invalid-text">
                  {{ errors.public }}
                </span>
                <div class="text-field">
                  <input
                    id="secret-key"
                    name="secret-key"
                    required
                    autocomplete="on"
                    :class="['text-input', { 'invalid-input': errors.secret }]"
                  />
                  <label for="secret-key" class="float-label">
                    Секретный ключ
                  </label>
                </div>
                <span v-if="errors.secret" class="invalid-text">
                  {{ errors.secret }}
                </span>
                <div :class="$style.markets">
                  <div
                    v-for="market in exchange.markets"
                    :class="$style.market"
                  >
                    <Checkbox
                      v-model="markets"
                      :inputId="market"
                      :value="market"
                    />
                    <label :for="market" :class="[$style.label, 'body2']">
                      {{ MARKETS[market] }}
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div :class="$style.actions">
              <button
                type="button"
                :class="['button-root', 'outlined']"
                @click="closeCallback()"
              >
                Отмена
              </button>
              <LoadingButton
                :disabled="markets.length === 0"
                :loading="loading"
              >
                Добавить
              </LoadingButton>
            </div>
          </form>
        </template>
      </Dialog>
    </div>
    <div v-if="user.keys?.length > 0" :class="$style.grid">
      <div :class="['card', $style['view-item']]" v-for="key in user.keys">
        <IconButton :class="$style.action" @click="onPopover($event, key.id)">
          <Icon name="solar:menu-dots-bold-duotone" :size="20" />
        </IconButton>
        <component
          :is="EXCHANGES.find((exc) => exc.markets.includes(key.eid)).logo"
        />
        {{ key.title }}
        <p>{{ key.public.slice(0, 8) }}...</p>
        <p class="secondary">{{ MARKETS[key.eid] }}</p>
      </div>
      <Popover ref="op">
        <template #container>
          <button :class="['button-root', 'menuitem', $style.edit]">
            <Icon name="solar:pen-bold" class="start-icon" :size="20" />
            Изменить
          </button>
          <div class="divider" />
          <button :class="['button-root', $style.delete]" @click="onDelete">
            <Icon
              name="solar:trash-bin-trash-bold"
              class="start-icon"
              :size="20"
            />
            Удалить
          </button>
        </template>
      </Popover>
    </div>
    <p v-else class="secondary caption">Нет данных</p>
  </div>
</template>

<style module>
.card {
  position: relative;
  max-width: 860px;
  margin-bottom: 24px;
}

.header {
  display: flex;
  margin-bottom: 40px;
  justify-content: space-between;
}

.open {
  display: flex;
  align-items: center;
}

.grid {
  gap: 24px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}

.view-item {
  gap: 12px;
  border: 1px solid var(--background-neutral);
  display: flex;
  position: relative;
  flex-direction: column;
  background-color: var(--background-modern);
}

.action {
  right: 20px;
  position: absolute;
  transform: rotate(90deg);
}

/* view popover */
.edit {
  margin-bottom: 6px;
}

.delete {
  width: 100%;
  color: #ff5630;
  display: flex;
  margin-top: 6px;
  align-items: center;
}

.delete:hover {
  background-color: #ff563014;
}

/*  */

.dialog-item {
  cursor: pointer;
  border: 1px solid #919eab14;
  margin-top: 16px;
  background-color: var(--background-modern);
  /* background-color: #28323d; */

  --p-parent-background: var(--background-modern);
  /* --p-parent-background: #28323d; */
}

.selected {
  cursor: default;
}

.row {
  display: flex;
  align-items: center;
}

.name {
  display: flex;
  align-items: center;
  margin-right: auto;
}

.stack {
  width: 340px;
  margin-top: 40px;
}

.stack > div {
  margin-top: 16px;
}

.stack input {
  --p-inputtext-padding-y: 12px;
}

.warning {
  --p-inputtext-focus-ring-color: #ffab00;
  --p-inputtext-focus-border-color: #ffab00;
  --p-inputtext-hover-border-color: #ffab00;
  --p-inputtext-hover-border-color: #ffab00;
}

.warning-label {
  --p-float-label-focus-color: #ffab00;
}

.secondary {
  --p-inputtext-focus-ring-color: #8e33ff;
  --p-inputtext-focus-border-color: #8e33ff;
  --p-inputtext-hover-border-color: #8e33ff;
  --p-inputtext-hover-border-color: #8e33ff;
}

.secondary-label {
  --p-float-label-focus-color: #8e33ff;
}

.info {
  --p-inputtext-focus-ring-color: #00b8d9;
  --p-inputtext-focus-border-color: #00b8d9;
  --p-inputtext-hover-border-color: #00b8d9;
  --p-inputtext-hover-border-color: #00b8d9;
}

.info-label {
  --p-float-label-focus-color: #00b8d9;
}

.markets {
  margin-top: 24px !important;
}

.market {
  /* gap: 8px; */
  display: flex;
  align-items: center;
  /* margin-top: 4px; */
}

.label {
  cursor: pointer;
}

.actions {
  gap: 12px;
  display: flex;
  margin-top: 24px;
  border-top: dashed 1px #919eab33;
  padding-top: 24px;
  justify-content: end;
}
</style>
