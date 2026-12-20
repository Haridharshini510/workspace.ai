# workspace.ai | Product requirements and UI handoff

**20 December 2026 · Working tree review · Audience: designer and implementation agent**

> **Assignment for the agent**  
> Adapt the supplied template to the existing React app. Borrow its typography, spacing, navigation patterns, surfaces and controls. Use the routes, data and actions described here. Keep the existing authentication, API clients and server behavior. Remove template demo content and controls without a working destination. Start with Info → item detail → commitment → Timeline, then verify Opportunities, public pages and all alternate states. Report any behavior changes separately.

This document describes the product visible in the current source. **Preserve** means a supported workflow. **Recommended** identifies a UI improvement. **Gap** identifies an implementation limitation to account for during testing. The [earlier product vision](superpowers/01_PRD.md) includes future ideas. Use the current route tree and server contracts when they differ. No particular template is assumed.

## 1. What the product does

Students and early-career professionals often discover an internship, receive a follow-up and get a deadline change in separate messages. They need to know **what happened, what they need to do and when it matters**. A freelancer managing client requests has the same problem.

workspace.ai is a personal workspace. Users sync recent Gmail messages on demand or add records by hand. The app organizes relevant information into **items**, identifies possible next steps, tracks those steps as **commitments** and brings dates together in a **timeline**. Each user sees their own records. There are no shared teams, assignees or admin roles in the UI.

| User question | Destination | Successful outcome |
| --- | --- | --- |
| What came in? | Info | I can sync, scan, filter and correct an item. |
| Does this require action? | Item detail | I can read the reason and see or generate a linked commitment. |
| What did I decide to do? | Commitments | I can update progress without opening a form. |
| Which opportunities have I saved? | Opportunities | I can browse by source and open the original item. |
| What needs attention first? | Timeline | I can separate late, future, finished and undated work. |

**Design priority.** Make titles, dates and next actions easy to scan. Keep context one click away. A successful adaptation lets someone go from an empty account to a tracked deadline without understanding the database or relying on sample data.

### A complete example

Suppose a student adds **Apply for the campus fellowship** as an open opportunity from Unstop, with a deadline next Friday. It appears in Info, in the Unstop group in Opportunities and as an upcoming workspace item. The student opens the item and sees that “apply” indicates action. Generate Commitment creates a linked record in Not Started. The student changes it to In Progress, then Completed.

The timeline can now show **two records with the same title**. The completed commitment represents the student's work. The open opportunity still has a future deadline. Closing the item moves its timeline entry to Completed. Hiding either entry affects its own visibility. Deleting the item removes both records. If Gmail had already generated the commitment, the student could skip generation.

## 2. Product scope

| State | What belongs in the template |
| --- | --- |
| Preserve | Public landing page, Google sign-in, personal profile menu, light/dark theme, manual Gmail sync, manual items, action assessment, linked commitments, opportunity groups and timeline. |
| Partial implementation | Google Calendar has server processing, a sync client, hook and button. No routed page renders the button. The active OAuth route omits Calendar access. Leave it out of live navigation and marketing claims. |
| Server data only | Imported message IDs, thread IDs and context history support matching. The current item detail UI has no message thread or history viewer. |
| Outside this adaptation | Scheduled sync, reminders, notifications, email sending, application submission, external job discovery, LinkedIn or Luma connections, AI chat, team management, billing, analytics and a separate settings area. |

Use **workspace.ai** as the working brand, following the landing page and README. Login still says “MyWorkspace AI”. Recommended copy change: use one name throughout. Source labels such as Devfolio and Luma are ordinary text. They do not establish that a service is connected.

## 3. Navigation and screen requirements

