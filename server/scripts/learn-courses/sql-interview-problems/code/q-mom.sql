WITH m AS (
  SELECT strftime('%Y-%m', sale_date) AS month,
         SUM(amount) AS total
  FROM sales
  GROUP BY month
)
SELECT month, total,
       LAG(total) OVER (ORDER BY month) AS previous,
       total - LAG(total) OVER (ORDER BY month) AS change,
       ROUND(100.0 * (total - LAG(total) OVER (ORDER BY month))
             / NULLIF(LAG(total) OVER (ORDER BY month), 0), 1) AS pct_change
FROM m
ORDER BY month;
