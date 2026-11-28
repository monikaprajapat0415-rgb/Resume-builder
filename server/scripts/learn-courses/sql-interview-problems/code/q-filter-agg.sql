SELECT d.name,
       COUNT(*) AS total,
       SUM(CASE WHEN e.hired >= '2022-01-01' THEN 1 ELSE 0 END) AS hired_since_2022
FROM employees e
JOIN departments d ON d.id = e.dept_id
GROUP BY d.id
ORDER BY d.name;
