import Select, { StylesConfig } from "react-select";
import AsyncSelect from "react-select/async";
import { useState } from "react";

export interface Option {
  value: string;
  label: string;
}


const colourStyles: StylesConfig<any> = {
  control: (styles) => ({
    ...styles,
    backgroundColor: "white",
    borderColor: "#e5e7eb",
    minHeight: "46px",
    borderRadius: ".5rem",
  }),
  input: (styles) => ({ ...styles }),
  multiValue: (styles) => ({ ...styles, borderRadius:"99999px", padding:"0rem 0.5rem", height:"40px", display:"flex", alignItems:"center"}),
  placeholder: (styles) => ({ ...styles }),
  singleValue: (styles, { data }) => ({ ...styles }),
};
export default function SelectCustom({
  options,
  label = "",
  placeholder = "",
  isClearable = false,
  isMulti = false,
  loadOptions = null,
}: {
  options: Array<Option>;
  label: string;
  placeholder?: string;
  isClearable?: boolean;
  isMulti?: boolean;
  loadOptions?: null | ((inputValue: string) => Promise<Option[]>);
}) {
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);

  return (
    <div>
      <label className="block text-sm text-gray-500 dark:text-gray-300">
        {label}
      </label>
      {loadOptions === null ? (
        <Select<Option>
          className="mt-2"
          styles={colourStyles}
          value={selectedOption}
          onChange={(option) => {
            setSelectedOption(option);
          }}
          options={options}
          isMulti={isMulti}
          isClearable={isClearable}
          isSearchable
          placeholder={placeholder}
          aria-label="Option selector"
        />
      ) : (
        <AsyncSelect
          className="mt-2"
          styles={colourStyles}
          value={selectedOption}
          isMulti={isMulti}
          onChange={(option) => {
            setSelectedOption(option);
          }}
          options={options}
          isClearable={isClearable}
          isSearchable
          placeholder={label}
          aria-label="Option selector"
          loadOptions={loadOptions}
          loadingMessage={() => "Cargando"}
          //   noOptionsMessage={({ inputValue }) =>
          //     inputValue
          //       ? `No users found for "${inputValue}"`
          //       : "Start typing to search..."
          //   }
        />
      )}
    </div>
  );
}
