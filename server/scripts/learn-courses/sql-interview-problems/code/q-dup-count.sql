SELECT COUNT(*) AS total_rows,
       COUNT(DISTINCT email) AS unique_emails
FROM contacts;
