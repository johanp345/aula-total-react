import React from "react";

const CardSimple = ({
  children,
  classCard = "",
}: {
  children: React.ReactNode;
  classCard?: string;
}) => {
  return (
    <div
      className={`w-full bg-white rounded-lg shadow-md dark:bg-gray-800 ${classCard}`}
    >
      {children}
    </div>
  );
};

export default CardSimple;
