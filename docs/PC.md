<div align="center">

# 💻 GrandTheftMenu for PC

GrandTheftMenu for Windows uses the **Xbox Series build of GTA VI (1.0.2.1)**. The installer recognizes eight runner layouts. Earlier releases were tested in game with LarpCity and VODKA. Gameplay on the other runners still needs verification.

[⬅️ Back to overview](../README.md) &nbsp;·&nbsp; [All features](FEATURES.md) &nbsp;·&nbsp; [Changelog](../CHANGELOG.md) &nbsp;·&nbsp; [Credits](../CREDITS.md)

</div>

---

> [!IMPORTANT]
> Use your own copy of the Xbox Series executable (`game_scarlett_master.exe`, version 1.0.2.1) with a runner listed below.
> **Story mode only. Stay offline.** Use it at your own risk and back up your save games first.

## ✅ Requirements

| | |
|---|---|
| 💿 **Game** | GTA VI **Xbox Series build 1.0.2.1** (`game_scarlett_master.exe`, build stamp `1794606036`) |
| 🧩 **Runner** | **[LarpCity](https://github.com/larpcity/larp/releases)** (tested with v1.3.1-rc.4), **[larp-amd](https://github.com/iceboerg00/larp-amd)**, **[VODKA](https://github.com/skuza-oss/vodka)** (tested), **[Vodka Continued](https://git.gtahub.st/ClemEsBot1/vodka-continued)** (keep its Native Renderer off), **[vodka-rdna](https://github.com/VGLALALA/vodka-rdna)**, **[MiniXS](https://github.com/Androtim/MiniXS)**, **[TEQUILA](https://github.com/neon-agi/tequila)** or **Gimzzy LARP** |
| 🖥️ **System** | Windows 10 or 11, 64-bit, DirectX 12 |
| 🕹️ **Input** | Keyboard, Xbox controller, DualSense or DualShock 4 |

> [!NOTE]
> Since v0.8.0 **ScriptHook VI is no longer needed**. The menu (`GTM_PC.asi`) comes with its own loader, **GTM Host** (`GTM_Host.dll`), which the runner loads from its `mods` folder.

---

## ⚡ 1. Install or update

### ⭐ GTM Remote Loader · Recommended

The easiest way to install GTM is to use [GTM Remote Loader v1.2.2][loader] for Windows. It downloads the PC package and checks its SHA-256 hashes.

1. Close GTA VI and your runner. Open Remote Loader and choose **PC**.
2. Use **Search automatically** or select **Choose folder** or **Runner .exe**.
3. Choose **Install** or **Update / repair**. Existing settings stay in place unless you select **Discard existing settings**.
4. Start your runner, load a story save and press **F5**.

You can also remove GTM from the same app.

### Manual installation with the ZIP

1. Download the [PC/XBOX ZIP][zip-pc] and extract the entire archive.
2. Close the game and double-click **`GTM_PC_Installer.bat`**.
3. Select your **runner folder**, its `bin` folder or its executable – for example the LarpCity folder (with `series-x.cmd` and `bin`), the larp-amd or Gimzzy folder (`bin\larp.exe`), the VODKA or vodka-rdna folder (`vodka.exe`), the MiniXS folder (`MiniXS.exe`) or the TEQUILA folder (`runner\bin\tequila.exe`). You can also drag the folder or executable onto the installer.

The installer finds the layout itself: LarpCity, larp-amd and Gimzzy keep `mods` next to `bin`; VODKA, Vodka Continued, vodka-rdna and MiniXS keep it next to the executable; TEQUILA uses `runner\mods`. A fork with a different executable name works too when exactly one executable is in the folder (or in `bin`).

The installer then

- checks every file with SHA-256,
- puts `GTM_Host.dll` into the runner's `mods` folder and `GTM_PC.asi` into `mods\GTM\plugins`,
- moves an old **ScriptHook VI** installation made by our previous installer out of the way,
- restores everything if something goes wrong, and asks whether to keep a backup of replaced files under **`GTM-backups`** in the runner folder (Enter = no).

Run it again for every update. **Only the installer file?** `GTM_PC_Installer.bat` also works without the ZIP: it downloads the newest package from this repository by itself.

<details>
<summary>Install by hand</summary>

Copy the contents of the ZIP's **`payload`** folder into the runner's **`mods`** folder:

```
LarpCity/larp-amd/Gimzzy\         VODKA/vodka-rdna/MiniXS\
├─ bin\larp.exe                   ├─ vodka.exe (or MiniXS.exe)
└─ mods\                          └─ mods\
   ├─ GTM_Host.dll                   ├─ GTM_Host.dll
   └─ GTM\                           └─ GTM\
      └─ plugins\                      └─ plugins\
         └─ GTM_PC.asi                    └─ GTM_PC.asi
```

The `mods` folder always sits next to `bin` or next to the executable (TEQUILA: `runner\mods`).

If ScriptHook VI is still installed, remove it first: `bin\xinput1_4.dll` and the folder `bin\shvi`. Two loaders at once do not work.

</details>

---

## 🎮 2. Start the game

1. Start the runner as usual.
2. Load a **story mode** save.
3. Press **`F5`**, or **L3 + R3 + L1 + R1** on the controller (Xbox: LS + RS + LB + RB), to open the menu.

The first start after an install can take longer while the runner translates shaders.

---

## 🕹️ Controls

| Keyboard | Controller | Action |
|---|---|---|
| **`F5`** | **L3 + R3 + L1 + R1** | Open / close the menu |
| **`Q` / `E`** or **`Page ↑` / `Page ↓`** | **L1 / R1** | Previous / next category |
| **`↑` / `↓`** | **D-pad ↑ / ↓** | Select a row |
| **`←` / `→`** | **D-pad ← / →** | Change a value (slider, choice) |
| **`Enter`** | **✕ / A** | Confirm / toggle / open |
| **`Esc`** or **`Backspace`** | **◯ / B** | Back; on a category page it closes the menu |
| **`V`** | **R3 / RS twice** | After a model change: next camera distance |
| **`Q` / `E`** | **L1 / R1** | As an animal in the water: dive / rise |

While the menu is open, GTM blocks the navigation keys so the game does not open the pause menu or the phone. After you close the menu, keys you are still holding stay with the menu until you let go.

---

## ✨ What is included

PC and PS5 share the glass interface, picture previews and row hints. The PC version adds keyboard shortcuts and uses the Xbox vehicle catalogue.

| Category | On PC |
|---|---|
| 🧍 **Player** | ✅ God mode, invisible, super jump, no clip, teleport and more · 🧪 [superpowers](#superpowers) |
| 🔫 **Weapons** | ✅ 111 weapons in 12 categories with picture preview, 31 loadouts |
| 💰 **Money** | ✅ Bank money · ⚠️ cash in hand, see [known issues](#%EF%B8%8F-known-issues) |
| 🚗 **Vehicles** | ✅ **324 vehicle models** with preview cards, quick spawns, repair and vehicle actions · 🧪 handling editor |
| 🐾 **Model Changer** | ✅ 1,071 characters and animals, flying as a bird, animal attacks, diving, own camera distance |
| 🛡️ **Bodyguards** | ✅ Up to 7 bodyguards with look and weapon of your choice; they defend you |
| 🌴 **World** | ✅ Weather, time, traffic, wanted level, police on the map, visual effects |
| 🏁 **Missions** | 🧪 Mission replay – **experimental on PC**, back up your save first |
| 🔧 Patches · ⚡ ViceTuner | ❌ PS5 only (console patches, frame rate tools) |
| 👕 Wardrobe | ❌ PS5 only |
| 🆕 Saved outfits, animations, garage, convoy, zombie mode | 🧪 not tested in game · saves in `mods\GTM\slots` · the garage keeps the preset only for cars that GTM spawned · walk style is not refreshed by itself |
| 👁️ Info & Display | Menu language and [hotkeys](#hotkeys) |

➡️ Every entry with its explanation: **[docs/FEATURES.md](FEATURES.md)** (the PS5 list; on PC the categories above apply).

**Legend:** ✅ works · 🧪 experimental, not tested on PC yet · ⚠️ limited · ❌ not on PC

---

## Superpowers

Experimental. Save your game first.

1. Open the menu, **Player → Superpowers (exp.)**, switch on the powers you want and close the menu.
2. Hold **`Q` + `E`** (controller: **L1 + R1**) for the power wheel. Point with the mouse or right stick; left click / R2 switches a power on, right click / L2 off.
3. Press **`→`** (D-pad right) on a row to see the buttons of that power.

While superpowers are on, `Q`, `E` and `Tab` belong to the wheel.

Do not run `GoreVI.asi` beside GTM: it changes the same places in the game as the gore of *Super strength*.

---

## Quit Game

The pause menu of the game has a **Quit Game** row. Confirm it twice to close the game; unsaved progress is lost.

---

## Hotkeys

GTM starts with no shortcuts assigned. You can bind up to 32 actions and toggles. Mission rows, sliders, lists and the Hotkeys submenu itself cannot be bound.

1. Open the menu with `F5`, highlight a row such as **Vehicles → Repair vehicle** and press `Insert`.
2. Press a key or a combination such as `Ctrl+Num1`. You can combine `Ctrl`, `Shift` and `Alt`. Press `Esc` to cancel. Reusing a shortcut moves it to the new row.
3. Close the menu to use the shortcut. GTM triggers it once per press while the game has focus. The game also receives the key, so function keys and the number pad are good choices.

Under **Info & Display → Hotkeys**, press `Enter` on a binding to turn it on or off. **Hotkeys enabled** controls all bindings without deleting them. Press `Delete` on a binding or its original menu row to remove it. **Remove all hotkeys** clears the list.

GTM reserves `F5`–`F10`, `V`, `Q`, `E`, `Insert`, `Delete`, `Enter`, `Esc`, `Backspace`, `Page Up`, `Page Down` and the arrow keys.

### Edit hotkeys outside the game

The first time GTM starts, it creates **`mods\GTM\hotkeys.ini`** in your runner folder, next to the `languages` folder. Open it in a text editor, save as UTF-8 and restart the game or choose **Info & Display → Hotkeys → Reload hotkey file**. The file includes examples. Remove the leading `#` to use one.

```ini
enabled = 1
F1 = Vehicles > Repair vehicle
F2 = Police > Clear wanted
off F3 = Player > Protection > God mode
Ctrl+Num1 = Player > Protection > Heal
```

Use the English menu names even when playing in another language. Separate each level with ` > ` including the spaces. To find the exact path, set a shortcut in the menu first and look at the saved line.

In this example, `F1` repairs your vehicle and `F2` clears your wanted level. The `off` prefix keeps the `F3` binding disabled. Set `enabled = 0` to disable all shortcuts. Use one line per key combination and one per menu row. Changes in the menu rewrite the file and replace custom comments.

---

## ⚠️ Known issues

| Issue | Details |
|---|---|
| **Cash in hand** | A character without a wallet (Lucia at the start) gets the money on the bank account instead. Pick up cash in the game once and *Give cash* works too. |
| **`V` opens the map** | Some runner key settings use `V` for the map as well. Change `View` in the runner's `bindings.ini` to another key, for example `M`. |
| **Give all weapons** | The game may still refuse a few weapons when they come all at once. Giving them one by one works. |
| **Vehicle Spawner** | The first spawn can take a second or two: the menu waits for a moment when the game allows creating vehicles. |
| **Mission replay, handling editor** | Not tested on PC yet. Back up your save games before you replay a mission. |
| **Settings** | Settings are not saved yet (except language and hotkeys); every start begins with all mods off. |
| **Language** | English, Chinese and Turkish built in. Add custom `.lang` files in `mods\GTM\languages`. |
| **Other builds** | Only Xbox build **1.0.2.1**. On another build the menu does not switch on its features. |

---

## 🛠️ Troubleshooting

| Problem | What to do |
|---|---|
| **`F5` does nothing** | Look in `mods\GTM\`. No `GTM_host.log` there: the runner did not load `GTM_Host.dll`, so check that it is in the `mods` folder of the runner you start. No `GTM-pc.log`: `GTM_PC.asi` is not in `mods\GTM\plugins\`. Running the installer again fixes both. |
| **Installer: conflicting mod** | Another loader (ScriptHook VI, or an old `GTM_PC.asi`) is in `mods`. Move the named file out of the folder and start the installer again. ViceHook can stay: it runs next to GTM. |
| **Something fails** | Please attach **`mods\GTM\GTM-pc.log`** and **`mods\GTM\GTM_host.log`** when you open an **[issue](https://github.com/APOTHEKKER/GrandTheftMenu/issues)**. |

---

## 🗑️ Removing it

Delete `GTM_Host.dll` and the folder `GTM` from the runner's `mods` folder. Files from before the installation are in `GTM-backups` in the runner folder.

---

<div align="center">

**GrandTheftMenu** is a fan project and is not affiliated with Rockstar Games, Take-Two Interactive, Microsoft, LarpCity or ScriptHook VI.

</div>

[loader]: https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v1.0.2/GTM-Remote-Loader_v1.2.2.exe
[zip-pc]: https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v1.0.2/GTM_v1.0.2_PC-XBOX.zip
