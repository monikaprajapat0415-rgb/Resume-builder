SELECT sale_date, amount,
       ROUND(AVG(amount) OVER (
         ORDER BY sale_date, id
         ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
       )) AS avg_last_3
FROM sales
ORDER BY sale_date, id;
