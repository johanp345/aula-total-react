"use client"
import BasicButton from "@/app/_components/buttons/BasicButton";
import CardSimple from "@/app/_components/cards/CardSimple";
import SimpleInput from "@/app/_components/inputs/SimpleInput";

const Institution = () => {
  return (
    <section className="at-content-admin" id="page-institution">
      <CardSimple>
        <div className="p-6">
          <div className="grid grid-cols-4 gap-6">
            <div className="grid col-span-2">
              <SimpleInput
                label="Nombre de la Institución"
                name="name"
                id="name"
                disabled
              />
            </div>
            <div className="grid col-span-1">
              <SimpleInput label="RIF." name="rif" id="rif" disabled />
            </div>
            <div className="grid col-span-1">
              <SimpleInput
                label="Código DEA"
                name="dea_code"
                id="dea_code"
                disabled
              />
            </div>

            <div className="grid col-span-1">
              <SimpleInput
                label="Código Estadístico"
                name="statistical_code"
                id="statistical_code"
                disabled
              />
            </div>
            <div className="grid col-span-1">
              <SimpleInput label="Número telefónico" name="phone" id="phone" />
            </div>

            <div className="grid col-span-1">
              <SimpleInput label="Correo Electrónico" name="email" id="email" />
            </div>
            <div className="grid col-span-1">
              <SimpleInput label="Ciudad" name="city" id="city" />
            </div>

            <div className="grid col-span-2">
              <SimpleInput label="Dirección web" name="web_url" id="web_url" />
            </div>
            <div className="grid col-span-1">
              <SimpleInput label="Instagram" name="instagram" id="instagram" />
            </div>

            <div className="grid col-span-1">
              <SimpleInput label="Facebook" name="facebook" id="facebook" />
            </div>
            <div className="grid col-span-3">
              <SimpleInput label="Dirección" name="address" id="address" />
            </div>
            <div className="grid col-span-1 gap-6 grid-cols-2">
              <div className="grid col-span-1">
                <SimpleInput label="Latitud" name="lat" id="lat" />
              </div>
              <div className="grid col-span-1">
                <SimpleInput label="Longitud" name="long" id="long" />
              </div>
            </div>
            <div className="grid col-span-2 col-start-3 mt-10">
              <BasicButton label="Actualizar" color="success" />
            </div>
          </div>
        </div>
      </CardSimple>
    </section>
  );
};

export default Institution;
