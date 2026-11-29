# Santa Joke | Christmas Desktop Prank for Windows

Santa Joke is an animated Christmas desktop overlay. Santa walks along the Windows taskbar in falling snow, raises a bottle of rum, stops for a burp and a rude gag, then walks offscreen. The overlay lets clicks pass through.

![Santa carrying a bottle along the taskbar in the snow](docs/screenshot.png)

## Download

Get the Windows x64 installer from [GitHub Releases](https://github.com/3arthFac3/santa-joke-desktop/releases/latest). It installs for the current Windows user without administrator elevation.

## Controls

- Click the tray icon to play the scene immediately.
- Right-click the tray icon to choose a repeat interval (1, 5, 10, or 30 minutes), pause automatic playback, mute the sound, or quit.
- The scene starts once at launch and repeats every five minutes by default.

The scene includes profanity, a rude gesture, and a brief cartoon nudity gag.

## Run from source

On Windows x64 with Node.js and npm installed:

```powershell
npm ci
npm start
```

Run `npm run dist` to build the Windows installer.

## Audio credit

[Burp.ogg](https://commons.wikimedia.org/wiki/File:Burp.ogg) was recorded by ezwa and released into the public domain.
