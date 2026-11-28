WITH g AS (
  SELECT user_id, login_date,
         date(login_date, '-' || ROW_NUMBER() OVER (
           PARTITION BY user_id ORDER BY login_date
         ) || ' days') AS grp
  FROM logins
),
streaks AS (
  SELECT user_id, COUNT(*) AS days
  FROM g
  GROUP BY user_id, grp
)
SELECT user_id, MAX(days) AS longest_streak
FROM streaks
GROUP BY user_id
ORDER BY user_id;
