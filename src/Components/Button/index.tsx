import { ReactNode } from "react";
import styles from "./style.module.css";
import Loading from "../Icons/Loading";
import clsx from "clsx";

type PatternProps = {
  children?: ReactNode;
  onClick?: () => void;
  loading: boolean;
};

const Button = ({ children, loading, onClick }: PatternProps) => {
  return (
    <button
      disabled={loading}
      className={clsx(styles.container, loading && styles.loading)}
      onClick={() => onClick}
    >
      {loading ? <Loading /> : ""}
      {children}
    </button>
  );
};

export default Button;
