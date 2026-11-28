SELECT employee_id, SUM(amount) AS total
FROM sales
GROUP BY employee_id
HAVING SUM(amount) > (
  SELECT AVG(t) FROM (
    SELECT SUM(amount) AS t FROM sales GROUP BY employee_id
  )
)
ORDER BY total DESC;