| Route | Access | Main task | Template surface |
| --- | --- | --- | --- |
| `/` | Public | Understand the product and get started | Marketing page |
| `/login` | Public | Sign in with Google | Single sign-in panel |
| `/auth/callback` | Public transition | Complete sign-in | Brief progress screen |
| `/app` | Protected | Review all workspace items | Info, the default home |
| `/app/items/:id` | Protected | Assess an item and see linked work | Detail page with a stable URL |
| `/app/commitments` | Protected | Manage actions | Filterable work list |
| `/app/opportunities` | Protected | Browse opportunities | Collapsible source groups |
| `/app/timeline` | Protected | Review timing and priority | Four counts and grouped entries |
| `*` | Public fallback | Recover from an unknown URL | 404 with a link to `/app` |

### Public pages and account

- **Landing.** Preserve the navigation, hero, problem statement, four-step explanation (Capture, Assess, Commit, Review), final call to action and footer. Both Sign in and Get started lead to `/app`. Show an example of a message becoming an item and a commitment if the template has a product preview. Use fictional content there only. Avoid fabricated testimonials and performance statistics.
- **Sign-in.** Protected routes wait for the session check, then send signed-out visitors to `/login`. A signed-in visitor to Login goes to Info. Provide one Google action, progress feedback and understandable authentication, server and fallback errors. Login mentions terms and privacy, but the router has no legal pages. Avoid dead links.
- **Callback.** Let the existing handler complete sign-in and fetch the profile. Success lands on Info. Missing credentials return to Login. Never display the callback token. Preserve progress and failure handling even if the template has no equivalent screen.
- **App shell.** Keep Info, Commitments, Opportunities and Timeline in that order. Item detail belongs under Info. The logo links to the public home. Keep theme and account controls reachable on every protected route. Show the profile picture or initial, name, email and Sign out. Sign out clears local auth and returns to Login. Theme starts from saved preference or system preference and persists locally.

### Info · the default workspace

**Preserve** a page heading, Sync Gmail, New Item, combinable type/status/priority filters and the result list. Info includes all four types, including opportunities. Clearing an individual filter removes that query parameter. Lists have no server pagination or promised ordering outside Timeline.

Each result shows title, short description, priority, type, status and deadline when present. Opening the record navigates to its detail URL. Edit and Delete act independently without opening detail. New and Edit open forms. Confirm deletion by name with the explicit warning **“This will also delete all linked commitments.”** Cancel leaves data unchanged.

**Recommended** empty account copy: “Sync Gmail or add your first item to start tracking deadlines.” When filters match nothing, offer Clear filters. Keep manual creation available even when Gmail is disconnected.

### Item detail · understanding the next step

Keep Back to items → Info, full title and description, type, status, priority, source, deadline, optional event date and creation date. Separate the assessment from linked commitments. Show its decision and reason together. Each linked record needs its title, priority, status and optional due date. Keep the generation action visible with a pending state and an inline result.

Assessment uses phrase matching on the title and description. It can return **actionable**, **informational** or **uncertain**. It is guidance. The generation endpoint checks for an existing commitment first. A successful HTTP response can mean any of the following.

| Outcome | What happened | Suggested feedback |
| --- | --- | --- |
| `created` | A new linked commitment was saved. | “Commitment created.” Refresh the linked list. |
| `already_exists` | A linked commitment already exists, regardless of status. | “This item already has a commitment.” Show the existing work. |
| `informational` | The rule found an informational message. | Show the reason and explain that no action was created. |
| `needs_review` | The rule could not identify an action. | Show the reason and point to manual creation in Commitments. |

**Gap.** The current hook emits a creation toast for every successful response. The page distinguishes the four outcomes. Follow the response body for both forms of feedback. A request failure needs a retry path. A failed assessment or linked-list request should leave the readable item visible.

### Commitments · tracking work

Preserve New Commitment, status and priority filters, title, description preview, priority, optional deadline, inline status selector, Edit and confirmed Delete. Allow selection of any supported status. Keep the selector unavailable during an update. Deleting a commitment leaves the parent item intact. There is no separate commitment detail route.

**Recommended** replace the raw Workspace Item ID input with a searchable picker backed by the existing item list. Show title and secondary context for duplicate names, preselect the current parent on edit and send the selected ID. If no items exist, guide the user to create one in Info. This is the highest-value usability improvement for manual entry.

