/**
 * Method decorator.
 * Wraps the original method so every call is logged before and after it runs.
 */
export function LogMethod(
  target: object,
  propertyKey: string,
  descriptor: PropertyDescriptor
): PropertyDescriptor {
  const originalMethod = descriptor.value as (...args: unknown[]) => unknown;

  descriptor.value = function (this: unknown, ...args: unknown[]): unknown {
    console.log(`[LogMethod] Method name : ${propertyKey}`);
    console.log(`[LogMethod] Executing ${propertyKey}() with arguments: ${JSON.stringify(args)}`);

    const result = originalMethod.apply(this, args);

    console.log(`[LogMethod] ${propertyKey}() finished, returned: ${JSON.stringify(result)}`);
    return result;
  };

  return descriptor;
}
