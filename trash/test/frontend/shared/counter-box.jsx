import styles from "./counter-box.module.css";

export default function CounterBox({ children, variant, style }) {
  return (
    <span
      style={style}
      className={
        styles.box +
        " overline " +
        (variant === "info" ? styles.info : styles.default)
      }
    >
      {children}
    </span>
  );
}
