SELECT e.name, e.dept_id, e.salary
FROM employees e
WHERE e.salary = (
  SELECT MAX(salary) FROM employees WHERE dept_id = e.dept_id
)
ORDER BY e.dept_id, e.name;
