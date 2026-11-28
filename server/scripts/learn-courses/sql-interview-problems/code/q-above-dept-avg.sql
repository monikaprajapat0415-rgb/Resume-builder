SELECT e.name, d.name AS dept, e.salary, ROUND(a.avg_salary) AS dept_avg
FROM employees e
JOIN departments d ON d.id = e.dept_id
JOIN (
  SELECT dept_id, AVG(salary) AS avg_salary
  FROM employees
  GROUP BY dept_id
) a ON a.dept_id = e.dept_id
WHERE e.salary > a.avg_salary
ORDER BY d.name, e.salary DESC;
