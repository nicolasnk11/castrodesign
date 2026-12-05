<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Keep the institutional portfolio on the index route with section anchors; these sections share one browsing and quotation flow.
- Keep category filtering and case-to-quotation mapping in the browser-safe portfolio module so interaction rules can be tested independently.
- Use semantic monochrome tokens and studio Button variants for the site's visual system; this keeps all sections and controls consistent.
- Use Radix Dialog primitives for full-screen cases and mobile navigation to preserve keyboard access, focus trapping and Escape dismissal.
- Do not claim a quotation was sent until a real delivery channel is configured; keep contact destinations unset rather than inventing addresses.
- Keep quotation URL generation in a browser-safe contact module; the form prepares a WhatsApp message and only the visitor completes its delivery.
- Keep conceptual case data separate from the route; asset pointers and category types provide one consistent source for the grid and case dialog.
