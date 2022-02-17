"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Breed = void 0;
const typeorm_1 = require("typeorm");
const Pet_1 = require("./Pet");
let Breed = class Breed {
    constructor() {
        if (!this.id) {
            this.id = Math.floor((Math.random() * Date.now()) / 100000);
        }
    }
};
__decorate([
    (0, typeorm_1.PrimaryColumn)(),
    __metadata("design:type", Number)
], Breed.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Breed.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Breed.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Pet_1.Pet, (pet) => pet.breed),
    __metadata("design:type", Array)
], Breed.prototype, "pets", void 0);
Breed = __decorate([
    (0, typeorm_1.Entity)('breeds'),
    __metadata("design:paramtypes", [])
], Breed);
exports.Breed = Breed;
