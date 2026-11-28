CREATE INDEX idx_sales_date ON sales (sale_date);

EXPLAIN QUERY PLAN
SELECT * FROM sales
WHERE sale_date >= '2024-03-01' AND sale_date < '2024-04-01';
