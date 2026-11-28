SELECT d.name, ROUND(AVG(e.salary)) AS avg_salary
FROM departments d
JOIN employees e ON e.dept_id = d.id
GROUP BY d.id
ORDER BY avg_salary DESC
LIMIT 1;
