export function logAspect(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = async function (...args: any[]) {
    console.log(`[LOG] Método: ${propertyKey}`);
    console.log(`[LOG] Argumentos:`, args);

    const result = await originalMethod.apply(this, args);

    console.log(`[LOG] Resultado:`, result);

    return result;
  };
}

export function manejoExcepciones(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = async function (...args: any[]) {
    try {
      return await originalMethod.apply(this, args);
    } catch (error: any) {
      console.error(`[ERROR] en ${propertyKey}:`, error.message);
      return `Se capturó una excepción: ${error.message}`;
    }
  };

  return descriptor; 
}
