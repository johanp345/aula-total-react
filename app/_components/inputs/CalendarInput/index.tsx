"use client";
import React, { forwardRef, MouseEventHandler, useState } from "react";
import DatePicker from "react-datepicker";
import SimpleInput, { SimpleInputProps } from "../SimpleInput";
import { registerLocale, setDefaultLocale } from "react-datepicker";
import { es } from "date-fns/locale/es";
registerLocale("es", es);
setDefaultLocale("es");
import "react-datepicker/dist/react-datepicker.css";

const CalendarInput = ({
  label = "",
  type = "text",
  placeholder = "",
  onChange = () => {},
  error = false,
  textError = "",
  value = "",
  id = "",
  disabled = false,
  ...others
}: SimpleInputProps) => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const CustomInput = forwardRef(
    (
      {
        value,
        onClick,
      }: { value?: string; onClick?: MouseEventHandler<HTMLInputElement> },
      ref
    ) => (
      <SimpleInput
        label={label}
        disabled={disabled}
        value={value}
        {...others}
        onClick={onClick}
      />
    )
  );
  return (
    <DatePicker
      selected={startDate}
      onChange={(date: any) => {
        setStartDate(date);
        onChange(date);
      }}
      customInput={<CustomInput />}
      dateFormat="dd/MM/yyyy"
    />
  );
};

export default CalendarInput;
