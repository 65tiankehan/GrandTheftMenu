<div align="center">

# 📖 Installation & Guide

How to get **GrandTheftMenu** onto your PS5 and how to use it.

💻 Playing on **PC** (Xbox Series build on Windows)? See **[PC.md](PC.md)**.

[⬅️ Back to overview](../README.md) &nbsp;·&nbsp; [All features](FEATURES.md) &nbsp;·&nbsp; [Changelog](../CHANGELOG.md)

</div>

---

## ✅ Requirements

> **GTA VI 01.003.001** has experimental support. Use the files with `_1003` in their name. For **01.002.001**, choose the files with `_1002`. Back up your save and play offline.

| | |
|---|---|
| 🎮 **Console** | PS5 or PS5 Pro with a [jailbreak](#jailbreak-guides) — [Y2JB Autoloader](https://github.com/itsPLK/ps5-y2jb-autoloader) or [WebKit Autoloader](https://github.com/itsPLK/ps5-webkit-autoloader) |
| 📦 **Payload loader** | **Payload Manager** for launching from a USB stick, or a running **ELF loader** on **port `9021`** for network loading (e.g. the one in etaHEN or `elfldr` from the ps5-payload-dev project) |
| 💿 **Game** | **GTA VI 01.002.001** or **01.003.001** (experimental), title IDs `PPSA38500` and `PPSA01547` |
| 💾 **USB / sender** | A Windows PC with **GTM Remote Loader**, another payload sender or a USB stick with the matching loader |
| 🌐 **Network (network loading only)** | PS5 and sender on the same network. You find the PS5's IP address under *Settings → Network → Connection Status* |

> **PS5 compatibility** · On firmware 14.40 with `PPSA01547`, the loader may find the game but fail to open the menu. Retail copies with execute-only game code on 14.42 remain unsupported. [Track issue #21](https://github.com/APOTHEKKER/GrandTheftMenu/issues/21).
>
> ⚠️ Other game versions are **not** supported. The menu will not find what it needs and may fail to start or crash the game.

---

<a id="jailbreak-guides"></a>

### Jailbreak guides

Choose a method supported by your PS5 firmware; check the project's requirements first.

| Method | Project | Video tutorial by MODDED WARFARE |
|---|---|---|
| **Y2JB** () | [Y2JB Autoloader](https://github.com/itsPLK/ps5-y2jb-autoloader) | (https://youtu.be/9ciuKNY7T7w & https://youtu.be/7KJmYnyyxYI) |
| **WebKit** () | [WebKit Autoloader](https://github.com/itsPLK/ps5-webkit-autoloader/) | (https://youtu.be/7KJmYnyyxYI) |
| **Relapse** () | [Relapse Exploit](https://github.com/ntfargo/Relapse-Exploit) | (https://youtu.be/HqF1rmvA2iE) |


---

## ⬇️ 1. Download

⭐ **Recommended** · Download [GTM Remote Loader v1.2.1][loader] for Windows. This is the easiest way to get the matching files and send them to your PS5. You can skip the ZIP.

| GTA VI | Remote Loader selection | Manual download |
|---|---|---|
| **01.003.001** | Latest stable GTM · GTA 01.003.001 · Experimental | [PS5 ZIP for 01.003.001][zip-new] |
| **01.002.001** | Latest stable GTM · GTA 01.002.001 | [PS5 ZIP for 01.002.001][zip-ps5] |

Choose **one** file. Both loaders wait for story mode and then start the menu automatically.

| Launch time | 01.002.001 | 01.003.001 |
|---|---|---|
| Before starting GTA VI | `GTM_1002_Loader.elf` | `GTM_1003_Loader.elf` |
| Before starting GTA VI, with ViceTuner | `GTM+VT_1002_Loader.elf` | `GTM+VT_1003_Loader.elf` |
| After loading a story save, menu only | `GTM_1002.elf` | `GTM_1003.elf` |

## 📤 2. Load it on the PS5

### GTM Remote Loader on Windows

1. Keep GTA VI closed. Start the PS5 ELF loader on port `9021` and connect the console and PC to the same network.
2. Choose **PS5 → Search** and select your console, or enter its IP address and choose **Connect**.
3. Select the matching release from the table above and choose **Download**.
4. Choose **Inject** on the **GTM Loader** or **GTM + VT Loader** card. When you see **Loader waiting**, start GTA VI.

**Install** stores the file in Payload Manager for later. If you choose it, launch the file from Payload Manager before starting GTA VI.

### USB stick and Payload Manager

1. Extract the ZIP for your game version and copy one loader to a USB stick. No shared network is required.
2. Plug the stick into the PS5. With GTA VI closed, open **Payload Manager** and launch the loader from the stick.

### PS5Upload or another network sender

With GTA VI closed and the ELF loader running, send your chosen loader to `<your-PS5-IP>:9021`. The examples use `GTM_1002_Loader.elf` for 01.002.001. Substitute `GTM_1003_Loader.elf` for 01.003.001.

<details>
<summary>Example with netcat (Linux / macOS / WSL)</summary>

```sh
nc -q 1 192.168.178.50 9021 < GTM_1002_Loader.elf
```

Replace `192.168.178.50` with your PS5's IP.

</details>

<details>
<summary>Example with PowerShell (Windows)</summary>

```powershell
$ip = "192.168.178.50"   # your PS5's IP
$c = New-Object Net.Sockets.TcpClient($ip, 9021)
$s = $c.GetStream(); $b = [IO.File]::ReadAllBytes("GTM_1002_Loader.elf")
$s.Write($b, 0, $b.Length); $s.Close(); $c.Close()
```

</details>

## 🎮 3. Start the game

1. Start **GTA VI**.
2. Load a **story save**.
3. About **2 seconds** after loading, the menu starts by itself.
4. Open it with **L3 + R3 + L1 + R1** (press all four together).

After a restart or rest mode, launch the matching loader again through Remote Loader or Payload Manager.

---

## 🕹️ Controls

| Button | Action |
|---|---|
| **L3 + R3 + L1 + R1** | Open / close the menu (changeable under *Info & Display → Change menu buttons*) |
| **L1 / R1** | Change category (Player, Weapons, Vehicles …) |
| **D-pad ↑ / ↓** | Select a row |
| **✕** | Confirm, toggle, open a submenu |
| **◯** | Back (on the top level: close the menu) |
| **D-pad ← / →** | Change values and choices |
| **D-pad →** on a feature | Shows the buttons of that feature (e.g. no clip, freecam, animal control) |
| **L2 / R2** | Jump to the next letter in long lists |
| **R3 twice** (quickly) | After a model change: next camera distance (100 → 60 → 35 → 20 % → the game's camera) |
| **Hold D-pad ← for 1 second** | Turn all mods off at once |

**Good to know**

- The line below every row explains what it does.
- Features like *Give all weapons* or *Explode vehicle* have to be pressed **twice**.
- Entries marked **(exp)** are experimental.
- To replay a mission from *Missions*, select it **twice within 4 seconds**. Afterwards, *Restore replayed mission* brings back your old state.
- The **soft swap (story)** of Characters only takes effect after you load a save.

<details>
<summary>Buttons of special features</summary>

| Feature | Buttons |
|---|---|
| **No clip** | Left stick to move · L1 / R1 down / up · hold L3 = faster |
| **Super jump** | ◻ to jump |
| **Freecam** | R3 + ← on/off · sticks move / look around · L1 / R1 down / up · L2 / R2 slower / faster · ↑ / ↓ double / half speed |
| **First person** | R3 + → switch view |
| **Gyro aim** | Hold L2 and tilt the controller |
| **No clothing** | ↓ + R3 clothes off / on |
| **Animal control** | R2 attack · ◻ jump / take off · left stick steers in the air · hold ◻ = climb · hold ✕ = faster · ◯ land / stop the attack · L1 droppings (birds) · R3 twice = camera distance |

</details>

---

## ⚙️ Settings & language

- **Language:** in the menu under *Info & Display → Language*: **English**, **German**, **Chinese** or **Turkish**. GTM remembers your choice. The language files are on the PS5 in `/data/GTM/languages`; after adding one, choose *Refresh languages*. How to make your own: [Make your own language](../README.md#make-your-own-language).
- **Menu buttons:** *Info & Display → Change menu buttons*: press ✕, hold the new buttons together (2 to 4 of L1, R1, L2, R2, L3, R3, △, ◻, touchpad) and let go. ◯ alone cancels. *Default menu buttons* goes back to L3 + R3 + L1 + R1.
- **Colours, FPS counter:** also under *Info & Display*.
- **Display mode:** if the menu's colours look wrong (e.g. red and blue swapped), set *Display Mode* to **Auto**.
- The menu saves its settings on the PS5 in **`/data/GTM`**.

### ViceTuner (both +VT loaders)

FPS, resolution, 120 Hz, frame generation, weather fix, FOV and ultrawide are set by **ViceTuner**:

- in a browser: **`http://<your-PS5-IP>:6160`**
- in the game: menu → *Patches* → switch on **Unlock hidden settings**, then *Settings → PATCHES* in the game's menu

Both always show the same values. ViceTuner saves to `/data/vicetuner/config.txt`.

- **Frame generation** must be switched on **before** GTA VI starts. Its **mode** (Smooth / Low latency) can be changed at any time.
- ViceTuner's own *L1 + R1 + D-pad down* shortcut (30 FPS "minigame mode") is **switched off** in GrandTheftMenu, so it cannot trigger by accident while you use the menu.

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---|---|
| The menu does not appear | [Match the loader to your game version](../README.md#manual-downloads). Start the loader before GTA VI and wait until story mode has fully loaded. |
| *ALREADY RUNNING* / the menu does not come back after sending again | The menu is already running and cannot be loaded twice. Quit and restart GTA VI: the loader starts the menu again by itself |
| The PATCHES tab shows no ViceTuner settings | ViceTuner may have stopped responding after rest mode. Close GTA VI and restart the matching `+VT` loader. |
| Wrong colours | *Info & Display → Display Mode* to **Auto** |
| A feature gets in the way | Holding D-pad ← for 1 second turns all mods off |
| Crash | Restart the game. The logs `/data/GTM.log`, `/data/GTM/loader.log` and `/data/vicetuner/vicetuner.log` help with a bug report |

Found a bug? Open an **[issue](https://github.com/APOTHEKKER/GrandTheftMenu/issues)** and attach `/data/GTM.log` if you can.

---

## 🗑️ Removing it

The menu installs nothing permanently. It is gone after the PS5 restarts.
To delete the settings too, remove the folders **`/data/GTM`** and **`/data/vicetuner`** on the PS5 (e.g. via FTP).

---

<div align="center">

[⬅️ Back to overview](../README.md)

</div>

[loader]: https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v1.0.1/GTM-Remote-Loader_v1.2.1.exe
[zip-new]: https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v1.0.1/GTM_v1.0.1_PS5-01.003.001.zip
[zip-ps5]: https://github.com/APOTHEKKER/GrandTheftMenu/releases/download/v1.0.1/GTM_v1.0.1_PS5.zip
