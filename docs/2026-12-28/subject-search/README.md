# Subject search

Reader suggestions use the current chapter tree. The search endpoint accepts an optional subject root slug and filters visible descendants and their root before ranking. A missing or invisible root returns no matches. Omitting the parameter keeps search global, including on filtered catalog pages. No database schema change.

Docker lint, typecheck, 83 unit tests, 17 integration tests on disposable local Postgres and builder passed. The health route still logs missing runtime variables in the isolated builder. Brave verified suggestions and intercepted requests for Mathematics, Probability, the homepage and a filtered catalog. No live database search was tested. The regression covers more than 40 unrelated matches, nested pages and visibility.

To recover, first revert the palette and frame changes, then the optional filter across controller, schema validation, use case and search adapters. Existing callers can omit the parameter.
