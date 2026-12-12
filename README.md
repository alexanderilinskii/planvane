![Planvane — From chat to calendar](media/cover.svg)

<p align="center"><b><a href="https://alexanderilinskii.github.io/planvane/">Open Planvane</a> &nbsp; · &nbsp; <a href="https://github.com/alexanderilinskii/planvane/releases/latest">Download</a> &nbsp; · &nbsp; <a href="https://github.com/alexanderilinskii/planvane/releases/download/v1.2.1-mac-preview.1/Planvane-1.2.1-macos-universal-preview.dmg">Mac · DMG 1.2.1 (preview)</a> &nbsp; · &nbsp; <a href="README.ru.md">По-русски</a></b></p>

A teammate asks for a call. You save the message, then forget to put it on the calendar. **Planvane** turns that message into a draft you can check in a few seconds.

> Team call tomorrow at 14:30 for 45 minutes #North

Planvane finds the time, duration and project. If the call overlaps another task, pick a free slot. Still waiting for a date? Keep it in the inbox.

## Try the web demo

[Open the interactive calendar](https://alexanderilinskii.github.io/planvane/). Check off a task, switch to the week view or choose **Plan my day** and try a sample. Hide the demo with **×** or save your first task to start a personal schedule.

Tap the **microphone** to dictate a task or a whole day. Choose the interface language first. The initial download is about 46 MB for English or 51 MB for Russian. Start recording, allow microphone access, and say “next task” between items. Tap **Done** and review the text. Recognition runs in your browser. Planvane sends no audio to a server. The browser can clear downloaded models when storage is low.

## Plan my day

Choose **Plan my day** on a day in the calendar. Leave the box empty to organize existing tasks or describe your day in English or Russian.

> Tomorrow working from 9 to 18, team meeting at 11 30 for 45 minutes, urgent report, lunch at 13, gym

Choose breaks and decide whether to include flexible tasks from the inbox or past days. Review the timeline, the reason for each slot and the list of tasks that did not fit. Appointments stay in place. Only **Apply plan** changes the calendar.

Every edition includes a small bilingual neural network that estimates task duration. Explicit durations take priority. For a recurring title and project, the planner can use the median of your previous completed tasks. These are suggested time budgets. Planvane does not track how long you took.

## Get Planvane

**On Mac** use Safari for dictation or install the [DMG preview](https://github.com/alexanderilinskii/planvane/releases/download/v1.2.1-mac-preview.1/Planvane-1.2.1-macos-universal-preview.dmg) for system reminders. Each edition has its own calendar. Gatekeeper may block the preview. [Installation instructions](https://github.com/alexanderilinskii/planvane/releases/tag/v1.2.1-mac-preview.1)

| Platform | Download | Getting started |
| --- | --- | --- |
| Android 12+ · ARM64 | [Signed APK · 467 MiB](https://github.com/alexanderilinskii/planvane/releases/download/v1.2.0/Planvane-1.2.0-android-arm64.apk) | Install the APK. Share text from a chat or tap the microphone. |
| iPhone and iPad | [Open in Safari](https://alexanderilinskii.github.io/planvane/) | Share → Add to Home Screen → Open as Web App → Add. |
| iOS 17+ · developer build | [Unsigned IPA](https://github.com/alexanderilinskii/planvane/releases/download/v1.2.0/Planvane-1.2.0-ios-arm64-unsigned.ipa) | Requires Apple signing and provisioning before installation. For immediate use choose Safari above. |
| Mac · recommended | [Open Planvane in Safari](https://alexanderilinskii.github.io/planvane/) | On macOS 14 or later, choose File → Add to Dock. [Apple guide](https://support.apple.com/en-us/104996) |
| macOS 13+ · Apple silicon and Intel | [**DMG 1.2.1 · preview**](https://github.com/alexanderilinskii/planvane/releases/download/v1.2.1-mac-preview.1/Planvane-1.2.1-macos-universal-preview.dmg) | Drag Planvane into Applications. Eject the image and open the installed app. This preview lacks Apple notarization. [First launch](https://github.com/alexanderilinskii/planvane/releases/tag/v1.2.1-mac-preview.1) · [SHA-256](https://github.com/alexanderilinskii/planvane/releases/download/v1.2.1-mac-preview.1/Planvane-1.2.1-macos-universal-preview.dmg.sha256) |
| Windows 10/11 · x64 | [Portable ZIP](https://github.com/alexanderilinskii/planvane/releases/download/v1.2.0/Planvane-1.2.0-windows-x64.zip) | Extract the archive and open Planvane.exe. Requires [Edge WebView2](https://developer.microsoft.com/microsoft-edge/webview2/). |
| Modern browsers | [Launch web app](https://alexanderilinskii.github.io/planvane/) | Wait for the first online load before going offline. |

These are early builds. The Mac app has a local signature only and is not notarized. The Windows app is unsigned. If your OS blocks either, use the [web app](https://alexanderilinskii.github.io/planvane/). [SHA-256 checksums](https://github.com/alexanderilinskii/planvane/releases/download/v1.2.0/SHA256SUMS) cover the four 1.2.0 downloads.

## One day at a time

<p align="center">
  <img src="media/day-en.png" width="31%" alt="Daily agenda with times and projects">
  <img src="media/week-en.png" width="31%" alt="Weekly overview">
  <img src="media/month-en.png" width="31%" alt="Monthly calendar">
</p>

**On every platform** you can type or paste several tasks, switch between English and Russian, search by project, review deadlines and find time for unscheduled work. The planner uses local rules to interpret dates. Review each draft before saving.

**On Android** you can also share text directly, dictate in either language, set reminders and ask the on-device Qwen3 0.6B model to shorten a title. The APK includes both Vosk speech models and the language model, so you can use them offline. Automatic title suggestions can be turned off. The macOS and iOS apps can request a shorter title from Apple’s local Foundation Models when available for the device and language.

<details>
<summary><b>See the Android layout on a foldable</b></summary>

On a wide screen, the month stays beside the agenda. The narrow layout puts the selected day first.

<img src="media/fold-en.png" width="680" alt="Month, inbox and agenda side by side">
</details>

## Reminders

| Platform | Delivery |
| --- | --- |
| Android | Grant notification access. If precise alarm access is unavailable, Android may delay alerts. |
| macOS and signed iOS build | Allow system notifications. Up to 60 upcoming alerts are scheduled. Reopen to refresh. |
| Windows | The app keeps a local process running after the window closes if reminders remain. Signing out or restarting stops it. Reopen to restore pending reminders. |
| Browser and iPhone Home Screen | Keep the app active for browser alerts. For background reminders choose **Export .ics**, import the file into a calendar and check each alert. The export is a snapshot. |

## Where your tasks live

Planvane has no account, analytics or cloud sync. Android stores tasks in its app database and requests no internet permission. Apple, Windows and browser editions use local web storage. Notifications may reveal task titles on the lock screen. An exported calendar file includes task titles and times. The web host serves the app files. The planner does not send your messages or tasks to the host.

**Each installation has its own calendar.** Clearing app or site data can erase it. Planvane does not import data from earlier packages or sync with your system calendar. Keep a separate copy of critical dates.

[Report an issue](https://github.com/alexanderilinskii/planvane/issues/new/choose) using fictional tasks and screenshots without personal information. English and Russian are welcome.

---

Built by [Alexandr Ilinskii](https://github.com/alexanderilinskii). This repository hosts releases, the web build and support. The development repository is private. You can download and use Planvane for free. All rights reserved for Planvane materials, subject to applicable law and GitHub's terms. [Third-party notices](NOTICE.txt) · [Apache 2.0 for listed dependencies](APACHE-2.0.txt)
