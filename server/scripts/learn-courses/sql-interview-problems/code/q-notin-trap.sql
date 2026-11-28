SELECT COUNT(*) AS people_who_manage_nobody
FROM employees
WHERE id NOT IN (SELECT manager_id FROM employees);
