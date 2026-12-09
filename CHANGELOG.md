<!--
DOCUMENT INFORMATION
Document Name: CHANGELOG.md
Author: Bruno DELNOZ / @NoXoZ.be
Email: bruno.delnoz@protonmail.com
Version: v11.0.0
Date / Time: 2026-12-09 CET
Project: NoXoZ AI Voice Control
Short description: Full append-only project release history
-->
# v11.0.0 — 2026-12-09 — Major release

- AutoScroll defaults to ON when no preference exists; explicit saved OFF is preserved.
- Fixed AutoScroll label; same blue/grey state styling as AutoSend, no YES/NO or red/green.
- Preserved v10.5.0 final-scroll logic and Generic UI 7.0.3 GLOBAL.
- Synchronized release metadata and applicable Markdown; deferred PDF update in TODO.md.
- v10.5.0 validated by user on Chromium / ChatGPT; v11.0.0 live validation pending.

# v10.5.0 — 2026-12-09

- Final conversation scroll after generation, before Read Aloud; repeated Chromium user tests passed.

# v10.4.0 — 2026-12-09

- Added AutoScroll diagnostics.

# v10.3.0 — 2026-12-09

- Introduced optional AutoScroll and subsequent scroll targeting correction.

# v10.2.0 — 2026-12-02 — Generic UI 7.0.3 integration

- Base: validated v10.1.1; minor release, display integration only.
- Supplied Generic UI ZIP and its three runtime modules retained unchanged; separate host adapter and theme.
- Four display modes, per-mode geometry, remembered visibility/mode, VIS preference, Developer split, and Reload X restoration follow Generic UI 7.0.3.
- Existing voice controls and action handlers retained; no intended change to dictation, TOS defaults, AutoSend, assistant selection, Read Aloud, or Full Flow sequencing.
- Support link uses the Generic UI component with the existing Stripe destination. Target Folder is not applicable to Voice Control and is not wired.
- Existing v10.1.1 limitations remain outside this release's scope.
- Validation stopped at user request: earlier automated run 46/48 passed; two legacy UI assertions still expect the previous visibility rule and manifest script order. A simulated Chromium UI exercise was completed before the stop request; no live Brave/ChatGPT voice-flow validation performed.

# v10.1.1 — 2026-12-02 — Read Aloud resolver cleanup (baseline)

- Assistant-first resolution for manual and automatic Read Aloud; validated by the user in normal use with the ChatGPT layout kept stable.
- Known intermittent assistant targeting failures remain deferred.

# v10.1.0 — 2026-11-09 — Generic UI shell integration

- Integrated the supplied NoXoZ Generic UI shell without changing voice/business logic.
- Exact display order: BUTTON → MINI → MAXI USER → MAXI DEV, with literal `<` / `>` controls and no wrap-around.
- Ordinary page refresh starts hidden; toolbar icon opens MINI.
- Per-mode position persistence; MINI/MAXI USER/MAXI DEV have independent size persistence.
- Default safe margin 8 px; MAXI USER width 274 px; MAXI DEV width 314 px; p29 minimum 24×24 px for resizable modes.
- `Reload X` preserves the current logical mode and geometry across extension reload + page refresh.
- Removed obsolete direct display navigation from the rendered shell; product actions remain unchanged.


# v10.0.6 — 2026-10-31 20:06 CET — Bruno DELNOZ / @NoXoZ.be — Read Aloud / Full Flow current-UI rebuild

- **FIXED:** `ReadAloud Last Message` now resolves the newest assistant response action row instead of relying on a potentially stale semantic/prose wrapper.
- **FIXED:** the response action toolbar is selected independently from ChatGPT's separate 4-button Read Aloud player; Play/Pause/seek/speed rows cannot steal the third-position fallback.
- **FIXED:** current icon-only ChatGPT response toolbar continues to use the **third action** as the safe positional fallback when no explicit Read Aloud label is exposed.
- **FIXED:** assistant-response completion no longer waits for the Read Aloud toolbar itself; the response stage completes first and Trigger Read Aloud waits in its dedicated gate.
- **FIXED:** automatic Trigger Read Aloud re-resolves a replaced/detached current-response control instead of freezing or falling back to an older assistant response.
- **FIXED:** short/unstable response wrappers no longer automatically invalidate a newly-created post-SEND action row solely because their extracted text matches an old tiny wrapper.
- **PRESERVED:** Full Flow contract `Dictate -> TOS -> AutoSend -> current response -> Read Aloud -> playback end -> next Dictate`.
- **PRESERVED:** TOS microphone/volume engine, AutoSend, Set ReadAloud Mode activation-only behavior, widget layout/CSS, Button/Mini/Maxi User/Maxi Developer modes and prompt-side placement.
- **VALIDATION NOTE:** static/local JavaScript and deterministic fixture tests are executed locally; real Brave/ChatGPT playback remains user-side validation.

---

# v10.0.5 — 2026-10-31 19:16 CET — Bruno DELNOZ / @NoXoZ.be — Read Aloud / Full Flow current-UI hotfix

- **FIXED:** `ReadAloud Last Message` no longer blocks on stale or ambiguous global DOM playback state.
- **FIXED:** a second Read Aloud start is blocked only by an extension-owned pinned session/start-in-progress, not by an unrelated ChatGPT control.
- **FIXED:** current ChatGPT response-local Read Aloud player/audio controls are detected after the third response action is clicked; a response-local Play control can be started once when the player materializes ready/paused.
- **FIXED:** Stop ReadAloud checks the response-local player control before legacy action-button fallbacks.
- **FIXED:** Full Flow startup no longer waits indefinitely because a stale Read Aloud control appears active.
- **FIXED:** assistant-turn enumeration keeps leaf/per-response candidates so multiple replies are not collapsed into one outer DOM container and reported as `baseline===latest`.
- **PRESERVED:** current third-action Read Aloud selection, Set ReadAloud Mode activation-only behavior, TOS microphone/volume logic, AutoSend, panel placement, CSS and all visible modes/controls.
- **VALIDATION NOTE:** static/local tests can validate the state machine and selectors; real Brave/ChatGPT playback remains user-side validation.

