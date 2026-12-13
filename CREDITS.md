<div align="center">

# ❤️ Credits

GrandTheftMenu would not exist without these projects and their developers. **Thank you!**

[⬅️ Back to overview](README.md)

</div>

---

## 🧱 Foundation & included parts

| Project | By | What GrandTheftMenu uses |
|---|---|---|
| **[ViceTuner](https://github.com/HSgod/ps5-fpsunlocker-gta6)** (ps5-fpsunlocker-gta6) | [HSgod](https://github.com/HSgod) | **Included** in `GTM_Loader.elf` (version 2.2.0): FPS unlock, 120 Hz, frame generation, VRR, FOV, ultrawide, weather fix. The menu talks to its web interface, which was slightly adapted for that; its L1 + R1 + D-pad down 30 FPS shortcut is switched off ([changes & source](vicetuner-patch/)). License: GPL-3.0 |
| **[Vice Mod Menu PS5](https://github.com/Kuroosh/vice-mod-menu-ps5)** | [Kuroosh](https://github.com/Kuroosh) | The base of the menu: injector, overlay, vehicle spawner, config |
| **[Vice Suite](https://github.com/voidgrain/vice-suite)** | [voidgrain](https://github.com/voidgrain) | Model for the glass design of the interface (layout, icons, animations). License: CC BY-NC-SA |
| **[VI-Patch](https://github.com/ZiZc3/VI-Patch)** | [ZiZc3](https://github.com/ZiZc3) | Patch data of the groups under *Patches* (first person, freecam, gyro aim, hidden settings and more) |
| **LeonidaLoader / LeonidaMenu** (v0.4b – v0.6) | the Leonida developers | The main reference for reverse engineering: story detection, mission replay, Model Changer & story swap, animal attack, giving weapons, money, teleport |

## 💻 PC version

| Project | By | Role |
|---|---|---|
| **[ScriptHook VI](https://github.com/modpapi/scripthook-vi)** | [modpapi](https://github.com/modpapi) and contributors | **Parts included** in `GTM_Host.dll` (since v0.8.0): support for the Xbox build, calling conventions, DirectX 12 overlay and native data, adapted for our own loader. `GTM_Host.dll` is therefore GPL-3.0-or-later; its source comes with every release. You no longer need to install ScriptHook VI. Its NativeDB names the game functions the menu calls (data CC BY 4.0) |
| **[Dear ImGui](https://github.com/ocornut/imgui)** · **[MinHook](https://github.com/TsudaKageyu/minhook)** | Omar Cornut · Tsuda Kageyu | **Included** in `GTM_Host.dll`: drawing and hooks. Licenses: MIT · BSD-2-Clause |
| **[LarpCity](https://github.com/larpcity/larp)** | the LarpCity developers | **Required, not included.** Runs the Xbox Series build of GTA VI on Windows. The PC version also supports its fork **Vodka** by skuza |
| **Americas PC Menu** | the Americas developers | Reference for the Xbox build: memory layout of the inventory and money, entity and player addresses. Facts only, no code. License: GPL-3.0-or-later |
| **[Kerosene](https://github.com/ACDevkit/Kerosene)** | ACDevkit and contributors | Reference for Xbox build addresses (entity lookup, map icons). License: MIT |
| **gta6master** · **[vicehook](https://github.com/0x000NULL/vicehook)** · **[gta6-mod-sdk](https://github.com/KillianG/gta6-mod-sdk)** | gta6master contributors · Ethan Aldrich · [KillianG](https://github.com/KillianG) | Further references for the Xbox build. License: MIT |

## 📚 Data & pictures

| Source | What for |
|---|---|
| **[rage.tools](https://rage.tools)** · [ragetools/vi-data](https://github.com/ragetools/vi-data), vi-natives, vi-scripting | Pictures and data of vehicles, weapons and characters in the preview, vehicle names, police map icons; on PC also the vehicle list of the Xbox build, native argument counts and handling field offsets |
| **[scripthook-vi](https://github.com/modpapi/scripthook-vi)** by [modpapi](https://github.com/modpapi) | NativeDB: names and checks of the game's functions (natives). License: GPL-3.0 |
| **[Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans)** | Interface font. License: SIL Open Font License 1.1 |
| **[Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc)** | Chinese letters of the menu. License: SIL Open Font License 1.1 |
| **[Sofia Sans Extra Condensed](https://fonts.google.com/specimen/Sofia+Sans+Extra+Condensed)** | Font of the button bar. License: SIL Open Font License 1.1 |

## 🛠️ Tools

| Tool | What for |
|---|---|
| **[ps5-payload-sdk](https://github.com/ps5-payload-dev/sdk)** by [ps5-payload-dev](https://github.com/ps5-payload-dev) | Toolchain for the PS5 payloads |
| **ps5debug-NG** by Pharaoh2k | Kernel log and memory access while testing |
| **[Ghidra](https://github.com/NationalSecurityAgency/ghidra)** | Reverse engineering |
| **[Claude Code](https://claude.com/claude-code)** & **Codex** | AI assistance with development, reverse engineering and testing |

## 👀 Also looked at

These projects served as comparison and inspiration during development:

- **[LPZ-Framegen](https://github.com/Lilpez/LPZ-Framegen)** by [Lilpez](https://github.com/Lilpez)
- **[ps5-mvfg](https://github.com/Swordpdf/ps5-mvfg)** by [Swordpdf](https://github.com/Swordpdf)

---

<div align="center">

Did you work on one of these projects and want to be credited differently, or is something missing?
Just open an **[issue](https://github.com/APOTHEKKER/GrandTheftMenu/issues)**.

*Grand Theft Auto VI is a trademark of Take-Two Interactive. GrandTheftMenu is an unofficial fan project and is not affiliated with Rockstar Games, Take-Two Interactive or Sony Interactive Entertainment.*

</div>
