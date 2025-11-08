import { useEffect, useState } from "react";
import BasicButton from "../buttons/BasicButton";
import SelectCustom, { Option } from "../inputs/Select";
import SimpleInput from "../inputs/SimpleInput";

const anios: Array<Option> = [
  { value: "1", label: "Primer Grado" },
  { value: "2", label: "Segundo Grado" },
  { value: "3", label: "Tercer Grado" },
  { value: "4", label: "Cuarto Grado" },
  { value: "5", label: "Quinto Grado" },
  { value: "6", label: "Sexto Grado" },
  { value: "7", label: "Primer Año" },
  { value: "8", label: "Segundo Año" },
  { value: "9", label: "Tercer Año" },
  { value: "10", label: "Cuarto Año" },
  { value: "11", label: "Quinto Año" },
  { value: "12", label: "Sexto Año" },
  { value: "13", label: "Séptimo Año" },
];
const sections: Array<Option> = [
  { value: "a", label: "A" },
  { value: "b", label: "B" },
  { value: "c", label: "C" },
  { value: "d", label: "D" },
  { value: "e", label: "E" },
  { value: "f", label: "F" },
  { value: "g", label: "G" },
  { value: "h", label: "H" },
  { value: "i", label: "I" },
  { value: "j", label: "J" },
  { value: "k", label: "K" },
  { value: "l", label: "L" },
  { value: "m", label: "M" },
  { value: "n", label: "N" },
  { value: "o", label: "O" },
  { value: "p", label: "P" },
  { value: "q", label: "Q" },
  { value: "r", label: "R" },
];

const ModalCourse = () => {
  const [subjects, setSubjects] = useState<Array<Option>>([]);
  useEffect(() => {
    setTimeout(() => {
      setSubjects([
        {
          value: "1",
          label: "Matemáticas",
        },
        {
          value: "2",
          label: "castellano",
        },
        {
          value: "3",
          label: "Matemáticas",
        },
        {
          value: "4",
          label: "castellano",
        },
        {
          value: "5",
          label: "Matemáticas",
        },
        {
          value: "6",
          label: "castellano",
        },
        {
          value: "7",
          label: "Matemáticas",
        },
        {
          value: "8",
          label: "castellano",
        },
      ]);
    }, 3000);
  }, []);
  // const loadOptions = async (inputValue: string) => {
  //   try {
  //     // const response = await fetch(
  //     //   `https://api.example.com/users?search=${inputValue}`
  //     // );
  //     // const data = await response.json();

  //     // return data.map((user: any) => ({
  //     //   value: user.id,
  //     //   label: user.name,
  //     // }));
  //     // setTimeout(() => {
  //       return [
  //         {
  //           value: "1",
  //           label: "Matemáticas",
  //         },
  //       ];
  //     // }, 1000);
  //   } catch (error) {
  //     console.error("Error loading options:", error);
  //     return [];
  //   }
  // };
  return (
    <div className="form-school-periods-wrap text-left">
      <form action="" className="grid grid-cols-11 gap-6 items-center">
        <div className="col-span-11">
          <h2 className="text-2xl font-medium text-gray-800 dark:text-white">
            Curso
          </h2>
        </div>
        <div className="wrap-input col-span-4">
          <SelectCustom options={anios} label="Año" />
        </div>
        <div className="wrap-input col-span-3">
          <SelectCustom options={sections} label="Sección" />
        </div>
        <div className="wrap-input col-span-4">
          <SimpleInput
            label="Mención"
            name="mencion"
            id="mencion"
            value={"Única"}
          />
        </div>
        <div className="col-span-11 mb-4">
          <hr />
          <h2 className="text-lg font-medium text-gray-500 dark:text-white mt-6">
            Materias
          </h2>
        </div>
        <div className="wrap-input col-span-11">
          <SelectCustom
            options={subjects}
            label="Selecciona las materias del curso"
            isMulti={true}
          />
        </div>
        <div className="col-span-11 mt-10">
          <BasicButton label="Crear Curso" color="primary" />
        </div>
      </form>
    </div>
  );
};

export default ModalCourse;
