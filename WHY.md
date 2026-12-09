# WHY.md — v11.0.0

## Purpose

NoXoZ AI Voice Control automates a voice-driven workflow around ChatGPT without using ChatGPT Conversation Mode.

The extension must reproduce this loop:

1. Start ChatGPT **Dictate**.
2. Monitor microphone volume.
3. After speech has been detected, wait for the configured silence timeout.
4. Stop dictation and obtain the transcript.
5. If **AutoSend** is enabled, send the transcript.
6. Wait until the **current assistant response is really finished**.
   - ChatGPT may alternate several times between thinking and writing.
   - Do not assume a single thinking/writing phase.
   - The response is considered usable only when the final assistant message/action controls are available.
7. If **AutoScroll** is enabled (default ON), scroll the conversation to the bottom after generation and before playback.
8. If **Trigger Read Aloud** is enabled, activate ChatGPT's **Read Aloud** control for that exact current assistant response.
9. Wait until Read Aloud really finishes.
10. Start a new Dictate cycle.

If Trigger Read Aloud is disabled, skip playback and continue the workflow.

## Manual Read Aloud

The extension also has a **Read Aloud Last Message** action.

It must use the same Read Aloud targeting logic as the Full Flow Trigger Read Aloud action and must always target the latest completed assistant message.

It must never trigger ChatGPT Conversation Mode.

## Current ChatGPT UI detail

The visible assistant action row currently contains the Read Aloud speaker control directly in the message action bar. The supplied screenshots show the current visual position and the control's appearance before and during playback.

Do not rely only on a hard-coded ordinal position unless the DOM evidence proves that the selected row is the correct assistant action row.

## Development constraint

Start from the known source baseline provided with the extension.

Change only what is required to fix the current bugs.

Do not refactor, clean up, redesign, or alter unrelated Dictate, TOS, AutoSend, Full Flow, UI, CSS, or product behavior unless the bug itself requires it.

The goal is functional correctness with the smallest safe change.
