import type { Course } from "./types";

export const databases: Course = {
  slug: "databases",
  title: "Docker and MySQL",
  summary: "Run a classroom database in Docker, record loans and answer questions about who still has a book.",
  overview: `## Who borrowed the last copy?

Two classmates share a name. A spreadsheet says “Sam borrowed Algorithms.” Can you tell which Sam should return it?

Build a small lending desk using **Docker Compose** and **MySQL 8.4**. Start with a browser experiment, then use SQL to distinguish readers, record loans and rehearse a return.

- Install Docker Desktop with Linux containers or Docker Engine with Compose v2. Start Docker before opening a terminal.
- Work through the lessons in order in one fresh folder named \`library-lab\`. Use only the invented records in this lab.
- Run shell commands in that folder and SQL at the \`mysql>\` prompt. Keep the same database throughout.

**Final check** — Explain why a reader with no loans still appears in your report and show that cancelling a return leaves the original loan open.`,
  units: [
    {
      title: "Your first Docker environment",
      summary: "Trace a browser request and bring up a database that remembers its data.",
      lessons: [
        {
          title: "Run an image and follow a port",
          summary: "See what Docker starts when you ask for a web server.",
          body: `## How does a browser reach a container?

Imagine your team needs the same web server on three different laptops. Docker can start a copy from an **image**, a packaged filesystem with instructions for starting a program. A **container** is one instance of that image with its own processes and writable layer.

Open a terminal in your lab folder. Check that Docker reports both a client and a server, then start a temporary web server.

\`\`\`sh
docker version
docker compose version
docker run --rm -d --name library-demo -p 127.0.0.1:8088:80 nginx:alpine
docker ps
\`\`\`

- **nginx:alpine** selects the Nginx image with the Alpine tag. Docker downloads it if missing.
- **-d** lets the server keep running while you type more commands.
- **-p** forwards requests from port 8088 on your computer to port 80 in the container. Binding to 127.0.0.1 keeps this demo on your machine.
- **--rm** removes this temporary container when it stops. Docker keeps the image.

> [!TIP] Read the port mapping from left to right. Your browser uses 8088. The server inside still listens on 80.

## Practice

Visit \`http://127.0.0.1:8088/\` and look for the Nginx welcome page. Then run these commands.

\`\`\`sh
docker logs library-demo
docker stop library-demo
docker image ls nginx
\`\`\`

**Expected result** — The log includes a request for \`GET /\`. A fresh request fails after the stop, but the image is still listed. If 8088 was busy, choose another unused host port in both the command and URL.`,
        },
        {
          title: "Start MySQL with Docker Compose",
          summary: "Give the database a network name, a limited account and a place to store rows.",
          body: `## Describe the service once

A **database server** is a program that accepts queries and manages stored data. A **database** groups related tables on that server. One MySQL server can host many databases.

Create \`compose.yaml\` in your fresh lab folder. Copy the spacing exactly. The public example passwords below are for this isolated exercise only. Never reuse them on a shared server.

\`\`\`yaml
services:
  db:
    image: mysql:8.4
    environment:
      MYSQL_ROOT_PASSWORD: classroom-root-only
      MYSQL_DATABASE: library
      MYSQL_USER: reader
      MYSQL_PASSWORD: library-practice
    volumes:
      - books:/var/lib/mysql
volumes:
  books:
\`\`\`

- **db** is the service name. Other services in this Compose project can reach it at \`db:3306\`. No database port is published to the host.
- **reader** is a practice account with permission to change the library database. The name alone does not make it read-only.
- **books** is a named volume. MySQL writes its data files into this storage outside the container’s writable layer.

> [!TIP] The MySQL image creates the account and database on the first start with empty storage. Changing the YAML later does not change an existing account password.

## Practice

\`\`\`sh
docker compose config --quiet
docker compose up -d db
docker compose ps
docker compose logs --tail 20 db
\`\`\`

**Expected result** — The configuration check succeeds silently. Look for a running service and a final “ready for connections” message on port 3306. Initialization may take a minute. If the service exits, inspect the logs before changing the file.

Read more about [Compose networking](https://docs.docker.com/compose/how-tos/networking/).`,
        },
        {
          title: "Connect a client and diagnose failures",
          summary: "Separate a stopped service, a wrong address and a rejected login.",
          body: `## Who is talking to MySQL?

The **client** sends SQL statements. The **server** executes them and returns rows or an error. Use the MySQL client included in the running container so you need no separate installation.

\`\`\`sh
docker compose exec db mysql -u reader -p library
\`\`\`

Enter \`library-practice\` when prompted. The terminal hides what you type. At \`mysql>\`, run this query.

\`\`\`sql
SELECT DATABASE(), CURRENT_USER(), 6 * 7 AS answer;
\`\`\`

**Expected result** — You should see \`library\`, an account beginning with \`reader\` and the number \`42\`. The semicolon tells the client the statement is complete.

- **Service is not running** — Check \`docker compose ps -a\` and the logs, then start the service.
- **Access denied** — The server answered. Check the account, password and whether the volume already held another setup.
- **Connection refused** — Verify readiness, address and port before changing a password.

> [!TIP] In a separate Node container, localhost points back to Node. Use the database service name on the shared Compose network. Keep database credentials on the server, outside browser code.

## Practice

Type \`exit\` to leave the client. Try a second client in a temporary container on the same network.

\`\`\`sh
docker compose run --rm --no-deps db mysql -h db -u reader -p library
\`\`\`

Run the same query. You should get the same answer over the network. Exit the temporary client and reconnect with the first command for the SQL exercises.`,
        },
      ],
    },
    {
      title: "Model a lending desk",
      summary: "Turn a paper log into tables and ask precise questions with SQL.",
      lessons: [
        {
          title: "Give each reader an identity",
          summary: "Create a table, insert three people and distinguish classmates with the same name.",
          body: `## Which Sam borrowed the book?

A **table** stores records of one kind. Each row represents one reader. Each column describes a property shared by readers. Names can repeat, so give each person a stable number.

Run this setup once in the empty library database.

\`\`\`sql
CREATE TABLE readers (
  id INT PRIMARY KEY,
  name VARCHAR(80) NOT NULL
) ENGINE=InnoDB;

INSERT INTO readers (id, name)
VALUES (1, 'Sam'), (2, 'Jo'), (3, 'Sam');

SELECT id, name FROM readers
WHERE name = 'Sam' ORDER BY id;
\`\`\`

- **INT** holds whole numbers. A primary key identifies exactly one row and rejects duplicate IDs.
- **VARCHAR(80)** stores up to 80 characters. Single quotes mark text values.
- **NOT NULL** requires a value. An empty string would still count as a value.

> [!TIP] Before changing a record, run a SELECT with the same WHERE condition. If two rows appear when you intended one, narrow the condition first.

## Practice

The query returns Sam twice, with IDs 1 and 3. Predict the result if you filter by \`id = 3\` instead.

Test storage persistence. Leave the SQL client with \`exit\`, then run the following from the lab folder.

\`\`\`sh
docker compose down
docker compose up -d db
docker compose logs --tail 10 db
\`\`\`

Once ready, reconnect using \`docker compose exec db mysql -u reader -p library\`. Run only the SELECT again. **Both Sams should remain** because the replacement container reuses the named volume. Keep the volume for the remaining lessons.`,
        },
        {
          title: "Record a loan and find open returns",
          summary: "Connect each checkout to a valid reader and distinguish missing dates.",
          body: `## What changes each time someone borrows a book?

A reader can borrow many times. Repeating their name on every loan invites spelling errors. Store their ID instead. Here the title is just a label. A real lending desk could also track individual copies in a separate table.

\`\`\`sql
CREATE TABLE loans (
  id INT PRIMARY KEY,
  reader_id INT NOT NULL,
  title VARCHAR(100) NOT NULL,
  returned_on DATE NULL,
  FOREIGN KEY (reader_id) REFERENCES readers(id)
) ENGINE=InnoDB;

INSERT INTO loans (id, reader_id, title, returned_on)
VALUES (10, 1, 'Algorithms', NULL),
       (11, 1, 'Poetry', '2026-01-04'),
       (12, 2, 'Drawing', NULL);

SELECT id, title FROM loans
WHERE returned_on IS NULL ORDER BY id;
\`\`\`

- **Foreign key** — MySQL checks that each reader ID exists in the readers table. A loan for reader 99 would fail.
- **NULL** means a value is absent. Our desk uses it to mean the return has yet to be recorded.

> [!TIP] Write IS NULL to test for a missing date. A comparison with = NULL evaluates to unknown and will not select the open loans.

## Practice

Add \`AND reader_id = 1\` immediately before \`ORDER BY\`. **Expected result** — The original query shows Algorithms and Drawing. The narrower query keeps only Algorithms. Poetry belongs to reader 1 but already has a return date.`,
        },
        {
          title: "Count loans without losing readers",
          summary: "Use a left join to keep even the classmate who borrowed nothing.",
          body: `## Should a zero appear in the report?

The teacher wants every reader and their number of open loans. Start with readers and attach matching open loans. A **left join** keeps a reader even when the right side has no match.

\`\`\`sql
SELECT r.id, r.name, COUNT(l.id) AS open_loans
FROM readers AS r
LEFT JOIN loans AS l
  ON l.reader_id = r.id AND l.returned_on IS NULL
GROUP BY r.id, r.name
ORDER BY r.id;
\`\`\`

- **Aliases** shorten table names. The dot in \`r.id\` means the ID from readers.
- **ON** decides which loan rows match each reader. A returned book never enters the count.
- **GROUP BY** gathers matching rows for each person. Grouping by name alone would combine both Sams.

> [!TIP] COUNT(l.id) skips the missing loan ID for a reader with no match. COUNT(*) would count the placeholder row and incorrectly report one.

## Practice

Predict the three counts before running the report. **Expected result** — Sam 1 has one open loan, Jo has one and Sam 3 has zero. Replace \`LEFT JOIN\` with \`INNER JOIN\` and run the query again. Sam 3 disappears because an inner join requires a match.

Which version would you use to send reminders only to people who still have books? The inner join works here because the join condition already excludes returned loans.`,
        },
      ],
    },
    {
      title: "Change and inspect data safely",
      summary: "Rehearse a return, examine a query plan and design a database call for Express.",
      lessons: [
        {
          title: "Rehearse a return with a transaction",
          summary: "Observe a change, cancel it and confirm the original record survives.",
          body: `## What if the librarian scans the wrong book?

A **transaction** groups changes into one decision. InnoDB lets you inspect your own pending changes before deciding whether to keep them. Run these statements one at a time in the same client.

\`\`\`sql
START TRANSACTION;
UPDATE loans SET returned_on = '2026-01-07'
WHERE id = 10 AND returned_on IS NULL;
SELECT ROW_COUNT() AS changed;
SELECT returned_on FROM loans WHERE id = 10;
ROLLBACK;
SELECT returned_on FROM loans WHERE id = 10;
\`\`\`

- **UPDATE** changes existing rows. The condition protects an earlier return date against a second scan.
- **ROLLBACK** cancels this pending change. **COMMIT** would make it permanent.
- **ROW_COUNT()** reports the preceding statement’s affected rows. Read it immediately after the update.

> [!TIP] Outside a transaction, MySQL normally commits each successful statement automatically. Starting a transaction afterward cannot undo it. Some commands such as CREATE TABLE also cause implicit commits.

## Practice

You should see one changed row, then the date, then \`NULL\`. Repeat the rehearsal for loan 11. **Expected result** — Zero rows change because Poetry already has a return date. The original date stays visible throughout.

See the [MySQL transaction guide](https://dev.mysql.com/doc/refman/8.4/en/commit.html).`,
        },
        {
          title: "Read a query plan before adding an index",
          summary: "Compare how MySQL looks up open loans for a particular reader.",
          body: `## What happens when the loan log grows?

An **index** is an extra structure that helps the database locate rows by selected columns. Imagine a sorted list of reader numbers, with dates sorted within each reader. The desk can look up one reader and then narrow the search to missing dates.

\`\`\`sql
SHOW INDEX FROM loans;
EXPLAIN SELECT title FROM loans
WHERE reader_id = 1 AND returned_on IS NULL;

CREATE INDEX by_reader_return ON loans (reader_id, returned_on);

SHOW INDEX FROM loans;
EXPLAIN SELECT title FROM loans
WHERE reader_id = 1 AND returned_on IS NULL;
\`\`\`

- **possible_keys** lists candidate indexes. MySQL may already have created an index for the foreign key.
- **key** shows the index selected for this plan. A missing key can mean scanning a tiny table is cheaper.
- **rows** estimates work. It is not the actual number of matching books.

> [!TIP] Create the index once. Every additional index takes storage and adds work when indexed values change. Three rows cannot demonstrate a meaningful speed improvement.

## Practice

Find \`by_reader_return\` in the second index listing. **Expected result** — Two entries describe one index with reader ID first and date second. Run the SELECT without EXPLAIN. Algorithms remains the only result. The index changes how MySQL can find it, while the question stays the same.`,
        },
        {
          title: "Pass a reader ID from Express to MySQL",
          summary: "Trace a request from a route parameter to a safe query and a JSON response.",
          body: `## What does the browser need to know?

Suppose a React page requests \`/readers/1/loans\`. Express receives the ID as text. The server should validate it and pass the resulting number separately from the SQL. Try the idea at the MySQL prompt first.

\`\`\`sql
PREPARE open_books FROM
  'SELECT title FROM loans WHERE reader_id = ? AND returned_on IS NULL';
SET @reader = 1;
EXECUTE open_books USING @reader;
SET @reader = 3;
EXECUTE open_books USING @reader;
DEALLOCATE PREPARE open_books;
\`\`\`

- **Placeholder** — The question mark reserves a position for a value. The SQL structure stays fixed.
- **Session variable** — \`@reader\` stores a value for this client connection.
- **Result** — Reader 1 gets Algorithms. Reader 3 gets zero rows.

> [!TIP] A valid reader number does not prove permission. For real records, check the signed-in user’s access before querying.

## Practice

Compare the SQL experiment with this excerpt for an Express 5 app using a configured \`mysql2/promise\` pool and fictional data. This belongs in the server code, outside the MySQL prompt.

\`\`\`js
app.get('/readers/:id/loans', async (req, res) => {
  const raw = req.params.id;
  if (!/^[1-9][0-9]{0,9}$/.test(raw) || Number(raw) > 2147483647) {
    return res.status(400).json({ error: 'Invalid reader ID' });
  }
  const [rows] = await pool.execute(
    'SELECT title FROM loans WHERE reader_id = ? AND returned_on IS NULL',
    [Number(raw)]
  );
  res.json(rows);
});
\`\`\`

The pattern accepts a positive whole number with at most ten digits. The second check caps it at the largest signed MySQL INT. **Predict** what happens for \`abc\`, \`3\` and \`1\`. The first stops before SQL with HTTP 400. The second returns an empty array. The third returns one object with the title Algorithms.

When finished, exit the client and run \`docker compose stop db\` in your lab folder. Resume later with \`docker compose start db\`.`,
        },
      ],
    },
  ],
};
