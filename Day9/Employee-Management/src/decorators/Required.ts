/**
 * Property decorator.
 * Replaces the property with a getter/setter pair on the prototype.
 * The setter rejects undefined, null, NaN and empty (or blank) strings.
 */
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export function Required(target: object, propertyKey: string): void {
  // One value store per decorated property; keyed by instance.
  const values = new WeakMap<object, unknown>();

  Object.defineProperty(target, propertyKey, {
    get(this: object): unknown {
      return values.get(this);
    },
    set(this: object, value: unknown): void {
      const isEmptyString = typeof value === "string" && value.trim() === "";
      const isInvalidNumber = typeof value === "number" && Number.isNaN(value);

      if (value === undefined || value === null || isEmptyString || isInvalidNumber) {
        const message = `Validation failed: '${propertyKey}' is required`;
        console.log(`[Required] ${message}`);
        throw new ValidationError(message);
      }

      values.set(this, value);
    },
    enumerable: true,
    configurable: true,
  });
}
