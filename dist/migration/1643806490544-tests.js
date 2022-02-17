"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Test1643806490544 = void 0;
const typeorm_1 = require("typeorm");
class Test1643806490544 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: "tests",
            columns: [
                {
                    name: "id",
                    type: "int",
                    isPrimary: true,
                    isGenerated: true,
                    generationStrategy: 'increment'
                },
                {
                    name: "name",
                    type: "varchar",
                },
                {
                    name: "created_at",
                    type: "datetime",
                    default: "now()",
                },
                {
                    name: "updated_at",
                    type: "timestamp",
                    default: "now()",
                },
                {
                    name: "deleted_at",
                    type: "datetime",
                    isNullable: true
                },
            ],
        }), true);
    }
    async down(queryRunner) {
        await queryRunner.dropTable('tests');
    }
}
exports.Test1643806490544 = Test1643806490544;
