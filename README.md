![Planvane — From chat to calendar](media/cover.svg)

<p align="center"><b><a href="https://alexanderilinskii.github.io/planvane/">Open Planvane</a> &nbsp; · &nbsp; <a href="https://github.com/alexanderilinskii/planvane/releases/latest">Download</a> &nbsp; · &nbsp; <a href="README.ru.md">По-русски</a></b></p>

A teammate asks for a call. You save the message, then forget to put it on the calendar. **Planvane** turns that message into a draft you can check in a few seconds.

> Team call tomorrow at 14:30 for 45 minutes #North

Planvane finds the time, duration and project. If the call overlaps another task, pick a free slot. Still waiting for a date? Keep it in the inbox.

## Get Planvane

| Platform | Version 1.1.0 | Getting started |
| --- | --- | --- |
| Android 12+ · ARM64 | [Signed APK · 467 MiB](https://github.com/alexanderilinskii/planvane/releases/download/v1.1.0/Planvane-1.1.0-android-arm64.apk) | Install the APK. Share text from a chat or tap the microphone. |
| iPhone and iPad | [Open in Safari](https://alexanderilinskii.github.io/planvane/) | Share → Add to Home Screen → Open as Web App → Add. |
| macOS 13+ · Apple silicon and Intel | [Universal ZIP](https://github.com/alexanderilinskii/planvane/releases/download/v1.1.0/Planvane-1.1.0-macos-universal.zip) | Unzip and move Planvane to Applications. Use an up-to-date WebKit. |
| Windows 10/11 · x64 | [Portable ZIP](https://github.com/alexanderilinskii/planvane/releases/download/v1.1.0/Planvane-1.1.0-windows-x64.zip) | Extract the archive and open Planvane.exe. Requires [Edge WebView2](https://developer.microsoft.com/microsoft-edge/webview2/). |
| Modern browsers | [Launch web app](https://alexanderilinskii.github.io/planvane/) | Wait for the first online load before going offline. |

These are early builds. The Mac app has a local signature only and is not notarized. The Windows app is unsigned. If your OS blocks either, use the [web app](https://alexanderilinskii.github.io/planvane/). [SHA-256 checksums](https://github.com/alexanderilinskii/planvane/releases/download/v1.1.0/SHA256SUMS) are available for all three downloads.

## One day at a time

<p align="center">
  <img src="media/day-en.png" width="31%" alt="Daily agenda with times and projects">
  <img src="media/week-en.png" width="31%" alt="Weekly overview">
  <img src="media/month-en.png" width="31%" alt="Monthly calendar">
</p>

**On every platform** you can type or paste several tasks, switch between English and Russian, search by project, review deadlines and find time for unscheduled work. The planner uses local rules to interpret dates. Review each draft before saving.

**On Android** you can also share text directly, dictate in either language, set reminders and ask the on-device Qwen3 0.6B model to shorten a title. The APK includes both Vosk speech models and the language model, so you can use them offline. Automatic title suggestions can be turned off. The desktop and web editions use the lighter text planner.

<details>
<summary><b>See the Android layout on a foldable</b></summary>

On a wide screen, the month stays beside the agenda. The narrow layout puts the selected day first.

<img src="media/fold-en.png" width="680" alt="Month, inbox and agenda side by side">
</details>

## Where your tasks live

Planvane has no account, analytics or cloud sync. Android stores tasks in its app database and requests no internet permission. Desktop and web editions use local web storage. The web host serves the app files. The planner does not send your messages or tasks to the host.

**Each installation has its own calendar.** Clearing app or site data can erase it. Planvane does not import data from earlier packages or write to your system calendar. Keep a separate copy of critical dates.

[Report an issue](https://github.com/alexanderilinskii/planvane/issues/new/choose) using fictional tasks and screenshots without personal information. English and Russian are welcome.

---

Built by [Alexandr Ilinskii](https://github.com/alexanderilinskii). This repository hosts releases, the web build and support. The development repository is private. You can download and use Planvane for free. All rights reserved for Planvane materials, subject to applicable law and GitHub's terms. [Third-party notices](NOTICE.txt) · [Apache 2.0 for listed dependencies](APACHE-2.0.txt)