---

# v10.0.4 — 2026-10-31 19:03 CET — Bruno DELNOZ / @NoXoZ.be — Manual Read Aloud false-active hotfix

- Fixed `ReadAloud Last Message` being ignored with `Manual start ignored: playback actually active` while no audio was playing.
- Removed signature-only/global icon-change inference from the manual-start playback gate.
- Active playback is now accepted globally only for an extension-owned confirmed session or an explicit Stop/Pause semantic state on the current response.
- Kept the v10.0.3 semantic Read Aloud selector and third-action fallback unchanged.
- No visual/CSS changes; Full Flow, TOS, AutoSend and Set ReadAloud Mode behavior preserved.

---

# v10.0.3 — 2026-10-31 18:51 CET — Bruno DELNOZ / @NoXoZ.be — Read Aloud action and Set Mode fixes

- **Set ReadAloud Mode:** always append/send `activation mode Read Aloud`; never toggle to `désactivation mode Read Aloud`, including on the first click after revisiting a chat with previously enabled state.
- Preserve existing composer text: append without automatically sending when a draft already exists; store `readAloudEnabled=true` only after successful direct submission.
- No new Unload button and no CSS/UI layout changes.

- Base: the complete v10.0.2 release, including its response mutex and post-SEND targeting safeguards.
- Resolve Read Aloud by explicit accessible semantics when present; for unlabeled current ChatGPT icon toolbars, use the third action (index 2) instead of the obsolete fifth action.
- Update manual playback, automatic Trigger Read Aloud, post-SEND response snapshots and completion readiness to share the same action resolution.
- Refuse positional fallback when the third action is explicitly labeled as another command; never use an older response as a substitute.
- Preserve Full Flow, TOS, AutoSend, Set Read Aloud mode behavior, all widget modes and visual styling; no CSS modifications.
- Validation: static JavaScript syntax and deterministic fixture tests; live Brave test required.

---

# v10.0.2 — 2026-10-20 — RESPONSE TARGET & READ ALOUD MUTEX HOTFIX

- **Base:** v10.0.1 FULL source / v10.0.0 P5 ancestry.
- **Bug reproduced:** first automatic Trigger Read Aloud can select the previous assistant answer; second manual/automatic click may start another answer while playback is active.
- **Bug reproduced:** after `/backend-api/f/conversation` finishes, status remains `Waiting current assistant message` because semantic DOM detection sees the previous response (`latest=baseline`, `users=0`, `assistantRoots=1`).
- **Target selection:** snapshot pre-SEND action rows and assistant text; independently find a newly appended action row even without semantic user/assistant DOM attributes; reject old response nodes and old text.
- **Exact target:** preserve the new response's clicked control for automatic Read Aloud and its start/end watch; refuse fallback to an older response.
- **Playback mutex:** maintain a pinned playback session; ignore any second start while it is running.
- **Fail closed:** after a bounded wait for an undetectable answer, exit with `ERROR: current assistant not found / PROMPT` instead of reading the preceding answer or waiting forever.
- **Preserved:** v10.0.1 composer (+) placement; existing TOS, AutoSend, Full Flow, manual drag/reload; Read Aloud fourth/fifth button and Set/Unload changes are still deferred.
- **Tests:** new deterministic `.tests/response-cycle-v10.0.2.test.cjs`, plus placement regression suite; *real Brave validation remains pending*.

---

# v10.0.1 — 2026-10-19

- **Base:** the user-supplied v10.0.0 P5 patch 5 archive. No replacement with an older runtime.
- **UI placement:** replaced forced top-left Developer Maxi startup with compact Mini near the active composer attachment (+) button; no hard-coded screen coordinates.
- **Navigation:** re-anchor after page refresh, extension reload, new chat / Project chat navigation, browser-action reopening and viewport resizing.
- **Manual controls:** preserve drag during the current chat, existing Maxi/Developer selection and Maxi resizing.
- **Upgrade state:** do not clear Full Flow, TOS, AutoSend or Read Aloud flags solely due to the 10.0.1 version increment.
- **Packaging:** restore repository-root `.gitignore`, maintain `.docs/`, `.exports/`, `.old/`, `.tests/` and `.zip/` as ignored private folders, include nested `NoXoZ_AI_VoiceControl-public.zip`, and place all new tests exclusively under `.tests/`.
- **Explicit exclusions:** no change to the 4th/5th Read Aloud action selection in Project chats; no change to the Set Read Aloud / Unload Read Aloud behavior. Both are deferred.
- **Documentation:** README / installation / version references updated; original v10.0.0 Product Guide PDF retained unchanged.

---

# v10.0.0 P5 patch 5 — 2026-10-14

- Freeze the exact post-SEND assistant Read Aloud target and button for the whole playback attempt.
- Automatic Trigger ReadAloud now clicks the exact button captured by the completed-response detector before any scroll/hover can re-render the toolbar.
- Manual ReadAloud Last Message resolves one target once and never switches to another assistant response during retry.
- On current ChatGPT, missing exact Read Aloud control can no longer fall through to a generic Voice Chat / composer control.
- Playback start/end watchers follow the exact clicked control whenever it remains connected.
- Full Flow still continues to Dictate when Read Aloud cannot be started.
- Visible build label: **v10.0.0 P5 patch 5**.

# v10.0.0 P4 patch 4 — 2026-10-14

- Full Flow no longer stops when automatic Trigger ReadAloud fails to enter playback; it skips that playback and continues to the next Dictate cycle when New Transcription + TOS is enabled.
- Retained-transcript AutoSend now waits for a real visible Send button and only declares success after the `/backend-api/f/conversation` request actually starts. The previous unverified Enter fallback is not used for this path.
- Removed the stale response-pipeline lock left behind by an unconfirmed retained-transcript send.
- Read Aloud start now refuses Voice Chat / Voice Mode / Dictate / transcription controls. Explicit Read Aloud semantics are preferred; fifth-slot fallback is allowed only when that slot is not a voice/chat/recording control.
- Dictate auto-start now requires real dictation/microphone semantics; generic compact composer icons can no longer win by geometry alone.
- Visible build label: **v10.0.0 P4 patch 4**.

