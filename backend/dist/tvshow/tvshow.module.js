"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TvshowModule = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const tvshow_service_1 = require("./tvshow.service");
const tvshow_controller_1 = require("./tvshow.controller");
const config_1 = require("@nestjs/config");
let TvshowModule = class TvshowModule {
};
exports.TvshowModule = TvshowModule;
exports.TvshowModule = TvshowModule = __decorate([
    (0, common_1.Module)({
        imports: [
            axios_1.HttpModule.registerAsync({
                useFactory: (configService) => ({
                    timeout: 5000,
                    maxRedirects: 5,
                    baseURL: configService.get('TVSHOWS_BASE_URL'),
                }),
                inject: [config_1.ConfigService],
            }),
        ],
        controllers: [tvshow_controller_1.TvshowController],
        providers: [tvshow_service_1.TvshowService],
    })
], TvshowModule);
//# sourceMappingURL=tvshow.module.js.map