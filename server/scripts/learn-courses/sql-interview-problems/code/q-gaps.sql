WITH x AS (
  SELECT login_date AS last_seen,
         LEAD(login_date) OVER (ORDER BY login_date) AS next_login
  FROM logins
  WHERE user_id = 1
)
SELECT last_seen, next_login,
       CAST(julianday(next_login) - julianday(last_seen) AS INTEGER) - 1 AS days_missed
FROM x
WHERE julianday(next_login) - julianday(last_seen) > 1;
