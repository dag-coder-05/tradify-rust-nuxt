export default function (value) {
  if (value > 1000000000) {
    return (value / 1000000000).toFixed() + "B";
  }
  if (value > 1000000) {
    return (value / 1000000).toFixed() + "M";
  }
  if (value > 1000) {
    return (value / 1000).toFixed() + "K";
  }
  return value;
}
