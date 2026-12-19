"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
/**
 * Class decorator.
 * Runs once, when the decorated class is defined (not when it is instantiated).
 */
function LogClass(constructor) {
    console.log(`[LogClass] Class decorated: ${constructor.name}`);
}
