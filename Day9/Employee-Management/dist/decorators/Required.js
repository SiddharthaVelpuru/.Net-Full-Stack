"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidationError = void 0;
exports.Required = Required;
/**
 * Property decorator.
 * Replaces the property with a getter/setter pair on the prototype.
 * The setter rejects undefined, null, NaN and empty (or blank) strings.
 */
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}
exports.ValidationError = ValidationError;
function Required(target, propertyKey) {
    // One value store per decorated property; keyed by instance.
    const values = new WeakMap();
    Object.defineProperty(target, propertyKey, {
        get() {
            return values.get(this);
        },
        set(value) {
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
