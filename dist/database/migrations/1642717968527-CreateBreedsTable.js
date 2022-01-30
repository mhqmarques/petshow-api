"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateBreedsTable1642717968527 = void 0;
const typeorm_1 = require("typeorm");
class CreateBreedsTable1642717968527 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: "breeds",
            columns: [
                {
                    name: "id",
                    type: "int",
                    isPrimary: true
                },
                {
                    name: "name",
                    type: 'varchar(255)',
                    isUnique: true
                },
                {
                    name: "description",
                    type: "varchar(255)",
                },
            ]
        }));
    }
    async down(queryRunner) {
        await queryRunner.dropTable('breeds');
    }
}
exports.CreateBreedsTable1642717968527 = CreateBreedsTable1642717968527;
