# Post view-count update

This update adds durable, deduplicated view counts for IKS posts (videos, photos, notices and PDFs).

## Counting behavior
- A post counts as viewed after at least 50% of its feed card is visible on screen.
- Signed-in users count once per post per account.
- Anonymous visitors count once per post per browser visitor token stored in local storage.
- Repeated scrolling, refreshes, and API retries do not add duplicate views for the same identity.
- The API returns the authoritative total from TiDB and the feed updates the visible count.
- Admin Media Management also displays the count for each item.

## Database
`src/server.js` creates `post_views` automatically during startup. The idempotent SQL is also provided at `database/post-views-migration.sql` and included in `database/schema.sql`. Existing posts start at zero views; historic views cannot be reconstructed.

## API
`POST /api/posts/:id/view` records a unique view and returns `{ views: number }`. Signed-in requests use the account ID; anonymous requests send a random `visitorKey`, which the server hashes before storing. Raw visitor tokens are not stored in the database.

## Validation
Run `npm test` for project structural checks and JavaScript syntax checks. A live TiDB integration test still requires the deployment's database credentials and environment.
