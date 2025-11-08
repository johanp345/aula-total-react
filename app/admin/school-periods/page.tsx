"use client";
import BasicButton from "@/app/_components/buttons/BasicButton";
import CardSimple from "@/app/_components/cards/CardSimple";
import ModalSchoolPeriod from "@/app/_components/modals/ModalSchoolPeriod";
import SchoolPeriodsTable from "@/app/_components/tables/SchoolPeriods";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);
const SchoolPeriods = () => {
  const router = useRouter();
  const showDetail = (id:number)=>{
    router.push(`/admin/school-periods/${id}`,{scroll:true})
  }
  const handleNew = () => {
    MySwal.fire({
      html: <ModalSchoolPeriod />,
      showConfirmButton: false,
      showCloseButton:true,
      customClass: {
        popup: "max-w-[700px] w-full",
      },
    });
  };
  return (
    <section className="at-content-admin" id="page-school-periods">
      <CardSimple classCard="p-6">
        <section className="container mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-x-3">
              <h2 className="text-lg font-medium text-gray-800 dark:text-white">
                Periodos Escolares
              </h2>

              <span className="px-3 py-1 text-xs text-green-600 bg-green-100 rounded-full dark:bg-gray-800 dark:text-green-400">
                2024-2025 Activo
              </span>
            </div>
            <div className="">
              <BasicButton
                label="Crear nuevo periodo"
                color="primary"
                height="40px"
                onClick={handleNew}
              />
            </div>
          </div>
        </section>
        <SchoolPeriodsTable showDetail={showDetail}/>
      </CardSimple>
    </section>
  );
};

export default SchoolPeriods;
