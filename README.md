<!--
PATH: README.md
PROJECT: NoXoZ AI Voice Control
VERSION: v11.0.0
AUTHOR: Bruno DELNOZ / @NoXoZ.be
DATE: 2026-12-09 CET
PURPOSE: Public overview, workflows and user reference
-->

# AI Voice Control — by NoXoZ.be

**Release v11.0.0** · Brave / Chrome / Chromium · Manifest V3


## Generic UI shell (7.0.3 GLOBAL)

Integrates the supplied Generic UI 7.0.3 unchanged, through a host adapter and palette. See `GENERIC_UI_SPECIFICATIONS.md` and `ui/GENERIC_UI_INTEGRATION_README.md` for the supplied contract. Four display modes, remembered mode, VIS, independent geometry, Developer split and Reload X are UI changes only. Target Folder is not applicable to this extension.

> **Independent software.** Not affiliated with, endorsed, sponsored or officially connected to OpenAI or Anthropic.

AI Voice Control provides a browser-side **hands-free conversational workflow** for supported AI chats. It uses the website's own dictation and Read Aloud controls, with configurable silence detection, optional automatic sending, response completion detection and automatic conversation continuation.

**Release policy:** v11.0.0 builds on v10.5.0, validated by the user over repeated Full Flow cycles on Chromium / ChatGPT. This release changes AutoScroll default and appearance only; the final-scroll mechanism and other flow logic are preserved. Live validation of v11.0.0 remains pending. Brave and Chrome are compatibility targets.

## Main features

