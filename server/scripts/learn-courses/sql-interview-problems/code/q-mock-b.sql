WITH r AS (
  SELECT dept_id, name, salary,
         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rk
  FROM employees
  WHERE salary IS NOT NULL
)
SELECT d.name AS dept, r.name, r.salary
FROM r
JOIN departments d ON d.id = r.dept_id
WHERE r.rk = 2
ORDER BY d.name, r.name;
