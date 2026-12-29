<div align="center">

# 📝 Changelog

Every change to **GrandTheftMenu**, newest version first.

[⬅️ Back to overview](README.md) &nbsp;·&nbsp; [⬇️ Downloads](https://github.com/APOTHEKKER/GrandTheftMenu/releases)

</div>

**Legend:** ✨ New · 🔧 Changed · 🐛 Fixed · ⚠️ Known

Stable releases since v0.8.0 include PS5 and PC/XBOX packages. Pre-releases may target just one platform or game version. [Check compatibility](README.md#game-versions) before downloading.

---

## 🏷️ v1.0.5 — 2026-12-29

- ✨ **PS5 · PC/XBOX** · Weapons: **Aimbot**, **Triggerbot**, **Teleport gun**, **Gravity gun**.
- ✨ **PS5 · PC/XBOX** · Vehicles > Driving: **Flying car** (GTA San Andreas style), **Drive on water**, **Drive under water**, **Fly UFO**. Flying car and water work with cars.
- 🐛 **Open all interiors** could crash the game while moving fast.
- 🐛 **Teleport** · The freeze is released only after you have arrived (new attempt at [#32](https://github.com/APOTHEKKER/GrandTheftMenu/issues/32), not run on a console yet).
- ⚠️ Drive under water is limited on PC/XBOX. The 01.002.001 build has not been tried in game. The game can still crash while using superpowers.

---

## 🏷️ v1.0.4 — 2026-12-29

- ✨ **PS5 · PC/XBOX** · New **Vehicles > Customize**: paint by name or RGB, parts and styles, window tint, neon, max performance, remove tracker. On PC parts are numbered. ([#28](https://github.com/APOTHEKKER/GrandTheftMenu/issues/28))
- ✨ **Garage** slots save the fitted parts and paint and put them back.
- 🐛 **PS5** · Backports with VI-Patch's "No clothing" built in: the menu finds its script call. ([#35](https://github.com/APOTHEKKER/GrandTheftMenu/issues/35), waiting for confirmation)
- 🔧 **PC/XBOX** · Can start when the runner does not say where the game is (LarpMoreBetter, [#36](https://github.com/APOTHEKKER/GrandTheftMenu/issues/36), untested there).
- ⚠️ The 01.002.001 build has not been tried in game. The game can still crash while using superpowers.

---

## 🏷️ v1.0.3 — 2026-12-29

- ✨ **PS5** · Superpowers have sounds: heat vision, charge blast, impacts, hero flight, super strength and Fus Ro Dah. New row **Power volume %**.
- ✨ **PC/XBOX** · German is built in. Launch, impact, stomp and shout have their own sounds.
- 🐛 **PS5 · PC/XBOX** · You no longer stay frozen after a teleport. ([#32](https://github.com/APOTHEKKER/GrandTheftMenu/issues/32))
- 🔧 **PS5** · Game copies with execute-only code now get a clear message; nothing is changed there. ([#21](https://github.com/APOTHEKKER/GrandTheftMenu/issues/21))
- ⚠️ The game can still crash while using superpowers.

---

## 🏷️ v1.0.2 — 2026-12-28

- ✨ **PC/XBOX · Vodka Continued** · GTM Host and the installer recognize the runner. Keep its experimental Native Renderer off. ([#33](https://github.com/APOTHEKKER/GrandTheftMenu/issues/33))
- 🐛 **PC/XBOX** · One known game crash while using superpowers is now caught by GTM.
- ⚠️ **Known** · The game can still crash while using superpowers.
- 🔧 **PS5** · No changes, the files are the same as in v1.0.1.

---

## 🏷️ v1.0.1 — 2026-12-27

- 🐛 **PS5 startup** · Rebuilt the loaders and menu with a newer SDK to address startup crashes on firmware 14.23, 14.40 and 14.42.
- 🔧 **GTM Remote Loader 1.2.1** · Updated the console check for newer PS5 firmware.
- ✨ **GTM Remote Loader 1.2.2** · Finds the Vodka Continued runner on PC. GTM itself does not start there yet; that needs the next GTM PC release.
- 🐛 **PS5 and PC/XBOX** · Refill ammo now restores reserve ammunition. Cancelling a teleport no longer leaves the character frozen.
- ⚠️ **PS5 compatibility** · GTA VI 01.003.001 remains experimental. See [issue #21](https://github.com/APOTHEKKER/GrandTheftMenu/issues/21) for remaining issues on 14.40 and 14.42.

---

## 🏷️ v1.0.0 — 2026-12-27

### 🎮💻 PS5 and PC

- ✨ **GTM Remote Loader 1.2.0**: choose the game version, with a warning before sending on 01.002.001 or a mismatching file. Fixes 1.1.0 downloading the 01.002.001 files for a 01.003.001 game.
- 🔧 The PS5 files for 01.002.001 now carry `_1002` in their name (`GTM_1002_Loader.elf`), like the `_1003` ones.
- ✨ **Saved outfits** (Player): save the current look in 10 slots, load it again, undo or reset.
- ✨ **Wardrobe** (PS5, Player > Appearance): every hair style, piece of clothing and ready outfit for Jason and Lucia, put on directly. The lists are read when you open the page or with *Read wardrobe*. New and experimental.
- ✨ **Animations** (Player): browse the game's animation clips by category, keep favorites, play 77 paired animations, facial clips, dance scenarios and walk styles.
- ✨ **Garage** (Vehicles): save cars in 10 banks of 10 slots, spawn them again and export a bank.
- ✨ **Vehicle convoy** (Vehicles): up to 8 cars with drivers and passengers follow you, with speed, gap and catch-up settings.
- 🔧 **Fight & steal in your area** was taken out of the menu for now: it did not work reliably and could crash the game.
- **PPSA01547:** the PS5 menu and loaders now accept this title as well as PPSA38500. Untested on a console.
- ✨ **Zombie mode** (World): unarmed zombies appear around you, up to 16. Some stagger up and rush you, some crawl, some go for other people. Five speeds and difficulties. They are created for the mode, removed when you switch it off, and it is not switched on again at the next start.
- 🔧 **New menu layout:** *Player* is split into Movement, Protection and Appearance, *Vehicles* into Vehicle care, Vehicle protection and Driving. There is a new **Police** tab, and *Model Changer* is now called **Characters** and holds Possess. Doubled switches were merged (never wanted, low gravity, no collision, infinite ammo, clean player, clean vehicle). Saved settings and PC hotkeys carry over.
- 🔧 PS5: the **Vice Extras** tab was removed. *Vehicle Godmode* is now under **Vehicles**, *Police Ignore Player* under **Police**, where *Wanted level* goes up to 6. Its *Next Weather* and *Vehicle Boost* were dropped; use the weather list, *Launch forward* or *Nitro*.
- ⚠️ Saves are stored in `/data/GTM/slots` on PS5 and in `mods\GTM\slots` on PC. On PC the garage keeps the preset only for cars that GTM spawned; other cars are saved with their model. Walk style is set when you change it and is not refreshed by itself on PC and on 01.003.001.
- Choose **Info & Display → Language → Türkçe** to use the Turkish menu. Thanks to [@yasinozmeen](https://github.com/yasinozmeen) for the Turkish translation in [#20](https://github.com/APOTHEKKER/GrandTheftMenu/issues/20). Untranslated PC-only entries use English.
- GTM keeps your changes if you already have a custom `tr.lang`.

---

## 🏷️ v0.9.10 — 2026-12-25 (pre-release, PS5 · GTA VI 01.003.001)

**First support for GTA VI 01.003.001**

> ⚠️ Not 100% stable yet, and there is no guarantee that everything works. It is being worked on.

### 🎮 PS5

- ✨ Three new files for game version **01.003.001**: `GTM_1003_Loader.elf`, `GTM+VT_1003_Loader.elf` (with ViceTuner 2.4.2) and `GTM_1003.elf`.
- 🐛 **BuckMe:** on a save where BuckMe is not unlocked, the menu now says so and creates nothing.
- 🔧 "Mandy replaces Lucia" and "Vicky replaces Lucia" are removed.

### 🪟 GTM Remote Loader 1.1.0

- ✨ Finds **pre-releases** and lets you pick the release for your game version.
- 🔧 Refuses to send `GTM.elf` into a game of another version.

### ⚠️ Known

- Most features have not been checked one by one on a console yet.
- On 01.002.001 and on PC stay on v0.9.9.

---

## 🏷️ v0.9.9 — 2026-12-24

**New logo, Korean text on PC and the Items tab on PS5**

### 🎮💻 PS5 and PC

- ✨ **New logo**: white lettering with the purple G, T and M.

### 💻 PC

- ✨ **Korean and other scripts** in your own `.lang` files: letters the built-in fonts do not have come from the Windows fonts instead of showing as `??`.

### 🎮 PS5

- 🐛 With **Superpowers** switched on, the game's Items tab is reachable again: hold **L1** first, then press **R1**. The power wheel needs **L1 + R1 pressed together**.

### ⚠️ Known

- The Korean text and the Items tab fix have not been confirmed by the people who reported them.

---

## 🏷️ v0.9.8 — 2026-12-24 (pre-release, PC)

### 💻 PC

- ✨ **Korean and other scripts** in your own `.lang` files: letters the built-in fonts do not have come from the Windows fonts instead of showing as `??`.

---

## 🏷️ v0.9.7 — 2026-12-24 (pre-release, PS5)

### 🎮 PS5

- 🐛 With **Superpowers** switched on, the game's Items tab is reachable again: hold **L1** first, then press **R1**. The power wheel now needs **L1 + R1 pressed together**.

---

## 🏷️ v0.9.6 — 2026-12-24

**Cars in your own area can be taken, TEQUILA runner support and fixes for reported problems**

### 🎮💻 PS5 and PC

- 🐛 **Fight & steal in your area** now also unlocks cars ("Vehicles in your neighborhood can't be stolen"). While the switch is on, this includes cars a mission keeps locked.
- ✨ **GTM Remote Loader v1.0.1**: finds TEQUILA.

### 💻 PC

- ✨ **[TEQUILA](https://github.com/neon-agi/tequila)** runner: GTM Host, the installer and the Remote Loader recognize it (`runner\mods`).
- ✨ The key which opens the menu can be changed: `menu = F4` in `hotkeys.ini`.

### 🎮 PS5

- 🐛 **L1 + R1** switches to the game's Items tab again.
- 🐛 The loader picks another place when something else already uses the one it needs to start the menu.

### ⚠️ Known

- **TEQUILA support is new.** Please report problems with `GTM-pc.log` and `GTM_host.log`.
- The two PS5 fixes (L1 + R1, loader) have not been confirmed by the people who reported them.

---

## 🏷️ v0.9.5 — 2026-12-23

**Superpowers with their own power wheel, Gore mode, saved settings, Quit Game in the PC pause menu and a safer super jump**

### 🎮💻 PS5 and PC

- ✨ **GTM Remote Loader v1.0.0** for Windows (`GTM-Remote-Loader_v1.0.0.exe`). On PS5, choose or download individual ELF files, send them to the ELF loader (port 9021) or install and update them in Payload Manager. On PC, find your runner and install, repair, update or uninstall GTM. The loader keeps your menu settings unless you choose *Discard existing settings*.
- ✨ **Superpowers (experimental)** (Player → *Superpowers (exp.)*). Close the menu and hold **L1 + R1** (PC keyboard: **Q + E**) for the **power wheel**.
  - **Telekinesis**: grab (right click / L2), tap to throw or hold to crush (left click / R2).
  - **Heat vision**: burns what you look at. A car catches fire in stages and explodes after about 3 seconds, a hit tyre bursts. PC: hold left click or R2 · PS5: hold R1 + R2.
  - **Charge blast**: hold, aim and release; fully charged after two seconds. PC: left click or R2 · PS5: R1 + L2.
  - **Fus Ro Dah**: a shout that knocks targets back. PC: left click · PS5: R1 + Circle.
  - **Hero flight**: tap Space or Square twice to take off or land (on PC also left click / R2 when no other fire power is on); Square up, Circle down, Cross faster.
  - **Super strength**: bare-handed punches and kicks throw people and cars. At a car, every second strike is a shoulder charge which sends it flying.
  - **Super speed** (up to 2000 %) and **Slow motion** (5–100 %, also in vehicles), with *Speed HUD*, *Water running* (PC: with Slow motion), *Electric trail* and knocking people and cars aside.
  - **Hero jump** and **Hero protection** (no damage, NPCs and police ignore you).
- ✨ **Gore mode** (Player): hits can tear limbs off, with and without superpowers (idea from the mod GoreVI).
- ✨ **Saved settings**: switches, values and choices of the menu are kept for the next start (`values.ini`).
- ✨ **Fight & steal in your area** (Player): weapons, melee, getting into vehicles and picking things up work again on foot where the game blocks them.
- ✨ **Wait in game** (Superpowers): skip the game clock forward by 1–24 hours.
- 🐛 **Super jump** no longer ends under the map: it brakes before a bank or wall ahead, and puts you back if you still fall through.
- 🔧 **Texts** for all new rows in English and Chinese (PS5 also German).

### 🎮 PS5

- ✨ **Animal jump** and **Underwater vision** (Model Changer), as on PC: jump normally, over fences or very high; dive with **L1** and rise with **R1**, with unlimited air.
- 🔧 Differences to PC: no *Extreme mass* and no sounds of the powers, slow motion slows the whole game and speeds your character up to make up for it, and water running works with Super speed or Slow motion and carries you only while you run.

### 💻 PC

- ✨ **Quit Game** in the game's own pause menu, with a second press to confirm.
- ✨ **Button help** as on PS5: press **→** (D-pad right) on a function to see its keys and controller buttons below the row.
- ✨ Extra superpower settings: *Extreme mass*, *Mass multiplier* (both with Slow motion) and *Power volume %* with sound effects for some of the powers.
- 🐛 A crash which could happen just after you stopped while aiming with superpowers should be fixed.
- 🐛 The power wheel also works when mouse and keyboard come from an input tool (raw input, for example TrueKeys).
- 🔧 Language files of your own can now cover all object and location names.
- 🔧 While superpowers are on, **Q**, **E** and **Tab** belong to the power wheel.
- 🔧 The PC menu shows its version as 0.9.5.

### ⚠️ Known

- **GTM Remote Loader is new:** tested on a PS5; installing on PC (XBOX) has not been confirmed in a real game folder yet.
- **Superpowers are experimental.** Save before you use them.
- **PS5: the new things in this version have had one first test on a console.** Most of it worked, not every function has been tried. Please report problems with `/data/GTM.log`.
- **PC: not every superpower has been tried with this build**, and *Quit Game* has not been confirmed in the game yet.
- **PC: keep `GoreVI.asi` out of the `mods` folder.** It changes the same places in the game as *Gore mode*.
- **PC crashes while superpowers were in use** have been seen. The fix above had one short test; if it happens again, copy `mods\GTM\GTM-pc.log` and `GTM_host.log` right after the crash, the next start overwrites them.
- **Fast run** may still have no effect on PC.

---

## 🏷️ v0.9.0 — 2026-12-18

**PC hotkeys, ViceHook support, two PS5 loaders, super jump, first person, object previews and fixes for Invisible and the F5 crash**

### 🎮💻 PS5 and PC

- 🐛 **Invisible** (Player) now calls the correct visibility function and reapplies the setting after a model or vehicle change. Reported in [#9](https://github.com/APOTHEKKER/GrandTheftMenu/issues/9).
- 🐛 **Vehicle presets** on PC showed the vehicle with the same wrong call; fixed too.
- 🐛 **Walking on the spot**: *Disable collision fully* was inverted and switched off collision and physics when you turned it off. Fixed.
- ✨ **Super jump** like the Hulk: far and high, you always land on your feet, no ragdoll. New row *Jump distance* (0 = straight up, 8 = very far).
- ✨ **First person** (Player): the game's own first-person view, no game code patched. **R3 + D-pad right** switches the view (PC keyboard: **F9**); switching the row off always goes back to third person.
- ✨ **Object previews**: the *Spawn objects* lists show a picture for more than 13,000 objects, built into the menu (no extra file).
- ✨ **Bodyguards**: *Use all models* lets any person or animal be a bodyguard (*Pick model (all)*). Animals carry no weapon.
- 🔧 **Spawn Model** and the object lists hide models your game does not have.
- 🔧 **Fast run** was rebuilt: it now pushes with a force every frame.
- 🐛 **Open all interiors**: the door check now reads the game in small steps, so it no longer freezes the menu or crashes the game when a door goes away while it is asked.
- 🔧 **Texts** in English, German and Chinese for all new rows.

### 🎮 PS5

- ⚠️ **Loaders changed:** `GTM_Loader.elf` no longer contains ViceTuner. `GTM+VT_Loader.elf` is the loader with ViceTuner 2.3.1 (what `GTM_Loader.elf` was up to v0.8.6). Send only one of them.
- ✨ **Without ViceTuner** the menu does the most important patches itself: 60 FPS, 40 FPS, 1080p, 720p, weather fix, FOV, ultrawide, no vignette, no motion blur, no bloom (Patches → *Instead of ViceTuner*). The 120 Hz picture and frame generation still need ViceTuner (`GTM+VT_Loader.elf`).
- ✨ **Close game fix** is always on in both loaders and in `GTM.elf`, so GTA VI can be closed again.
- 🔧 The loader refuses to start twice (*Already running*) and skips dead payloads.
- 🔧 **Bank**: the PS5 menu books money into the savings account too once the checking account is full, and the balance counts both.

### 💻 PC

- 🐛 **F5 no longer crashes the game.** Switching the menu on or off released the overlay's graphics resources while the GPU still used them, which lost the graphics device (with larp-amd and frame generation especially). Reported in [#7](https://github.com/APOTHEKKER/GrandTheftMenu/issues/7); confirmed fixed by the reporter with the `v0.8.6-f5fix` build.
- ✨ **ViceHook** can sit in the same `mods` folder: GTM Host and the installer no longer count it as a conflicting loader ([#10](https://github.com/APOTHEKKER/GrandTheftMenu/issues/10)). ScriptHook VI and an old `GTM_PC.asi` in `mods` still stop the installer.
- ✨ **[PC hotkeys](https://github.com/APOTHEKKER/GrandTheftMenu/blob/main/docs/PC.md#hotkeys)** ([#8](https://github.com/APOTHEKKER/GrandTheftMenu/issues/8)). Select an action or toggle, press **Insert**, then a key. Turn individual shortcuts or all of them on or off under **Info & Display → Hotkeys**. Edit `mods\GTM\hotkeys.ini` outside the game and use **Reload hotkey file** to apply changes.
- 🔧 The PC menu shows its version as 0.9.0.

### ⚠️ Known

- **Not tested on a real PS5 yet:** the new loaders, *Instead of ViceTuner*, the close game fix, the interiors change, Invisible, first person, the new super jump and the bank/savings booking. Please report problems with `/data/GTM/loader.log` and `/data/GTM.log`.
- **PC testing** covered the menu, hotkeys, installer and host outside the game. Hotkeys, ViceHook compatibility, Invisible and vehicle presets still need in-game verification.
- **Fast run** may still have no effect on PC.
- Alligator bodyguards may still crash the game; the cause is not proven.
- [#11](https://github.com/APOTHEKKER/GrandTheftMenu/issues/11): a crash with God mode under Vodka 0.7.7 is still being looked at; the logs are missing.

---

## 🏷️ v0.8.6 — 2026-12-14

**PC: money works again, new installer**

### 💻 PC

- 🐛 **Money**: every money button answered *The game refused it* in v0.8.5. Wallet, bank, stash and *Open bank account* work again (checked in the game with LarpCity).
- 🔧 **Bank**: once the checking account has reached the game's limit for your story progress, the money goes into the savings account. The bank balance counts both.
- ✨ **New installer**: start screen, it also searches subfolders for your runner, and it asks whether to keep a backup of the files it replaces.

### 🎮 PS5

- The PS5 files are the same as in v0.8.5.

### ⚠️ Known

- PS5: *Bank +…* may answer *The game refused it* once the checking account is full. The change for this is not in the PS5 files yet.

---

## 🏷️ v0.8.5 — 2026-12-14

**Open all interiors, Spawn Model, teleport destinations, rebuilt money, movement, shoulder camera and police backup**

### 🎮💻 PS5 and PC

- ✨ **Open all interiors** (World): story places that are marked closed (633 of them), locked doors that open as you walk up to them, and weapons indoors, each with its own switch. A separate save is recommended while story places are unlocked.
- ✨ **Teleport into an interior**: 565 named interiors, A to Z. You arrive inside, or at the entrance if there is no floor inside.
- ✨ **Teleport → Places**: shops, police stations, Jason's house and the safehouses, gun and pawn shops, barbers, clothing shops, jewelers, tattoo studios, gas stations, food and bars, workshops, banks, hospitals, clubs, cities and areas, by name.
- ✨ **Spawn Model** (new tab): people and animals, sorted like the Model Changer, stand in front of you. *Delete spawned models* removes them again.
- ✨ **Spawn objects**: more than 15,000 objects of the game, sorted by kind (gas tanks, safes and vault gear, containers, furniture, ramps, barriers, signs, lights, plants and more), with a *Popular objects* list.
- ✨ **Trains & Trailers** in the Vehicle Spawner. Some may not drive or not appear; save first.
- ✨ **Run speed %** (100–300) for *Fast run*, instead of the old fixed boost that did nothing.
- 🔧 **Player page**: Super jump, No clip, Explosive bullets and Possess sit right under Fast run; Teleport has its own page.
- 🔧 **Money** works through the game's own payment call, so the display updates and you can spend what the menu gives you: wallet (+$1K, +$5K, *Fill wallet*, up to $20,000), bank (+$1K to +$1M, up to $2,000,000), safehouse stash (+$1K to +$1M) and *Open bank account*.
- 🔧 **Shoulder swap** only works with a firearm drawn: D-pad left changes the side, aiming keeps it, and unarmed walking uses the game camera. The menu measures which camera method your game accepts.
- 🔧 **Police backup** arrives in one uniform and one car model per call, taken from the area you are in.
- 🔧 **Prisoner escort** looks like the game's own: the officer walks over, the prisoner gets into the car by himself, the officer drives off without the siren.
- 🐛 **Teleport** no longer drops you under the map: you are held until the ground is there, and put back if there is none. No ground-snapping on foot, to stop getting stuck after a teleport.
- 🐛 **No clip** keeps collision off the whole time, so standing next to a vehicle no longer flings it around (this could crash the game).
- 🐛 **Money**: bank money added by the menu now goes down when you pay with it, Lucia can get cash without having a wallet yet, and over-full accounts from older versions are trimmed so paying works again.
- 🐛 **Backup cars** no longer appear in the air next to you, and their siren is audible when you drive them.
- 🐛 **L1** no longer draws the pistol and puts it away again when you tap it, and the menu button combination no longer leaks every second press to the game.

### 🎮 PS5

- 🔧 **ViceTuner 2.3.1** in the loader, with new rows on the Patches tab: *Frame generation mode* (Smooth, Low latency, Smooth 3x for 120 Hz), *Less input lag (Reflex)*, *Sharpen generated frames %*, *Depth effect* and its focus.
- 🔧 **ViceTuner's controller shortcuts** (L1 + R1 + D-pad) are switched off, so they no longer fire while you open the menu.
- 🔧 **Overlay** follows ViceTuner's new buffers for Smooth 2x and 3x, so the menu stays still on generated frames.

### 💻 PC

- ✨ **More runners**: the installer takes the runner folder, its `bin` folder or the executable of **LarpCity, Vodka, larp-amd, Gimzzy, MiniXS and vodka-rdna**.
- 🔧 **GTM Host** has been rewritten from scratch and no longer contains ScriptHook code.
- 🐛 **Controller**: with the menu open, buttons and triggers no longer reach the game (no slow motion, no actions). The sticks still do.
- 🐛 **Spawned objects** appear instead of "not possible".
- 🔧 **Languages**: the package brings the English and Chinese language files.

### ⚠️ Known

- Much of this version is new and has passed our automated tests but not been checked in the game yet: money on both platforms, No clip, shoulder swap, police escort, objects, places and trains. Please [report](https://github.com/APOTHEKKER/GrandTheftMenu/issues) anything odd.
- The installer is tested with the folder layouts of all six runners; in-game it is confirmed with LarpCity and Vodka only.
- Locked police station doors may still stay locked.

---

## 🏷️ v0.8.2 — 2026-12-13

**Police work, shoulder swap on foot, police cars and Chinese**

### 🎮💻 PS5 and PC

- ✨ **Police work** (Model Changer → *Police work*): *Police on duty* means no stars and no arrest, even if you attack police. It is on by itself with a police model.
- ✨ **Arresting people**: hold the lock-on (**L2 / R2**, right mouse button on PC) on somebody. Unarmed: D-pad right arrests, D-pad down means hands up. Aiming a gun, they put their hands up by themselves. Prisoners can be put into your vehicle, taken away or released.
- ✨ **Call backup**: policemen arrive in police cars, fight on your side and leave again when it is over.
- ✨ **Police & Service vehicles**: a new class in the Vehicle Spawner with 22 police cars, coast guard, army and taxis, with light bar and siren. Your own police cars open and start without breaking in when you are police.
- ✨ **Shoulder swap on foot** (Player): D-pad left puts the camera over the other shoulder, and aiming stays on that side.
- ✨ **Chinese** (简体中文) as a menu language: *Info & Display → Language*.
- 🔧 **Bodyguards** fight several enemies, each their own, and can be sent after a person you have in focus (D-pad left).
- 🔧 **Soft swap (story)** has been removed; it could crash the game.
- 🐛 **Bodyguards** no longer stop fighting after a while.

### 🎮 PS5

- 🐛 **Opening the menu** no longer triggers the game's slow motion or takes cover.
- 🔧 **Super jump** goes up to **130 m** now, as on PC.
- 🐛 **Vehicle menu** of the game works again while you play as another model.
- 🐛 **Phone**: a possible crash as another model is addressed.

### 💻 PC

- ✨ **Language selection**: *Info & Display → Language*. Own languages go into `mods\GTM\languages` (copy `en.lang`), then *Refresh languages*.
- ✨ **Real animal voices** and **weapons and moves for another person**, until now PS5 only.
- ✨ **Notifications** look like on PS5.

### ⚠️ Known

- Police work, backup, the shoulder swap on PS5 and Chinese passed our automated tests but have not been fully tested in the game yet. Please [report](https://github.com/APOTHEKKER/GrandTheftMenu/issues) anything odd.
- Shoulder swap: the camera can stutter slightly while walking.
- Locked police station doors stay locked.

---

## 🏷️ v0.8.0 — 2026-12-12

**PS5 and PC together: own camera, bodyguards that fight, PC without ScriptHook**

From now on PS5 and PC share one version number and come in one release: **`GTM_v0.8.0_PS5.zip`** and **`GTM_v0.8.0_PC-XBOX.zip`**.

### 🎮💻 PS5 and PC

- ✨ **Follow camera** (Model Changer): the game's camera is far too far away for many animals and characters. After a model change you now pick the distance yourself: **100 → 60 → 35 → 20 %** and back to the game's camera. **R3** twice on PS5; **V**, **R3** or **RS** twice on PC. It follows your movement, the right stick looks around freely, and birds steer by what you see. A hint at the bottom right shows the button.
- ✨ **Bodyguards defend you** (*Defend me*, on by default): they go for whoever attacks you or whom you attack. Fists against fists, guns as soon as the other one draws.
- ✨ **Can attack bodyguards**: you can attack your own bodyguards. Turn *Invincible* off to hurt them. While they fight for you or you sit in a vehicle, they stay protected.
- ✨ **Police on duty** (Model Changer): off = as a police model you can attack the police. On = they are your colleagues.
- 🔧 **New bodyguards replace the old ones**: the old ones are removed when you spawn again.
- 🐛 **Bodyguards** no longer run away from a fight. If one still flees, he is called back.
- 🐛 **Bodyguard weapons** sometimes never arrived. The menu now checks, hands them over again if needed and puts them in their hands.

### 🎮 PS5

- ✨ **Real animal voices**: the *Sound button* now plays the animal's own calls, for example orca songs, instead of a scream.
- ✨ **New notifications** in the look of the camera hint: the GTM logo when the menu is loaded, a green tick for on, a red X for off.
- 🐛 **Cash**: adding cash in hand could crash the game. Fixed.
- 🐛 **As another person** you had no weapons and could hardly punch. *Become now* now gives the new body your character's weapons and moves.

### 💻 PC

- ✨ **No ScriptHook VI any more**: the menu brings its own small loader, **GTM Host**, which LarpCity and Vodka load from their `mods` folder.
- ✨ **Vodka** is supported as well as LarpCity.
- ✨ **New installer** (`GTM_PC_Installer.bat`): works offline from the ZIP or downloads the newest package by itself, checks every file, saves replaced files and undoes everything if something goes wrong. An old ScriptHook VI installation from our previous installer is recognized and moved to a backup.
- ✨ **Controller**: Xbox pad, DualSense and DualShock 4 (USB and Bluetooth). **L3 + R3 + L1 + R1** opens the menu; the button symbols switch with what you use.
- ✨ **Animals**: *Animal jump* (normal, over fences, very high), dive with **L1 / LB / Q** and rise with **R1 / RB / E**, unlimited air under water and a choice of *Underwater vision*.
- ✨ **Super jump** goes up to **130 m** (15 levels).
- 🐛 **Animal attacks** work now: the attack animations were never loaded.
- 🐛 **Weapons "refused by the game"** was the carry limit. Giving a weapon now switches on *Carry every gun* first.
- 🐛 **Cash** after a model change goes to your own character. A character without a wallet (Lucia at the start) gets it on the bank account.
- 🐛 **Teleport** with another model no longer drops you at the wrong place.
- 🐛 After a very high jump your character could stay on the ground. He gets up by himself now.

### ⚠️ Known

- *Police on duty*, *Can attack bodyguards*, weapons as another person and the cash fix on PS5 are brand new. They passed our automated tests but have not been fully tested in the game yet. Please [report](https://github.com/APOTHEKKER/GrandTheftMenu/issues) anything odd.
- PC: some runner key settings also put the game's map on **V**. Then change `View` in the runner's `bindings.ini` to another key, for example `M`.
- PC: the real animal voices and the weapons for another person are PS5 only for now.
- PC: the old installer still installs v0.7.1. Please download the new one.

---

## 💻 PC v0.1.0 — 2026-12-11

**First PC version**: GrandTheftMenu on Windows for the **Xbox Series build of GTA VI (1.0.2.1)** under **LarpCity**, as a plugin for **ScriptHook VI**. Tested with LarpCity v1.3.1-rc.4. Install guide: **[docs/PC.md](docs/PC.md)**

- ✨ **`GTM_PC.asi`**: the menu of PS5 **v0.7.1** with the same look – glass design, picture preview card, an explanation for every row – drawn with DirectX 12.
- ✨ **Categories**: Player, Weapons, Money, Vehicles, Model Changer, Bodyguards, World and Missions (experimental).
- ✨ **Vehicle Spawner** with **287 vehicles** of the Xbox build, quick spawns (Zorrusso, Buzzard, Sanchez), puts you in the seat and removes the previous spawn.
- ✨ **`GTM_PC_Installer.bat`**: asks for your LarpCity folder, downloads the newest ScriptHook VI from its official repository and the newest `GTM_PC.asi` from here, checks both with SHA-256 and installs them (full native table, without the sample plugins). Run it again to update.
- ✨ **Keyboard**: `F5` menu, `Q` / `E` or `Page ↑` / `Page ↓` category, arrows, `Enter`, `Esc` / `Backspace` back.
- ✨ While the menu is open, its keys no longer reach the game: no pause menu and no phone, also not when you close the menu with `Esc`.
- ⚠️ Cash in hand is often refused by the game (bank money works). *Give all weapons* gets many weapons refused; single weapons work.
- ⚠️ Mission replay and the handling editor are not tested on PC yet. Settings are not saved, English only.
- ⚠️ Not on PC: Patches, ViceTuner, Info & Display, Vice Extras.

---

## 🏷️ v0.7.1 — 2026-12-11

**Bird and animal fights**

- 🐛 **Bird** (Model Changer): the game killed a flying bird the moment it touched a wall, even with God mode. The crash now starts just before the wall, so the bird tumbles down and lives.
- 🐛 **Animal attacks**: people who fight back only stared at you when God mode was on. As an animal you can now be attacked; God mode still keeps your health full.

---

## 🏷️ v0.7.0 — 2026-12-11

**Menu size and position, animal and bird fixes**

- ✨ **Menu Size** (*Info & Display*): *Auto*, *Large* or *Small* (half size). Saved with the other settings.
- ✨ **Menu Position** (*Info & Display*): menu, side bar and preview card move together to the **left** or **right** edge.
- ✨ The menu adapts to the size of the game's picture by itself: 4K as before, **1080p** and **1440p** picture buffers get the small menu at the right place, frame generation included. On a size it does not know, the menu draws nothing instead of a broken picture.
- 🐛 With ViceTuner's *Output resolution* 1080 the menu came out squeezed and doubled. The menu now reads the real picture size from memory.
- 🐛 **Launch up** only gave a small hop; it now throws you high into the air and you land without damage.
- 🐛 **Bird** (Model Changer): flying into something no longer kills you at once – the bird crashes, tumbles to the ground, is stunned for a moment and walks on.
- 🔧 **Animal attacks**: more different strike animations, never the same one twice in a row. The takedown animations stay.
- ✨ **Show police on map**: police boats get a boat icon.
- ⚠️ Police icons show on the minimap only, not on the big pause map (touchpad).

---

## 🏷️ v0.6.2 — 2026-12-10

**New menu buttons**

- 🔧 The menu now opens and closes with **L3 + R3 + L1 + R1** (all four together) instead of R3 + touchpad.
- ✨ **Change menu buttons** (*Info & Display*): pick your own combination – hold 2 to 4 of L1, R1, L2, R2, L3, R3, △, ◻ and the touchpad together, then let go. ◯ alone cancels, *Default menu buttons* goes back to L3 + R3 + L1 + R1. The choice is saved.
- 🔧 Pressing the combination no longer switches the category by accident when L1 / R1 are part of it.
- 🐛 The button symbols in the menu (L1, R1, L2, R2, L3, R3, touchpad) were plain white boxes; their labels are visible again.

---

## 🏷️ v0.6.1 — 2026-12-10

**ViceTuner 2.2.0**

- ✨ `GTM_Loader.elf` now starts **[ViceTuner 2.2.0](https://github.com/HSgod/ps5-fpsunlocker-gta6/releases/tag/v2.2.0)**: two frame generation modes, automatic HDMI VRR detection, PS5 Pro detection fix, 120 FPS in the pause/map menu in every mode, works side by side with VI-Patch.
- ✨ New row **Frame generation mode** (Smooth / Low latency) in the game's **PATCHES** settings tab, always in sync with the ViceTuner web page.
- 🔧 The frame generation performance presets now pick the **Smooth** mode, like on the ViceTuner web page.
- 🔧 ViceTuner's **L1 + R1 + D-pad down** shortcut (switch to 30 FPS) is **switched off**, so it cannot trigger by accident while you use the menu ([details](vicetuner-patch/)).
- 🔧 The explanation of *Frame generation* now says to switch it on before GTA VI starts.
- 🐛 After the PS5 had been in rest mode, an old ViceTuner could keep running without answering, and the PATCHES tab then showed none of its settings. `GTM_Loader.elf` now checks the running ViceTuner and replaces it when it is not ours or no longer answers (only while GTA VI is closed).

---

## 🏷️ v0.6.0 — 2026-12-09

**New design**

- ✨ New interface: the category sidebar and the feature panel are now one connected glass surface with a glowing edge and a shadow.
- ✨ New logo that stands out of the glass, and a welcome picture at the bottom of the sidebar.
- ✨ The preview card (vehicles, weapons, characters) is attached directly to the panel.
- 🐛 *Screen effects* (196) and *Camera & grading* (173) are now split over two pages each. 113 effects that were cut off before can be reached again.

## 🏷️ v0.5.0 — 2026-12-08

**ViceTuner built in, languages, police on the map**

- ✨ **`GTM_Loader.elf`**: one file for everything. Starts [ViceTuner 2.1.1](https://github.com/HSgod/ps5-fpsunlocker-gta6) on the home screen and the menu on its own as soon as a story save is loaded – also on every later game start.
- ✨ New **PATCHES** tab in the game's settings: all ViceTuner settings plus our patches, always in sync with the ViceTuner web page.
- ✨ The menu also shows with **frame generation**, without flicker.
- ✨ **Languages**: English and German, switchable under *Info & Display*.
- ✨ Every row now has an explanation below it. Notifications appear in the header.
- ✨ **D-pad →** on a feature shows its buttons.
- ✨ **Show police on map** (World): off / while wanted like in GTA V / permanent, with an adjustable range. Helicopters and boats have their own icons.
- ✨ *Display Mode* **Auto** detects HDR / SDR by itself.
- ✨ In other human bodies you now fight with your character's melee style.
- 🔧 The vehicle spawner is the first row under *Vehicles* and unfolds right there.
- 🔧 Bird flight rewritten: flies straight without drifting, ◯ = glide down and land.
- 🔧 New name: **GrandTheftMenu (GTM)**. Old settings are taken over once.
- 🐛 *God mode* now also protects against explosions.
- 🐛 *No clothing* works again.

## 🏷️ v0.4.0 — 2026-12-07

**Animals, speed and 4K**

- ✨ **Animal control**: as an animal, attack with R2, leap with ◻ (93 species with a real jump), take off as a bird, steer, climb, land and drop droppings with L1.
- ✨ Animal fights by strength: small animals no longer kill big ones with one bite. Victims fight back or flee, strong animals knock weaker ones down.
- ✨ **Sound button**: your animal or character makes sounds at the press of a button.
- ✨ **Native 4K interface** with a full-resolution preview card.
- 🔧 The menu now reacts instantly: short button presses are no longer lost (main loop from 5 to ~140 passes per second).
- 🔧 Many features at once cost almost no performance any more.
- 🐛 No clip, explosive bullets, bullet type and railgun now aim where you look.
- 🐛 *Warp Into Vehicle* in the vehicle spawner works.
- 🐛 The spawner options now show their saved state.
- 🐛 No more "ghost preview card" with old text.

## 🏷️ v0.3.0 — 2026-12-06

**Picture preview, Model Changer, missions**

- ✨ **Picture preview** for vehicles and weapons with maker, price and stats.
- ✨ **Model Changer**: play as any of 1,071 characters or animals – *Become now* or as a **soft swap (story)** that stays in the story, including voice and walk.
- ✨ **Missions**: replay 111 story missions in 5 chapters and restore your save state afterwards.
- ✨ Weapons: *Give all weapons*, *Carry every gun*, *Next carried gun*, **Bullet type** (rocket, grenade, flare, stun, spear) and **Railgun / Railgun XL**.
- ✨ Bodyguards: look and weapon with preview.
- ✨ ViceTuner / VI-Patch settings right in the game's settings menu, field of view (FOV) for first and third person.
- ✨ **Boats** category in the spawner (now 288 vehicles).
- 🔧 Open the menu with **R3 + touchpad click** now.
- 🔧 **Hold D-pad ← for 1 second** turns all mods off.

## 🏷️ v0.2.0 — 2026-12-05

**New glass design**

- ✨ Completely new interface in a glass look with category tabs (L1 / R1), icons and animations.
- ✨ Own drawing thread in the game: smooth display without slowing the game down.
- ✨ Transparent corners, FPS counter as a box or number only.
- ✨ Money for wallet and bank, teleport to waypoint, no clip, hold weather.
- 🔧 New controls: ✕ confirm, ◯ back.
- 🐛 Features that did nothing before now work in the game.

## 🏷️ v0.1.0 — 2026-12-04

**First version**

- ✨ In-game menu with D-pad controls, FPS counter and notifications.
- ✨ Vehicle spawner with 254 vehicles and class icons.
- ✨ 111 weapons in categories.
- ✨ 28 patch groups from VI-Patch.
- ✨ Features for player, vehicle and world.

---

## ⚠️ Known issues

- *Give all weapons*: the weapon wheel shows only one weapon per slot.
- *Sound button*: many animals have no sounds of their own; then only a pain sound plays.
- Some animals in the Model Changer have glowing eyes depending on the light.
- The menu cannot be loaded twice: restart GTA VI to reload it.
- Features marked **(exp)** are experimental.
