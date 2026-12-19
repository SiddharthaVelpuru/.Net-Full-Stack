"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
/**
 * Method decorator.
 * Wraps the original method so every call is logged before and after it runs.
 */
function LogMethod(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`[LogMethod] Method name : ${propertyKey}`);
        console.log(`[LogMethod] Executing ${propertyKey}() with arguments: ${JSON.stringify(args)}`);
        const result = originalMethod.apply(this, args);
        console.log(`[LogMethod] ${propertyKey}() finished, returned: ${JSON.stringify(result)}`);
        return result;
    };
    return descriptor;
}
