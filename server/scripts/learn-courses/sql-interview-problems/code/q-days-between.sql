SELECT sale_date, amount,
       CAST(julianday(sale_date)
            - julianday(LAG(sale_date) OVER (ORDER BY sale_date)) AS INTEGER) AS days_since_previous
FROM sales
WHERE employee_id = 6
ORDER BY sale_date;
