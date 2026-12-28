# Studio owner SQL and reader navigation

The manual generator uses the private setup identity, prompts for a password in Docker and writes a private SQL file. Run it manually against an initialized database with empty authentication tables. See the [owner guide](../../running-notebook.md#create-the-first-production-studio-owner). It is separate from Drizzle migrations and the course transfer. If setup fails, inspect the error before retrying. Existing credentials are never replaced.

The reader uses one full-row disclosure button for each parent and an Overview link under it. Brave verified title, padding, arrow, Enter and Space activation on desktop and mobile, including child navigation and return to the overview.

Follow-up testing measured from the sidebar edge rather than the button. At 390px, 34px on the left and 14px on the right were outside the control. The tree now extends across the sidebar with indentation inside the controls. Brave touch emulation toggled the Laravel topic from both edges and the text, without navigation. A horizontal hit test across the middle of the row found no misses at 320px, 390px or 1440px. The isolated Docker build passed.

Docker checks passed for lint, typecheck, 90 unit tests, 12 script tests and the builder. The health route logged the existing missing build-time environment warning. A synthetic owner signed in via Better Auth with the project Drizzle adapter on isolated Postgres. A repeated migration was refused and the account remained intact. No production execution, deployment or owner password collection.
