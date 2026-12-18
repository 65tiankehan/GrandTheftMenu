<div align="center">

# 📖 Installation & Guide

How to get **GrandTheftMenu** onto your PS5 and how to use it.

💻 Playing on **PC** (Xbox Series build on Windows)? See **[PC.md](PC.md)**.

[⬅️ Back to overview](../README.md) &nbsp;·&nbsp; [All features](FEATURES.md) &nbsp;·&nbsp; [Changelog](../CHANGELOG.md)

</div>

---

## ✅ Requirements

| | |
|---|---|
| 🎮 **Console** | PS5 or PS5 Pro with a [jailbreak](#jailbreak-guides) — [Y2JB Autoloader](https://github.com/itsPLK/ps5-y2jb-autoloader) or [WebKit Autoloader](https://github.com/itsPLK/ps5-webkit-autoloader) |
| 📦 **Payload loader** | **Payload Manager** for launching from a USB stick, or a running **ELF loader** on **port `9021`** for network loading (e.g. the one in etaHEN or `elfldr` from the ps5-payload-dev project) |
| 💿 **Game** | **GTA VI, version 01.002.001**, title ID **`PPSA38500`** |
| 💾 **USB / sender** | A **USB stick** with the payload, or a PC / phone with **PS5Upload** or another payload sender |
| 🌐 **Network (network loading only)** | PS5 and sender on the same network. You find the PS5's IP address under *Settings → Network → Connection Status* |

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

Open **[Releases](https://github.com/APOTHEKKER/GrandTheftMenu/releases/latest)** and download **`GTM_v…_PS5.zip`** and unpack it, or get **`GTM_Loader.elf`** directly.

<details>
<summary>Which file do I need?</summary>

| File | When |
|---|---|
| **`GTM_Loader.elf`** | The normal case. Starts the menu on its own in story mode, without ViceTuner |
| **`GTM+VT_Loader.elf`** | The same plus ViceTuner (frame generation, 120 Hz). This was `GTM_Loader.elf` up to v0.8.6 |
| `GTM.elf` | The menu only. Send it only after story mode has loaded |

Only ever send **one** of these files.

</details>

---

## 📤 2. Load it on the PS5

### Option A: USB stick + Payload Manager

1. Copy **`GTM_Loader.elf`** to a **USB stick** and plug it into your PS5.
2. Start the **jailbreak** and open **Payload Manager**. GTA VI must **not** be running yet.
3. Select **`GTM_Loader.elf`** on the USB stick in Payload Manager and launch it.

### Option B: PS5Upload or another network loader

1. Turn on the PS5 and start the **jailbreak** and the **ELF loader**.
2. Stay on the **home screen**. GTA VI must **not** be running yet.
3. Use **PS5Upload** or another payload sender to send `GTM_Loader.elf` to **`<your-PS5-IP>:9021`**.

<details>
<summary>Example with netcat (Linux / macOS / WSL)</summary>

```sh
nc -q 1 192.168.178.50 9021 < GTM_Loader.elf
```

Replace `192.168.178.50` with your PS5's IP.

</details>

<details>
<summary>Example with PowerShell (Windows)</summary>

```powershell
$ip = "192.168.178.50"   # your PS5's IP
$c = New-Object Net.Sockets.TcpClient($ip, 9021)
$s = $c.GetStream(); $b = [IO.File]::ReadAllBytes("GTM_Loader.elf")
$s.Write($b, 0, $b.Length); $s.Close(); $c.Close()
```

</details>

---

## 🎮 3. Start the game

1. Start **GTA VI**.
2. Load a **story save**.
3. About **2 seconds** after loading, the menu starts by itself.
4. Open it with **L3 + R3 + L1 + R1** (press all four together).

The menu also starts on its own every later time you start GTA VI, as long as the PS5 has not been restarted or put into rest mode. After that, just launch `GTM_Loader.elf` again through Payload Manager or send it over the network.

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
- The **soft swap (story)** of the Model Changer only takes effect after you load a save.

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

- **Language:** in the menu under *Info & Display → Language*: **English**, **German** or **Chinese**. It changes at once, for every row, explanation and notification and for the PATCHES tab, and is remembered. The language files are on the PS5 in `/data/GTM/languages`; after adding one, choose *Refresh languages*. How to make your own: [Make your own language](../README.md#make-your-own-language).
- **Menu buttons:** *Info & Display → Change menu buttons*: press ✕, hold the new buttons together (2 to 4 of L1, R1, L2, R2, L3, R3, △, ◻, touchpad) and let go. ◯ alone cancels. *Default menu buttons* goes back to L3 + R3 + L1 + R1.
- **Colours, FPS counter:** also under *Info & Display*.
- **Display mode:** if the menu's colours look wrong (e.g. red and blue swapped), set *Display Mode* to **Auto**.
- The menu saves its settings on the PS5 in **`/data/GTM`**.

### ViceTuner (only with `GTM+VT_Loader.elf`)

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
| The menu does not appear | Check the game version (**01.002.001**). Send the loader **before** starting the game. Wait until story mode has fully loaded |
| *ALREADY RUNNING* / the menu does not come back after sending again | The menu is already running and cannot be loaded twice. Quit and restart GTA VI: the loader starts the menu again by itself |
| The PATCHES tab shows no ViceTuner settings | ViceTuner does not answer (this can happen after rest mode). Close GTA VI and wait a moment, or send `GTM+VT_Loader.elf` again: the loader restarts ViceTuner |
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
