import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

import { getToken } from 'next-auth/jwt';

export default async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (!token && !req.url.includes("/login")) {
    return NextResponse.redirect(new URL("/login", req.url)); // Redirige a la página de inicio de sesión si no hay token o no es válido
  } else if (token && req.url.includes("/login")) {
    return NextResponse.redirect(new URL("/admin", req.url)); // Redirige a la página de inicio de sesión si no hay token o no es válido
  }
  return NextResponse.next(); // Permite el acceso a la ruta si el token es válido
}

export const config = {
  matcher: ["/", "/admin/:path*", "/login"], // Rutas que requieren autenticación
};
