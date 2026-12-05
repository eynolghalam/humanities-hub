# Architecture rules

- The public book catalog and homepage share a paginated read query and reusable cover card; sorting stays client-side and book type uses existing book categories to avoid schema changes.

- Book covers use a private Cloud Storage bucket with signed URLs and a database trigger guarding cover-path changes; this enforces cover permissions independently of general book editing.
- Home-screen installation uses manifest-only metadata and browser-native installation prompts, without an app-shell service worker, because offline support is not requested.
- Uploaded display images are resized and encoded before storage using shared role-specific presets; originals are not stored to avoid unnecessary storage use.
- Branding uses one site-settings asset bundle for all marks, favicon and a dynamic installation manifest, so an admin update changes every surface.
- Book-source answering uses an authenticated streaming server route with native Responses image/PDF inputs and server-read, RLS-scoped book text; browser-supplied source text is never trusted.- Course, book and lesson reading pages live under the pathless _public layout (no auth guard); AI, exercises and teacher Q&A prompt sign-in in-page, so guests can read without an account.

- Reading bookmarks use per-user RLS records, with per-identity browser fallback for guests; resume restores normalized scroll position without granting completion or XP.
- Reading fonts are self-hosted with upstream licenses and loaded on demand; scoped CSS overrides imported lesson font styling without changing application typography.
- Q&A files use a private question-scoped bucket with the existing asker/staff access rules; uploads validate type and size, optimize images, and clean up on failed message saves.
