import BasicButton from "../buttons/BasicButton";
import CalendarInput from "../inputs/CalendarInput";
import SimpleInput from "../inputs/SimpleInput";

const ModalSchoolPeriod = () => {
  return (
    <div className="form-school-periods-wrap text-left">
      <form action="" className="grid grid-cols-3 gap-6 items-center">
        <div className="col-span-3">
          <h2 className="text-2xl font-medium text-gray-800 dark:text-white">
            Periodo Escolar
          </h2>
        </div>
        <div className="wrap-input">
          <SimpleInput label="Nombre" name="name" id="name" />
        </div>
        <div className="wrap-input">
          <CalendarInput
            label="Fecha inicial"
            name="start_date"
            id="start_date"
            onChange={(v: any) => {
              console.log(v);
            }}
          />
        </div>
        <div className="wrap-input">
          <CalendarInput
            label="Fecha final"
            name="end_date"
            id="end_date"
            onChange={(v: any) => {
              console.log(v);
            }}
          />
        </div>
        <div className="col-span-3 mb-6">
          <hr />
          <h2 className="text-lg font-medium text-gray-500 dark:text-white mt-6">
            Lapsos
          </h2>
        </div>
        {/* first Lapse */}
        <div className="wrap-input">
          <p className=" text-base text-gray-500 dark:text-white">
            Primer lapso
          </p>
        </div>
        <div className="wrap-input">
          <CalendarInput
            label="Fecha inicial"
            name="start_date_lap_1"
            id="start_date_lap_1"
            onChange={(v: any) => {
              console.log(v);
            }}
          />
        </div>
        <div className="wrap-input">
          <CalendarInput
            label="Fecha final"
            name="end_date_lap_1"
            id="end_date_lap_1"
            onChange={(v: any) => {
              console.log(v);
            }}
          />
        </div>
        <div className="col-span-3 mb-0">
          <hr />
        </div>
        {/* Second Lapse */}
        <div className="wrap-input">
          <p className=" text-base text-gray-500 dark:text-white">
            Segundo lapso
          </p>
        </div>
        <div className="wrap-input">
          <CalendarInput
            label="Fecha inicial"
            name="start_date_lap_2"
            id="start_date_lap_2"
            onChange={(v: any) => {
              console.log(v);
            }}
          />
        </div>
        <div className="wrap-input">
          <CalendarInput
            label="Fecha final"
            name="end_date_lap_2"
            id="end_date_lap_2"
            onChange={(v: any) => {
              console.log(v);
            }}
          />
        </div>
        <div className="col-span-3 mb-0">
          <hr />
        </div>
        {/* Thirt Lapse */}
        <div className="wrap-input">
          <p className=" text-base text-gray-500 dark:text-white">
            Tercer lapso
          </p>
        </div>
        <div className="wrap-input">
          <CalendarInput
            label="Fecha inicial"
            name="start_date_lap_3"
            id="start_date_lap_3"
            onChange={(v: any) => {
              console.log(v);
            }}
          />
        </div>
        <div className="wrap-input">
          <CalendarInput
            label="Fecha final"
            name="end_date_lap_3"
            id="end_date_lap_3"
            onChange={(v: any) => {
              console.log(v);
            }}
          />
        </div>
        <div className="col-span-3 mt-10">
          <BasicButton label="Crear Periodo" color="primary" />
        </div>
      </form>
    </div>
  );
};

export default ModalSchoolPeriod;
