SELECT COUNT(*) AS all_rows,
       COUNT(salary) AS with_salary,
       COUNT(DISTINCT dept_id) AS departments_used,
       ROUND(AVG(salary)) AS avg_ignoring_null,
       ROUND(SUM(salary) * 1.0 / COUNT(*)) AS avg_if_null_counted
FROM employees;
