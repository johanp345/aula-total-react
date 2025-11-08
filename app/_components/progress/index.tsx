import React from "react";

export interface ProgressBasicProps {
  percent?: number;
  color?: "blue" | "red" | "green" | "yellow";
  title: string;
}
const BG = {
  blue: "bg-blue-400",
  red: "bg-red-400",
  green: "bg-green-400",
  yellow: "bg-yellow-400",
};
const COLORS = {
  blue: "text-blue-500",
  red: "text-red-500",
  green: "text-green-500",
  yellow: "text-yellow-500",
};
const ProgressBasic = ({
  title = "",
  percent = 1,
  color = "blue",
}: ProgressBasicProps) => {
  return (
    <>
      <div className="flex justify-between mb-1">
        <span
          className={`text-base font-medium ${COLORS[color]} dark:text-white`}
        >
          {title}
        </span>
        <span
          className={`text-sm font-medium ${COLORS[color]} dark:text-white`}
        >
          {percent}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
        <div
          className={`${BG[color]} h-2.5 rounded-full`}
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </>
  );
};

export default ProgressBasic;
