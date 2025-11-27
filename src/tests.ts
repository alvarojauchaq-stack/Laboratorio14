import { AuthModule } from "./auth";

// Simulación de signIn/signUp (porque en tu proyecto vienen de Supabase)
async function fakeSignIn(email: string, password: string) {
  if (!email || !password) return { error: { message: "Faltan datos" } };
  if (email !== "admin@uni.edu.pe" || password !== "1234")
    return { error: { message: "Credenciales incorrectas" } };

  return {};
}

async function fakeSignUp(email: string, password: string, data: any) {
  if (!email || !password) return { error: { message: "Datos inválidos" } };
  return {};
}

async function runTests() {
  const auth = new AuthModule(fakeSignIn, fakeSignUp);

  console.log(await auth.login("admin@uni.edu.pe", "1234"));

  console.log(
    await auth.register({
      email: "alvaro.jaucha.q@correo.com",
      password: "1234",
      nombre: "Alvaro Jaucha",
      matricula: "123456",
      ciclo: "2025-2",
      carrera: "Ingeniería de Telecomunicaciones",
    })
  );
}

runTests();

