SELECT strftime('%Y-%m', sale_date) AS month,
       SUM(amount) AS total
FROM sales
GROUP BY month
ORDER BY total DESC
LIMIT 1;
