# Wordwise

Wordwise is a desktop practice app for the 2026 TOEFL iBT format with hundreds of original practices. Work through Reading, Writing and Speaking exercises on your own computer, review the evidence behind an answer, and revisit mistakes across sessions. **Listening practice is not included.**

![Wordwise Reading practice on a fresh profile](docs/reading.png)

## Run on Windows

Install Node.js 22 or later, download or clone this repository, and open a terminal in its folder. No npm dependencies are required for the web app.

```powershell
npm start
```

Open **http://127.0.0.1:4318** in a desktop browser. Keep the terminal open while studying. Use Ctrl+C to stop the server. The English interface uses a bundled translation dictionary. Some legacy explanations and diagnostics may appear in Turkish.

## What you can practice

- **Reading** includes Complete the Words exercises and adaptive section tests. Review the answer key and the evidence for a choice.
- **Writing** includes Build a Sentence, timed email and academic discussion tasks, and section tests. Sentence ordering uses local answer keys. Optional AI feedback reviews the submitted writing and suggests a personal revision.
- **Speaking** includes Listen and Repeat, interview questions, recording playback and transcript review. Speaking needs the additional setup below. The raw recording remains available when speech recognition misses a word.

### Speech setup

The speech worker currently supports Windows. Install Python 3.12 and an English (United States) Windows speech voice. In PowerShell, from the repository folder:

```powershell
py -3.12 -m venv runtime/speech-venv
runtime/speech-venv/Scripts/python.exe -m pip install -r speech-requirements.txt
runtime/speech-venv/Scripts/python.exe setup-speech.py
```

The setup downloads the small English faster-whisper model. Speech recognition then runs on the CPU, locally. For the optional Piper voice run `runtime/speech-venv/Scripts/python.exe setup-natural-voice.py`. Restart the app after setup and allow microphone access when starting a Speaking exercise.

### Optional AI feedback

AI grading requires a compatible Codex CLI and your own signed-in account with access to the configured GPT-6 Luna model. If needed, set `WORDWISE_CODEX_PATH` to the full path of your Codex executable before starting the server. Evaluation uses your account allowance. The grader sends the task and submitted text or transcript to Codex. Requested mistake analysis also sends the selected examples. Audio stays on the computer. The app does not require a pasted API key. Local answer keys, drafts and practice history work independently of AI grading.

Task scores are practice estimates. Section indicators use an app-defined scale without ETS or CEFR calibration. Transcript-based feedback covers content and language. A transcript cannot establish pronunciation, intonation or spoken fluency.

## Data and tests

The loopback server stores progress, recordings, transcripts, evaluations and backups under `data/`. The browser also retains local state. JSON exports reference audio files. Keep a private copy of `data/` to back up recordings. Publish only source files. The speech environment and downloaded models belong under `runtime/`.

Run `npm test` for release checks. Wordwise is an independent project and has no affiliation with ETS.

## Copyright

Copyright © 2026 Guvendeliktas. All rights reserved. See [LICENSE](LICENSE).
