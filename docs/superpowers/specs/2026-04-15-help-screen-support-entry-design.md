# Help Screen Support Entry Design

## Problem / Goal

Users from `Мои сообщения` need a clear entry into help flows. The current `Чат-поддержка` card exists visually, but the expected dedicated `Помощь` screen behavior and navigation are not formalized.

Goal for this iteration:
- add a dedicated `Помощь` screen reachable from `Мои сообщения`;
- implement the approved layout (icon + background card + title + description + 2 buttons);
- keep both CTA buttons active and routed to placeholders for now;
- preserve easy switching to real destinations later (Support Chat / FAQ).

## Non-goals

- Implementing full FAQ content and architecture.
- Implementing real support chat routing from Help CTAs.
- Any backend/API integration for Help.
- Redesigning unrelated `Мои сообщения` list behavior.

## Entry Points and User Flow

Primary entry point:
- `Мои сообщения` screen, support card `Чат-поддержка`.

User flow:
1. User opens `Мои сообщения`.
2. User taps `Чат-поддержка`.
3. App opens `Помощь` screen (new screen in chat flow).
4. User sees the help content card:
   - top icon (provided asset),
   - title `Не нашли ответ?`,
   - description text,
   - button `Служба поддержки`,
   - button `Вопрос-ответ`.
5. Tapping `Служба поддержки` opens placeholder route (temporary).
6. Tapping `Вопрос-ответ` opens placeholder route (temporary).

## Navigation Design

Recommended approach: keep Help inside the existing `ChatStack` flow.

Why:
- direct UX relation to `Мои сообщения`;
- minimal route coupling;
- easier to reason about back behavior (`Help -> Chats`).

Current target routing behavior:
- `Служба поддержки` -> placeholder feature `support`.
- `Вопрос-ответ` -> placeholder feature `help`.

Migration-ready routing rule:
- all CTA destinations should be mapped in one local route mapper helper;
- future switch from placeholder to real screens should only change mapper targets.

## Screen Architecture and Layering

Follow project pattern:
- `Help.connected.tsx` -> navigation handlers, copy preparation, assets binding, route mapping.
- `Help.screen.tsx` -> stateless view composition only.
- `index.ts` -> public export.

Optional extraction:
- `components/HelpContentCard.tsx` if screen body grows.

Rules:
- no inline style objects in JSX;
- `StyleSheet.create` only;
- strings and labels resolved in connected layer (Lingui-ready);
- no business logic in view.

## UI Specification

Header:
- title: `Помощь`;
- standard back button.

Body:
- centered main card/container with provided background asset;
- icon at top from provided icon asset;
- title centered: `Не нашли ответ?` (target visual weight: medium/semibold, around size 16);
- description centered:
  `Если вы не нашли ответа на свой вопрос в чат-боте, обратитесь за помощью в Службу поддержки. Также ваш вопрос можно найти в разделе Вопрос-ответ.`
- two centered CTA buttons:
  - `Служба поддержки`
  - `Вопрос-ответ`

Button behavior:
- both active in this iteration;
- both navigate to temporary placeholders.

## Reliability and Error Model

No network dependency for this screen in current scope.

Failure handling:
- if background image asset fails to load, card still renders with fallback color/gradient;
- if route target is not available, handler should fail safely (no crash) and keep user on current screen.

## Logging / Observability

Minimal optional events:
- `help_opened` (screen shown),
- `help_support_pressed`,
- `help_faq_pressed`.

Constraints:
- no sensitive payloads;
- only route/action metadata.

## Testing Plan

Minimum automated coverage:
1. `Help.screen` renders icon, title, description, and both CTA buttons.
2. Pressing `Служба поддержки` triggers navigation to support placeholder.
3. Pressing `Вопрос-ответ` triggers navigation to faq/help placeholder.
4. `Мои сообщения` support card tap opens `Help` screen.

Manual checks:
- visual parity against provided icon/background references;
- alignment and spacing on standard iOS/Android form factors;
- back navigation behavior.

## Incremental Rollout Plan

Step 1 (this task):
- ship Help screen + entry from `Мои сообщения` + placeholder CTA routes.

Step 2 (next task):
- implement dedicated FAQ screen and replace FAQ placeholder target.

Step 3 (future):
- replace support placeholder target with real support flow entry.

## Open Decisions (Deferred)

- Final FAQ screen content model and information architecture.
- Final support destination (existing chat dialog vs dedicated support stack).
