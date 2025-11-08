import { SignJWT, jwtVerify, importJWK } from 'jose';

// Función para generar un token JWT
export async function generarToken(userInfo:any) {
  const encoder = new TextEncoder();
  const secret = await importJWK({ 
    kty: 'oct', 
    k: process.env.JWT_SECRET, // ¡Secreto en variable de entorno!
    alg: 'HS256' 
  });

  const token = await new SignJWT(userInfo )
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1h from now')
    .sign(secret);

  return token;
}

// Función para verificar un token JWT
export async function verificarToken(token:string) {
  try {
    const secret = await importJWK({ 
      kty: 'oct', 
      k: process.env.JWT_SECRET, // ¡Secreto en variable de entorno!
      alg: 'HS256' 
    });
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch (error) {
    console.error("Error al verificar token:", error);
    return null;
  }
}
