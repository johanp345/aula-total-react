"use client";
import React, { useEffect } from "react";
import HeaderAdmin from "../_components/headers/HeaderAdmin";
import LeftMenu from "../_components/LeftMenu";

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  useEffect(() => {}, []);
  return (
    <main id="at-layout-admin" className="flex bg-[#f3f4f6]">
      <LeftMenu/>
      <div className="content flex w-full h-screen overflow-auto relative">
        <HeaderAdmin />
        <section className="px-5 w-full pt-20 pb-5 overflow-y-auto">
          <div className="container mx-auto">{children}</div>
        </section>
      </div>
    </main>
  );
};

export default RootLayout;