### Opportunities · a view of existing items

Request items with `type=opportunity` across all statuses. Group by source, defaulting to Other. Show Unstop, Devfolio, Devpost and Luma first when present, then remaining groups alphabetically. Groups start expanded and can collapse independently. Cards open the same item detail page. Keep this list read-only. Users manage records in Info. Changing the item type changes membership.

**Gap.** Gmail imports use `gmail:<message-id>` as the source. Exact grouping can produce one section per message. Recommended presentation: group those values under Gmail and preserve the stored value when editing. Do not infer a partner integration or sender from the ID.

### Timeline · planning across both record types

Use the four summary counts and sections in this order: **Overdue, Upcoming, Completed, Undated**. Counts cover all matching entries before pagination. Provide Deadline (default) and Priority sorting. Show record kind, title, description preview, status, priority and available date/time. Group dated rows by local day and use a plain list for undated work. Show an empty message per section.

Apply the server rules in this order when interpreting results.

1. Exclude records with `hiddenFromTimeline=true`. Include all other commitments. Include other workspace items only if they have a deadline or event date.
2. Use deadline first, then event date. A record with both contributes one entry. Timeline `source` identifies `workspace_item` or `commitment`, separate from the item's origin.
3. Map completed commitments and closed or expired included items to Completed. Remaining entries with no date go to Undated. An earlier timestamp than server time is Overdue. Everything else is Upcoming. Dismissed commitments still follow the date rules.
4. Deadline order is earliest first with missing dates last. Priority order is Urgent → High → Medium → Low, breaking ties by deadline. Preserve server order when grouping, especially when several priorities share a date.
5. Each section pages independently, default 10 entries per page. Keep the other sections in place. Hide from timeline sends a patch to the appropriate record. It does not delete the record or set its status to Dismissed. The current UI has no restore control.

**Recommended** make Hide from timeline accessible without hover and explain its effect. Avoid implying that every Completed entry represents a successful task. An expired application can be there too.

## 4. Data and form contracts

One user owns many items. One item can have zero or more commitments. An opportunity is an item type. A timeline entry is a projection of an existing record. Neither view needs its own independent store.

| Field | Workspace item | Commitment |
| --- | --- | --- |
| `title`, `description` | Required, trimmed text | Required, trimmed text |
| `type` | `information` (default), `opportunity`, `event`, `announcement` | Absent |
| `status` | `open` (default), `closed`, `upcoming`, `active`, `expired` | `not_started` (default), `in_progress`, `completed`, `dismissed` |
| `priority` | `urgent`, `high`, `medium` (default), `low` | Same values and default |
| `source` | Required free text or imported identifier | Parent supplies context |
| `workspaceItemId` | Absent | Required parent ID, 24 hexadecimal characters |
| `deadline` | Optional date for action | Optional date for action |
| `eventDate` | Optional date for the event itself | Absent |
| `hiddenFromTimeline` | Optional boolean patch | Same |
| `_id`, `createdAt`, `updatedAt` | Server-managed | Server-managed |

Defaults above apply to manual forms. Render human labels from `client/src/lib/constants.ts`. Keep API values unchanged. Prefill edits, show field errors, prevent duplicate submissions, retain input on failure and close on success or explicit cancellation.

**Important side effects**

- Manual item creation saves the item alone. Generation copies its title, description and deadline, starts at Not Started and calculates priority from wording, consequences and proximity to the deadline. An event date alone does not become a commitment deadline. Manual creation can add multiple commitments even though generation stops at the first existing one.
- Any item PATCH, including a timeline hide, runs a server helper that copies the deadline and recalculates priority on **one** linked commitment via `findOne`. Other fields and siblings can differ. The Gmail update path saves the item separately. Do not promise continuous synchronization.
- The forms send date-only strings and omit blank dates. Omitting a date on PATCH leaves the saved value in place. Treat clearing an existing date as unresolved. Test date display around midnight and across time zones before assigning a precise time label.