---

# v10.0.0 P3 patch 3 — 2026-10-14

- Fixed the Full Flow response-completion gate that could remain stuck on `Writing / waiting current Read Aloud button` after the `/backend-api/f/conversation` stream had already completed.
- Removed `latest USER -> assistant toolbar must be DOM_FOLLOWING` as the decisive post-SEND condition. Current ChatGPT layouts can violate that DOM-order assumption.
- The current response is now identified by a post-SEND delta: the newest fifth-button Read Aloud target must differ from the exact fifth-button baseline captured before SEND.
- Added a key+visible-text baseline guard so a harmless re-render of the previous response is not mistaken for the new response.
- Trigger ReadAloud still targets the fifth button (index 4) of the response pinned by the completed SEND cycle.
- No change to the validated `ACTIVATED -> Dictate` startup path or the validated `AutoSend OFF -> Stop Dictation -> transcript back to PROMPT` path.
- Visible build label: **v10.0.0 P3 patch 3**.

---

# v10.0.0 P2 patch 2 — 2026-10-14

- Fixed false Read Aloud-active detection that blocked manual ReadAloud Last Message.
- Fixed ACTIVATED + NT TOS ON being blocked at startup by a stale/false Read Aloud state.
- Fixed automatic Trigger ReadAloud being skipped with `ReadAloud already active / waiting end` when no playback was active.
- Playback start is now validated only on the exact fifth button of the exact targeted assistant response.
- Removed page-global and signature-only playback-start heuristics from the critical gate.
- Stop ReadAloud no longer treats a mere icon/signature difference as proof of active playback.

# CHANGELOG — AI Voice Control

## v10.0.0 CLEANUP BUILD — 2026-10-14

This cleanup build keeps the manifest/runtime version at **10.0.0** and focuses on reducing accumulated runtime complexity without changing the requested flowchart.

- Read Aloud remains the **fifth assistant action button** (`index 4`).
- Manual **ReadAloud Last Message** now resolves the latest assistant action row directly instead of depending on accumulated semantic/prose/hash arbitration.
- Automatic Trigger ReadAloud pins the fifth-button row that is physically **after the latest USER turn** in DOM order.
- A network-complete event no longer pins a possibly stale assistant root before the current response toolbar exists.
- Default widget visibility is consistently persisted as hidden on bootstrap.
- Same-page reinjection clears previous polling intervals before creating new ones.
- Several dead helpers were removed.
- Large historical changelogs were moved out of runtime JavaScript to this file.
- No manifest version bump was performed.

## Historical `content-autosend.js` changelog

