"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUUID = void 0;
const createUUID = () => {
    const pattern = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx';
    return pattern.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
};
exports.createUUID = createUUID;
//# sourceMappingURL=createUUID.js.map