## 5. Gmail and automation

1. Info checks connection status. While checking, disable sync. When disconnected, explain how to sign out and sign back in. The status response currently returns `lastSyncedAt: null`. Omit any last-sync timestamp.
2. On Sync Gmail, show “Syncing…” and prevent another submission. The server requests up to 50 recent messages excluding sent mail, drafts, spam and trash. Access is read-only. There is no background poll for new mail.
3. Rules filter messages, and uncertain messages can go to a language model through OpenRouter. Previously processed message IDs are skipped. Matching checks thread ID first, then can compare with up to 30 recently updated items using the model. A match can update an existing item and append context. A new item uses the subject and snippet, sender context, inferred type, status, priority and any recognized future date. Users should be able to correct the result.
4. Sync may generate commitments automatically. Action assessment and generation use server rules, while model calls support email classification and matching. Avoid promising perfect extraction, local-only processing or a commitment for every email.
5. Report created and updated counts and any generated commitments. Skipped messages can include duplicates or processing failures. Zero new results is valid. Refresh items, opportunities, commitments and timeline. If sync fails, leave existing content available. Distinguish a sync already in progress (409), rate limiting (429), a timeout (503) and access requiring sign-in.

## 6. How to adapt the template

| If the template includes… | Use it for… |
| --- | --- |
| Sidebar, tabs or navigation rail | Four protected destinations and the active route. Preserve mobile reachability. |
| Dashboard header and action bar | Workspace Items heading, Sync Gmail, New Item and the three filters. |
| Data table, inbox rows or cards | A shared item presentation for Info and Opportunities, with actions enabled only in Info. |
| Detail panel or split view | Full item context, assessment and linked commitments. Keep deep links, refresh and Back working. |
| Task list or status menu | Commitments with inline four-state selection. A binary checkbox loses information. |
| Metric tiles and activity feed | Real Timeline counts and paged sections. Avoid invented trend lines, percentages or revenue. |
| Modal, drawer or sheet | Create/edit forms and explicit delete confirmation. |
| Search, alerts, organization switcher or upgrade prompts | Omit unsupported controls. Keep the account menu and theme switch. |

**Recommended visual treatment**

- Carry over the template's visual system consistently. Current assets include `client/src/assets/logo.png`, Satoshi for interface text, Newsreader for descriptive text, Lucide icons and neutral light/dark surfaces. Keep status and priority legible with text as well as color. Reserve strong red for destructive actions and urgent or overdue work.
- Desktop can use a rail or the current sticky header. At tablet widths wrap filters and actions. On phones keep all four destinations reachable, use a single column, stack date inputs and keep actions clear of fixed navigation. Current mobile navigation sits at the bottom. Test long source values, titles and account emails.
- Use semantic links, labeled icon buttons, visible focus and keyboard-operable menus. Move focus into dialogs, support Escape and return focus to the trigger. Announce pending and result messages. Respect reduced motion. Keep essential controls available on touch.
- Distinguish loading, empty, filtered-empty, populated and failed loads. Offer Retry on read failures. Keep errors next to invalid fields and use toasts for operation results. Avoid replacing a populated page with a full-screen loader during background refresh.

## 7. Engineering reference

The client uses React 19, TypeScript, Vite, Tailwind 4, React Router and TanStack Query. The server uses Express, Passport, Zod, Mongoose and MongoDB. In development Vite proxies `/api` to port 3001. Follow the [repository setup](../README.md) and run `npm run dev` in each package. Keep credentials out of template code and fixtures.

