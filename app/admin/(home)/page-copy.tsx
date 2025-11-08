"use client";
import CardImageLeft from "@/app/_components/cards/CardImageLeft";
import CardSimple from "@/app/_components/cards/CardSimple";
import ProgressBasic from "@/app/_components/progress";
import StudentTable from "@/app/_components/tables/Students";
import { useAppSelector } from "@/app/_store/hooks";
import { useSession } from "next-auth/react";
import React from "react";

const Home = () => {
  // const { data: session } = useSession();
  const user = useAppSelector((state) => state.user);
  return (
    <section className="at-content-admin">
      <div className="top-cards grid grid-cols-1 gap-5 md:grid-cols-3">
        <CardImageLeft image="https://images.unsplash.com/photo-1494726161322-5360d4d0eeae?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=334&q=80">
          <div className="data-card-home">
            <h2 className="data-card-home-title at-sub-titles text-gray-500 mb-5">
              Estudiantes
            </h2>
            <div className="w-full mb-3">
              <ProgressBasic title="Solventes" percent={70} />
            </div>
            <div className="w-full mb-3">
              <ProgressBasic title="No Solventes" color="red" percent={30} />
            </div>
          </div>
        </CardImageLeft>

        <CardImageLeft image="https://images.unsplash.com/photo-1494726161322-5360d4d0eeae?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=334&q=80">
          <div className="data-card-home">
            <h2 className="data-card-home-title at-sub-titles text-gray-500 mb-5">
              Profesores
            </h2>
            <div className="w-full mb-3">
              <ProgressBasic title="Activos" percent={70} color="green" />
            </div>
            <div className="w-full mb-3">
              <ProgressBasic title="Inactivos" percent={30} color="yellow" />
            </div>
          </div>
        </CardImageLeft>

        <CardImageLeft image="https://images.unsplash.com/photo-1494726161322-5360d4d0eeae?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=334&q=80">
          <div className="data-card-home">
            <h2 className="data-card-home-title at-sub-titles text-red-500 mb-5">
              Importante!!
            </h2>
          </div>
        </CardImageLeft>
      </div>
      <div className="at-list-studend mt-10 w-full">
        <CardSimple classCard="p-5">
          <StudentTable />
        </CardSimple>
      </div>
    </section>
  );
};

export default Home;
