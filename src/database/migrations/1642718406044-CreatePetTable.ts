import {MigrationInterface, QueryRunner, Table} from "typeorm";

export class CreatePetTable1642718406044 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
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
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('pets');
    }

}
