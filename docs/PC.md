<div align="center">

# 💻 GrandTheftMenu for PC

The GrandTheftMenu mod menu on Windows, for the **Xbox Series build of GTA VI (1.0.2.1)** running under **LarpCity** or **Wodka**. Both have been tested and work.

[⬅️ Back to overview](../README.md) &nbsp;·&nbsp; [All features](FEATURES.md) &nbsp;·&nbsp; [Changelog](../CHANGELOG.md) &nbsp;·&nbsp; [Credits](../CREDITS.md)

</div>

---

> [!IMPORTANT]
> **There is no GTA VI PC release from Rockstar.** The PC version of GrandTheftMenu runs on the **Xbox Series executable (`game_scarlett_master.exe`, version 1.0.2.1)**, which **LarpCity** and **Wodka** run on Windows. You need your own legal copy of the game.
> **Story mode only. Stay offline.** Use it at your own risk and back up your save games first.

## ✅ Requirements

| | |
|---|---|
| 💿 **Game** | GTA VI **Xbox Series build 1.0.2.1** (`game_scarlett_master.exe`, build stamp `1794606036`) |
| 🧩 **Compatibility layer** | **[LarpCity](https://github.com/larpcity/larp/releases)** – tested with **v1.3.1-rc.4** (Windows, NVIDIA) — and **Wodka** (PC port), also tested and working |
| 🪝 **Script hook** | **[ScriptHook VI](https://github.com/modpapi/scripthook-vi/releases)** by modpapi, the *runner* package `scripthook-vi-<version>-runner.zip` (v0.2.0 or newer) |
| 🖥️ **System** | Windows 10 or 11, 64-bit, DirectX 12 |
| ⌨️ **Input** | Keyboard |

> [!NOTE]
> GrandTheftMenu for PC is a **plugin for ScriptHook VI** (`GTM_PC.asi`). ScriptHook VI is a separate GPL-licensed project. The installer downloads its official runner and installs a patched core from our PC release; the corresponding source is provided with that release.

---

The installation paths and launcher examples below refer to **LarpCity**.

## ⚡ Automatic install (recommended)

**[`GTM_PC_Installer.bat`](https://github.com/APOTHEKKER/GrandTheftMenu/releases/latest)** does steps 1 – 3 below for you:

1. Download **`GTM_PC_Installer.bat`** from the **latest release** (or from [`installer/`](../installer/GTM_PC_Installer.bat)).
2. Close the game and double-click the file.
3. Enter your **LarpCity folder** (the one with `series-x.cmd` and `bin`). You can drag the folder into the window, or press `Enter` to pick it in a dialog.

The installer then

- downloads the compatible **ScriptHook VI v0.2.0** runner package from the official repository ([modpapi/scripthook-vi](https://github.com/modpapi/scripthook-vi/releases)), checks its SHA-256 and installs it into `Larp\bin\`,
- installs the release’s patched ScriptHook VI core, which keeps the swap-chain creation hooks active if allocation of the optional ExecuteCommandLists hook fails,
- puts the **full native table** in place and leaves out / removes the ScriptHook VI sample plugins,
- downloads the **newest `GTM_PC.asi`** from this repository, checks its SHA-256 and copies it into `Larp\bin\shvi\plugins\`.

Run it again to install the latest compatible GrandTheftMenu PC release and its matched ScriptHook VI core. Then go on with **[4. Start the game](#-4-start-the-game)**.

> [!NOTE]
> Windows may show *"Windows protected your PC"* for a downloaded `.bat` file. Click **More info → Run anyway**. The installer is a plain text file: open it in Notepad to see everything it does.

Prefer to do it by hand? Follow steps 1 – 3.

---

## ⬇️ 1. Download

| File | Where |
|---|---|
| **`GTM_PC.asi`** (and `GTM_PC_Installer.bat`) | **[Latest release](https://github.com/APOTHEKKER/GrandTheftMenu/releases/latest)** – every release contains the PS5 and the PC files |
| **`scripthook-vi-0.2.0-runner.zip`** | **[ScriptHook VI releases](https://github.com/modpapi/scripthook-vi/releases)** |

---

## 📦 2. Install ScriptHook VI

Skip this step if ScriptHook VI already runs in your LarpCity folder.

1. Unpack `scripthook-vi-0.2.0-runner.zip`.
2. Copy everything **inside** its `runner\` folder into **`Larp\bin\`**, next to `larp.exe`. You get:
   ```
   Larp\bin\xinput1_4.dll
   Larp\bin\shvi\ScriptHookVI.dll
   Larp\bin\shvi\shvi_crash.exe
   Larp\bin\shvi\natives\1794606036.json
   Larp\bin\shvi\plugins\trainer.asi, menu_demo.asi, hello_engine.asi
   ```
3. **Use the full native table** (required). The default table only has a few dozen natives; GrandTheftMenu needs about 150 more. Copy the zip's **`extras\native_table_full.json`** over **`Larp\bin\shvi\natives\1794606036.json`** (replace the file, keep the name `1794606036.json`).
4. **Remove the sample plugins** so they do not fight with the menu over keys and the screen: delete `trainer.asi`, `menu_demo.asi` and `hello_engine.asi` (and their `.pdb` files) from `Larp\bin\shvi\plugins\`.

---

## 🧩 3. Install GrandTheftMenu

Copy **`GTM_PC.asi`** into **`Larp\bin\shvi\plugins\`**.

Your folder now looks like this:

```
Larp\
├─ series-x.cmd / series-s.cmd
└─ bin\
   ├─ larp.exe
   ├─ xinput1_4.dll               (ScriptHook VI loader)
   └─ shvi\
      ├─ ScriptHookVI.dll
      ├─ natives\1794606036.json  (the FULL table)
      └─ plugins\
         └─ GTM_PC.asi            (GrandTheftMenu)
```

---

## 🎮 4. Start the game

1. Start the game with **`series-x.cmd`** (or `series-s.cmd`) as usual.
2. Load a **story mode** save.
3. Press **`F5`** to open the menu.

The first start after an install can take longer while LarpCity translates shaders.

---

## 🕹️ Controls

| Key | Action |
|---|---|
| **`F5`** | Open / close the menu |
| **`Q` / `E`** or **`Page ↑` / `Page ↓`** | Previous / next category (like L1 / R1 on PS5) |
| **`↑` / `↓`** | Select a row |
| **`←` / `→`** | Change a value (slider, choice) |
| **`Enter`** | Confirm / toggle / open |
| **`Esc`** or **`Backspace`** | Back; on a category page it closes the menu |

While the menu is open, these keys only go to the menu: the game does not open the pause menu or the phone. After you close the menu, keys you are still holding stay with the menu until you let go.

---

## ✨ What is included

The PC version uses the **same menu, the same look and the same features** as the PS5 version: glass design, picture preview card, an explanation for every row.

| Category | On PC |
|---|---|
| 🧍 **Player** | ✅ God mode, invisible, super jump, no clip, teleport and more |
| 🔫 **Weapons** | ✅ 111 weapons in 12 categories with picture preview, 31 loadouts |
| 💰 **Money** | ✅ Bank money · ⚠️ cash in hand, see [known issues](#%EF%B8%8F-known-issues) |
| 🚗 **Vehicles** | ✅ **Vehicle Spawner with 287 vehicles** (Xbox build list, with preview card), quick spawns, repair, actions · 🧪 handling editor |
| 🐾 **Model Changer** | ✅ 1,071 characters and animals, flying as a bird · 🧪 animal attacks |
| 🛡️ **Bodyguards** | ✅ Up to 7 bodyguards with look and weapon of your choice |
| 🌴 **World** | ✅ Weather, time, traffic, wanted level, police on the map, visual effects |
| 🏁 **Missions** | 🧪 Mission replay – **experimental on PC**, back up your save first |
| 🔧 Patches · ⚡ ViceTuner · 👁️ Info & Display · ⭐ Vice Extras | ❌ PS5 only (console patches, frame rate tools, display and language settings) |

➡️ Every entry with its explanation: **[docs/FEATURES.md](FEATURES.md)** (the PS5 list; on PC the categories above apply).

**Legend:** ✅ works · 🧪 experimental, not tested on PC yet · ⚠️ limited · ❌ not on PC

---

## ⚠️ Known issues

| Issue | Details |
|---|---|
| **Cash in hand** | The game often refuses to add cash in hand. **Bank money works.** |
| **Give all weapons** | The game refuses many weapons when they come all at once. Giving **single weapons** works. |
| **Vehicle Spawner** | The first spawn can take a second or two: the menu waits for a moment when the game allows creating vehicles. |
| **Mission replay, handling editor** | Not tested on PC yet. Back up your save games before you replay a mission. |
| **Settings** | Settings are not saved yet; every start begins with all mods off. |
| **Language** | English only on PC. |
| **Other builds** | Only Xbox build **1.0.2.1**. On another build the menu does not switch on its features. |

---

## 🛠️ Troubleshooting

| Problem | What to do |
|---|---|
| **`F5` does nothing** | Look in `Larp\bin\shvi\`. No `shvi.log` there: ScriptHook VI is not installed in `Larp\bin\` (step 2). `shvi.log` must start with a line ending in **`(runner start)`**. No `GTM-pc.log` next to it: `GTM_PC.asi` is not in `shvi\plugins\` (step 3). |
| **Menu opens, but features do nothing** | You are using the **default native table**. Copy `extras\native_table_full.json` over `shvi\natives\1794606036.json` (step 2.3). |
| **Two menus or wrong keys** | Remove the ScriptHook VI sample plugins (`trainer.asi`, `menu_demo.asi`, `hello_engine.asi`). |
| **Something fails** | GrandTheftMenu writes **`Larp\bin\shvi\GTM-pc.log`** on every start. Please attach it, together with `shvi.log`, when you open an **[issue](https://github.com/APOTHEKKER/GrandTheftMenu/issues)**. |

---

## 🗑️ Removing it

- **Only GrandTheftMenu:** delete `Larp\bin\shvi\plugins\GTM_PC.asi`.
- **ScriptHook VI as well:** delete `Larp\bin\xinput1_4.dll` and the folder `Larp\bin\shvi\`.

---

<div align="center">

**GrandTheftMenu** is a fan project and is not affiliated with Rockstar Games, Take-Two Interactive, Microsoft, LarpCity or ScriptHook VI.

</div>
