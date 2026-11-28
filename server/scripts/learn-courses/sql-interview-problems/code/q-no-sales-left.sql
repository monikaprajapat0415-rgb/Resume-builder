SELECT e.name
FROM employees e
LEFT JOIN sales s ON s.employee_id = e.id
WHERE e.dept_id = 2
  AND s.id IS NULL;