| Change | Start here |
| --- | --- |
| Routes and providers | [App.tsx](../client/src/App.tsx), [AuthContext](../client/src/contexts/AuthContext.tsx), [route and label constants](../client/src/lib/constants.ts) |
| Composition and visuals | [Pages](../client/src/pages), [domain components](../client/src/components), [shared UI](../client/src/components/ui), [styles](../client/src/index.css) |
| Requests and state | [Hooks](../client/src/hooks), [API wrappers](../client/src/api), [client types](../client/src/types), [query defaults](../client/src/lib/query-client.ts) |
| Server contracts | [Routes](../server/src/routes), [validation schemas](../server/src/schemas), [models](../server/src/models), [controllers](../server/src/controllers) |
| Product rules | [Email processing](../server/src/services/emailProcessingService.ts), [generation](../server/src/services/commitmentGenerationService.ts), [linked updates](../server/src/services/commitmentSyncService.ts), [timeline controller](../server/src/controllers/timelineController.ts), [sorting and grouping](../server/src/services/timelineService.ts) |

**API map** · Paths below are relative to `/api`. Keep auth in the existing provider and API client. Google OAuth issues a seven-day JWT. Protected requests use Bearer authentication.

| Method and path | Function |
| --- | --- |
| GET `/auth/google`, GET `/auth/google/callback`, GET `/auth/me` | Start Google consent, handle server callback, read profile. The browser callback is a separate route. |
| GET `/gmail/status`, POST `/gmail/sync` | Read connection state and trigger import. |
| GET, POST `/workspace-items` | List with optional type, status, priority or create. |
| GET, PATCH, DELETE `/workspace-items/:id` | Read, update or delete with linked commitments. |
| GET `/workspace-items/:id/actionability`, GET `/workspace-items/:id/commitments` | Read assessment and linked records independently. |
| POST `/workspace-items/:id/generate-commitment` | Return one of four outcomes. Creation returns 201, other outcomes return 200. |
| GET, POST `/commitments` | List by optional status, priority, workspaceItemId or create. |
| GET, PATCH, DELETE `/commitments/:id` | Read, update status or fields, or delete a single commitment. |
| GET `/timeline` | Optional `category`, `sortBy`, `page` and `limit` (1–100). Full response contains summary, four arrays and pagination. Category response contains entries and pagination. |

**Gap.** Query results stay fresh for 30 seconds by default. Item creation and update currently invalidate only item queries. Commitment updates and deletes can leave the item detail's linked list stale. Verify all affected views immediately after mutations, particularly hiding a workspace item. If fixing this, update the shared hooks and invalidate affected query keys. Avoid a second copy of server state in template components.

## 8. Acceptance checklist for the adapting agent

Use disposable test records. These are verification scenarios for the new UI. They have not been run against a live account as part of this document.

- [ ] Visit a protected URL signed out. Complete Google sign-in, reload, switch theme, open the account menu and sign out. Check callback failure and unknown URLs.
- [ ] With no items, reach both manual creation and Gmail sync. Verify disconnected, pending, zero-result, successful and failed sync states. Repeated sync should skip already processed messages.
- [ ] Create the fellowship example, filter by all three fields, clear filters, edit it and open it from both Info and Opportunities. Collapse one source without disturbing another.
- [ ] Generate once and again. Confirm one linked record and distinct feedback. Try “Your application has been received” for informational and “Campus map” for uncertain, with matching neutral descriptions and no linked work.
- [ ] Create a second commitment manually, change its status inline, filter and delete it. Confirm the parent remains. Cancel an item deletion, then confirm it and verify linked records disappear.
- [ ] Test a past deadline, future event-only item, closed dated item, undated item, undated commitment and dismissed commitment. Check inclusion, counts, both sorts and separate pagination with more than ten entries in one group.
- [ ] Hide each record kind. Verify visibility immediately and after reload, confirm the underlying records remain and check linked deadline/priority side effects.
- [ ] Check keyboard and touch use, light and dark themes, narrow phone, tablet and desktop layouts, long content, failed requests and empty results. Confirm there are no demo routes, fake data or inert controls.
- [ ] Run `npm run build` and `npm run lint` in `client`. If server code changed, run `npm run build` in `server`. Report which flows were exercised, any pre-existing failures and any remaining differences from this brief.
