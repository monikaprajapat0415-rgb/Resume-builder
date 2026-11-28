SELECT name
FROM employees
WHERE id NOT IN (
  SELECT manager_id FROM employees WHERE manager_id IS NOT NULL
)
ORDER BY name;
