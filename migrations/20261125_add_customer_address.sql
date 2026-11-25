SET @customer_address_column_exists = (
  SELECT COUNT(*)
  FROM information_schema.columns
  WHERE table_schema = DATABASE()
    AND table_name = 'customers'
    AND column_name = 'address'
);

SET @customer_address_migration = IF(
  @customer_address_column_exists = 0,
  'ALTER TABLE customers ADD COLUMN address VARCHAR(255) DEFAULT NULL AFTER email',
  'SELECT 1'
);

PREPARE customer_address_statement FROM @customer_address_migration;
EXECUTE customer_address_statement;
DEALLOCATE PREPARE customer_address_statement;
