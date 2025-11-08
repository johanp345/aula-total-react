"use client";
import { useRef, useEffect } from "react";
import { Provider } from "react-redux";
import { makeStore, AppStore } from "./_store/store";
import { useSession } from "next-auth/react";
import { initializeUser, UserState } from "./_store/features/user/userSlice";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const storeRef = useRef<AppStore>(undefined);

  // Crear la store una sola vez
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  // Sincronizar el estado de la sesión con Redux
  useEffect(() => {
    if (status !== "loading" && storeRef.current) {
      storeRef.current.dispatch(initializeUser(session?.user as UserState));
    }
  }, [session, status]); // Ejecutar cuando cambie la sesión o el estado de carga

  return <Provider store={storeRef.current}>{children}</Provider>;
}