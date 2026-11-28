SELECT name, salary,
       MAX(salary) OVER (PARTITION BY dept_id) - salary AS gap_to_top
FROM employees
WHERE dept_id = 2
ORDER BY salary DESC, name;
