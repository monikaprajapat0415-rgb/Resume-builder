SELECT m.name, COUNT(*) AS direct_reports
FROM employees e
JOIN employees m ON m.id = e.manager_id
GROUP BY m.id
HAVING COUNT(*) >= 3
ORDER BY direct_reports DESC;
