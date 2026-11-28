WITH r AS (
  SELECT d.name AS dept, e.name, e.salary,
         RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS rnk
  FROM employees e
  JOIN departments d ON d.id = e.dept_id
  WHERE e.salary IS NOT NULL
)
SELECT dept, name, salary
FROM r
WHERE rnk = 1
ORDER BY dept;
