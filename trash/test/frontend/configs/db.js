import Dexie from "dexie";

export const db = new Dexie("tradify");
db.version(2).stores({
  orders: "++i, [t+s], k, t, l, s, q, p, c, r",
});
