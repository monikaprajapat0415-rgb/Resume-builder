DELETE FROM contacts
WHERE id NOT IN (
  SELECT MIN(id) FROM contacts GROUP BY email
);

SELECT id, name, email FROM contacts ORDER BY id;
