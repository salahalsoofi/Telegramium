# Telegramium

A React Native (Expo + TypeScript) mobile UI prototype modeled after **Telegram for Android** ([TelegramMessenger/Telegram-Android](https://github.com/TelegramMessenger/Telegram-Android)), connecting **20 interactive screens** with local fictional data, live theming, and zero backend dependencies.

DISCLAIMER: this app is a project for university that mimics Telegram's UI and some functionalities, it is not of value except for those concerned.

## Download Android APK

Get the standalone **`Telegramium.apk`** (works offline on Android 7.0+ phones and emulators — no Metro server needed) from the **[Releases page](https://github.com/salahalsoofi/Telegramium/releases/latest)**.

- **Phone:** Download `Telegramium.apk`, tap to open, and allow *Install unknown apps* when prompted.
- **Emulator:** Drag and drop `Telegramium.apk` onto the emulator window, or run `adb install Telegramium.apk`.
- **Supported ABIs:** `arm64-v8a`, `armeabi-v7a`, `x86_64`

The APK is built and published automatically by [`.github/workflows/release-android.yml`](./.github/workflows/release-android.yml).

## Demo Verification Code

- **Phone Number:** Any sample number (prefilled with `+20 10 4429 8810`)
- **Verification Code:** **`12345`**

All contacts, messages, groups, channels, media, files, and links are fictional local sample data. No real SMS verification or Telegram server integration is performed.

## Setup Instructions

### Prerequisites
- Node.js 18+ (tested with Node 24)
- npm
- [Expo Go](https://expo.dev/go) on an Android/iOS device or an Android/iOS emulator (or any browser for web preview)

### Run Locally
```bash
git clone https://github.com/salahalsoofi/Telegramium.git
cd Telegramium
npm install
npx expo start
```

- Press **`a`** to open on an Android emulator
- Press **`i`** to open on an iOS simulator (macOS)
- Press **`w`** to open in the browser (resize to mobile width ~390×844)
- Or scan the QR code in **Expo Go** on your phone

### Type Check
```bash
npm run typecheck
```

## Included Screens (20)

| # | Screen | Highlights |
|---|--------|------------|
| 1 | Welcome | Telegram-style logo, intro copy, **Start Messaging** button |
| 2 | Phone Number | Country selector updating dialing code, phone field, validation |
| 3 | Verification Code | Displays entered phone, 5 code boxes, edit number, demo code `12345` |
| 4 | Chat List | Pinned, unread badge, muted chats, slide-over drawer, search & compose FAB |
| 5 | Global Search | Live filtering grouped into **Chats** and **Messages** |
| 6 | Contacts | Alphabetical grouped list with avatars and online/last-seen status |
| 7 | New Message | **New Group**, **New Channel**, and contact list |
| 8 | Private Chat | Incoming/outgoing bubbles, timestamps, read checkmarks, live composer |
| 9 | Contact Profile | Avatar, status, username, bio, mute toggle, **Shared Media** entry |
| 10 | Shared Media | **Media** grid, **Files** list, and **Links** preview tabs |
| 11 | Media Viewer | Full-screen dark viewer with sender, date, caption, prev/next navigation |
| 12 | Group Chat | Multi-participant bubbles, sender colors, avatars, date separator, composer |
| 13 | Group Information | Group photo, description, member list with **Admin** badge, shared media |
| 14 | New Group — Select Members | Searchable contact list, selection chips, live count, gated **Next** |
| 15 | New Group — Group Details | Avatar color placeholder, name input, member summary, **Create** action |
| 16 | Channel Feed | Text & image broadcast posts, timestamps, view counts, interactive reactions |
| 17 | Channel Information | Description, `t.me/` public link, subscribers, notification toggle |
| 18 | New Channel | Image placeholder, name & description fields wired to Feed & Info screens |
| 19 | Settings | User profile header, labeled sections, **Chat Appearance** link |
| 20 | Chat Appearance | Light/Dark theme, 6 accent colors, text size control, live preview |

## Project Structure

```text
Telegramium/
├── App.tsx                       # Root navigation stack (20 screens) & providers
├── index.ts                      # Expo entry point
├── assets/                       # App icons, light/dark doodle wallpapers, 6 sample media photos
├── .github/workflows/            # Automated Android APK build & GitHub Release workflow
└── src/
    ├── theme.ts                  # Telegram Android Light/Dark palettes & 6 accents
    ├── types.ts                  # TypeScript models & typed route params
    ├── data.ts                   # Fictional contacts, chats, messages, files, links, media
    ├── store.tsx                 # React Context state for chats, theme, auth & creation flows
    ├── components/
    │   └── Shared.tsx            # Avatar, HeaderBar, TelegramLogo, MessageBubble, ComposerBar
    └── screens/
        ├── AuthScreens.tsx       # Screens 1–3
        ├── MainScreens.tsx       # Screens 4–7
        ├── ChatMediaScreens.tsx  # Screens 8–11
        ├── GroupScreens.tsx      # Screens 12–15
        ├── ChannelScreens.tsx    # Screens 16–18
        └── SettingsScreens.tsx   # Screens 19–20
```

## Notes
- Visual reference: [Telegram for Android](https://github.com/TelegramMessenger/Telegram-Android) (`#517DA2` light ActionBar, `#EEFFDE` outgoing bubbles, `#4ECC5E` unread badges, `#17212B` / `#0E1621` dark theme surfaces, `#2B5278` dark outgoing bubbles).
- State is kept in memory for simplicity; restarting the app resets chats and newly created groups/channels to the initial sample dataset.
