SELECT SUM(CASE WHEN salary >= 100000 THEN 1 ELSE 0 END) AS paid_100k_or_more,
       SUM(CASE WHEN salary <  100000 THEN 1 ELSE 0 END) AS paid_less,
       COUNT(*) - COUNT(salary) AS unknown
FROM employees;
