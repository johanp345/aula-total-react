import React from "react";
import Notify from "./Notify";
import UserMenu from "./UserMenu";

const HeaderAdmin = () => {
  return (
    <section
      id="at-header-admin"
      className="bg-white flex w-full h-16 items-center px-5 dark:border-gray-700 border-b absolute top-0 left-0 right-0 z-10"
    >
      <div className="flex w-full  justify-between container mx-auto">
        <div className="at-search-header flex items-center">
            <p className="at-sub-titles mr-2">U.E.P La Pastora</p>
            <span> | </span>
            <p className="at-sub-titles ml-2">2024-2025</p>
        </div>
        <div className="at-options-header flex items-center">
          {/* Notifications*/}
          <Notify />
          {/* Notifications*/}

          {/* Menu user
            options and logout */}
          <UserMenu />
          {/* Menu user
            options and logout */}
        </div>
      </div>
    </section>
  );
};

export default HeaderAdmin;
