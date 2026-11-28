SELECT e.name
FROM employees e
WHERE e.dept_id = 2
  AND NOT EXISTS (
    SELECT 1 FROM sales s WHERE s.employee_id = e.id
  );
