/**
 * Class decorator.
 * Runs once, when the decorated class is defined (not when it is instantiated).
 */
export function LogClass<T extends new (...args: any[]) => object>(
  constructor: T
): void {
  console.log(`[LogClass] Class decorated: ${constructor.name}`);
}
