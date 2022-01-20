import {MigrationInterface, QueryRunner, Table} from "typeorm";

export class CreateUsersTable1642714431408 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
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
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('users');
    }

}
