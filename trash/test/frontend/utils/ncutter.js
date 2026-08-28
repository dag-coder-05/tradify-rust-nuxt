export default function ncutter(num) {
  if (Number.isFinite(num) && num !== 0) {
    const numStr = num.toString();
    const factor = Math.pow(
      10,
      numStr.match(new RegExp(`^-?${numStr.split(".")[0]}\\.(0*)([1-9])`))[1]
        .length + 2
    );
    return Math.round(num * factor) / factor;
  } else return 0;
}
