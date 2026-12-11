import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddReservationExternalRef1790000000000 implements MigrationInterface {
  name = 'AddReservationExternalRef1790000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'ALTER TABLE `reservations` MODIFY `roomId` int NULL',
    );
    await queryRunner.query(
      'ALTER TABLE `reservations` ADD `externalRef` varchar(50) NULL',
    );
    await queryRunner.query(
      'CREATE UNIQUE INDEX `UQ_reservations_externalRef` ON `reservations` (`externalRef`)',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'DROP INDEX `UQ_reservations_externalRef` ON `reservations`',
    );
    await queryRunner.query(
      'ALTER TABLE `reservations` DROP COLUMN `externalRef`',
    );
  }
}
