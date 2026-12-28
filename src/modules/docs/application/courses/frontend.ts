import type { Course } from "./types";

export const frontend: Course = {
  "slug": "frontend",
  "title": "Frontend development",
  "summary": "Build a searchable reading list in HTML, CSS and JavaScript, then rebuild it with React and Next.js.",
  "overview": "## Make a reading list for a classmate\n\nCan someone on a phone find a lesson, see how long it takes and bookmark a link to it? Start with two books and an empty folder. Each exercise changes one thing a reader can do.\n\n- **First pass** — use a text editor and browser. Save the HTML, CSS and JavaScript files together in a new folder called reading. Refresh after each change.\n- **Second pass** — start a separate React project with Docker Desktop running. Use PowerShell in a new, empty folder and keep the same data.\n- **Final pass** — build shareable pages with Next.js. Test a missing book, a slow connection and keyboard navigation before inviting a classmate to try it.\n\n> [!TIP] Predict what will appear before you refresh. If the result surprises you, inspect the browser console and change just one line.",
  "units": [
    {
      "title": "HTML and accessible structure",
      "summary": "Give the reading list meaning before choosing its appearance.",
      "lessons": [
        {
          "title": "Your first browser page",
          "summary": "See which parts of an HTML document become visible on screen.",
          "body": "## Where does each word go?\n\nSave this as `index.html` and open it in your browser. An **element** usually has an opening tag, content and a closing tag. The slash in `</h1>` ends the heading.\n\n```html\n<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Reading list | Class 2</title>\n  </head>\n  <body>\n    <main>\n      <h1>Reading list</h1>\n      <p>Choose a story for the bus ride home.</p>\n    </main>\n  </body>\n</html>\n```\n\n- **Head** holds information about the document. The title identifies the tab. The viewport tells mobile browsers to use the device width.\n- **Body** holds the visible page. The main element identifies the central content for readers using assistive technology.\n\n> [!TIP] Right-click a word and choose Inspect. The Elements panel shows the tree the browser built from your file.\n\n## Practice\n\nRename just the title to “Library”. After refreshing, expect a new tab label and the same large heading. Change the heading next and explain why the tab stays the same."
        },
        {
          "title": "Links, headings and lists",
          "summary": "Use built-in browser behavior to jump to an entry.",
          "body": "## Give each story an address\n\nInside `main`, after the introduction, add this markup. An **attribute** supplies extra information inside an opening tag. Here `href` tells the link where to go.\n\n```html\n<a href=\"#tide\">Jump to Tide</a>\n<h2>Short stories</h2>\n<ul id=\"books\">\n  <li id=\"tide\">Tide · 8 min</li>\n  <li id=\"orbit\">Orbit · 15 min</li>\n</ul>\n```\n\n- **Heading levels** describe nesting. Short stories belongs under Reading list, so it uses `h2`.\n- **List items** are siblings inside an unordered list. A screen reader can announce that there are two.\n- **Fragment** means the part of an address starting with `#`. The browser looks for an element with the matching ID.\n\n> [!TIP] Use a link for a destination and a button for an action. Both already support keyboards.\n\n## Practice\n\nAdd a second link to `#orbit`. Tab to it and press Enter. The address should end in `#orbit` even if both items already fit on screen. Each ID must occur only once."
        },
        {
          "title": "Forms that explain themselves",
          "summary": "Connect a label to a search input and inspect what gets submitted.",
          "body": "## Ask for a title\n\nInsert the form immediately before the list. A **label** names the field even after someone types. A placeholder would disappear.\n\n```html\n<form id=\"search\" method=\"get\">\n  <label for=\"term\">Story title</label>\n  <input id=\"term\" name=\"q\" type=\"search\" required>\n  <button type=\"submit\">Search</button>\n</form>\n<p id=\"count\" role=\"status\"></p>\n```\n\n- **ID** connects the label to the input. Click the words Story title and the cursor moves into the field.\n- **Name** becomes the key sent with the typed value. A GET form puts that pair into the URL.\n- **Status** marks a space where later JavaScript will announce the number of matches.\n\n> [!TIP] A valid form can still have no matching results. Validation checks the input, while filtering needs a separate rule.\n\n## Practice\n\nTry an empty submission. Expect the browser to ask for a value. Enter Tide and submit. Look for `?q=Tide` in the address. Both stories remain because nothing reads the query yet."
        }
      ]
    },
    {
      "title": "CSS for different screens",
      "summary": "Style readable, flexible layouts and diagnose conflicting rules.",
      "lessons": [
        {
          "title": "Selectors and the cascade",
          "summary": "Find the rule responsible for a color.",
          "body": "## How does a rule reach the page?\n\nAdd `<link rel=\"stylesheet\" href=\"style.css\">` inside the head. Create `style.css` next to the HTML file. A **selector** chooses elements. Braces contain property and value pairs.\n\n```css\nbody {\n  font: 1.125rem/1.6 system-ui, sans-serif;\n  color: #231935;\n  background: #faf8ff;\n}\n#books li { color: #603090; }\nli { color: #225544; }\n```\n\n- **Inheritance** carries the body font to the list unless another declaration intervenes.\n- **Specificity** resolves competing rules of equal origin, importance and layer. The selector containing an ID wins here even though the green rule comes later.\n\n> [!TIP] Inspect a list item in the Styles panel. A crossed-out declaration usually means another rule won.\n\n## Practice\n\nPredict the color before loading the page. Both stories should appear purple. Disable the ID rule in the panel and expect green. Refresh to restore the saved CSS."
        },
        {
          "title": "The box model and flexible forms",
          "summary": "Fit a search field into a narrow screen without cutting off text.",
          "body": "## Account for the space around text\n\nAppend these rules to `style.css`. The **box model** describes content, inner padding, a border and outer margin. With border-box, a specified width includes the padding and border.\n\n```css\n* { box-sizing: border-box; }\nmain {\n  max-width: 60rem;\n  margin-inline: auto;\n  padding: 1rem;\n}\nform {\n  display: flex;\n  flex-wrap: wrap;\n  gap: .75rem;\n  align-items: center;\n}\ninput { flex: 1 1 12rem; min-width: 0; }\ninput, button { font: inherit; padding: .6rem; }\n```\n\n- **Flex** places the field and button along a row.\n- **Basis** is the preferred starting size, here 12rem. The two ones allow growth and shrinkage.\n- **Wrap** moves an item to another line when the preferred sizes no longer fit.\n\n> [!TIP] The gap belongs to the parent. Inspect the form to see where the space comes from.\n\n## Practice\n\nAt 320 pixels wide, expect the controls to wrap without horizontal scrolling. At desktop width, the field should absorb extra space."
        },
        {
          "title": "Responsive grids and focus",
          "summary": "Choose a layout based on available space and make focus visible.",
          "body": "## Let the stories choose their columns\n\nAppend this CSS. **Grid** lays out rows and columns. Each story gets at least 14rem when space allows.\n\n```css\n#books {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));\n  padding: 0;\n  list-style: none;\n}\n#books li {\n  background: white;\n  border: 1px solid #cbbadb;\n  padding: 1rem;\n  overflow-wrap: anywhere;\n}\n:focus-visible { outline: 3px solid #603090; outline-offset: 3px; }\n```\n\n- **Auto-fit** creates as many columns as fit and collapses empty tracks.\n- **Minimum** is capped at the container width. Even a narrow phone can hold one column.\n- **1fr** gives each occupied column an equal share of leftover room.\n\n> [!TIP] A focus outline helps keyboard users see which control will respond to Enter. It need not change the layout.\n\n## Practice\n\nAdd a third story. At wide widths expect three columns. Zoom until they become one, then Tab through every link and control. The focused element should remain easy to locate."
        }
      ]
    },
    {
      "title": "JavaScript in the browser",
      "summary": "Turn text into data, respond to input and handle network failures.",
      "lessons": [
        {
          "title": "Values, arrays and functions",
          "summary": "Turn a search question into a reusable true or false test.",
          "body": "## Does this title match?\n\nAdd `<script src=\"app.js\" defer></script>` to the document head. Save this in `app.js`. Open the browser console after refreshing.\n\n```js\nconst titles = [\"Tide\", \"Orbit\"];\n\nfunction matches(title, query) {\n  const term = query.trim().toLowerCase();\n  return title.toLowerCase().includes(term);\n}\n\nconst results = titles.filter(title => matches(title, \" TI \"));\nconsole.log(results);\n```\n\n- **Array** means an ordered collection. `titles[0]` reads the first entry.\n- **Parameter** is a local name for an input. On the first call, title holds Tide and query includes spaces.\n- **Return** sends a value back. The filter function keeps a title when the arrow function returns true.\n\n> [!TIP] Trace the strings by hand. After trimming and lowercasing, the computer checks whether “tide” contains “ti”.\n\n## Practice\n\nExpect an array containing Tide. Change the search to “it” and predict Orbit. An empty string matches both because every string includes the empty string. Filtering leaves the original array unchanged."
        },
        {
          "title": "DOM events and live filtering",
          "summary": "Use the same matching rule to update visible list items.",
          "body": "## Connect the input to the page\n\nThe **DOM** is the browser’s tree of elements. Append this to `app.js`. The deferred script runs after the browser has parsed the HTML.\n\n```js\nconst field = document.querySelector(\"#term\");\nconst count = document.querySelector(\"#count\");\n\nfunction refresh() {\n  let total = 0;\n  for (const item of document.querySelectorAll(\"#books li\")) {\n    const title = item.textContent.split(\"·\")[0];\n    item.hidden = !matches(title, field.value);\n    if (!item.hidden) total += 1;\n  }\n  count.textContent = \"Matches: \" + total;\n}\n\nfield.addEventListener(\"input\", refresh);\ndocument.querySelector(\"#search\").addEventListener(\"submit\", event => {\n  event.preventDefault();\n  refresh();\n});\nrefresh();\n```\n\n- **Input** fires as the user edits the field. Passing `refresh` gives the browser a function to call later.\n- **Prevent default** stops form navigation so the page keeps its current state.\n\n> [!TIP] The exclamation mark reverses a boolean. A matching item should have hidden set to false.\n\n## Practice\n\nWith the original two stories, type Orbit, then zzz, then clear the field. Expect counts of 1, 0 and 2 without reloading."
        },
        {
          "title": "Fetching JSON and recovering from errors",
          "summary": "Load a list over HTTP and distinguish a failed request from an empty list.",
          "body": "## Wait for data\n\nSave `[{\"id\":\"tide\",\"title\":\"Tide\",\"minutes\":8}]` as `books.json`. From the reading folder in PowerShell, serve these public practice files and visit `http://localhost:8080`.\n\n```powershell\ndocker run --rm -p 127.0.0.1:8080:80 -v \"${PWD}:/usr/share/nginx/html:ro\" nginx:alpine\n```\n\nAppend this to `app.js`. **Await** pauses this function while the browser continues responding to input.\n\n```js\nasync function loadBooks() {\n  count.textContent = \"Loading…\";\n  try {\n    const response = await fetch(\"/books.json\");\n    if (!response.ok) throw new Error(\"HTTP \" + response.status);\n    const books = await response.json();\n    const items = books.map(book => {\n      const li = document.createElement(\"li\");\n      li.id = book.id;\n      li.textContent = book.title + \" · \" + book.minutes + \" min\";\n      return li;\n    });\n    document.querySelector(\"#books\").replaceChildren(...items);\n    refresh();\n  } catch (error) {\n    console.error(error);\n    count.textContent = \"Could not refresh. Showing the previous list.\";\n  }\n}\nloadBooks();\n```\n\n- **HTTP status** tells you if the server found the file. Fetch can resolve even for a 404.\n- **JSON parsing** converts the response body into JavaScript values.\n\n> [!TIP] Build the new items first. If parsing fails, the original list is still usable.\n\n## Practice\n\nExpect only Tide. Change the fetch path to a missing file and reload. Expect the previous HTML entries and a warning. Restore the path. Stop the server with Ctrl+C."
        }
      ]
    },
    {
      "title": "React components and state",
      "summary": "Build a live reading list from data and keep multiple views consistent.",
      "lessons": [
        {
          "title": "A first component with props",
          "summary": "Replace repeated list markup with a reusable function.",
          "body": "## Start a separate React workspace\n\nIn an empty folder, save this as `compose.yaml`. Docker mounts the folder at `/work` and stores packages separately in a named volume.\n\n```yaml\nservices:\n  web:\n    image: node:22-alpine\n    working_dir: /work\n    volumes:\n      - .:/work\n      - packages:/work/node_modules\n    ports:\n      - \"127.0.0.1:5173:5173\"\n    command: npx vite --host 0.0.0.0\nvolumes:\n  packages:\n```\n\nRun these commands from that folder.\n\n```powershell\ndocker compose run --rm web npm init -y\ndocker compose run --rm web npm install react@19 react-dom@19 vite@7\n```\n\nCreate `index.html` with `<div id=\"root\"></div><script type=\"module\" src=\"/main.jsx\"></script>`. Save this in `main.jsx`.\n\n```jsx\nimport React, { useState } from \"react\";\nimport { createRoot } from \"react-dom/client\";\n\nfunction Story({ title, minutes }) {\n  return <li>{title} · {minutes} min</li>;\n}\n\nfunction App() {\n  return <ul><Story title=\"Tide\" minutes={8} /></ul>;\n}\n\ncreateRoot(document.getElementById(\"root\")).render(<App />);\n```\n\n- **Component** means a function React calls to describe part of the screen.\n- **Props** are its inputs. Braces let JSX evaluate JavaScript, so 8 is a number.\n\n> [!TIP] Capitalize Story so JSX can distinguish your function from a built-in HTML tag.\n\n## Practice\n\nRun `docker compose up` and open `http://localhost:5173`. Add a second Story with different props. Expect two rows produced by one function."
        },
        {
          "title": "Controlled inputs and derived results",
          "summary": "Use one changing value to drive the input, count and list.",
          "body": "## Who remembers the search?\n\nKeep the imports, Story and root render. Replace App with this data and function. **State** lets React remember a value between renders.\n\n```jsx\nconst books = [\n  { id: \"tide\", title: \"Tide\", minutes: 8 },\n  { id: \"orbit\", title: \"Orbit\", minutes: 15 }\n];\n\nfunction App() {\n  const [term, setTerm] = useState(\"\");\n  const visible = books.filter(book =>\n    book.title.toLowerCase().includes(term.trim().toLowerCase())\n  );\n  return <main>\n    <label>Find a story\n      <input value={term} onChange={e => setTerm(e.target.value)} />\n    </label>\n    <p role=\"status\">{visible.length} matches</p>\n    <ul>{visible.map(book => <Story key={book.id} {...book} />)}</ul>\n  </main>;\n}\n```\n\n- **Controlled input** reads its value from state and reports edits to the setter.\n- **Derived value** is calculated each render. The count and rows both come from visible.\n- **Key** identifies a sibling across renders. A book keeps its ID even when its position changes.\n\n> [!TIP] Avoid storing a second copy of filtered results. It can fall behind the current term.\n\n## Practice\n\nSearch for “OR”. Expect one match, Orbit. Add a Clear button that calls `setTerm(\"\")` on click. Both rows should return."
        },
        {
          "title": "Shared state and immutable updates",
          "summary": "Keep a reading queue intact while its rows disappear and reappear.",
          "body": "## Which component should own the queue?\n\nA row can disappear when filtered. Store the selected IDs in **App**, which remains mounted. Add these lines inside App above its return.\n\n```jsx\nconst [saved, setSaved] = useState([]);\n\nfunction toggle(id) {\n  setSaved(previous => previous.includes(id)\n    ? previous.filter(value => value !== id)\n    : [...previous, id]\n  );\n}\n```\n\nReplace the existing list in App with these elements. Each row gets a pressed or released button.\n\n```jsx\n<p>Saved: {saved.length}</p>\n<ul>{visible.map(book =>\n  <li key={book.id}>\n    <button aria-pressed={saved.includes(book.id)}\n            onClick={() => toggle(book.id)}>\n      Save {book.title}\n    </button>\n  </li>\n)}</ul>\n```\n\n- **Updater** receives the previous state. If the ID exists, filter returns a copy without it.\n- **Spread** copies entries into a new array before adding the ID. React receives a new reference.\n\n> [!TIP] Pass an arrow function to onClick. Calling toggle during render would schedule updates before anyone clicks.\n\n## Practice\n\nSave Tide, search for Orbit, then clear the search. Expect one saved story and Tide still pressed. Reloading clears memory. Explain what a persistent queue would need. Stop Compose with Ctrl+C."
        }
      ]
    },
    {
      "title": "Next.js App Router",
      "summary": "Build shareable routes, separate server and client work and reveal slow content progressively.",
      "lessons": [
        {
          "title": "Layouts, routes and navigation",
          "summary": "Give each story a link that works after a refresh.",
          "body": "## Turn folders into URLs\n\nIn a new folder named `next-reading`, use a separate copy of the React Compose example. Change the port line to `- \"127.0.0.1:3000:3000\"` and the command to `command: npx next dev -H 0.0.0.0`. Run these commands.\n\n```powershell\ndocker compose run --rm web npm init -y\ndocker compose run --rm web npm install next@16 react@19 react-dom@19\n```\n\nCreate `app/layout.jsx`. A **layout** wraps the active page, which Next.js passes as children.\n\n```jsx\nimport Link from \"next/link\";\n\nexport default function Layout({ children }) {\n  return <html lang=\"en\"><body>\n    <nav><Link href=\"/\">All stories</Link></nav>\n    <main>{children}</main>\n  </body></html>;\n}\n```\n\nCreate `app/page.jsx` for the home route.\n\n```jsx\nimport Link from \"next/link\";\n\nexport default function Home() {\n  return <Link href=\"/tide\">Read Tide</Link>;\n}\n```\n\n- **Folder** adds a URL segment. Create `app/tide/page.jsx` containing `export default function Tide() { return <h1>Tide</h1> }`.\n- **Link** gives readers an ordinary destination and supports navigation within the app.\n\n> [!TIP] A layout is a good place for shared navigation because readers need a way home from every story.\n\n## Practice\n\nRun `docker compose up` and visit `http://localhost:3000/tide` directly. Expect both the heading and All stories link. Follow it and return using Read Tide."
        },
        {
          "title": "Dynamic pages and client boundaries",
          "summary": "Look up a story on the server and send only its title to an interactive button.",
          "body": "## One route for many stories\n\nCreate `app/stories/[slug]/page.jsx`. The brackets name a **dynamic segment**. At `/stories/orbit`, the slug is orbit.\n\n```jsx\nimport { notFound } from \"next/navigation\";\nimport Bookmark from \"./bookmark\";\n\nconst books = [\n  { slug: \"tide\", title: \"Tide\" },\n  { slug: \"orbit\", title: \"Orbit\" }\n];\n\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  const book = books.find(item => item.slug === slug);\n  if (!book) notFound();\n  return <>\n    <h1>{book.title}</h1>\n    <Bookmark title={book.title} />\n  </>;\n}\n```\n\nBeside it, create `bookmark.jsx`. The directive marks the boundary for interactive code.\n\n```jsx\n\"use client\";\nimport { useState } from \"react\";\n\nexport default function Bookmark({ title }) {\n  const [saved, setSaved] = useState(false);\n  return <button aria-pressed={saved} onClick={() => setSaved(s => !s)}>\n    {saved ? \"Unsave\" : \"Save\"} {title}\n  </button>;\n}\n```\n\n- **Server component** chooses the record and handles missing data.\n- **Client component** uses state and receives a serializable string.\n\n> [!TIP] Keep the list and lookup on the server. The button only needs a title to describe its action.\n\n## Practice\n\nChange the home link to `/stories/tide`. Click Save Tide twice and expect the original label. Visit `/stories/missing` and expect the missing-page screen."
        },
        {
          "title": "Streaming a slow section",
          "summary": "Keep the story usable while a recommendation is loading.",
          "body": "## What really needs to wait?\n\nOn the dynamic story page, imagine recommendations take two seconds. The reader should still see the title immediately. Add this import and function to `app/stories/[slug]/page.jsx`.\n\n```jsx\nimport { Suspense } from \"react\";\n\nasync function Recommendation({ current }) {\n  await new Promise(resolve => setTimeout(resolve, 2000));\n  const next = books.find(book => book.slug !== current);\n  return next ? <p>Try next: {next.title}</p> : null;\n}\n```\n\nPlace this immediately after Bookmark inside the returned fragment.\n\n```jsx\n<Suspense fallback={<p role=\"status\">Finding another story…</p>}>\n  <Recommendation current={slug} />\n</Suspense>\n```\n\n- **Suspense boundary** identifies which part can show a temporary fallback while work finishes.\n- **Streaming** lets the server send completed parts before the remaining section. If Page awaited the delay before returning, the heading would wait too.\n\n> [!TIP] The timer simulates a slow operation. Remove it after the exercise. A fallback handles waiting, while a failed request needs separate error handling.\n\n## Practice\n\nHard-refresh `/stories/tide`. Expect Tide first and Orbit as the recommendation after the delay. Try the bookmark while waiting. Repeat for Orbit, test an unknown slug and explain which component handles each outcome. Stop Compose with Ctrl+C."
        }
      ]
    }
  ]
};
