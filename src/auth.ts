import { logAspect, manejoExcepciones } from "./aspects";

export class AuthModule {
  private isLoading = false;

  // Datos del formulario (basado en tu código real)
  private loginForm = {
    email: "",
    password: "",
  };

  private signupForm = {
    email: "",
    password: "",
    nombre: "",
    matricula: "",
    ciclo: "",
    carrera: "",
  };

  constructor(
    private signIn: (email: string, pass: string) => Promise<{ error?: any }>,
    private signUp: (
      email: string,
      pass: string,
      data: any
    ) => Promise<{ error?: any }>
  ) {}

  @logAspect
  @manejoExcepciones
  async login(email: string, password: string) {
    this.isLoading = true;
    this.loginForm = { email, password };

    const { error } = await this.signIn(email, password);

    this.isLoading = false;

    if (error) {
      return `Error al iniciar sesión: ${error.message}`;
    }

    return "Sesión iniciada correctamente";
  }

  @logAspect
  @manejoExcepciones
  async register(data: any) {
    this.isLoading = true;
    this.signupForm = { ...data };

    const { error } = await this.signUp(
      data.email,
      data.password,
      {
        nombre: data.nombre,
        matricula: data.matricula,
        ciclo: data.ciclo,
        carrera: data.carrera,
      }
    );

    this.isLoading = false;

    if (error) {
      return `Error al registrarse: ${error.message}`;
    }

    return "Registro exitoso";
  }
}
