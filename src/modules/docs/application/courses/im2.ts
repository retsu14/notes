import type { Course } from "./types";
import { im2Walkthroughs } from "./im2-walkthroughs";

export const im2: Course = {
  slug: "im2",
  title: "Information Management 2",
  summary: "Year 3 · Semester 1. Connect a Laravel API to Next.js, containerize the stack and defend a VPS deployment.",
  units: [
    {
      title: "Design a Laravel API",
      summary: "Specify a student resource, shape its JSON and test access rules.",
      lessons: [
        {
          title: "A contract for student records",
          summary: "Choose a method, address and response before writing an endpoint.",
          body: "## What does the client need?\n\nA student directory needs a collection, an individual student and a way to submit changes. Give each student a stable identifier. Separate the resource address from the operation. GET reads, POST creates under a collection, PATCH changes selected fields and DELETE requests removal.\n\n```text\nGET    /api/v1/students?section=A     200\nPOST   /api/v1/students               201\nGET    /api/v1/students/7             200\nPATCH  /api/v1/students/7             200\nDELETE /api/v1/students/7             204\n```\n\n## Define a predictable response\n\nUse a data envelope for a single student, for example {\"data\":{\"id\":7,\"name\":\"Mika\"}}. A successful 204 has no response body. A collection with zero matches can return 200 and an empty data array. An absent individual resource returns 404.\n\nA version in the path gives old clients a stable contract when a future change removes or renames a required field. Adding an optional field is often compatible.\n\n" + im2Walkthroughs[0] + "\n\n## Practice\n\nCreate a Postman or Bruno collection for the five requests. Write the expected status and fields as notes. Include a name validation failure and an empty search.\n\n## Check your reasoning\n\nExpect 422 with field errors for invalid JSON form values. An empty collection is a successful lookup. Do not call a JSON parser on a 204 response."
        },
        {
          title: "Controllers and API resources",
          summary: "Separate database retrieval from the fields you promise to clients.",
          body: "## Follow one request\n\nIn the Laravel API lab, enable API routing with php artisan install:api if needed. Generate an API controller and StudentResource. In routes/api.php, group routes under v1. Laravel supplies the usual /api prefix.\n\n```php\nRoute::prefix('v1')->middleware('auth:sanctum')->group(function () {\n    Route::apiResource('students', StudentController::class);\n});\n```\n\n## Shape the output\n\nIn show, check Gate::authorize('view', $student) and return new StudentResource($student). In the resource’s toArray method build a deliberate representation.\n\n```php\nreturn [\n    'id' => $this->id,\n    'name' => $this->name,\n    'courses' => CourseResource::collection($this->whenLoaded('courses')),\n];\n```\n\nUse a policy-scoped query for index. Fetch only rows the viewer may read, eager load the courses needed by the screen, and paginate. The resource transforms the result. It cannot repair an overly broad query.\n\n" + im2Walkthroughs[1] + "\n\n## Practice\n\nCompare a student loaded with and without courses. Update the collection tests to check that an internal teacher_id never appears. Explain why the field list belongs in a resource.\n\n## Check your reasoning\n\nA relation omitted by whenLoaded has no courses key. A loaded empty relation gives an empty array. These mean different things to a client. A shared resource prevents detail and list formats from drifting."
        },
        {
          title: "Sanctum and endpoint tests",
          summary: "Distinguish an authenticated request from a permitted action.",
          body: "## Identify the caller\n\nSanctum supports first-party browser sessions and bearer tokens for API clients. For this lab use an instructor-issued test identity in your private client environment. Keep credentials out of exported collections. Send Accept: application/json. The auth:sanctum middleware identifies the caller and a policy checks access to the requested record.\n\n## Test outcomes, not just happy paths\n\nMake a fixture with student 7 assigned to teacher A and student 8 assigned to teacher B. Try the same update as a guest, teacher B and teacher A.\n\n```php\n$this->actingAs($teacherA)\n    ->patchJson('/api/v1/students/7', ['name' => 'Mika'])\n    ->assertOk()\n    ->assertJsonPath('data.name', 'Mika');\n```\n\nAn assertion about JSON confirms the response. A database assertion confirms persistence. For every rejected request compare the record before and after. Authorization must apply to reads as well as writes.\n\n" + im2Walkthroughs[2] + "\n\n## Practice\n\nRecord the response for a guest, an unrelated teacher, an allowed teacher with an empty name and an allowed teacher with a valid name. Document the policy used.\n\n## Check your reasoning\n\nWith a standard denial policy expect 401, 403, 422 and 200 respectively. Only the last request should change the name. A policy designed to hide resource existence may deliberately use 404."
        }
      ]
    },
    {
      title: "React and the Next.js App Router",
      summary: "Build a directory interface with reusable components and shareable URLs.",
      lessons: [
        {
          title: "Render a student list",
          summary: "Turn a JSON array into accessible React components with stable identity.",
          body: "## Think in inputs and output\n\nA component receives props and returns a description of the interface. Passing data down keeps a row reusable. The parent decides which rows exist. In a practice Next.js project create a students page and start with two fictional records.\n\n```tsx\ntype Student = { id: number; name: string };\n\nfunction Roster({ rows }: { rows: Student[] }) {\n  if (!rows.length) return <p>No matching students.</p>;\n  return <ul>{rows.map(s =>\n    <li key={s.id}><a href={'/students/' + s.id}>{s.name}</a></li>\n  )}</ul>;\n}\n```\n\n## Why the key matters\n\nReact uses keys to match siblings between renders. A student ID stays with the same person when the list is sorted. An array index follows the visual position. If each row has editable state, an index key can leave that state on the wrong person after a reorder.\n\nA Laravel controller prepares the HTTP response. The React component decides how to present its data.\n\n" + im2Walkthroughs[3] + "\n\n## Practice\n\nRender two students named Sam with different IDs. Reverse the list, then pass an empty array. Inspect links and the empty message at a phone width.\n\n## Check your reasoning\n\nThe names can match because each key and link uses a distinct ID. Both links should remain reachable by keyboard. The empty state should say what happened without leaving a blank screen."
        },
        {
          title: "Layouts, routes and client boundaries",
          summary: "Give each student a URL and keep only interactive controls in the browser.",
          body: "## Sketch the route tree\n\nThe App Router maps folders to path segments. A layout wraps its children and can keep shared navigation in place. A dynamic segment captures a value from the path.\n\n```text\napp/layout.tsx\napp/students/layout.tsx\napp/students/page.tsx\napp/students/[id]/page.tsx\n```\n\n## Read a dynamic parameter\n\n```tsx\nexport default async function Detail({\n  params,\n}: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  return <h1>Student {id}</h1>;\n}\n```\n\nPages and layouts are Server Components by default. An interactive filter using state and onChange needs a Client Component with 'use client' at its boundary. Pass only serializable, permitted fields to that client. Use next/link for internal navigation. A URL parameter identifies a requested record and proves nothing about permission.\n\n" + im2Walkthroughs[4] + "\n\n## Practice\n\nBuild a shared students layout, link two IDs and add a client-side show-details toggle. Refresh a detail URL directly. Decide where to place a persistent section filter.\n\n## Check your reasoning\n\nA hard refresh should still resolve the ID. Store a shareable filter in the URL. Put a temporary toggle in a small client component. Keep secrets on the server."
        }
      ]
    },
    {
      title: "Data, sessions and state",
      summary: "Handle live API responses, browser authentication and user input.",
      lessons: [
        {
          title: "Fetch data and handle failure",
          summary: "Distinguish a loading screen, an empty response and a failed request.",
          body: "## Observe the response before rendering\n\nUse an authorized practice client. This browser example assumes a same-origin proxy and an existing session. The list endpoint returns an object containing a data array.\n\n```ts\nasync function loadStudents(signal: AbortSignal) {\n  const response = await fetch('/api/v1/students', {\n    headers: { Accept: 'application/json' }, signal\n  });\n  if (!response.ok) throw new Error('HTTP ' + response.status);\n  const body = await response.json();\n  return body.data;\n}\n```\n\n## Compare Fetch and Axios\n\nFetch resolves for HTTP errors such as 404. Check ok before reading the success shape. Axios normally rejects non-success statuses. With Axios, response.data holds the parsed body, so this API’s records are at response.data.data.\n\nShow placeholder rows while pending, a retry action on failure and an empty message only after a successful empty response. Abort obsolete browser requests when the filter changes and ignore cancellation as an error.\n\n" + im2Walkthroughs[5] + "\n\n## Practice\n\nSimulate a slow successful response, an empty array and a 500 response with test fixtures. Switch the section twice while the first response is delayed.\n\n## Check your reasoning\n\nOnly the latest section should appear. A failed request should offer retry without claiming that zero students exist. Use a route loading file for server navigation and local state for a browser refresh."
        },
        {
          title: "Browser login with Sanctum",
          summary: "Trace the cookies and requests behind an authenticated dashboard.",
          body: "## Draw the exchange\n\nUse a first-party browser and API under the same parent domain. Configure Laravel’s stateful API middleware and list the front-end host including its development port. Start with the CSRF cookie, submit the login form using the framework’s session login endpoint, then request the current user.\n\n```ts\nconst client = axios.create({\n  withCredentials: true,\n  withXSRFToken: true,\n  headers: { Accept: 'application/json' }\n});\nawait client.get('/sanctum/csrf-cookie');\nawait client.post('/login', credentials);\nconst { data: user } = await client.get('/api/user');\n```\n\n## Separate the cookies\n\nThe session cookie lets the server associate requests with an authenticated session. The XSRF cookie supplies a value for the matching request header on mutations. Use the agreed host and scheme consistently. Cross-origin requests require an explicit allowed origin and credential support.\n\nA dashboard redirect is a convenience. Laravel must enforce access even if a visitor requests the API directly.\n\n" + im2Walkthroughs[6] + "\n\n## Practice\n\nDraw a sequence diagram from an empty browser session to a protected dashboard. Repeat after logout. Record statuses without copying cookies or passwords.\n\n## Check your reasoning\n\nA successful login does not prove the next request sent a session cookie. Confirm the user endpoint succeeds before showing private rows. After logout clear cached private data and require a new login."
        },
        {
          title: "Forms, Zustand and validation",
          summary: "Choose a single owner for each piece of state and display field errors.",
          body: "## Decide how long a value lives\n\nKeep a draft name inside its form. Put the section in the URL when students need to share the filtered view. Use a small Zustand store for transient interface choices shared across components, such as a compact list preference.\n\n```ts\nimport { create } from 'zustand';\n\ntype View = { compact: boolean; toggle: () => void };\nexport const useView = create<View>(set => ({\n  compact: false,\n  toggle: () => set(s => ({ compact: !s.compact }))\n}));\n```\n\n## Save deliberately\n\nUse the store in the browser. Avoid shared server state for individual users. A controlled input reads its value from React state and updates it on change. When submitting, disable repeat sends while pending. If Laravel returns 422, keep the draft, attach the message to its field and focus the first invalid input. On success refresh the affected list from the API.\n\n" + im2Walkthroughs[7] + "\n\n## Practice\n\nBuild a name input with a visible label and an error linked by aria-describedby. Simulate a 422 response followed by success. Toggle compact view between attempts.\n\n## Check your reasoning\n\nThe draft should survive validation and the layout change. Only a successful save changes the canonical record. Avoid storing session credentials or copies of every record in a global UI store."
        }
      ]
    },
    {
      title: "Full-stack integration",
      summary: "Trace a complete browser-to-database change.",
      lessons: [
        {
          title: "Follow a change across the stack",
          summary: "Diagnose whether a failed edit belongs to the browser, API or database.",
          body: "## One request, several decisions\n\nA teacher corrects student 7’s name. The browser sends PATCH with JSON. If the API is on another origin, the browser can first send an OPTIONS preflight. The server must permit the specific origin, method and required headers. A credentialed request cannot use a wildcard allowed origin.\n\n## Read the evidence in order\n\n```text\nOPTIONS /api/v1/students/7   204\nPATCH   /api/v1/students/7   422\nGET     /api/v1/students/7   200\n```\n\nHere the actual request reached validation. Inspect the field errors before changing CORS. A successful edit must pass session authentication, CSRF protection, authorization and validation. Eloquent then writes to MySQL. The API resource returns the allowed fields and the UI refreshes its copy.\n\nComplete the same chain for creating, reading and deleting fictional records. Be prepared for DELETE to return no body.\n\n" + im2Walkthroughs[8] + "\n\n## Practice\n\nPair up. One student creates four fixtures for a failed preflight, expired session, denied update and duplicate number. The other locates the first failed step using the Network panel.\n\n## Check your reasoning\n\nA failed preflight can prevent PATCH entirely. A missing session typically produces 401, a denied policy 403 and invalid data 422. Each needs a different fix. Verify persistence with a fresh GET."
        }
      ]
    },
    {
      title: "Containerized development",
      summary: "Package both applications and preserve the database across restarts.",
      lessons: [
        {
          title: "Images, containers and ports",
          summary: "Explain which files travel with an image and where a running service listens.",
          body: "## Identify the moving parts\n\nInstall the class-approved Docker Desktop or Engine with Compose. Check docker version for both client and server information, then docker compose version. An image is a packaged filesystem and startup configuration. A container runs a process from an image with its own writable layer.\n\n## Follow one port mapping\n\n```bash\ndocker run --rm -d --name roster-web -p 127.0.0.1:8088:80 nginx:alpine\ndocker ps\ndocker logs roster-web\n```\n\nIn this isolated lab the browser connects to localhost:8088. Docker forwards the request to port 80 inside the Nginx container. Visit the page and inspect the access log. Stop only this temporary exercise with docker stop roster-web. The --rm option removes its container after exit. The image can still be reused.\n\nWhen inspecting a class project, distinguish a missing container, an exited process and a running service with the wrong published port.\n\n" + im2Walkthroughs[9] + "\n\n## Practice\n\nDraw the host and container as separate boxes. Predict what changes when the host port becomes 8089. Explain why a second service cannot claim the same host address and port.\n\n## Check your reasoning\n\nThe web process still listens on 80. The browser URL changes to localhost:8089. Two containers can each have an internal port 80, but two listeners cannot claim the same host binding."
        },
        {
          title: "Read and build a Dockerfile",
          summary: "Use layer order to speed up repeated builds and identify runtime dependencies.",
          body: "## Build the frontend\n\nThis teaching example assumes npm, a committed lockfile, a compatible Node runtime and a Next.js start script. In the frontend directory exclude node_modules, .next, credentials and local environment files with .dockerignore.\n\n```dockerfile\nFROM node:24-alpine\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\nEXPOSE 3000\nCMD [\"npm\", \"start\"]\n```\n\n## Compare the backend\n\nA Laravel image needs PHP, the extensions required by the project, a MySQL driver and Composer dependencies. In a multi-stage build, install dependencies in a build stage. Copy only necessary artifacts to the runtime stage. Ensure storage and bootstrap/cache are writable by the application user.\n\nChanging source after npm ci lets an unchanged dependency layer be reused. EXPOSE documents a port. Publishing it is a separate runtime choice.\n\n" + im2Walkthroughs[10] + "\n\n## Practice\n\nBuild the frontend twice, changing only a heading for the second build. Compare the build logs. Sketch separate stages for the PHP dependencies and runtime.\n\n## Check your reasoning\n\nThe lockfile installation can be cached when its inputs stay unchanged. A changed lockfile should invalidate that layer. A production review also checks the runtime user, image size and absence of embedded secrets."
        },
        {
          title: "Connect services with Compose",
          summary: "Use service names for internal traffic and a named volume for MySQL data.",
          body: "## Read the service graph\n\nThe web browser, Next.js process and PHP process have different views of the network. In a Compose project, a container can reach the database by its service name. The host browser usually cannot resolve that name.\n\n```yaml\nservices:\n  db:\n    image: mysql:8.4\n    environment:\n      MYSQL_DATABASE: roster\n      MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD:?required}\n    volumes:\n      - records:/var/lib/mysql\n  api:\n    build: ./api\n    environment:\n      DB_HOST: db\n      DB_PORT: \"3306\"\n  web:\n    build: ./web\nvolumes:\n  records:\n```\n\n## Complete the lab configuration\n\nThis fragment shows wiring. Supply a separate limited MySQL application account and matching Laravel settings privately. Add a web gateway for PHP-FPM and expose only the browser entry point. A running database container may still be initializing, so add a readiness check and retry connection failures.\n\nA named volume outlives ordinary container replacement. It still needs an independent backup.\n\n" + im2Walkthroughs[11] + "\n\n## Practice\n\nDraw the route from browser to gateway, PHP and MySQL. Insert one fictional record in the lab, restart services without removing volumes and read the record again.\n\n## Check your reasoning\n\nLaravel connects to db:3306. Inside the API container, localhost refers to that container. The record should survive a restart because the data directory is mounted on records."
        }
      ]
    },
    {
      title: "Ubuntu VPS and production services",
      summary: "Route browser requests to the correct application and verify recovery.",
      lessons: [
        {
          title: "Map an Ubuntu server",
          summary: "Use an authorized lab server to identify processes, service accounts and listening ports.",
          body: "## Plan the boundary\n\nA virtual private server provides an operating system that your team maintains. Start with an instructor-approved Ubuntu instance. Identify the account responsible for deployment and the service accounts that run PHP and Node. Use the assigned SSH key and verify the host fingerprint through a trusted class channel before connecting.\n\n## Read before changing anything\n\n```bash\nwhoami\npwd\ndf -h\nsystemctl status nginx\n```\n\nThese checks reveal your user, working directory, available disk space and Nginx service state. If the service is missing, record the fact and compare the machine with the planned inventory. Use only the assigned machine.\n\nDraw the public HTTPS entry point, local Next.js process, PHP-FPM socket and private database. A deployment plan must identify which process owns each address and which folders the application can write.\n\n" + im2Walkthroughs[12] + "\n\n## Practice\n\nCreate a service inventory with the process, account, input, output, log location and health check for each service. Explain what you would verify before updating a release.\n\n## Check your reasoning\n\nCheck available disk space, a restorable backup, the previous release identifier and service health. An SSH login confirms shell access. It does not confirm a functioning application."
        },
        {
          title: "Nginx, PHP-FPM and Next.js",
          summary: "Route page requests and API requests through a single public origin.",
          body: "## Match a URL to a process\n\nNginx receives browser requests. Next.js speaks HTTP. PHP-FPM speaks FastCGI. Sending an HTTP proxy request directly to a FastCGI socket fails because the protocols differ.\n\n```nginx\nlocation / {\n    proxy_pass http://127.0.0.1:3000;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-Proto $scheme;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n}\n```\n\n## Give Laravel its own paths\n\nThis is only the frontend location. In the class configuration, route /api/, /sanctum/ and the agreed login and logout endpoints to Laravel’s public/index.php through the configured PHP-FPM socket. Never serve the project root as a public directory. Make sure the Next.js application does not also claim those paths.\n\nTest the complete Nginx configuration with nginx -t before a supervised reload. Trace the path in both the gateway and application logs.\n\n" + im2Walkthroughs[13] + "\n\n## Practice\n\nMap /students/7, /api/v1/students/7 and /sanctum/csrf-cookie to services. Predict what a JSON client sees when the API path accidentally reaches the frontend.\n\n## Check your reasoning\n\nThe first request goes to Next.js. The others go to Laravel. A response beginning with HTML when the client expects JSON is a strong reason to inspect routing and redirects before editing the parser."
        },
        {
          title: "HTTPS, startup and recovery",
          summary: "Test a production configuration after a restart and distinguish readiness from process status.",
          body: "## Establish a public address\n\nUse the approved domain and point its DNS record at the class server. Verify the hostname, configure a trusted certificate with renewal and redirect ordinary HTTP traffic to HTTPS. Set application URLs and secure cookies consistently. Review trusted proxy settings so Laravel sees the original scheme. Keep production debug output disabled.\n\n## Rehearse recovery\n\nUse a service manager such as systemd for a native Next.js process or the approved restart policy for a container deployment. Record the working directory, runtime user, command and protected environment source. Ensure Nginx and PHP-FPM start automatically.\n\nA green process status alone cannot prove the database is reachable. Check a public page and a permitted API read. Review logs with sensitive values removed. Distinguish a gateway failure, an unavailable database and a normal authorization rejection.\n\n" + im2Walkthroughs[14] + "\n\n## Practice\n\nWrite a checklist for a supervised restart on the lab VPS. Include certificate validity, frontend rendering, API response type, sign-in and persistence of a fictional record.\n\n## Check your reasoning\n\nA passing rehearsal requires the services to recover without a manual shell command. A 502 warrants checking upstream processes and sockets. A 401 from a protected endpoint may be the correct response for a guest."
        }
      ]
    },
    {
      title: "Capstone implementation",
      summary: "Complete and refine a feature from the browser to its stored record.",
      lessons: [
        {
          title: "Build one complete workflow",
          summary: "Turn a user story into acceptance criteria and tests across three layers.",
          body: "## Choose a narrow slice\n\nA teacher needs to enroll a student in one course for one term. Define the rule in plain language. The same student may repeat a course in another term but cannot enroll twice in the same term. Represent the relationship with an enrollment table and a unique key over student, course and term.\n\n## Trace success and failure\n\n```text\nSelect student and term\n  → POST /api/v1/enrollments\n  → authenticate and authorize\n  → validate referenced records\n  → insert one enrollment\n  → return 201 and refresh the list\n```\n\nDesign a conflict response for a duplicate. Use a database constraint to handle simultaneous requests even when both pass an earlier lookup. Test one valid request, one repeated request and one unauthorized attempt. Verify counts with a fresh read.\n\nAssign one teammate to explain the UI and another to trace the data. Swap roles during review.\n\n" + im2Walkthroughs[15] + "\n\n## Practice\n\nWrite Given, When, Then statements for the three cases. Add a fourth case involving a second term. Include the expected row count after every step.\n\n## Check your reasoning\n\nStarting from zero, the first request creates one row. The repeated and unauthorized attempts leave one. A valid different term creates a second row. The UI should explain each outcome without discarding valid selections."
        },
        {
          title: "Measure, debug and refine",
          summary: "Use evidence to separate an expensive query from a slow interface.",
          body: "## Start with a reproducible observation\n\nSuppose a list of 20 students triggers 21 queries. The first loads the students and each additional query retrieves one student’s courses. Eager loading can reduce these repeated trips. Count queries with the same fixture before and after the change.\n\n```php\n$rows = Student::query()\n    ->with('courses')\n    ->orderBy('id')\n    ->paginate(20);\n```\n\nApply the same access restrictions as the original endpoint. Pagination can introduce a count query. Record the actual total instead of promising a fixed number.\n\n## Look at the next bottleneck\n\nCheck response size, rendering time, keyboard focus, narrow screens and recovery from a failed save. A faster API does not help someone who cannot identify which input failed. Fix one issue at a time, repeat the original test and add a regression check.\n\n" + im2Walkthroughs[16] + "\n\n## Practice\n\nCompare two runs with the same data and network settings. Record query count, response bytes and what a keyboard user experiences when validation fails. Exchange findings with another team.\n\n## Check your reasoning\n\nA credible report names the original symptom, isolates a cause, provides comparable measurements and shows that authorization and returned records remain correct."
        }
      ]
    },
    {
      title: "Deployment defense",
      summary: "Demonstrate the deployed capstone and explain its operational decisions.",
      lessons: [
        {
          title: "Defend the deployed system",
          summary: "Connect a live demonstration to the source, infrastructure and tests behind it.",
          body: "## Tell the story of one record\n\nBegin at the approved HTTPS address with a fictional student. Predict the result, create one enrollment and refresh the page. Show a denied change and prove the stored record remained intact. Point to the exact controller, policy, database constraint and component involved.\n\n## Explain what happens under stress\n\nUse your service diagram to answer three questions. What would the browser show if PHP-FPM stopped? Which data survives a container replacement? How would you revert a faulty application release while keeping new records?\n\nBring a versioned repository, release identifier, redacted logs, test results and a recent recovery rehearsal. Keep a recorded walkthrough as a clearly labeled backup for connectivity problems. Do not display environment secrets during screen sharing.\n\n" + im2Walkthroughs[17] + "\n\n## Practice\n\nRun a peer defense. Ask a teammate to pick a random request and explain the path through Nginx, Laravel, MySQL and Next.js. Have another teammate challenge one design trade-off.\n\n## Check your reasoning\n\nA strong answer separates measured facts from assumptions. Show a response, a test and the relevant implementation. State one known limitation and describe the next experiment that would resolve it."
        }
      ]
    }
  ]
};
