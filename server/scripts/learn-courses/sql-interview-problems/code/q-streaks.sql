WITH g AS (
  SELECT user_id, login_date,
         date(login_date, '-' || ROW_NUMBER() OVER (
           PARTITION BY user_id ORDER BY login_date
         ) || ' days') AS grp
  FROM logins
)
SELECT user_id,
       MIN(login_date) AS streak_start,
       MAX(login_date) AS streak_end,
       COUNT(*) AS days
FROM g
GROUP BY user_id, grp
ORDER BY user_id, streak_start;
