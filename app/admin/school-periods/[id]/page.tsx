"use client";
import BasicButton from "@/app/_components/buttons/BasicButton";
import OutlineButton from "@/app/_components/buttons/OutlineButton";
import CardSimple from "@/app/_components/cards/CardSimple";
import React from "react";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useParams } from "next/navigation";
import ModalCourse from "@/app/_components/modals/ModalCourse";

const MySwal = withReactContent(Swal);

const SchoolPeriodDetail = () => {
  const { id } = useParams<{ id: string }>();
  const handleNew = () => {
    MySwal.fire({
      html: <ModalCourse />,
      showConfirmButton: false,
      showCloseButton: true,
      customClass: {
        popup: "max-w-[700px] w-full",
        htmlContainer:"overflow-visible"
      },
    });
  };
  return (
    <section className="at-content-admin" id="page-school-periods-details">
      <CardSimple classCard="p-6">
        <section className="container mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-x-3">
              <h2 className="font-oswald text-2xl font-medium text-blue-700 dark:text-white">
                Periodo Escolar {id}
              </h2>

              <span className="px-3 py-1 text-xs text-green-600 bg-green-100 rounded-full dark:bg-gray-800 dark:text-green-400">
                Activo
              </span>
            </div>
            <div className="">
              <OutlineButton
                label="Volver a lista de Periodos"
                typeWrap="link"
                color="error"
                height="40px"
                linkProps={{ href: "/admin/school-periods" }}
              />
            </div>
          </div>
          <div className="flex gap-6 mb-4">
            <div>
              <p>
                <b>Nombre:</b> <span>2024-2025</span>
              </p>
            </div>
            <div>
              <p>
                <b>Fecha inicio:</b> <span>01/07/2024</span>
              </p>
            </div>
            <div>
              <p>
                <b>Fecha fin:</b> <span>30/06/2025</span>
              </p>
            </div>
          </div>
          <hr />
          <div className="grid grid-cols-3 gap-6 my-4">
            <div className="col-span-3">
              <h4 className="text-lg  font-oswald font-medium text-blue-700 dark:text-white">
                Lapsos
              </h4>
            </div>
            <div>
              <h5 className="text-base font-oswald font-medium text-gray-700 dark:text-white mb-2">
                Primer Lapso
              </h5>
              <p className="text-base">
                <b>15/07/2024</b> hasta <b>15/12/2024</b>
              </p>
            </div>
            <div>
              <h5 className="text-base font-oswald font-medium text-gray-700 dark:text-white mb-2">
                Segundo Lapso
              </h5>
              <p className="text-base">
                <b>07/01/2025</b> hasta <b>15/04/2025</b>
              </p>
            </div>
            <div>
              <h5 className="text-base font-oswald font-medium text-gray-700 dark:text-white mb-2">
                Tercer Lapso
              </h5>
              <p className="text-base">
                <b>16/04/2025</b> hasta <b>14/07/2025</b>
              </p>
            </div>
          </div>
          <hr />
          <div className="grid grid-cols-3 gap-6 my-4">
            <div className="col-span-3 items-center flex justify-between">
              <h4 className="text-lg  font-oswald font-medium text-blue-700 dark:text-white">
                Cursos
              </h4>
              <div className="actions flex gap-4">
                <OutlineButton
                  label="Clonar periodo anterior"
                  width="auto"
                  color="warning"
                  styleContent={{ textWrap: "nowrap" }}
                  height="40px"
                />
                <BasicButton
                  label="Crear Curso"
                  height="40px"
                  onClick={() => handleNew()}
                />
              </div>
            </div>
          </div>
        </section>
      </CardSimple>
    </section>
  );
};

export default SchoolPeriodDetail;
