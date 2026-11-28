SELECT DISTINCT a.user_id
FROM logins a
JOIN logins b
  ON b.user_id = a.user_id
 AND b.login_date = date(a.login_date, '+1 day')
ORDER BY a.user_id;
