export default function (n) {
  const s = "" + n;
  const i = s.indexOf(".");
  if (i === -1) return formatInt(s);

  if (Number.isFinite(n)) {
    return n.toPrecision(2);
  }

  const pre = s.slice(0, i);
  const num = +pre;

  if (num >= 1000 || num <= -1000) return formatInt(pre);

  const frac = s.slice(i + 1);
  if (num !== 0) {
    const a = frac[0],
      b = frac[1];
    if (a === "0" && b === "0") return pre;
    return pre + "," + a + (b || "");
  }

  let j = 0;
  while (frac[j] === "0") j++;
  const end = frac[j + 1] && frac[j + 1] !== "0" ? j + 2 : j + 1;
  return pre + "," + frac.slice(0, end);
}

function formatInt(s) {
  const neg = s[0] === "-";
  const digits = neg ? s.slice(1) : s;
  let out = "";
  let len = digits.length;
  let i = len % 3;
  if (i) out = digits.slice(0, i);
  for (; i < len; i += 3) {
    if (out) out += " ";
    out += digits.slice(i, i + 3);
  }
  return neg ? "-" + out : out;
}
