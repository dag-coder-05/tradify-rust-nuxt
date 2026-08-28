import styles from "./chip.module.css";

export default function Counter({ children, variant, style }) {
  return (
    <div
      style={style}
      className={
        styles.box +
        " " +
        "overline" +
        " " +
        (variant === "info" ? styles.info : styles.default)
      }
    >
      {children}
    </div>
  );
}