- **Full Flow ACTIVATED / NOT ACTIVATED:** master controller; OFF permits normal use of the ChatGPT prompt and selected manual actions.
- **New Transcription + TOS:** start/stop the extension-controlled dictation stage; **Time Of Silence** (seconds) determines when a spoken turn is finished.
- **Threshold:** adjustable microphone amplitude trigger for voice/silence recognition.
- **AutoSend:** choose automatic submission or retain a transcript in the normal prompt.
- **AutoScroll:** enabled by default when no preference is stored; blue when active, grey when inactive, with a fixed label. Scrolls the conversation to the bottom after response generation and before automatic Read Aloud. Explicit OFF preferences are retained.
- **Trigger Read Aloud:** automatically read the new assistant response after generation completes, or skip playback and proceed.
- **Read Aloud Last Message** and **Stop Read Aloud:** manual playback and manual interruption, independently of the automatic trigger. A manual stop during Full Flow should continue to the following stage.
- **Set Read Aloud Mode:** always request `activation mode Read Aloud` in the current chat (distinct from triggering the site's playback button); repeated clicks never request deactivation.
- **Modes:** Button, Mini, Maxi User, Maxi Developer; adjustable positioning and sizes where supported.
- **Developer controls:** diagnostic status, Copy Log, Export Log, Clear Log, and Reload X for testing.
- **Optional Donate button:** opens Stripe only following an explicit click.

## Full Flow: prompt-centered lifecycle

1. **PROMPT** is the initial and return state. You may write or edit text and attach files normally.
2. With **Full Flow ON** and **New Transcription + TOS OFF**, remain at PROMPT: no dictation is started automatically.
3. With **New Transcription + TOS ON**, the extension clicks the website's **Dictate** control and waits for microphone/dictation readiness.
4. Once voice input is detected, a continuous silence interval of the configured length finishes the dictation turn.
5. **AutoSend OFF:** click **Stop Dictation**, wait for transcription to appear in PROMPT, then stop and wait for user action. At that point, the user can edit, click Send manually, re-arm dictation, or switch AutoSend ON to send the retained transcript.
6. **AutoSend ON:** use the named **Send Dictated Message** control if it is available; otherwise finalize dictation, wait for the transcript to stabilize and submit the composer once through the ordinary Send action.
7. The extension waits for **the current new assistant message** to complete, using the site response lifecycle and the current rendered answer/action controls.
8. **AutoScroll:** when enabled, perform the final conversation scroll after Thinking/Writing and before Read Aloud.
9. **Trigger Read Aloud ON:** click Read Aloud for the current assistant answer, wait for actual playback, and then for its completion or a manual Stop. **OFF:** skip the playback stage.
10. If Full Flow remains active and New Transcription + TOS is ON, restart Dictate for the next turn. Otherwise return to PROMPT and wait.

**Mutual exclusion:** normal operation prevents a new dictation stage from overlapping assistant Thinking, Writing or Read Aloud playback. Manual control changes during an active stage affect subsequent steps according to the active state.

## Toggle combinations

| Full Flow | New Transcription + TOS | AutoSend | Trigger Read Aloud | Expected result |
|---|---|---|---|---|
| OFF | any | any | any | No automatic loop; manual Read Aloud controls remain available. |
| ON | OFF | any | any | Remain at PROMPT; no automatic recording. |
| ON | ON | OFF | any | Transcribe and retain prompt; do not send automatically. |
| ON | ON | ON | OFF | Dictate, transcribe, send, wait for answer, skip playback, dictate again. |
| ON | ON | ON | ON | Full voice cycle with the new answer read aloud before next dictation. |

**Switching AutoSend OFF → ON with retained text:** sends the retained completed transcript rather than discarding the draft. A deliberate manual Send also enters the response pipeline.

## Interface modes

| Mode | Intended use | Notes |
|---|---|---|
| Button | Minimal footprint | Expand or switch mode when controls are needed. |
| Mini | Compact day-to-day control | Short labels and live status. |
| Maxi User | Full daily controls | Resizable widget. |
| Maxi Developer | Diagnostic and testing | On Reload Ext/page bootstrap, upper-left (4,4), approximately 300 px wide; drag/resize is supported. |

**User / Developer** changes diagnostics and panel presentation, not the intended underlying voice-flow behavior. Switching between Mini and Maxi while recording is supported by the UI but should be retested after major website changes.

## Control reference

| UI control | Function |
|---|---|
| ACTIVATED / NOT ACTIVATED | Turn the global Full Flow on or off. |
| New Transcription + TOS | Enable new voice dictation after prompt/response stages. |
| Time Of Silence | Seconds of quiet required before completing a dictation. |
| Threshold | Microphone level boundary used by the extension. |
| AutoSend | Send dictated prompt automatically when ready. |
| AutoScroll | Final conversation scroll; default ON, blue active / grey inactive. |
| Trigger Read Aloud | Play the latest *current* assistant response when finished. |
| Set Read Aloud Mode | Always request activation mode Read Aloud; append without auto-send if the composer contains a draft. |
| Read Aloud Last Message | Start playback of the latest assistant message on demand. |
| Stop Read Aloud | Interrupt current playback; in Full Flow, continue to next eligible stage. |
| Developer / User | Switch diagnostic controls. |
| Reload Ext | Developer-only extension reload mechanism. |
| Copy Log / Export Log / Clear Log | Collect, save, or clear local diagnostic messages. |
| Support This Project | Open the voluntary Stripe contribution link. |

## Installation — Brave, Chrome and Chromium

1. Extract `NoXoZ_AI_VoiceControl-public-11.0.0-GENERIC-UI-7.0.3-GLOBAL.zip` to a directory that will remain available.
2. Visit `brave://extensions/` in Brave or `chrome://extensions/` in Chrome / Chromium.
3. Enable **Developer mode** and select **Load unpacked**.
4. Select the extracted directory containing `manifest.json` (not the ZIP file itself).
5. Open or reload `https://chatgpt.com/` and use the extension toolbar icon.
6. Allow microphone access when the browser/site requests it and confirm input works before enabling Full Flow.

The extension is designed for Chromium-based browsers. The manifest additionally declares Claude hosts; the current release's **live validation described here applies to ChatGPT**, not to a guaranteed identical Claude workflow.

For updates, replace the files in the unpacked-extension directory and reload it from the extensions page; a hard page refresh may be needed to reload its content script.

## Browser permissions and data

The manifest declares `storage`, `tabs`, `activeTab`, `scripting`, and `downloads`, and website access to the declared ChatGPT and Claude domains. Preferences and interface state are stored locally. The extension needs awareness of the chat composer and current response controls in order to operate.

The browser/website may handle audio and transcription under its own privacy terms. **AI Voice Control has no NoXoZ analytics backend** and is not designed to upload raw microphone recordings, chat transcripts, or developer logs to a NoXoZ server. Do not share exported logs or chat text without checking for sensitive information.

Read [`PRIVACY.md`](PRIVACY.md), [`SECURITY.md`](SECURITY.md), and [`LICENSE`](LICENSE).

## Diagnostics and troubleshooting

| Symptom | First check |
|---|---|
| No microphone level or voice detection | Check microphone permission, selected input device and the site dictation UI. |
| Silence does not finish dictation | Confirm New Transcription + TOS ON, microphone UI ready, threshold and configured quiet interval. |
| AutoSend OFF left text in PROMPT | Expected: edit, send manually, restart TOS or switch AutoSend ON. |
| Read Aloud not triggered | Confirm Trigger ON and inspect whether the *current* answer became detectable and the Read Aloud button appeared. |
| `Waiting current assistant message` persists | Observed intermittent issue with assistant DOM detection. Save developer log and identify the completed network response; do not assume playback itself is faulty. |
| Wrong/stale message reads aloud | Stop playback and capture developer log; do not accept previous message as a substitute for the current one. |
| UI seems misplaced after reload | On refresh or new chat, wait for the composer (+) button to appear; the panel re-anchors beside it. You may also drag the panel. |
| Unexpected transcription while TV plays | Background sound may exceed the volume threshold; adjust threshold and monitor input. |

## Known limitations

- ChatGPT's page markup and action toolbar can change without notice; selectors and message detection may then need maintenance.
- Multiple v10.0.1 diagnostic runs reproduced a completed `/backend-api/f/conversation` response while the old assistant root remained the only semantically detected root. The v10.0.2 patch adds an independent post-SEND action-row detector and a bounded safe failure. This is historical diagnostic context; v10.5.0 passed repeated user tests on Chromium, but future DOM changes may still affect targeting.
- Offline regression tests are not a substitute for running the extension in Chromium, Brave or Chrome with a real microphone, real ChatGPT replies, and site-native Read Aloud playback.
- AutoSend can send text as soon as TOS is reached. Avoid activating it while discussing private information in the presence of background noises.
- The extension is an independent utility, not an official ChatGPT audio API integration.

## Public package contents

```text
NoXoZ_AI_VoiceControl-public-11.0.0-GENERIC-UI-7.0.3-GLOBAL.zip
├── manifest.json
├── background.js
├── content-autosend.js
├── autosend-style.css
├── donate-mini.js (retained legacy source, not loaded)
├── ui/
├── GENERIC_UI_SPECIFICATIONS.md
├── icons/
├── README.md
├── INSTALL.md
├── PRIVACY.md
├── SECURITY.md
├── DONATE.md
├── LICENSE
├── CHANGELOG.md
├── WHY.md
├── TODO.md
└── AI_Voice_Control_v10.0.0_Product_Guide.pdf
```

The full release ZIP retains the supplied repository tree and Generic UI archive. The supplied repository contains no automated test suite. The v10.0.0 Product Guide remains unchanged; its update is tracked in TODO.md.

## Project support and license

The code is publicly viewable, but public visibility does not grant permission beyond the terms in **NoXoZ Personal License v1.0** (`LICENSE`). The software is free for the personal non-commercial use allowed by that license. Voluntary contributions through the user-clicked Stripe link are welcome; there are no paid features.

- Developer: **Bruno DELNOZ / @NoXoZ.be**
- Contact: **bruno.delnoz@protonmail.com**
- Release: **v11.0.0 — 2026-12-09**

© 2026 Bruno DELNOZ / NoXoZ.be. All rights reserved.


## v10.0.1 placement and release notes

- On page/extension reload, the panel starts in compact Mini mode, next to the ChatGPT composer attachment (+) control when it is present.
- New Chat / Project conversation navigation (including SPA transitions) and reopening from the browser action re-anchor it to the current prompt.
- Manual dragging is respected during the open chat session; navigating to another chat or reloading restores the composer anchor.
- Maxi User / Developer and Button modes remain selectable; resize remains available in Maxi mode.
- The v10.0.0 Product Guide is included as an unchanged reference document, not mislabeled as a new v10.0.1 PDF.
- Deferred and **not changed in v10.0.1**: project-chat fifth-button Read Aloud selection and a separate Unload Read Aloud action.


## v10.1.0 Read Aloud / Full Flow rebuild

- `ReadAloud Last Message` resolves the newest assistant response action row directly and clicks that response's Read Aloud action.
- The current ChatGPT **third response action** remains the icon-only fallback; a nearby 4-button Play/Pause/seek/speed player row is excluded from positional selection.
- Assistant response completion and Read Aloud readiness are separate gates: Full Flow can finish the response stage first, then wait specifically for the correct response's Read Aloud control.
- If ChatGPT replaces or reparents the current response toolbar after rendering, Trigger Read Aloud re-resolves that exact response instead of freezing on a detached cached button or falling back to an older answer.
- TOS microphone/volume monitoring, AutoSend, Set ReadAloud Mode activation-only behavior, CSS, widget modes and panel placement are unchanged.


## v10.0.5 Read Aloud / Full Flow hotfix

- `ReadAloud Last Message` no longer refuses a start because stale/global ChatGPT DOM looks like active playback.
- Current ChatGPT response-local audio/player controls are accepted as start/stop evidence after the third action is clicked.
- Full Flow initial Dictate is no longer blocked by a stale Read Aloud state.
- Assistant response enumeration keeps leaf/per-response roots so multiple answers are not collapsed into one baseline identity.
- TOS microphone/volume monitoring, AutoSend and all visual modes remain unchanged.

## v10.0.4 manual Read Aloud hotfix

- `ReadAloud Last Message` no longer treats an icon/signature-only change on the current third toolbar action as proof that playback is already active.
- A global active-playback state now requires either an extension-owned confirmed playback session or explicit Stop/Pause semantics on the current response control.
- The pinned start/end watcher still uses the clicked control transition after playback has actually started.
- No CSS, layout, Full Flow, TOS, AutoSend, Trigger Read Aloud or Set ReadAloud Mode behavior was intentionally changed.

## v10.0.3 Read Aloud action selection

- Use the Read Aloud / Stop control from the current assistant message toolbar, resolved by accessible attributes when present.
- For icon-only ChatGPT toolbars, the fallback is the **third** control (index 2), not the old fifth (index 4).
- The same selector is shared by manual playback, post-send response tracking and Trigger Read Aloud.
- Reject mislabeled third controls instead of clicking unrelated actions. The current browser UI must still be validated interactively.
- No changes to widget layout, Full Flow, TOS or AutoSend. Set Read Aloud Mode is now activation-only; a separate Unload control is still deferred.

## v10.0.2 response tracking / playback guard

- Fresh post-SEND assistant responses are sought through newly appended action rows, including ChatGPT layouts that expose no user/assistant semantic markers.
- Old response text and old action buttons are snapshotted before SEND and excluded from automatic Trigger Read Aloud selection.
- The exact newly selected response button remains pinned from completion through playback-start confirmation. No fallback to an older Read Aloud control is allowed.
- A pinned playback session blocks any second start while playback is active.
- If no current response becomes detectable after the stream, a bounded failure returns control to PROMPT without reading the previous response.
- **Not included:** a separate Unload Read Aloud button; Set Read Aloud Mode is activation-only from v10.0.3.
- The included v10.0.0 Product Guide is historical reference material; no Product Guide remake is claimed.
- **Validation:** deterministic local tests only; actual ChatGPT interface/microphone/playback must still be checked in Brave.
