"use client";
import Link from "next/link";
import { ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  color?: "primary" | "secondary" | "success" | "warning" | "error";
  colorText?: string;
  height?: string;
  width?: string;
  typeWrap?: "button" | "link";
  linkProps?: any | undefined;
  styleContent?: any | undefined;
}
const COLOR = {
  primary: "#1d4ed8",
  secondary: "#3cbff0",
  success: "#14b8a6",
  warning: "#fbbf24",
  error: "#dc2626",
};
const OutlineButton = ({
  label,
  color = "primary",
  height = "50px",
  width = "100%",
  typeWrap = "button",
  linkProps = undefined,
  styleContent = undefined,
  onClick = () => null,
  ...others
}: ButtonProps) => {
  const Content = () => (
    <span
      style={{
        fontSize: "18px",
        fontWeight: 500,
        height,
        lineHeight: height,
        color: COLOR[color],
        ...styleContent,
      }}
      className={`block  px-5`}
    >
      {label}
    </span>
  );
  return typeWrap === "button" || !linkProps ? (
    <button
      {...others}
      className={`rounded-lg overflow-hidden border min-w-fit`}
      onClick={onClick}
      style={{ width, borderColor: COLOR[color] }}
    >
      <Content />
    </button>
  ) : (
    <Link
      {...linkProps}
      style={{ borderColor: COLOR[color],...linkProps.style  }}
      className={`rounded-lg overflow-hidden border block min-w-fit`}
    >
      <Content />
    </Link>
  );
};

export default OutlineButton;
