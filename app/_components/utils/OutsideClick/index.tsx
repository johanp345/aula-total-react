import React, { useRef, useEffect } from "react";
interface OutsideClickHandlerProps {
  onOutsideClick: () => void;
  children: React.ReactNode;
}
const OutsideClickHandler = ({
  children,
  onOutsideClick,
}: OutsideClickHandlerProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Verifica si el clic fue fuera del componente
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as HTMLDivElement)
      ) {
        onOutsideClick();
      }
    };

    // Agrega el event listener al montar el componente
    document.addEventListener("mousedown", handleClickOutside);

    // Limpia el event listener al desmontar
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onOutsideClick]); // Dependencia para actualizar el listener si cambia

  return <div ref={wrapperRef}>{children}</div>;
};

export default OutsideClickHandler;
