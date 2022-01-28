"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePetTable1642718406044 = void 0;
const typeorm_1 = require("typeorm");
class CreatePetTable1642718406044 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: "pets",
            columns: [
                {
                    name: "id",
                    type: "int",
                    isPrimary: true
                },
                {
                    name: "name",
                    type: "varchar(100)",
                },
                {
                    name: "genre",
                    type: "char(3)",
                },
                {
                    name: "description",
                    type: "varchar(255)",
                },
                {
                    name: "user_id",
                    type: "int",
                },
                {
                    name: "breed_id",
                    type: "int",
                },
            ],
            foreignKeys: [
                {
                    name: "fk_pet_user",
                    columnNames: ["user_id"],
                    referencedTableName: "users",
                    referencedColumnNames: ["id"]
                },
                {
                    name: "fk_pet_breed",
                    columnNames: ["breed_id"],
                    referencedTableName: "breeds",
                    referencedColumnNames: ["id"]
                },
            ]
        }));
    }
    async down(queryRunner) {
        await queryRunner.dropTable('pets');
    }
}
exports.CreatePetTable1642718406044 = CreatePetTable1642718406044;
