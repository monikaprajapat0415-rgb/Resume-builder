SELECT employee_id,
       SUM(CASE WHEN strftime('%m', sale_date) = '01' THEN amount ELSE 0 END) AS jan,
       SUM(CASE WHEN strftime('%m', sale_date) = '02' THEN amount ELSE 0 END) AS feb,
       SUM(CASE WHEN strftime('%m', sale_date) = '03' THEN amount ELSE 0 END) AS mar,
       SUM(CASE WHEN strftime('%m', sale_date) = '04' THEN amount ELSE 0 END) AS apr,
       SUM(amount) AS total
FROM sales
GROUP BY employee_id
ORDER BY employee_id;
