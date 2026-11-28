CREATE INDEX idx_sales_employee ON sales (employee_id);

EXPLAIN QUERY PLAN
SELECT * FROM sales WHERE employee_id = 6;
