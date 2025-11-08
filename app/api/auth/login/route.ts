import { generarToken } from "@/app/_utils/auth";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
export async function POST(req: NextRequest, res: NextResponse) {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
  }
  const { email, password } = await req.json();

  try {
    //   // 1. Busca el usuario en la base de datos
    //   const user = await db.user.findUnique({ where: { email } });

    //   // 2. Verifica si el usuario existe y la contraseña es correcta
    //   if (!user || !bcrypt.compareSync(password, user.password)) {
    //     return res.status(401).json({ message: 'Credenciales inválidas' });
    //   }

    // 3. Genera el token JWT
    const token = await generarToken({ userId: 1, email });

    // 4. Envía el token en una cookie HTTP-only
    const response = NextResponse.json({ message: "ok", token });
    response.cookies.set('token', token, {
      path: '/',
      httpOnly: true,
      secure: true,
      maxAge: 3600*24, // 1 día
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Error interno del servidor" }, { status: 500 });
  }
}
