import {
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineBuildingLibrary,
  HiOutlineCalendarDateRange,
  HiOutlineClipboardDocumentCheck,
  HiOutlineClipboardDocumentList,
  HiOutlineCreditCard,
  HiOutlineHome,
  HiOutlineSquare3Stack3D,
  HiOutlineUser,
} from "react-icons/hi2";
import Link from "next/link";

const LeftMenu = () => {
  return (
    <aside className="flex flex-col w-64 min-w-64 h-screen px-5 py-8 overflow-y-auto bg-white border-r rtl:border-r-0 rtl:border-l dark:bg-gray-900 dark:border-gray-700">
      <a href="#">
        <img
          className="w-auto h-7"
          src="https://merakiui.com/images/logo.svg"
          alt=""
        />
      </a>

      <div className="flex flex-col justify-between flex-1 mt-6">
        <nav className="-mx-3 space-y-6 ">
          <div className="space-y-3 ">
            <label className="px-3 text-sm text-gray-500 uppercase dark:text-gray-400">
              Atajos Rápidos
            </label>

            <Link
              className="flex items-center px-3 py-2  transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
              href="/admin/"
            >
              <HiOutlineHome className="text-2xl text-blue-700" />

              <span className="mx-2 text-sm font-medium">Inicio</span>
            </Link>
          </div>

          <div className="space-y-3 ">
            <label className="px-3 text-sm text-gray-500 uppercase dark:text-gray-400">
              Institución
            </label>

            <a
              className="flex items-center px-3 py-2  transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
              href="/admin/institution"
            >
              <HiOutlineBuildingLibrary className="text-2xl text-blue-700" />

              <span className="mx-2 text-sm font-medium">
                Datos de Institución
              </span>
            </a>

            <a
              className="flex items-center px-3 py-2  transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
              href="/admin/school-periods"
            >
              <HiOutlineCalendarDateRange className="text-2xl text-blue-700" />

              <span className="mx-2 text-sm font-medium">Periodo Escolar</span>
            </a>

            <a
              className="flex items-center px-3 py-2  transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
              href="/admin/courses"
            >
              <HiOutlineSquare3Stack3D className="text-2xl text-blue-700" />
              <span className="mx-2 text-sm font-medium">Cursos</span>
            </a>

            <a
              className="flex items-center px-3 py-2  transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
              href="/admin/courses"
            >
              <HiOutlineBookOpen className="text-2xl text-blue-700" />
              <span className="mx-2 text-sm font-medium">Materias</span>
            </a>
            <a
              className="flex items-center px-3 py-2  transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
              href="/admin/teachers"
            >
              <HiOutlineAcademicCap className="text-2xl text-blue-700" />
              <span className="mx-2 text-sm font-medium">Profesores</span>
            </a>
          </div>

          <div className="space-y-3 ">
            <label className="px-3 text-sm text-gray-500 uppercase dark:text-gray-400">
              Académico
            </label>

            <a
              className="flex items-center px-3 py-2  transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
              href="/admin/students"
            >
              <HiOutlineUser className="text-2xl text-blue-700" />
              <span className="mx-2 text-sm font-medium">Estudiantes</span>
            </a>

            <a
              className="flex items-center px-3 py-2  transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
              href="/admin/attendance"
            >
              <HiOutlineClipboardDocumentList className="text-2xl text-blue-700" />
              <span className="mx-2 text-sm font-medium">Asistencias</span>
            </a>
            <a
              className="flex items-center px-3 py-2  transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
              href="/admin/assessment"
            >
              <HiOutlineClipboardDocumentCheck className="text-2xl text-blue-700" />
              <span className="mx-2 text-sm font-medium">Evaluaciones</span>
            </a>
          </div>
          <div className="space-y-3 ">
            <label className="px-3 text-sm text-gray-500 uppercase dark:text-gray-400">
              Administrativo
            </label>

            <a
              className="flex items-center px-3 py-2  transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
              href="/admin/students"
            >
              <HiOutlineCreditCard className="text-2xl text-blue-700" />
              <span className="mx-2 text-sm font-medium">Estatus de pagos</span>
            </a>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default LeftMenu;
