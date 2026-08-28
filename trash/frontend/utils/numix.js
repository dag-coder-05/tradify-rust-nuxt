export default function numix(num) {
  if (Number.isFinite(num) && num !== 0) {
    const anum = Math.abs(num);

    // if (anum < 0.001) return num >= 0 ? 0.0001 : -0.0001;

    if (anum < 10) {
      return Math.round(num * 1000) / 1000;
    } else if (anum < 100) {
      return Math.round(num * 100) / 100;
    } else if (anum < 1000) {
      return Math.round(num * 10) / 10;
    } else return Math.round(num);
  } else return 0;
}
