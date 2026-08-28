export default function (num) {
  return {
    one: "день",
    few: "дня",
    many: "дней",
    other: "дня",
  }[new Intl.PluralRules("ru", { type: "cardinal" }).select(num)];
}
