SELECT employee_id, sale_date, amount,
       SUM(amount) OVER (
         PARTITION BY employee_id ORDER BY sale_date
       ) AS running_total
FROM sales
WHERE employee_id IN (6, 7)
ORDER BY employee_id, sale_date;
