SELECT COUNT(*) AS not_120k
FROM employees
WHERE salary <> 120000 OR salary IS NULL;