```text
 *   v10.0.0 – 2026-10-13 – Public release package and documentation only; functional state machine unchanged from v9.0.7.
 *   v9.0.7 – 2026-10-13 – Recover first-cycle Trigger ON from promoted DOM container; reload opens narrow movable Dev at top-left.
 *   v9.0.6 – 2026-10-13 – Fix Trigger ON on mixed user/assistant DOM nesting; safely recover new answer from completed toolbar.
 *   v9.0.5 – 2026-10-13 – Pin latest assistant AFTER the user turn; honor the pinned target during automatic Read Aloud.
 *   v9.0.4 – 2026-10-13 – Detect NEW assistant after latest user with semantic fallback; pin newest verified reply for Trigger ON.
 *   v9.0.3 – 2026-10-13 – Trigger ReadAloud OFF resumes after verified network completion even when DOM detection is stale.
 *   v9.0.1 – 2026-10-13 – Read Aloud always resolves latest assistant message; stale targets cleared.
 *   v9.0.0 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - AutoSend ON uses the explicit Send Dictated Message button when present;
 *         if missing, finishes dictation, waits for the transcript and sends exactly once.
 *       - A failed automatic Read Aloud start is latched for that response and
 *         returns to PROMPT without retry storms or premature Dictate starts.
 *       - Post-SEND completion requires a NEW assistant answer (not the old toolbar).
 *       - Distinct Thinking/Writing and Read Aloud mutexes remain in place.
 *       - Synchronized extension/runtime and Chromium manifest version to 9.0.0.
 *   v8.12.25 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Restored the proven v8.12.18 TOS timer/microphone-monitor start logic.
 *       - Dictate no longer starts the extension audio monitor prematurely; TOS waits for ChatGPT active-dictation UI exactly as in v8.12.18.
 *       - Current Volume, voiceSeen and silence countdown again advance through the same validated v8.12.18 path.
 *       - Current AutoSend OFF=Stop Dictation / ON=Send Dictated Message actions and response/ReadAloud mutex are preserved.
 *   v8.12.23 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Regression (superseded by v8.12.25):
 *       - Started the TOS microphone monitor immediately after Dictate, which could show live Current Volume while preventing the silence timeout path from progressing.
 *   v8.12.22 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - PROMPT is the canonical start/return state; Full Flow activation preserves the independent NT TOS choice.
 *       - TOS now branches directly: AutoSend OFF clicks Stop Dictation; AutoSend ON clicks Send Dictated Message.
 *       - Any real ChatGPT send, including the normal manual Send button, enters the same Thinking/Writing response pipeline.
 *       - End of Writing is gated by the current response exposing its Read Aloud control.
 *       - Hard response/ReadAloud mutex blocks every Dictate/TOS monitor path until the response and optional playback are complete.
 *   v8.12.21 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Read Aloud completion no longer forces New Transcription + TOS back ON.
 *       - Every sent Full Flow prompt reaches assistant-response completion before Trigger ReadAloud / next-cycle decisions.
 *       - New Transcription + TOS alone decides whether the microphone restarts or Full Flow waits on the normal prompt.
 *   v8.12.20 – 2026-10-13 05:20 – Bruno DELNOZ / ChatGPT
 *       Fixed / cleaned:
 *       - Rebuilt directly from v8.12.18; v8.12.19 MutationObserver response detection removed.
 *       - HAR-validated response completion follows the real /backend-api/f/conversation stream lifecycle.
 *       - PerformanceResourceTiming provides a no-permission fallback if the MAIN-world fetch hook is unavailable.
 *       - Automatic Trigger ReadAloud calls the exact same startPageReadAloudPlayback() routine as manual Read Aloud Last Message.
 *       - Playback end follows the exact clicked slot: Read Aloud -> Stop -> Read Aloud, then starts the next transcription.
 *       - Added requested let panelVisible = false; default.
 *   v8.12.18 – 2026-10-13 04:35 – Bruno DELNOZ / ChatGPT
 *       Fixed / cleaned:
 *       - Replaced the accumulated semantic/prose/toolbar assistant-response arbitration with one canonical DOM-order detector shared by manual Read Aloud, AutoSend baseline and Full Flow.
 *       - New prose-only assistant answers are detected even when older turns still expose semantic assistant attributes.
 *       - Removed obsolete toolbar/read-aloud baseline state from response completion detection.
 *       - Fallback assistant identity now uses response text plus assistant-turn ordinal, never global toolbar position.
 *   v8.12.17 – 2026-10-13 04:22 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Runtime/UI version is synchronized with the 8.12.17 manifest so the loaded content-script build is unambiguous during tests.
 *       - Reload Ext now schedules a page-level reload fallback after requesting chrome.runtime.reload(), ensuring the ChatGPT tab actually receives the freshly reloaded unpacked extension.
 *       - Keeps the v8.12.16 assistant-response detection fix that no longer requires Read Aloud controls before recognizing a completed response.
 *   v8.12.16 – 2026-10-13 04:13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - New assistant-response detection no longer requires the Read Aloud toolbar button to exist before a new response can be recognized.
 *       - Response completion is now detected from the new assistant turn/key plus generation/settling state; Read Aloud readiness is handled afterward by the dedicated trigger gate.
 *       - Prevents intermittent permanent Waiting assistant response when ChatGPT delays or omits the action-row controls.
 *   v8.12.15 – 2026-10-13 04:07 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - AutoSend baseline now selects the newest assistant turn in DOM order across semantic and action-row detection instead of trusting the action row first.
 *       - Post-send response detection uses the same newest-turn arbitration, preventing the previous assistant answer from being read as the new response.
 *   v8.12.14 – 2026-10-13 04:02 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Trigger ReadAloud readiness no longer aborts solely because a stale global pageReadAloudActive flag remains true from the previous cycle.
 *       - The pinned new assistant response local Read Aloud control now takes priority over stale global Stop state, preventing permanent Waiting ReadAloud.
 *   v8.12.13 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Assistant response identity no longer changes when ChatGPT re-renders the same toolbar at a different global button index.
 *       - AutoSend now snapshots the baseline key from the same latest action-row root used by post-send response detection, preventing an older semantic root from becoming the baseline.
 *   v8.12.12 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Full Flow cannot trigger Read Aloud until a new post-send assistant action row and Read Aloud button exist.
 *       - User prompt DOM changes can no longer be mistaken for a completed assistant response.
 *   v8.12.11 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Assistant identity excludes every AI Voice Control button and is independent from User/Developer display mode.
 *       - Toolbar-only responses are promoted to the nearest ancestor containing actual response text.
 *       - The clicked response DOM root remains pinned throughout playback, preventing repeated clicks after reflow.
 *   v8.12.10 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Assistant action rows are promoted to their complete conversation turn for stable response identity.
 *       - Trigger readiness is checked only inside the pinned current response, preventing double clicks on older messages.
 *   v8.12.9 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Added:
 *       - Dedicated Clear Log button next to Copy Log and Export Log in Developer Mode.
 *   v8.12.8 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Trigger ReadAloud ignores stale global Stop controls until the current assistant response has actually been clicked.
 *       Added:
 *       - Dedicated Copy Log button next to Export Log in Developer Mode.
 *   v8.12.7 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Runtime status, transcription, ReadAloud and Developer log updates no longer auto-center or move the widget.
 *       - The user-selected fixed position remains unchanged throughout Full Flow.
 *   v8.12.6 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Trigger ReadAloud now uses the same newest semantic assistant-turn targeting as manual ReadAloud Last Message.
 *       - New-response completion runs before any stale action-toolbar gate, preventing Full Flow from waiting forever.
 *   v8.12.5 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Manual ReadAloud Last Message now pins the newest semantic assistant turn before looking for its controls.
 *       - A still-undetected toolbar on the newest answer can no longer make the previous answer win.
 *   v8.12.4 – 2026-10-10 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - New assistant detection follows the post-send response root/key instead of requiring an increasing global toolbar index.
 *       - Assistant thinking/writing is reported separately from ReadAloud playback/end states.
 *       Added:
 *       - Dedicated Export Log button to the right of the Developer Mode title.
 *   v8.12.3 – 2026-10-10 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - AutoSend records the last assistant action toolbar position before submission.
 *       - Trigger ReadAloud refuses every pre-existing toolbar and waits for a newly appended assistant toolbar.
 *       - The new toolbar root is pinned for playback, completion detection and loop restart.
 *   v8.12.2 – 2026-10-10 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Trigger ReadAloud end is detected from the exact clicked slot returning from Stop to its saved speaker signature.
 *       - Stale global Stop detection can no longer trap Full Flow in Waiting ReadAloud after playback ends.
 *   v8.12.1 – 2026-10-10 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Trigger ReadAloud pins the completed new assistant response before clicking, preventing an older response from playing first.
 *       - Full Flow waits for the composer controls to settle, reveals them and restarts New Transcription + TOS after playback.
 *       Preserved:
 *       - All validated v8.11.12 and v8.12.0 behavior.
 *   v8.12.0 – 2026-10-10 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Full Flow now restarts New Transcription + TOS immediately after triggered ReadAloud finishes.
 *       - Enabling AutoSend sends the retained transcript immediately when AutoSend OFF had paused the flow.
 *       Preserved:
 *       - All validated v8.11.12 ReadAloud, TOS, AutoSend pause, response detection and UI behavior.
 *   v8.11.12 – 2026-10-09 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Last-message ReadAloud is pinned to the newest assistant turn and cannot alternate to an older answer.
 *       - Stop ReadAloud targets only the confirmed active playback control and can no longer start another answer.
 *       - New Transcription + TOS OFF cancels recording/restart state and blocks every automatic microphone restart.
 *       - AutoSend OFF is a hard wait after transcription until an explicit manual action.
 *       - New assistant completion uses a stable post-send turn key and generation-state gate.
 *       - Trigger ReadAloud OFF skips playback and resumes the microphone only after the new answer is complete.
 *       - Trigger ReadAloud ON starts once, waits for confirmed completion, then resumes the microphone.
 *   v8.11.10 – 2026-10-09 – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Mini mode reuses the dynamic status element at the bottom above the version/footer.
 *       - Mini status matches Export compact Ready-style appearance; no top MINI mode banner.
 *       - Keep the original status below the header in Maxi and hidden in Button mode.
 *       Preserved:
 *       - All existing runtime operations, Read Aloud, transitions, UI controls and IDs.
 *
 *   v8.11.02 – 2026-10-09 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Export-parity gray idle / blue hover / blue active state for Voice controls.
 *       - Global NOT ACTIVATED defaults to gray, not blue; playback button reflects activity.
 *       - Moved ChatGPT/Claude switch to Developer header to remove the extra footer-width action.
 *       - Maxi footer hides duplicate version; Mini retains compact version like Export.
 *       Preserved:
 *       - All voice-flow, V2T, AutoSend, Read Aloud, reload and platform switching logic.
 *
 *   v8.11.01 – 2026-10-09 – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Aligned Voice Control status placement with ChatGPT Export (below header).
 *       - Matched ChatGPT Export v7.0.0 p25 UI geometry and palette in all modes: gray idle, blue active, red accents -> purple (CSS-only).
 *       - Preserved two-line status messages, accessible buttons and all voice-flow operations.
 *       - All selectors and previous JavaScript functions retained.
 *
 *   v8.11.00 – 2026-10-09 – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Adopted Purple Neon theme in Maxi User, Maxi Dev, Mini and Button layouts.
 *       - Developer Maxi default width aligned to the broad Export-family panel reference (552 px, remains resizable).
 *       - Switched extension toolbar assets to a legible neon-purple V badge.
 *       - Restyled donation pill with ivory background and purple text, outline and glow.
 *       Preserved:
 *       - Voice flow, silence/V2T, AutoSend, ReadAloud action-row 4th-button fallback,
 *         controlled retry, stop flow, platform switching, resize and storage behavior.
 *
 *   v8.10.12 – 2026-10-03 08:43 CEST – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Corrected the current ChatGPT Read Aloud fixed action slot from the fifth button to the fourth button.
 *       - Assistant action-row detection now accepts rows with at least four buttons and resolves row[3].
 *       - Manual and automatic ReadAloud start/stop confirmation keep the v8.10.11 controlled-retry logic on the corrected fourth slot.
 *       Preserved:
 *       - Legacy More-menu fallback and all unrelated VoiceControl behavior remain unchanged.
 *
 *   v8.10.11 – 2026-10-03 08:23 CEST – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - ChatGPT current action-row Read Aloud now resolves the fifth assistant action button even when CSS keeps it transparent until hover.
 *       - Manual ReadAloud Last enters active state only after ChatGPT confirms playback by exposing Stop or changing the fifth action icon.
 *       - Automatic Trigger ReadAloud uses the same fifth-slot readiness and performs at most one controlled retry when playback does not start.
 *       - Removed the recent-click-only false positive that could report ReadAloud active even when no Stop state appeared.
 *       Preserved:
 *       - Legacy More-menu fallback, Stop ReadAloud, AutoSend, TOS, UI modes, Claude profile, reload bridge, and existing workflow remain unchanged.
 *
 *   v8.9.2 – 2026-06-30 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Default Time of Silence restored to 3 seconds.
 *       Preserved:
 *       - Reload Extension v8.9.1 behavior unchanged.
 *       - No Full Flow, ReadAloud, AutoSend, UI, CSS or selector behavior changed.
 *
 *   v8.9.1 – 2026-06-30 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Reload Extension now uses the same direct storage-flag/runtime-reload bridge as ChatGPT Export v3.1.3.
 *       - Content script sends only CGAS_RELOAD_EXTENSION after setting cgas.refreshAfterReload.
 *       Preserved:
 *       - No Full Flow, ReadAloud, AutoSend, TOS, UI, CSS or selector behavior changed.
 *
 *   v8.9.0 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Stable checkpoint release derived from v8.2.1.
 *       - Moved Reload Extension from the main button stack to a tiny developer reload control next to the version badge in MAXI mode.
 *       Preserved:
 *       - Full Flow, TOS, AutoSend, Trigger ReadAloud auto, Restart loop, Set ReadAloud Mode, ReadAloud Last and Stop ReadAloud behavior unchanged.
 *
 *   v8.2.1 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Version bump only for Reload Extension validation after v8.2.0.
 *       Preserved:
 *       - No functional behavior changed.
 *
 *   v8.1.9 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Reload Extension now uses a two-step prepare/execute background bridge so the old content script receives an acknowledgement before chrome.runtime.reload() invalidates the extension context.
 *       - Trigger ReadAloud auto now retries the last-assistant-message ReadAloud action when ChatGPT exposes ReadAloud but playback does not start on the first attempt.
 *       Changed:
 *       - Default Time of Silence is now 5 seconds.
 *       Preserved:
 *       - Set ReadAloud Mode append behavior from v8.1.5.
 *       - TOS monitoring, AutoSend, ReadAloud Last, Stop ReadAloud and restart loop behavior are otherwise unchanged.
 *
 *   v8.1.5 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Set ReadAloud Mode no longer auto-sends when existing user text is already present in the composer.
 *       - Set ReadAloud Mode keeps appending activation/deactivation text after existing transcribed text and leaves the final send decision to the user.
 *       Preserved:
 *       - Reload Extension behavior remains unchanged from v8.1.4.
 *       - Full Flow, TOS, AutoSend, ReadAloud Last, Stop ReadAloud, Trigger ReadAloud auto and restart loop are not otherwise changed.
 *
 *   v8.1.4 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Reload Extension now asks the background service worker to reload the unpacked extension first, then refresh the ChatGPT tab after the runtime restarts.
 *       - Set ReadAloud Mode now targets the active/non-empty composer before appending so existing transcribed text is preserved.
 *
 *   v8.1.2 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Reload Extension restored to the working page-refresh-first bridge behavior.
 *       - Widget status messages now expose the full text through a two-line status area and tooltip.
 *       - Set ReadAloud Mode now appends its activation/deactivation text after existing composer content instead of replacing it.
 *       - Manual ReadAloud Last now clears its active state after playback ends.
 *       - Manual ReadAloud Last and Stop ReadAloud now continue the Full Flow next step when Full Flow is ACTIVATED.
 *
 *   v8.1.1 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Reworked ReadAloud Last / Stop / automatic Trigger ReadAloud to target the last assistant message More menu first.
 *       - Added pointer-event based user-click simulation with centered coordinates for ChatGPT menu actions.
 *       - Reload Extension now uses the background reload bridge before refreshing the page.
 *
 *   v8.1.0 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Removed false voice-recording blocking from Set ReadAloud Mode and manual ReadAloud Last Message.
 *       - Automatic Trigger ReadAloud no longer stops on stale voice-recording evidence after AutoSend.
 *       - Full Flow ACTIVATED enables the full loop controls and arms an immediate voice start attempt.
 *       - Added a dedicated voice-start selector separate from transcription validation.
 *       - ReadAloud action lookup now checks direct buttons and the More menu before failing.
 *
 *   v7.9.5 – 2026-06-16 – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Visible widget title is AI Voice Control in MAXI and MINI modes.
 *       - Manual ReadAloud controls remain independent from Full Flow ACTIVATED / NOT ACTIVATED.
 *       - Claude remains the unchanged clone profile of the validated ChatGPT runtime for later adaptation.
 *       - No ChatGPT selector or runtime workflow was changed.
 *
 *   v7.9.1 – 2026-06-16 – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Canonical project name changed to NoXoZ_AI_VoiceControl.
 *       - Corrected the visible developer handle to @NoXoZ_be.
 *       - Set ReadAloud Mode, ReadAloud Last Message and Stop ReadAloud now work even when Full Flow is NOT ACTIVATED.
 *       - Stable v7.9 toolbar bridge, modes and runtime behavior otherwise preserved.
 *
 *   v7.8 – 2026-06-14 – Bruno DELNOZ / ChatGPT
 *       Regression reset:
 *       - Restored the stable v7.0 toolbar, mode switching and Reload Extension logic.
 *       - Toolbar click hides/shows the widget without changing its current mode.
 *       - Minus: MAXI → MINI, then MINI → button.
 *       - Double-click button: button → MINI.
 *       - Plus: any non-MAXI mode → MAXI.
 *       - Removed all manual resizing code.
 *       Preserved:
 *       - ReadAloud and voice recording remain mutually exclusive.
 *       UI:
 *       - Kept the high-contrast ReadAloud colors and larger MAXI typography.
 *
 *   v7.0 – 2026-06-14 – Bruno DELNOZ / ChatGPT
 *       Final UI redesign:
 *       - Larger Voice Flow title and slightly smaller ACTIVATED / NOT ACTIVATED control.
 *       - New TR + TOS, AutoSend and Trigger ReadAloud use color-only states: green ON, pastel blue OFF.
 *       - Dedicated ReadAloud action group moved below status, with one green group contour.
 *       - Set ReadAloud Mode is pink when inactive and green when active.
 *       - ReadAloud Last Message and Stop ReadAloud remain pastel pink.
 *       - MINI exposes the four main controls plus ReadAloud Last / Stop in a compact green group.
 *       - Platform selector shows only ChatGPT or Claude.
 *       - @NoXoZ_be opens a versioned feedback email to noxoz_be@proton.me.
 *       - Runtime behavior remains identical to v6.0.
 *
 *   v6.0 – 2026-06-14 – Bruno DELNOZ / ChatGPT
 *       Functional:
 *       - New Transcription + TOS can be pre-armed during assistant thinking/writing.
 *       - Pre-arming never starts the microphone before the pending ReadAloud cycle is complete.
 *       - Active ReadAloud still blocks a real new voice start.
 *       UI:
 *       - Product title renamed from AutoSend to Voice Flow.
 *       - Full Flow button renamed to ACTIVATED / NOT ACTIVATED.
 *       - Active state remains green; inactive state is light pastel blue.
 *       - Set ReadAloud inactive, ReadAloud Last and Stop ReadAloud use the same pastel-blue family.
 *       - Runtime Platform / Mode ChatGPT-Claude is visible in MAXI only, hidden in MINI.
 *
 *   v5.9 – 2026-06-14 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Voice recording and ReadAloud are now mutually exclusive.
 *       - Manual V validation still triggers AutoSend when New Transcription + TOS is NO.
 *       - Reload Extension anchors MAXI at the requested lower-right position instead of centering it.
 *       - ChatGPT runtime mechanics otherwise remain unchanged.
 *
 *   v5.8 – 2026-06-14 – Bruno DELNOZ / ChatGPT
 *       UI/defaults:
 *       - Startup and Reload Extension open directly in MAXI mode.
 *       - Full Flow defaults to NO; New Transcription + TOS, AutoSend and Trigger ReadAloud default to YES.
 *       - Mini mode is slightly wider.
 *       - Reload Extension is visible only in MAXI mode.
 *       - VoiceFlow mechanics from v5.7 are unchanged.
 *
 *   v5.7 – 2026-06-14 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - AutoSend NO now leaves an explicit unsent transcript draft state.
 *       - TOS NO → YES from that draft starts fresh voice recording instead of replaying old ReadAloud.
 *       - Stop ReadAloud always targets the real Stop action and consumes the current triggered playback.
 *
 *   v1.0.0 – 2026-06-05 18:00 CEST – Bruno DELNOZ / ChatGPT
 *       Added:
 *       - Minimal separate browser extension runtime.
 *       - Single ON/OFF flow switch.
 *       - Time Of Silence seconds setting.
 *       - Microphone threshold setting.
 *       - Live microphone volume meter.
 *       - Silence-triggered click on ChatGPT transcription validation control.
 *       - Automatic send of the generated transcript after validation.
 *
 *   v1.0.1 – 2026-06-05 18:35 CEST – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - UI-only pass: narrower vertical widget, calmer colors, mini/maxi mode.
 *       - Fixed drag expansion by clearing bottom/right when storing top/left.
 *       - Mini mode shows only the ON/OFF button; double-click restores full widget.
 *
 *   v2.0.0 – 2026-06-05 19:10 CEST – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Runtime renamed to v2.0.0 after functional validation.
 *       - Default state on install/version change: OFF, TOS 3 seconds, THR 20.
 *       - UI-only redesign: compact vertical graphite widget, no blue/red/purple theme.
 *       - Scope locked: no microphone/start-transcription trigger; only finish visible V and send.
 *
 *   v2.1.0 – 2026-06-05 19:45 CEST – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - UI pass: narrower full widget and brighter lime contour for dark mode visibility.
 *       - Mini button kept compact and draggable.
 *       - Strict one-shot behavior: after successful send, runtime switches OFF.
 *       - Pending-send lock prevents a second V click while waiting for transcript text.
 *
 *   v3.0.0 – 2026-06-05 20:30 CEST – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Major closure version for the personal mini runtime.
 *       - Default state on install/version change: OFF, TOS 5 seconds, THR 20.
 *       - Brutal one-shot guard: one V click maximum, one Send attempt maximum, then OFF in all paths.
 *       - Stepper labels simplified from -5/+5 to −/+.
 *       - Added visible bottom version badge.
 *
 *   v3.1.0 – 2026-06-05 21:15 CEST – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Removed premature pending-send timeout after V click.
 *       - After V click, microphone monitoring is stopped and the runtime waits for transcript text.
 *       - Send is attempted once only after transcript text appears and stabilizes, then runtime switches OFF.
 *       - Prevents the runtime from going OFF before slow ChatGPT transcription finishes. *
 *   v4.0.0 – 2026-06-05 21:45 CEST – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Major version after real loop/timeout bug identification.
 *       - After V click, the runtime waits indefinitely for slow ChatGPT transcription text.
 *       - Missing Send button no longer switches the widget OFF prematurely.
 *       - Send is attempted once when transcript text is stable and Send is visible.
 *       - Runtime switches OFF only after a Send attempt, duplicate-send guard, or explicit user OFF.
 *       Added:
 *       - Project CHANGELOG.md delivered as a first-class repository file.
 *
 *   v4.0.1 – 2026-06-05 22:55 CEST – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Hardened runtime against unhandled TypeError in Chrome/Brave content-script context.
 *       - Added safe chrome.storage fallback when the script is evaluated outside extension context.
 *       - Added safe closest/querySelectorAll wrappers for DOM edge cases.
 *       - Wrapped monitor intervals and main bootstrap with error logging instead of killing the loop.
 *
 *   v4.0.2 – 2026-06-06 06:50 CEST – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Added browser action icon toggle through background service worker messaging.
 *       - Added visible/hidden widget state.
 *       - When restored from the extension icon, the widget is forced visible, full-size, and centered in the viewport.
 *       - Stored widget coordinates are clamped/recentered when they are outside the current viewport.
 *
 *   v4.0.6 – 2026-06-06 07:10 CEST – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Hardened toolbar icon show/hide for already-open ChatGPT tabs.
 *       - Background can now inject the content script on demand before retrying the toggle.
 *       - Toolbar action now behaves as strict show/hide, then show centered full widget.
 *
 *   v4.1.9 – 2026-06-10 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Rebased from v4.1.7 stable flow.
 *       - ON outside voice recording waits for ReadAloud, then starts transcription immediately.
 *       - TOS remains reserved for active voice recording flow.
 *
 *   v4.2.0 – 2026-06-10 – Bruno DELNOZ / ChatGPT
 *       Added:
 *       - Trigger ReadAloud toggle, default NO.
 *       - When enabled, auto flow reads the last assistant message before restarting transcription.
 *       Changed:
 *       - Global ON stays ON after successful send to allow a continuous local voice loop.
 *
 *   v5.0.0 – 2026-06-10 – Bruno DELNOZ / ChatGPT
 *       Added:
 *       - Mini/maxi/button display modes.
 *       - Small + button before AutoSend to switch to maxi mode.
 *       Changed:
 *       - Manual ReadAloud Last control moved out of mini mode and shown only in maxi mode.
 *       - Manual ReadAloud Last control no longer changes visual state automatically during trigger playback.
 *
 *   v5.1.0 – 2026-06-14 – Bruno DELNOZ / ChatGPT
 *       Added:
 *       - Dual platform mode selector below Reload Extension.
 *       - ChatGPT and Claude profiles are stored as separate runtime modes.
 *       - Claude.ai host permissions and content-script matching.
 *       Changed:
 *       - Claude mode initially reuses the validated ChatGPT workflow until Claude DOM selectors are supplied.
 *
 *   v5.0.3 – 2026-06-10 – Bruno DELNOZ / ChatGPT
 *       Added:
 *       - Voice command parser for transcribed commands prefixed by `command`.
 *       - Supported commands: command send on/off, command global on/off, command trigger read aloud yes/no.
 *       Changed:
 *       - Recognized command transcripts are executed locally, cleared from composer, and never sent to ChatGPT.
 *
 *   v5.0.2 – 2026-06-10 – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Low-impact runtime pass: throttled DOM status/volume updates.
 *       - Reduced ReadAloud readiness polling while ChatGPT is thinking/writing.
 *       - No change to validated v5 full-flow behavior.
```

