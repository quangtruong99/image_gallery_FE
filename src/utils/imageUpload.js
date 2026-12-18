var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
export function compressImage(file_1) {
    return __awaiter(this, arguments, void 0, function (file, _a) {
        var bitmap, scale, width, height, canvas_1, ctx, blob, ext, baseName, _b;
        var _c = _a === void 0 ? {} : _a, _d = _c.maxWidth, maxWidth = _d === void 0 ? 1920 : _d, _e = _c.quality, quality = _e === void 0 ? 0.82 : _e, _f = _c.outputType, outputType = _f === void 0 ? "image/webp" : _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    if (!file.type.startsWith("image/") || file.type === "image/gif") {
                        return [2 /*return*/, file];
                    }
                    bitmap = null;
                    _g.label = 1;
                case 1:
                    _g.trys.push([1, 4, 5, 6]);
                    return [4 /*yield*/, createImageBitmap(file)];
                case 2:
                    bitmap = _g.sent();
                    scale = Math.min(1, maxWidth / bitmap.width);
                    width = Math.max(1, Math.round(bitmap.width * scale));
                    height = Math.max(1, Math.round(bitmap.height * scale));
                    canvas_1 = document.createElement("canvas");
                    canvas_1.width = width;
                    canvas_1.height = height;
                    ctx = canvas_1.getContext("2d");
                    if (!ctx)
                        return [2 /*return*/, file];
                    ctx.drawImage(bitmap, 0, 0, width, height);
                    return [4 /*yield*/, new Promise(function (resolve) {
                            return canvas_1.toBlob(resolve, outputType, quality);
                        })];
                case 3:
                    blob = _g.sent();
                    if (!blob || blob.size >= file.size)
                        return [2 /*return*/, file];
                    ext = outputType === "image/webp" ? "webp" : "jpg";
                    baseName = file.name.replace(/\.[^.]+$/, "");
                    return [2 /*return*/, new File([blob], "".concat(baseName, ".").concat(ext), { type: outputType })];
                case 4:
                    _b = _g.sent();
                    return [2 /*return*/, file];
                case 5:
                    bitmap === null || bitmap === void 0 ? void 0 : bitmap.close();
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    });
}
export function uploadWithConcurrency(items_1, worker_1) {
    return __awaiter(this, arguments, void 0, function (items, worker, concurrency) {
        function runNext() {
            return __awaiter(this, void 0, void 0, function () {
                var idx;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!(cursor < items.length)) return [3 /*break*/, 2];
                            idx = cursor++;
                            return [4 /*yield*/, worker(items[idx], idx)];
                        case 1:
                            _a.sent();
                            return [3 /*break*/, 0];
                        case 2: return [2 /*return*/];
                    }
                });
            });
        }
        var cursor;
        if (concurrency === void 0) { concurrency = 3; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    cursor = 0;
                    return [4 /*yield*/, Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, runNext))];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
