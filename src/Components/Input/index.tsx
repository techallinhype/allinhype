"use client";

import React from "react";
import styles from "./style.module.css";

type PatternProps = {
  value?: string;
  onChange?: (value: string) => void;
};

const Input = ({ value, onChange }: PatternProps) => {
  return (
    <input
      type="email"
      placeholder="Enter your email"
      className={styles.container}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
    />
  );
};

export default Input;
