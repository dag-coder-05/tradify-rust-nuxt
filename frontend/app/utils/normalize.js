export default function (num) {
  if (typeof num === "number") {
    return +num.toFixed(8);
  } else if (typeof num === "string") {
    return +num;
  } else {
    return null;
  }
}
