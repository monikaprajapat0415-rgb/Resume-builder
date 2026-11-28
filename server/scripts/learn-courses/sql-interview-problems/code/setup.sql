CREATE TABLE departments (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);
CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  dept_id INTEGER,
  manager_id INTEGER,
  salary INTEGER,
  hired DATE,
  FOREIGN KEY (dept_id) REFERENCES departments(id),
  FOREIGN KEY (manager_id) REFERENCES employees(id)
);
CREATE TABLE sales (
  id INTEGER PRIMARY KEY,
  employee_id INTEGER NOT NULL,
  sale_date DATE NOT NULL,
  amount INTEGER NOT NULL,
  FOREIGN KEY (employee_id) REFERENCES employees(id)
);
CREATE TABLE logins (
  user_id INTEGER NOT NULL,
  login_date DATE NOT NULL
);
CREATE TABLE contacts (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL
);

INSERT INTO departments (id, name) VALUES
 (1, 'Engineering'), (2, 'Sales'), (3, 'HR'), (4, 'Finance'), (5, 'Legal');

INSERT INTO employees (id, name, dept_id, manager_id, salary, hired) VALUES
 (1, 'Meera Joshi', 1, NULL, 150000, '2019-03-04'),
 (2, 'Arjun Rao', 1, 1, 120000, '2020-06-15'),
 (3, 'Sara Khan', 1, 1, 120000, '2021-01-10'),
 (4, 'Liam Brown', 1, 2, 95000, '2022-08-01'),
 (5, 'Nia Okoye', 1, 2, 130000, '2022-11-21'),
 (6, 'Omar Ali', 2, 1, 110000, '2020-02-20'),
 (7, 'Priya Nair', 2, 6, 70000, '2021-09-09'),
 (8, 'Tom Hill', 2, 6, 70000, '2022-03-14'),
 (9, 'Zoe Park', 2, 6, 65000, '2023-05-02'),
 (10, 'Ravi Menon', 3, 1, 90000, '2019-11-11'),
 (11, 'Ella Stone', 3, 10, 55000, '2023-01-23'),
 (12, 'Dev Patel', 4, 1, 100000, '2020-10-05'),
 (13, 'Chloe Wu', 4, 12, 72000, '2022-12-12'),
 (14, 'Jack Reed', 4, 12, NULL, '2024-02-01');

INSERT INTO sales (id, employee_id, sale_date, amount) VALUES
 (1, 6, '2024-01-05', 1200), (2, 7, '2024-01-18', 800), (3, 8, '2024-01-25', 500),
 (4, 6, '2024-02-02', 1500), (5, 7, '2024-02-14', 900), (6, 8, '2024-02-20', 700), (7, 6, '2024-02-27', 400),
 (8, 7, '2024-03-03', 1100), (9, 8, '2024-03-12', 600), (10, 6, '2024-03-19', 2000), (11, 7, '2024-03-28', 300),
 (12, 6, '2024-04-04', 1800), (13, 8, '2024-04-15', 1000), (14, 7, '2024-04-22', 500);

INSERT INTO logins (user_id, login_date) VALUES
 (1, '2024-03-01'), (1, '2024-03-02'), (1, '2024-03-03'), (1, '2024-03-05'),
 (1, '2024-03-06'), (1, '2024-03-07'), (1, '2024-03-08'), (1, '2024-03-10'),
 (2, '2024-03-01'), (2, '2024-03-02'), (2, '2024-03-04'), (3, '2024-03-05');

INSERT INTO contacts (id, name, email) VALUES
 (1, 'Asha', 'asha@example.com'), (2, 'Ben', 'ben@example.com'), (3, 'Asha R', 'asha@example.com'),
 (4, 'Cara', 'cara@example.com'), (5, 'Ben B', 'ben@example.com'), (6, 'Asha R2', 'asha@example.com');
