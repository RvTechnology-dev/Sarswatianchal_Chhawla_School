-- AlterTable
ALTER TABLE `media` MODIFY `type` ENUM('IMAGE', 'VIDEO', 'PDF', 'DOC', 'EXCEL', 'FILE', 'PPT', 'ZIP') NOT NULL;
