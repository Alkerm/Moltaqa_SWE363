# Phase 3 Missing Checklist (Flow-Based)

## Missing Pages / UI

- [ ] Add a dedicated student registration page and route (currently only a button exists on student login).
- [ ] Add a report action for **posts** (currently report UI is only visible on club profile page).
- [ ] Add unfollow controls inside Student Settings (`Clubs & Notifications`) to match account-settings flow.
- [ ] Add real media upload control for event create/edit pages (events currently have no upload UI/handler).

## Missing Requirements by Flow

### Admin Flows

- [ ] **FR-1 Club Approval Requests:** add confirm step before final approve/reject action.
Flow gap: admin can approve/reject directly from dialog without explicit confirmation modal.

- [ ] **FR-2 Reports Moderation:** add `Suspend` action option.
Flow gap: current moderation actions are remove/hide/warn only.

- [ ] **FR-2 Reports Moderation:** enforce report-state validation before action.
Flow gap: action is allowed without checking required state (`new`/`in-review`) in UI logic.

- [ ] **FR-3 Club Status Management:** add status history view and transition guidance.
Flow gap: current UI changes status, but does not show historical timeline.

- [ ] **FR-4 Remove/Hide Violating Content:** require reason/category when hide/remove is selected.
Flow gap: internal note is optional and not enforced as policy reason.

- [ ] **FR-5 Issue Warnings:** require warning type selection before send and support optional evidence/report reference.
Flow gap: message is required, but warning type is not validated and evidence link field is missing.

- [ ] **FR-6 Platform Announcements:** implement preview action and scheduled publish validation.
Flow gap: preview button has no behavior; publish date is not validated as future date.

- [ ] **FR-7 Appeals:** add `Modify` decision path in addition to uphold/overturn.
Flow gap: current UI supports only uphold/overturn.

- [ ] **FR-8 Export Reports:** validate date range and show export-size constraint handling.
Flow gap: export runs without date validation (`from <= to`) or size warning flow.

### Club Flows

- [ ] **FR-9 Club Profile Management:** add profile validation rules (required fields, logo file type/size constraints shown and enforced).
Flow gap: save action toasts success without validating required profile fields.

- [ ] **FR-10 Publish Posts:** replace upload placeholder with real file input + file validation.
Flow gap: media area is visual-only; no selected-file state/validation.

- [ ] **FR-11 Create Events + Registration Form:** validate event date is not in the past.
Flow gap: create/update accepts any date as long as field is non-empty.

- [ ] **FR-11 Create Events + Registration Form:** validate registration field definitions before publish.
Flow gap: added fields can remain blank and still be accepted.

- [ ] **FR-12 Edit/Delete Published Content:** add delete confirmation before destructive actions.
Flow gap: post/event delete executes immediately.

- [ ] **FR-13 Upload Media to Posts/Events:** complete upload flow for events and persist media metadata in UI state.
Flow gap: event editors have no media upload workflow.

- [ ] **FR-14 Manage Event Details:** validate time/date format combinations and allow explicit `Online` location option.
Flow gap: location is free text only; no explicit online-mode UX.

- [ ] **FR-16 Notify Followers on Publish:** show notification dispatch result in publish response.
Flow gap: no UI feedback for follower notification processing/log status.

### Student Flows

- [ ] **FR-17 Follow/Unfollow Clubs:** enforce active-club-only follow.
Flow gap: restricted clubs can still be followed from current UI.

- [ ] **FR-18 Email Notifications per Club:** enforce university email availability/verification condition before enabling email toggle.
Flow gap: toggles can always be enabled.

- [ ] **FR-19 Search Clubs by Name:** add minimum-input guidance/rule and relevance/sort strategy display.
Flow gap: simple includes-filter only; no UX for minimum query behavior.

- [ ] **FR-20 Club Profile Browsing:** add hidden/removed post filtering and pagination behavior.
Flow gap: all mock posts for club render directly with no pagination controls.

- [ ] **FR-21 Event Registration:** prevent duplicate registration and validate student ID/email patterns explicitly.
Flow gap: form submit always succeeds; duplicate and pattern checks are missing.

- [ ] **FR-21 Event Registration:** support deadline-closed behavior when registration window is over.
Flow gap: no registration deadline handling in UI.

- [ ] **FR-22 Report Content:** allow report submission with required reason and optional comment.
Flow gap: current form requires both reason and comment; requirement says comment optional.

- [ ] **FR-22 Report Content:** add report action from post cards (feed/profile posts), not only from club header.
Flow gap: cannot report a specific post from post UI.

- [ ] **FR-23 Feed/Updates:** add explicit pagination/loading controls and "all caught up" state for no new items.
Flow gap: feed filters exist, but no load-more/pagination UX.

- [ ] **FR-24 Account Settings (Clubs & Notifications):** add combined management flow for unfollow + preference changes in one screen with explicit save confirmation.
Flow gap: settings screen manages toggles only; no unfollow action there.

## Cross-Flow Consistency Issues to Fix in Stage 2

- [ ] Normalize garbled icon/emoji text rendering across pages (several strings show mojibake characters).
- [ ] Connect catch-all route to `NotFoundPage` component (route exists but component is not assigned).
- [ ] Add basic role-route protection for admin/club/student areas in the frontend flow (even if mocked).

