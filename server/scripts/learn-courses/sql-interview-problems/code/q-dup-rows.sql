WITH numbered AS (
  SELECT id, name, email,
         ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn
  FROM contacts
)
SELECT id, name, email, rn
FROM numbered
ORDER BY email, rn;
