"use client";
import DatePicker from "react-datepicker";
import StatCard from "@/app/_components/cards/StatCard";
import CoursesTable from "@/app/_components/tables/CoursesSimple";
import { HiOutlineAcademicCap, HiOutlineUser } from "react-icons/hi2";
import { registerLocale, setDefaultLocale } from "react-datepicker";
import { es } from "date-fns/locale/es";
registerLocale("es", es);
setDefaultLocale("es");
import "react-datepicker/dist/react-datepicker.css";
import CardSimple from "@/app/_components/cards/CardSimple";
const stats = [
  {
    title: "Estudiantes Solventes",
    percentage: 70,
    status: "good",
    Icon: <HiOutlineUser className="text-2xl text-gray-700" />,
  },
  {
    title: "Estudiantes No Solventes",
    percentage: 30,
    status: "critical",
    Icon: <HiOutlineUser className="text-2xl text-red-500" />,
  },
  {
    title: "Profesores Activos",
    percentage: 70,
    status: "good",
    Icon: <HiOutlineAcademicCap className="text-2xl text-gray-700" />,
  },
  {
    title: "Profesores Inactivos",
    percentage: 30,
    status: "warning",
    Icon: <HiOutlineAcademicCap className="text-2xl text-red-500" />,
  },
];

const DashboardPage = () => {
  return (
    <section className="min-h-screen at-content-admin space-y-10">
      {/* Estadísticas principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {stats.map((stat: any, index) => (
            <StatCard
              key={index}
              title={stat.title}
              percentage={stat.percentage}
              status={stat.status}
              Icon={stat.Icon}
            />
          ))}
        </div>

        {/* Tarjeta Importante */}
        <div className="bg-white border border-amber-500 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-amber-500">Importante!</h3>
          <div className="mt-4">
            <p className="text-3xl font-bold text-blue-900">435</p>
            <p className="text-blue-700 mt-1">Estudiantes activos</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2">
          {/* Tabla de personal */}
          <CoursesTable />
        </div>
        <div className="col-span-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-x-3 mb-4">
              <h2 className="text-lg font-medium text-gray-800 dark:text-white">
                Fechas importantes
              </h2>

              <span className="px-3 py-1 text-xs text-red-600 bg-red-100 rounded-full dark:bg-gray-800 dark:text-red-400">
                12 eventos
              </span>
            </div>
            <div className="filters"></div>
          </div>
          <CardSimple>
            <DatePicker
              selected={null}
              inline
              calendarClassName="full-width-calendar"
            />
          </CardSimple>
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
