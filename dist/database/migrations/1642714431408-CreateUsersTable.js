"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUsersTable1642714431408 = void 0;
const typeorm_1 = require("typeorm");
class CreateUsersTable1642714431408 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: "users",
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
                    name: "email",
                    type: "varchar(255)",
                    isUnique: true
                },
                {
                    name: "password",
                    type: "varchar(255)",
                }
            ]
        }));
    }
    async down(queryRunner) {
        await queryRunner.dropTable('users');
    }
}
exports.CreateUsersTable1642714431408 = CreateUsersTable1642714431408;
