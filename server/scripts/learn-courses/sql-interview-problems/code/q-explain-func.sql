CREATE INDEX idx_sales_date ON sales (sale_date);

EXPLAIN QUERY PLAN
SELECT * FROM sales
WHERE strftime('%Y-%m', sale_date) = '2024-03';
