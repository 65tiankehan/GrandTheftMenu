# ViceTuner changes (GPL-3.0)

`GTM_Loader.elf` contains **[ViceTuner v2.3.1](https://github.com/HSgod/ViceTuner/releases/tag/v2.3.1)** by [HSgod](https://github.com/HSgod).
ViceTuner is licensed under the **GNU General Public License v3.0** (see [`LICENSE`](LICENSE)).

## What was changed

1. **Web interface** (the HTML page inside the ELF): the page now also takes over settings that were changed elsewhere
   (in the **PATCHES** tab of the game's settings). Without this change it would show old values and write them back
   on the next save. Its own "DualSense Shortcuts" switch is taken out of the page, because of point 2.
2. **DualSense shortcuts switched off** (L1 + R1 + D-pad: down = 30 FPS Minigame Mode, left/right = next colour
   preset, up = next frame generation mode). The menu opens with L3 + R3 + L1 + R1, so a d-pad press while opening
   it would fire one of them. Two small code changes:
   - `vt_bridge_poll` (file offset `0xEBC7`): the jump that skips the shortcut block when they are switched off in
     the config now always skips it (`je` → `nop` + `jmp`, same target). The buttons are never read.
   - `try_hook_pad_shortcut` (file offset `0xC2BC`): returns 1 right away (`mov eax,1; ret`), so ViceTuner no longer
     hooks `scePadReadState` just for these shortcuts - the menu hooks that slot itself. Frame generation's ATW
     still reads the controller as before.

Everything else in ViceTuner is unchanged.

## Rebuild it yourself

1. ViceTuner v2.3.1's source code and release ELF are available here: https://github.com/HSgod/ViceTuner/releases/tag/v2.3.1
2. Apply the changes:

```sh
python3 patch_vicetuner.py ViceTuner_v2.3.1.elf ViceTuner_GTM.bin page.html
```

`page.html` is optional and then contains the changed page for viewing. The script checks every byte it replaces and
stops if the input is not the expected release.

SHA-256 of the original ELF used:
`3d420197ae7cfdf60c49d12a2f5cd4dc2b1d72d5d42f8cc8d4b0e70d86f78c3f`

The script `patch_vicetuner.py` is licensed under the GPL-3.0 as well.
