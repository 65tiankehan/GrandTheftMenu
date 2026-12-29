<div align="center">

<a href="https://grandtheftmenu.com/"><img src="assets/logo.png" alt="GrandTheftMenu" width="300"></a>

# Grand Theft Menu VI

**GTA VI story mode menu for PS5 and Windows (PC/XBOX)**

[![GTA VI on PS5 · 01.002.001 and 01.003.001](https://img.shields.io/badge/GTA%20VI%20%C2%B7%20PS5-01.002.001%20%2F%2001.003.001-7847c8?style=for-the-badge&logo=playstation&logoColor=white)](#game-versions)
[![PC/XBOX · 1.0.2.1](https://img.shields.io/badge/PC%2FXBOX-1.0.2.1-107C10?style=for-the-badge)](docs/PC.md)
[![Latest stable GTM release](https://img.shields.io/github/v/release/APOTHEKKER/GrandTheftMenu?style=for-the-badge&label=Stable&color=e4167a)](https://github.com/APOTHEKKER/GrandTheftMenu/releases/latest)
[![Total downloads](https://img.shields.io/github/downloads/APOTHEKKER/GrandTheftMenu/total?style=for-the-badge&label=Downloads&color=238636)](https://github.com/APOTHEKKER/GrandTheftMenu/releases)

[![Official website](https://img.shields.io/badge/Official%20website-E4167A?style=for-the-badge)](https://grandtheftmenu.com/)
[![Support via PayPal](https://img.shields.io/badge/Donate-PayPal-FFD700?style=for-the-badge&logo=paypal&logoColor=003087)](https://www.paypal.com/paypalme/MauriceKertscher)

## ⭐ [Download GTM Remote Loader v1.2.2 for Windows][loader]

**Recommended** · The easiest way to install GTM on PS5 or PC/XBOX.<br>
Choose your platform and game version. The app downloads the files for you.

[Quick start](#quick-start) · [Manual downloads](#manual-downloads) · [Features](#features) · [Changelog](CHANGELOG.md) · [Languages](#languages) · [Help](#help-and-credits)

</div>

## Game versions

Match your **GTA VI game version** to the **GTM release** below. The PS5 loader recognizes `PPSA38500` and `PPSA01547`.

| Platform | GTA VI | Select in Remote Loader |
|---|---|---|
| PS5 / PS5 Pro | **01.003.001** | [v1.0.4][stable] · 🧪 Experimental |
| PS5 / PS5 Pro | **01.002.001** | [v1.0.4][stable] · Stable |
| PC/XBOX on Windows | **1.0.2.1** · Xbox Series build | [v1.0.4][stable] · Stable |

> [!IMPORTANT]
> **Offline story mode only.** Back up your save first. Support for **01.003.001** is experimental. Select that version explicitly in Remote Loader and use only PS5 files with `_1003` in their name.
>
> **PS5 compatibility** · On firmware 14.40 with `PPSA01547`, the loader may find the game but fail to open the menu. Retail copies with execute-only game code on 14.42 remain unsupported. [Track issue #21](https://github.com/APOTHEKKER/GrandTheftMenu/issues/21).

## Quick start

Download [GTM Remote Loader][loader] on Windows. You can skip the ZIP files below.

### PS5 / PS5 Pro

1. Keep GTA VI closed. Your jailbroken PS5 and Windows PC need to be on the same network, with an ELF loader running on the PS5 on port `9021`.
2. Choose **PS5 → Search** and select your console, or enter its IP address and choose **Connect**.
3. Pick the [release for your game version](#game-versions) and select **Download**. On the **GTM Loader** card, choose **Inject** to start it now. For frame generation or 120 Hz, use **GTM + VT Loader** instead. Choose only one.
4. Start GTA VI, load a story save and press **L3 + R3 + L1 + R1** together.

On PS5, **Install** stores the file in Payload Manager for later. You still need to launch it on the console. For a USB setup without a shared network, see the [PS5 guide](docs/INSTALLATION.md).

### PC/XBOX on Windows

1. Close GTA VI and your runner. Choose **PC** in Remote Loader.
2. Select **Search automatically**, **Choose folder** or **Runner .exe**, then choose **Install**. For an existing installation, use **Update / repair**.
3. Start your runner, load a story save and press **F5** or **LS + RS + LB + RB**.

GTM Host is included. The installer recognizes **eight runner layouts** across LarpCity, VODKA, Vodka Continued, larp-amd, Gimzzy LARP, MiniXS, vodka-rdna and TEQUILA. See the [PC guide](docs/PC.md) for requirements, manual setup and known issues.

## Features

<p align="center">
  <img src="assets/screenshot_en.png" alt="GrandTheftMenu in GTA VI with the English menu open" width="820">
  <br>
  <a href="screenshots/">More in-game screenshots on PC</a>
</p>

| Category | What you can do |
|---|---|
| **Player** | Use god mode, invisibility, super jump and no clip. Teleport to a waypoint, enter coordinates or return to one of nine saved spots. |
| **Superpowers** 🧪 | Combine flight, telekinesis, heat vision, super speed and slow motion. Enable powers under **Player**, close the menu and hold **L1 + R1** or **Q + E** for the wheel. |
| **Vehicles** | Browse **325 PS5** or **324 PC/XBOX** vehicle models with preview cards. Spawn, repair and tune vehicles. The handling editor is experimental on PC. |
| **Weapons** | Browse **111 weapons** in 12 categories, choose from 31 loadouts or change ammunition types. |
| **Characters & bodyguards** | Choose from **1,071 characters and animals**, fly as a bird, call police backup or recruit up to seven bodyguards. |
| **World & objects** | Change the time, weather, traffic and wanted level. Explore interiors, trigger visual effects and place over **15,000 objects**. |
| **Saves & collections** | Keep 10 outfits and 100 garage cars. |
| **Animations, convoy & zombies** | Play the animation clips of the game, drive with a convoy of up to 8 cars or start zombie mode. |
| **Money & missions** | Edit cash, bank funds and stash balances or replay story missions. On **01.003.001**, unlock BuckMe before using **Bank +**. Mission replay is experimental on PC. |
| **PS5 extras** | Use first person, freecam, gyro aim and hidden settings. The optional [ViceTuner](#vicetuner-on-ps5) loader adds frame generation, 120 Hz and other display options. |
| **Interface** | Use the 4K menu with item previews, button hints, row descriptions and an FPS counter. Assign [keyboard shortcuts](docs/PC.md#hotkeys) on PC. |

[Browse all menu entries](docs/FEATURES.md) · [See what changed](CHANGELOG.md)

## Manual downloads

Use these packages for a USB setup, a separate payload sender or a manual PC installation. Pick **one** ZIP for your game version.

| Game | Download | What to start |
|---|---|---|
| PS5 · **01.003.001** | [PS5 ZIP · v1.0.4][zip-new] | `GTM_1003_Loader.elf` |
| PS5 · **01.002.001** | [PS5 ZIP · v1.0.4][zip-ps5] | `GTM_1002_Loader.elf` |
| PC/XBOX · **1.0.2.1** | [Windows ZIP · v1.0.4][zip-pc] | Extract the entire ZIP and run `GTM_PC_Installer.bat`. |

<details>
<summary>Which PS5 file should I use?</summary>

| When to launch | 01.002.001 | 01.003.001 |
|---|---|---|
| Before GTA VI · menu only | `GTM_1002_Loader.elf` | `GTM_1003_Loader.elf` |
| Before GTA VI · with ViceTuner | `GTM+VT_1002_Loader.elf` | `GTM+VT_1003_Loader.elf` |
| After loading a story save · one session | `GTM_1002.elf` | `GTM_1003.elf` |

For USB, copy one loader to a USB stick and launch it through **Payload Manager** before starting GTA VI. See the [PS5 installation guide](docs/INSTALLATION.md) for all methods.

</details>

The [standalone PC installer][bat] downloads the latest stable PC package. Each [release](https://github.com/APOTHEKKER/GrandTheftMenu/releases) also includes individual files and `SHA256SUMS.txt`.

## Controls

| Action | PlayStation | Xbox | Keyboard |
|---|---|---|---|
| Open or close | **L3 + R3 + L1 + R1** | **LS + RS + LB + RB** | **F5** |
| Change category | L1 / R1 | LB / RB | Q / E |
| Select a row | D-pad ↑ / ↓ | D-pad ↑ / ↓ | ↑ / ↓ |
| Adjust a value | D-pad ← / → | D-pad ← / → | ← / → |
| Confirm or toggle | ✕ | A | Enter |
| Go back | ◯ | B | Esc / Backspace |
| Change camera distance after a model change | Double-tap R3 | Double-tap RS | V |

On PS5, press **D-pad →** on a feature to see its controls. Use **L2 / R2** to jump between letters in long lists. Hold **D-pad ←** for one second to turn all mods off.

On PC, highlight an action or toggle and press **Insert**, then the key you want. Manage shortcuts under **Info & Display → Hotkeys** or edit `mods\GTM\hotkeys.ini`.

## Languages

Choose **Info & Display → Language**. GTM remembers your selection.

| Platform | Built-in languages | Language folder |
|---|---|---|
| PS5 | English, Deutsch, 简体中文, Türkçe | `/data/GTM/languages` |
| PC/XBOX | English, 简体中文, Türkçe | `mods\GTM\languages` |

**Türkçe** is built in on both platforms. Thanks to [@yasinozmeen](https://github.com/APOTHEKKER/GrandTheftMenu/issues/20) for the translation. PC-only entries without a translation use English.

### Make your own language

<details>
<summary>Create or edit a .lang file</summary>

1. Copy `en.lang` from your platform’s language folder and give it a short name such as `fr.lang`.
2. Set `@name` and translate only the text to the right of each ` = `. Lines starting with `?` are menu hints. Keep placeholders such as `%s`, `%d` and `%.1f` in order and preserve the `->` separator.

   ```ini
   @name = Français
   Player = Joueur
   ?Player = Santé, capacités et déplacements de ton personnage.
   GTM -> ACTIVE (%s) = GTM -> ACTIF (%s)
   ```

3. Save as **UTF-8** (up to 1 MiB) in the same folder. Select **Info & Display → Refresh languages** after each edit, then choose your language. No restart is needed.

GTM keeps edited files. Missing entries use the built-in translation where available and otherwise fall back to English. PS5 supports accented Latin, Cyrillic and the Chinese characters in the included pack. On PC, GTM can also use installed Windows fonts for other scripts, including Korean.

</details>

## ViceTuner on PS5

Launch the **GTM + VT Loader** for your game version. Enable frame generation **before** starting GTA VI. Choose **Smooth** for image quality or **Low latency** for quicker response.

- **Browser** · Open `http://<your-PS5-IP>:6160` on your network.
- **In game** · Enable **Patches → Unlock hidden settings**, then open **Settings → PATCHES**.

[ViceTuner by HSgod](https://github.com/HSgod/ViceTuner) · [GTM integration and source](vicetuner-patch/)

---

## Help and credits

[PS5 guide](docs/INSTALLATION.md) · [PC guide](docs/PC.md) · [All releases](https://github.com/APOTHEKKER/GrandTheftMenu/releases) · [Credits](CREDITS.md)

[Report a problem](https://github.com/APOTHEKKER/GrandTheftMenu/issues) with your platform, GTA VI version, GTM release and the steps that reproduce it.

GrandTheftMenu is an unofficial fan project and is not affiliated with Rockstar Games, Take-Two Interactive or Sony Interactive Entertainment.

[loader]: https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v1.0.4/GTM-Remote-Loader_v1.2.2.exe
[stable]: https://github.com/APOTHEKKER/GrandTheftMenu/releases/latest
[zip-new]: https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v1.0.4/GTM_v1.0.4_PS5-01.003.001.zip
[zip-ps5]: https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v1.0.4/GTM_v1.0.4_PS5.zip
[zip-pc]: https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v1.0.4/GTM_v1.0.4_PC-XBOX.zip
[bat]: https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v1.0.4/GTM_PC_Installer.bat
