import { ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  color?: "primary" | "secondary" | "success" | "warning" | "error";
  colorText?: string;
  height?: string;
  width?: string;
}
const COLOR = {
  primary: "bg-blue-700",
  secondary: "bg-blue-secondary",
  success: "bg-teal-500",
  warning: "bg-amber-400",
  error: "bg-red-600",
};
const BasicButton = ({
  label,
  color = "primary",
  colorText = "white",
  height = "50px",
  width="100%",
  onClick=()=>null,
  ...others
}: ButtonProps) => {
  return (
    <button
      {...others}
      className={`${COLOR[color]} rounded-lg overflow-hidden min-w-fit`}
      onClick={onClick}
      style={{width}}
    >
      <span
        style={{
          color: colorText,
          fontSize: "18px",
          fontWeight:500,
          height,
          lineHeight: height,
        }}
        className="block hover:bg-black hover:bg-opacity-20 px-5"
      >
        {label}
      </span>
    </button>
  );
};

export default BasicButton;
