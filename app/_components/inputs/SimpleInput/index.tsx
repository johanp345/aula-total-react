"use client"
import React, { ChangeEventHandler, InputHTMLAttributes } from "react";

export interface SimpleInputProps extends InputHTMLAttributes<HTMLInputElement>{
  label?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  error?: boolean;
  textError?: string;
} 

const SimpleInput = ({
  label = "",
  type = "text",
  placeholder = "",
  onChange = () => {},
  error = false,
  textError = "",
  value = "",
  id = "",
  disabled=false,
  ...others
}: SimpleInputProps ) => {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm text-gray-500 dark:text-gray-300"
      >
        {label}
      </label>

      <input
        onChange={onChange}
        placeholder={placeholder}
        {...others}
        type={type}
        defaultValue={value}
        disabled={disabled}
        className={`block ${disabled ?"bg-gray-100 cursor-not-allowed":""} mt-2 w-full placeholder-gray-400/70 dark:placeholder-gray-500 rounded-lg border border-gray-200 px-5 py-2.5 text-gray-700 focus:border-blue-400 focus:outline-none focus:ring ${
          !error
            ? "focus:ring-blue-300 focus:ring-opacity-40 dark:border-gray-600"
            : "focus:border-red-400 focus:ring-red-300"
        } dark:bg-gray-900 dark:text-gray-300 dark:focus:border-blue-300`}
      />
      {error ? <p className="mt-3 text-xs text-red-400">{textError}</p> : null}
    </div>
  );
};

export default SimpleInput;
