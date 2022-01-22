import {MigrationInterface, QueryRunner, Table} from "typeorm";

export class CreateBreedsTable1642717968527 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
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
            })
        );        
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('breeds');
    }

}
