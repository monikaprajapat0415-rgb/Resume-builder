SELECT name, salary,
       CASE
         WHEN salary IS NULL THEN 'unknown'
         WHEN salary >= 120000 THEN 'senior band'
         WHEN salary >= 80000  THEN 'mid band'
         ELSE 'entry band'
       END AS band
FROM employees
ORDER BY salary IS NULL, salary DESC, name;