## Historical `background.js` changelog

```text
 *   v9.0.1 – 2026-10-13 – Runtime version synchronized; existing network hook preserved.
 *   v8.12.24 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       - Package/runtime metadata synchronized with the prompt-centered Full Flow state machine.
 *       - Existing MAIN-world conversation lifecycle hook preserved for manual and dictated SEND detection.
 *   v8.12.21 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       - Full Flow state-machine alignment: Read Aloud completion preserves the independent New Transcription + TOS choice.
 *       - Existing conversation lifecycle bridge and toolbar/reload behavior preserved.
 *   v8.12.20 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       - Added MAIN-world ChatGPT conversation fetch lifecycle bridge for Full Flow response completion.
 *       - Existing toolbar/reload behavior preserved.
 *   v8.12.18 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       - Package/runtime metadata synchronized with v8.12.18.
 *   v8.12.17 – 2026-10-13 – Bruno DELNOZ / ChatGPT
 *       - Version metadata synchronized.
 *       - On manifest-version change, open ChatGPT/Claude tabs are refreshed once so stale content scripts cannot keep the previous build alive.
 *       - Existing reload bridge preserved.
 *   v8.11.07 – 2026-10-09 – Bruno DELNOZ / ChatGPT
 *       - Version metadata alignment; runtime unchanged.
 *   v8.11.02 – 2026-10-09 – Bruno DELNOZ / ChatGPT
 *       - Metadata alignment; background runtime unchanged.
 *   v8.11.01 – 2026-10-09 – Bruno DELNOZ / ChatGPT
 *       - Version metadata sync for Export-family control styling; runtime untouched.
 *   v8.11.00 – 2026-10-09 – Bruno DELNOZ / ChatGPT
 *       - Metadata synchronized with Purple Neon 8.11.00 release; runtime untouched.
 *   v8.9.1 – 2026-06-30 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Reload Extension ported to the stable ChatGPT Export v3.1.3 pattern: storage flag from content, direct CGAS_RELOAD_EXTENSION message, chrome.runtime.reload(), then background refreshes ChatGPT tabs after service worker restart.
 *       Guard:
 *       - Do not refactor this Reload Extension bridge again unless the user explicitly orders it.
 *       Preserved:
 *       - Toolbar show/hide injection behavior unchanged.
 *
 *   v8.9.0 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Stable checkpoint metadata update derived from v8.2.1.
 *       Preserved:
 *       - Reload Extension background behavior unchanged from v8.2.1.
 *
 *   v8.2.1 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Version bump only for Reload Extension validation after v8.2.0.
 *
 *   v8.1.9 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Reload Extension now uses a two-step prepare/execute bridge: the background stores the source tab and acknowledges first, then performs chrome.runtime.reload(), then refreshes ChatGPT after runtime restart.
 *
 *   v8.1.5 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Changed:
 *       - Version metadata only.
 *       Preserved:
 *       - Reload Extension background behavior remains unchanged from v8.1.4.
 *
 *   v8.1.4 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Reload Extension now stores the current tab, reloads the unpacked extension runtime first, then refreshes the ChatGPT tab after background restart.
 *
 *   v8.1.2 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Reload bridge accepts the direct reload message used by the content script and preserves the working page-refresh-first behavior.
 *
 *   v8.1.1 – 2026-06-28 – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Reload bridge now refreshes the active tab before reloading the extension runtime.
 *
 *   v7.9.5 – 2026-06-16 – Bruno DELNOZ / ChatGPT
 *       Version metadata only; runtime behavior unchanged.
 *
 *   v7.9.1 – 2026-06-16 – Bruno DELNOZ / ChatGPT
 *       Metadata-only update for the canonical NoXoZ_AI_VoiceControl project name and v7.9.1 package.
 *
 *   v7.9 – 2026-06-15 – Bruno DELNOZ / ChatGPT
 *       Compatibility note:
 *       - Kept for source history; v7.9 no longer declares a service worker.
 *
 *   v7.8 – 2026-06-14 – Bruno DELNOZ / ChatGPT
 *       Regression reset:
 *       - Restored the stable v7.0 toolbar show/hide bridge.
 *       - Restored the stable v7.0 Reload Extension handler.
 *
 *   v4.0.2 – 2026-06-06 06:50 CEST – Bruno DELNOZ / ChatGPT
 *       Added:
 *       - Chrome/Brave toolbar action click handler.
 *       - Sends a toggle message to the active ChatGPT tab content script.
 *
 *   v4.1.5 – 2026-06-06 07:10 CEST – Bruno DELNOZ / ChatGPT
 *       Fixed:
 *       - Toolbar icon now works on already-open ChatGPT tabs by injecting the content
 *         script and CSS on demand when no listener answers yet.
 *       - Removed brittle URL gating based on tab.url, because tab.url can be absent
 *         depending on permissions/browser state.
 *       - Strict show/hide behavior: click hides visible widget; next click restores it
 *         as full widget centered in the viewport.
```

## v10.0.0 P1 patch 1 — 2026-10-14

- Manual **ReadAloud Last Message** now prefers the actual latest assistant conversation turn and its fifth action button; global geometry detection is fallback only.
- Full Flow activation with **New Transcription + TOS ON** no longer lets a stale Read Aloud DOM heuristic block the initial Dictate start from PROMPT.
- Existing hard mutexes for real Thinking/Writing and extension-owned Read Aloud remain in place.
- Visible runtime/build label is now **v10.0.0 P1 patch 1** in the widget, footer, tooltip and exported developer logs.
- Manifest runtime version remains **10.0.0**; `version_name` identifies the P1 patch build.
- AutoSend OFF -> Stop Dictation -> transcript in PROMPT path is left unchanged because the supplied test confirmed it works.
