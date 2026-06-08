CREATE DATABASE portfolio_db;

USE portfolio_db;

CREATE TABLE projects(
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100),
    description TEXT
);

INSERT INTO projects(title,description)
VALUES
(
'Library Management System',
'Developed using Java, HTML, CSS and JavaScript'
),

(
'Personal Portfolio Website',
'Full Stack Portfolio using Node.js and MySQL'
),

(
'Student Management System',
'CRUD Application using Java and MySQL'
);
