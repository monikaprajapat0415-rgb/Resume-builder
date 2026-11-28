WITH r AS (
  SELECT d.name AS dept, e.name, e.salary,
         DENSE_RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS rnk
  FROM employees e
  JOIN departments d ON d.id = e.dept_id
  WHERE e.salary IS NOT NULL
)
SELECT dept, name, salary, rnk
FROM r
WHERE rnk <= 2
ORDER BY dept, rnk, name;
