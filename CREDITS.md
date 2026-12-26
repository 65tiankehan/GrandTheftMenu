<div align="center">

# ❤️ Credits

GrandTheftMenu would not exist without these projects and their developers. **Thank you!**

[⬅️ Back to overview](README.md)

</div>

---

## 🧱 Foundation & included parts

| Project | By | What GrandTheftMenu uses |
|---|---|---|
| **[ViceTuner](https://github.com/HSgod/ViceTuner)** | [HSgod](https://github.com/HSgod) | Included in both `+VT` loaders (ViceTuner 2.4.2). Adds FPS unlock, 120 Hz, frame generation, VRR, FOV, ultrawide and weather controls. GTM adapts the web interface and disables the L1 + R1 + D-pad shortcuts. [Changes and source](vicetuner-patch/) · GPL-3.0 |
| **[VI-Patch](https://github.com/ZiZc3/VI-Patch)** | [ZiZc3](https://github.com/ZiZc3) | Patch data of the groups under *Patches* (first person, freecam, gyro aim, hidden settings and more) |
| **LeonidaLoader / LeonidaMenu** (v0.4b – v0.6) | the Leonida developers | The main reference for reverse engineering: story detection, mission replay, Model Changer & story swap, animal attack, giving weapons, money, teleport |

## 💻 PC version

| Project | By | Role |
|---|---|---|
| **[ScriptHook VI](https://github.com/modpapi/scripthook-vi)** | [modpapi](https://github.com/modpapi) and contributors | **Not included.** Earlier PC hosts adapted parts of it. The current `GTM_Host.dll` is a separate implementation (MinHook and Dear ImGui remain). Do not install ScriptHook VI beside GTM. |
| **[Dear ImGui](https://github.com/ocornut/imgui)** · **[MinHook](https://github.com/TsudaKageyu/minhook)** | Omar Cornut · Tsuda Kageyu | **Included** in `GTM_Host.dll`: drawing and hooks. Licenses: MIT · BSD-2-Clause |
| **[LarpCity](https://github.com/larpcity/larp)** · **[larp-amd](https://github.com/iceboerg00/larp-amd)** · **[VODKA](https://github.com/skuza-oss/vodka)** · **[vodka-rdna](https://github.com/VGLALALA/vodka-rdna)** · **[MiniXS](https://github.com/Androtim/MiniXS)** | the LarpCity developers · iceboerg00 · skuza · VGLALALA · Androtim | **Required, not included.** Run the Xbox Series build of GTA VI on Windows. The PC version uses their `mods` folder; Gimzzy LARP lives on its author's Discord |
| **Americas PC Menu** | the Americas developers | Reference for the Xbox build: memory layout of the inventory and money, entity and player addresses. Facts only, no code. License: GPL-3.0-or-later |
| **[Kerosene](https://github.com/ACDevkit/Kerosene)** | ACDevkit and contributors | Reference for Xbox build addresses (entity lookup, map icons). License: MIT |
| **gta6master** · **[vicehook](https://github.com/0x000NULL/vicehook)** · **[gta6-mod-sdk](https://github.com/KillianG/gta6-mod-sdk)** | gta6master contributors · Ethan Aldrich · [KillianG](https://github.com/KillianG) | Further references for the Xbox build. License: MIT |

| **Quicksilver** and **Superhero** (0.2) | their authors | Ideas for the superpowers. The mods and their files are not included |
| **GoreVI** (0.6) | its author | The idea and the places in the game behind the gore of *Super strength*. The code is our own, the mod is not included |

## 📚 Data & pictures

| Source | What for |
|---|---|
| **[rage.tools](https://rage.tools)** · [ragetools/vi-data](https://github.com/ragetools/vi-data), vi-natives, vi-scripting | Pictures and data of vehicles, weapons and characters in the preview, vehicle names, police map icons; on PC also the vehicle list of the Xbox build, native argument counts and handling field offsets |
| Menu headers `natives.hpp` plus the Xbox EXE | Native names, 64-bit hashes and catalog RVAs for the PC host |
| **[Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans)** | Interface font. License: SIL Open Font License 1.1 |
| **IMZ Map Editor 1.0.2** | Object catalogue for Spawn Model. The packages include the IMZ MIT license. |
| **[Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc)** | Chinese letters of the menu. License: SIL Open Font License 1.1 |
| **[Sofia Sans Extra Condensed](https://fonts.google.com/specimen/Sofia+Sans+Extra+Condensed)** | Font of the button bar. License: SIL Open Font License 1.1 |

## 🗄️ Databases

Databases we use as sources for the menu's data:

| Database |
|---|
| [gtabase.com/de/gta-6](https://www.gtabase.com/de/gta-6/) |
| [gta6.gg/overview](https://gta6.gg/overview/) |
| [gta6.gg/natives](https://gta6.gg/natives/) |
| [allgta6mods.com](https://allgta6mods.com/) |
| [gta6map.io/de](https://gta6map.io/de) |
| [jeanropke.github.io/GTAVIMap](https://jeanropke.github.io/GTAVIMap/) |
| [map.stateofleonida.net](https://map.stateofleonida.net/) |
| [meowdb.com/gta6](https://meowdb.com/gta6) |
| [metaforge.app/gta-6/database](https://metaforge.app/gta-6/database) |
| [gtadb.net/gta-6](https://gtadb.net/gta-6) |
| [rage.tools](https://rage.tools/) |

---

## 🌍 Translation contributors

- [@yasinozmeen](https://github.com/yasinozmeen) contributed the [Turkish menu translation](https://github.com/APOTHEKKER/GrandTheftMenu/issues/20).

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
