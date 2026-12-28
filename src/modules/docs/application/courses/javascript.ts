import type { Course } from "./types";

export const javascript: Course = {
  slug: "javascript",
  title: "Full-stack JavaScript",
  summary: "Build a class roster with React, Express and MySQL in Docker. Follow a name from the keyboard to a saved row and back.",
  overview: `## Where does a name go when you press Save?

Imagine that two students share a name. How can a teacher correct one spelling without changing the other record? Follow this question through a single project in an empty folder called **roster**.

- **React** displays rows and collects input in the browser.
- **Express** receives HTTP requests in Node.js and decides what is valid.
- **MySQL** stores each name beside a permanent number.
- **Docker Compose** runs the programs together on your computer.

Use Docker Desktop with Linux containers, a code editor and a browser. Run terminal examples from the roster folder. Keep each file as you progress. Use fictional names throughout. This local exercise has no sign-in or permissions.

> [!TIP] Start with the first lesson even if you know JavaScript. It creates the Compose file for all later commands.`,
  units: [
    {
      title: "Model a roster in JavaScript",
      summary: "Run Node in Docker and decide what one valid student record looks like.",
      lessons: [
        {
          title: "Run your first JavaScript file in Docker",
          summary: "Connect a file on your computer to a program running inside a container.",
          body: `## Who reads the file?

A browser can run JavaScript. **Node.js** can also run it from the terminal. Start Docker Desktop. In your empty roster folder, create \`compose.yaml\` with this indentation.

\`\`\`yaml
services:
  api:
    image: node:22-alpine
    working_dir: /work
    volumes:
      - .:/work
      - packages:/work/node_modules
    ports:
      - "127.0.0.1:3000:3000"
volumes:
  packages:
\`\`\`

- An **image** supplies Node and its supporting files. A container runs a command using that image.
- The **bind mount** connects the current folder (\`.\`) to \`/work\`. Save \`demo.mjs\` beside the YAML file and Node sees it there.
- The **volume** called \`packages\` keeps installed libraries in Docker. The port mapping will matter when we run a server.

\`\`\`js
const name = "  Luz  ";
console.log(name.trim());
console.log(name.length);
\`\`\`

Run this command. The first run may download the image.

\`\`\`sh
docker compose run --rm api node demo.mjs
\`\`\`

> [!TIP] The word api selects the service. Everything after it is the command to run inside that container. The temporary container exits after printing.

## Practice

Predict the length before running. Expect \`Luz\` and \`7\`. The two spaces on each side still count because \`trim()\` returned a new string. Change the last expression to \`name.trim().length\` and expect \`3\`.`,
        },
        {
          title: "Give each student an identity",
          summary: "Use objects, arrays and functions to distinguish two people with the same name.",
          body: `## Which Luz is absent?

Append this to \`demo.mjs\`. An **object** groups related values. An **array** keeps a sequence of objects.

\`\`\`js
const students = [
  { id: 7, name: "Luz" },
  { id: 9, name: "Luz" }
];

function findStudent(id) {
  return students.find(student => student.id === id);
}

console.log(findStudent(9));
console.log(findStudent("9"));
\`\`\`

- \`find\` visits records until the function after the opening parenthesis returns true. The arrow reads as “given a student, check this condition.”
- \`===\` compares both type and value. The number \`9\` and the string \`"9"\` differ.
- \`return\` sends a value back to the caller. If no record matches, \`find\` gives \`undefined\`.

> [!TIP] A position can change when you sort the list. A student ID stays with the same person. Use it for edits.

## Practice

Run \`docker compose run --rm api node demo.mjs\` again. Expect the record with ID 9 followed by \`undefined\`. Change the condition to \`student.name === "Luz"\`. Both calls now find ID 7 because the function ignores its argument and stops at the first match. Restore the ID comparison.`,
        },
        {
          title: "Write a reusable name check",
          summary: "Decide how blanks, long strings and missing inputs should behave before building the API.",
          body: `## What counts as a name?

Our roster accepts one to eighty JavaScript string length positions after trimming. A **module** is a file that can share named values with another file. Create \`names.mjs\`.

\`\`\`js
export function cleanName(value) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (text.length < 1 || text.length > 80) return null;
  return text;
}
\`\`\`

- The first **guard** exits before trying to call \`trim\` on a missing value or number.
- \`||\` means either condition is enough to reject the input.
- \`null\` is our agreed signal for invalid input. A caller can decide how to explain the problem.

Create \`names.test.mjs\`. Each assertion compares the actual result on the left with its expected value on the right.

\`\`\`js
import assert from "node:assert/strict";
import { cleanName } from "./names.mjs";

assert.equal(cleanName("  Luz Cruz "), "Luz Cruz");
assert.equal(cleanName("   "), null);
assert.equal(cleanName(7), null);
assert.equal(cleanName("a".repeat(81)), null);
console.log("Checks passed");
\`\`\`

> [!TIP] JavaScript counts UTF-16 code units. Some emoji count twice. An input length limit need not equal what a reader perceives as a character.

## Practice

Run \`docker compose run --rm api node names.test.mjs\`. Expect \`Checks passed\`. Add a test for eighty copies of \`a\`. Exactly eighty should still pass through unchanged.`,
        },
      ],
    },
    {
      title: "Connect Express to MySQL",
      summary: "Serve JSON, create a database table and read rows through an HTTP endpoint.",
      lessons: [
        {
          title: "Answer a browser request with Express",
          summary: "Install project packages inside Docker and inspect a first JSON response.",
          body: `## From a file to a server

A script prints and exits. A **server** waits for requests. Run these commands once. The first creates a package manifest. The second installs the web framework, database driver and browser tools used throughout this project.

\`\`\`sh
docker compose run --rm api npm init -y
docker compose run --rm api npm install express@5 mysql2@3 react@19 react-dom@19 vite@7
\`\`\`

Create \`server.mjs\`.

\`\`\`js
import express from "express";

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ready: true });
});

app.listen(3000, "0.0.0.0");
\`\`\`

- A **route** pairs an HTTP method such as GET with a path. The browser supplies a request (\`req\`) and Express gives you a response object (\`res\`).
- \`res.json\` turns the object into JSON text. \`express.json()\` reads incoming JSON bodies for later form submissions.

Add this line to the \`api\` service directly below \`working_dir\` at the same indentation.

\`\`\`yaml
    command: node --watch server.mjs
\`\`\`

> [!TIP] Inside Docker the server listens on all container interfaces. The Compose port mapping limits access on your computer to the loopback address.

## Practice

Run \`docker compose up -d api\`. Visit \`http://127.0.0.1:3000/api/health\`. Expect status 200 and \`{"ready":true}\`. Try \`/api/unknown\` for a 404. If a saved change does not appear, run \`docker compose restart api\`.`,
        },
        {
          title: "Store names in a MySQL table",
          summary: "Create a database service and inspect automatically assigned primary keys.",
          body: `## Keep rows after the process stops

Add this sibling of \`api\` inside \`services\`. Use only these disposable classroom values in this private local exercise. MySQL needs no host port.

\`\`\`yaml
  db:
    image: mysql:8.4
    environment:
      MYSQL_DATABASE: roster
      MYSQL_USER: learner
      MYSQL_PASSWORD: local_lab
      MYSQL_RANDOM_ROOT_PASSWORD: "yes"
    volumes:
      - records:/var/lib/mysql
\`\`\`

Add \`  records:\` directly under the existing \`  packages:\` at the end of the file. Start MySQL and open a client inside its container. Type \`local_lab\` at the password prompt.

\`\`\`sh
docker compose up -d db
docker compose exec db mysql -u learner -p roster
\`\`\`

> [!TIP] The first start creates the database and user. If the client cannot connect yet, wait a few seconds and retry the second command. These settings initialize an empty volume only.

## Create the table once

\`\`\`sql
CREATE TABLE students (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL
);
INSERT INTO students (name) VALUES ('Luz'), ('Luz');
SELECT id, name FROM students ORDER BY id;
\`\`\`

- A **primary key** uniquely identifies a row. MySQL assigns it on insertion.
- \`NOT NULL\` requires a value. An empty string is still a value, so we also need the JavaScript check.

## Practice

Expect IDs 1 and 2 on a fresh table. Type \`exit\`, run \`docker compose restart db\`, reconnect and repeat only the SELECT. Both rows should remain in the named volume.`,
        },
        {
          title: "Wait for rows with async and await",
          summary: "Use a connection pool to send saved rows to the browser.",
          body: `## How does the API find the database?

Add these lines after the existing import in \`server.mjs\`. The credentials here belong only to the isolated lab. Keep database access in the server file.

\`\`\`js
import mysql from "mysql2/promise";
import { cleanName } from "./names.mjs";

const pool = mysql.createPool({
  host: "db", user: "learner",
  password: "local_lab", database: "roster",
  connectionLimit: 4
});
\`\`\`

A **pool** manages reusable database connections. Insert this route before \`app.listen\`. Put all later routes there too.

\`\`\`js
app.get("/api/students", async (req, res) => {
  const [rows] = await pool.execute(
    "SELECT id, name FROM students ORDER BY id"
  );
  res.json(rows);
});
\`\`\`

- A **promise** represents a future result. \`await\` pauses this handler while other requests can proceed.
- The driver returns a pair containing rows and field information. \`[rows]\` takes the first element.

> [!TIP] Inside api, localhost means the API container itself. Compose resolves db to the MySQL container on their shared network.

## Practice

Visit \`http://127.0.0.1:3000/api/students\`. Expect a JSON array with both records. If health succeeds but this route fails, inspect \`docker compose logs --tail 20 api\`. A missing table points to the SQL step. A refused connection suggests MySQL is unavailable.`,
        },
      ],
    },
    {
      title: "Change records through HTTP",
      summary: "Create, update and remove fictional students with predictable responses.",
      lessons: [
        {
          title: "Create a student with POST",
          summary: "Validate a request before saving and return the assigned ID.",
          body: `## Follow one submission

Add this route to \`server.mjs\`. POST requests carry the proposed data in the request **body**.

\`\`\`js
app.post("/api/students", async (req, res) => {
  const name = cleanName(req.body?.name);
  if (name === null) {
    return res.status(422).json({ error: "Check the name" });
  }
  const [result] = await pool.execute(
    "INSERT INTO students (name) VALUES (?)", [name]
  );
  res.status(201).json({ id: result.insertId, name });
});
\`\`\`

- \`?.\` gives \`undefined\` if the body is missing. The guard then rejects it before SQL runs.
- The **placeholder** \`?\` receives a separate value. Even an apostrophe in a name stays part of that value.
- **201 Created** tells the caller that MySQL accepted the row.

> [!TIP] A student can send a request without your React form. The API must apply the same rules even when the browser skips its checks.

## Practice

Open the browser console on the API health page. Run this once.

\`\`\`js
const response = await fetch("/api/students", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "  Jo  " })
});
console.log(response.status, await response.json());
\`\`\`

Expect 201, a new ID and the trimmed name \`Jo\`. Save that ID. Try a blank name after refreshing the health page. Expect 422 and no new row.`,
        },
        {
          title: "Correct one spelling with PATCH",
          summary: "Read a path parameter and restrict an update to one primary key.",
          body: `## Which row should change?

A **path parameter** captures part of a URL as text. Add this helper and route to the server.

\`\`\`js
function studentId(text) {
  const id = Number(text);
  return Number.isInteger(id) && id > 0 &&
    id <= 4294967295 && String(id) === text ? id : null;
}

app.patch("/api/students/:id", async (req, res) => {
  const id = studentId(req.params.id);
  const name = cleanName(req.body?.name);
  if (!id || !name) return res.sendStatus(422);
  const [result] = await pool.execute(
    "UPDATE students SET name = ? WHERE id = ?", [name, id]
  );
  if (!result.affectedRows) return res.sendStatus(404);
  res.json({ id, name });
});
\`\`\`

- The helper accepts canonical positive decimal IDs within the range of our unsigned integer column.
- \`WHERE\` chooses the target. The bound values follow the placeholders in order.
- **404** means that no row matched a valid ID. **422** means the supplied input failed a check.

> [!TIP] Before an update, try a SELECT with the same WHERE condition. If you see more rows than expected, revisit the condition.

## Practice

On the health page, adapt the previous fetch example. Set the method to \`PATCH\`, use \`/api/students/2\` and send \`Luz Cruz\`. Expect status 200. Load the list again. ID 1 should still read Luz.`,
        },
        {
          title: "Delete a test record and check the result",
          summary: "Read empty success responses and handle unexpected failures.",
          body: `## What should the browser receive?

Add this final route followed by the **error handler** before \`app.listen\`. Express 5 forwards rejected promises from async handlers here.

\`\`\`js
app.delete("/api/students/:id", async (req, res) => {
  const id = studentId(req.params.id);
  if (!id) return res.sendStatus(422);
  const [result] = await pool.execute(
    "DELETE FROM students WHERE id = ?", [id]
  );
  res.status(result.affectedRows ? 204 : 404).end();
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status === 400 ? 400 : 500;
  res.status(status).json({ error: "Request failed" });
});
\`\`\`

- **204 No Content** confirms removal without a response body.
- A malformed JSON document can fail before a route runs. This example maps syntax errors to 400 and hides internal errors behind a generic 500.

> [!TIP] Calling response.json() on a 204 response fails because there is no JSON to parse. Inspect the status instead.

## Practice

On the health page use the ID you recorded for Jo in place of 3. Only remove that fictional test row.

\`\`\`js
console.log((await fetch("/api/students/3", {
  method: "DELETE"
})).status);
\`\`\`

Expect 204 once and 404 when repeated. The second request leaves the list unchanged. Confirm the two original IDs still exist.`,
        },
      ],
    },
    {
      title: "Build the React interface",
      summary: "Display live data and turn form submissions into verified changes.",
      lessons: [
        {
          title: "Run Vite alongside the API",
          summary: "Connect a browser page to the API through a development proxy.",
          body: `## Give the browser one address

Add another service beside \`db\` in \`compose.yaml\`. It shares the same files and installed packages with \`api\`.

\`\`\`yaml
  web:
    image: node:22-alpine
    working_dir: /work
    volumes:
      - .:/work
      - packages:/work/node_modules
    command: npx --no-install vite --host 0.0.0.0
    ports:
      - "127.0.0.1:5173:5173"
\`\`\`

Create \`vite.config.mjs\` beside the Compose file.

\`\`\`js
export default {
  server: { proxy: { "/api": "http://api:3000" } }
};
\`\`\`

Create \`index.html\` there too.

\`\`\`html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Class roster</title>
</head>
<body>
  <div id="root">Loading roster…</div>
  <script type="module" src="/main.jsx"></script>
</body>
</html>
\`\`\`

- **Vite** transforms JSX into JavaScript the browser can execute.
- A **proxy** forwards matching requests. The browser asks Vite for \`/api/students\` and Vite contacts Express.

> [!TIP] Docker service names work between containers. In your browser use 127.0.0.1 and the published port.

## Practice

Create \`main.jsx\` containing \`console.log("Connected")\`. Run \`docker compose up -d\`. Open \`http://127.0.0.1:5173\` and expect the loading text and console message. Visit \`/api/students\` on port 5173. Expect the same array as on port 3000.`,
        },
        {
          title: "Render a live list with React",
          summary: "Fetch the roster when the page opens and distinguish loading, failure and empty results.",
          body: `## How does JSON become a list?

Use this as the contents of \`main.jsx\`. A **component** is a function that describes what the browser should display given its current data.

\`\`\`jsx
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

async function list() {
  const res = await fetch("/api/students");
  if (!res.ok) throw new Error("Cannot load roster");
  return res.json();
}

function Roster() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    list().then(data => {
      if (active) setRows(data);
    }).catch(err => {
      if (active) setError(err.message);
    });
    return () => { active = false; };
  }, []);

  return <main>
    <h1>Class roster</h1>
    <p role="alert">{error}</p>
    {rows === null && !error && <p>Loading…</p>}
    {rows?.length === 0 && <p>No students yet.</p>}
    <ul>{rows?.map(row =>
      <li key={row.id}>{row.name}</li>
    )}</ul>
  </main>;
}

createRoot(document.getElementById("root")).render(<Roster />);
\`\`\`

- **State** holds the last result between renders. Calling \`setRows\` asks React to render again.
- The **effect** starts the request when the component mounts. Its cleanup prevents a late reply from updating a component that has left the screen.
- \`map\` turns each row into an element. The key identifies that row across changes.

> [!TIP] Fetch can resolve even when the server replies 500. Check res.ok before trusting the body.

## Practice

Open the page on port 5173. Compare the names with the Network panel response. Expect one list item per ID, including separate entries for identical names.`,
        },
        {
          title: "Save a name and prove it persisted",
          summary: "Submit a form, handle failed requests and verify a saved row after a restart.",
          body: `## Wait for confirmation

Inside \`Roster\`, immediately before its \`return <main>\`, add a state variable and a **submit handler**.

\`\`\`jsx
const [busy, setBusy] = useState(false);
async function add(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const name = new FormData(form).get("name");
  setError("");
  setBusy(true);
  try {
    const res = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    });
    if (!res.ok) {
      setError(res.status === 422 ? "Check the name" : "Save failed");
      return;
    }
    const saved = await res.json();
    setRows(previous => [...previous, saved]);
    form.reset();
  } catch {
    setError("Refresh to check the list before retrying.");
  } finally {
    setBusy(false);
  }
}
\`\`\`

Insert this JSX immediately after the heading.

\`\`\`jsx
<form onSubmit={add}>
  <label>Student name <input name="name" required maxLength={80}
    disabled={busy} /></label>
  <button disabled={busy || rows === null}>
    {busy ? "Saving…" : "Add student"}
  </button>
</form>
\`\`\`

- \`preventDefault\` keeps the browser on this page. The input's \`name\` tells FormData where to find its value.
- The spread operator copies the previous rows into a new array with the saved row at the end. **finally** enables the form again even after failure.

> [!TIP] A lost response can happen after MySQL saved a row. Check the list before retrying to avoid creating a duplicate.

## Practice

Submit spaces and expect a validation message. Submit \`Mika\` and check for 201 in Network. Run \`docker compose restart api\` and refresh after the server returns. Mika should still appear. For a challenge, add an Edit button using PATCH and replace only the row with the returned ID. Stop the lab with \`docker compose stop\` and resume with \`docker compose up -d\`.`,
        },
      ],
    },
  ],
};
