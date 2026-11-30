# Mobile apps

Admin CRUD for Android and iOS app records.

| Layer     | Path                                                             |
| --------- | ---------------------------------------------------------------- |
| Schema    | `packages/database/prisma/schema.prisma` (`MobileApp`)           |
| Migration | `packages/database/prisma/migrations/20261201120000_mobile_apps` |
| API       | `GET/POST /mobile-apps`, `GET/PUT/DELETE /mobile-apps/:id`       |
| Admin     | `/apps`                                                          |

Permissions: `mobile_app.view`, `mobile_app.manage`. Apply the migration on live Postgres with `scripts/db-migrate-live.sh`, then re-seed permissions so existing roles pick up the new keys.
