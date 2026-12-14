#!/usr/bin/env python3
"""loader/ViceTuner_v2.3.1.bin (the release ELF) -> the one the loader starts: its web page is changed, and its
"DualSense Shortcuts" (L1 + R1 + D-pad) are switched off. Nothing else.

Web page: ViceTuner's page asks for the status every second, but reads the settings out of it only when it is opened.
Now it also takes over single settings that were changed somewhere else (our tab in the game's settings).
Otherwise it would show old values, and its next "save" would send them all back. The page has a fixed size in
the ELF, so long names are shortened to make room and the rest is filled with blanks. The page's own
"DualSense Shortcuts" switch is taken out: the code below makes it do nothing.

Shortcuts (user decision 2026-12-10, kept for 2.3.1; ViceTuner 2.3.1 src/vt/vt_bridge.c and src/fg/fg_host.c):
2.3.1 has three of them, all on L1 + R1 + D-pad with L2/R2 released: Down = 30 FPS Minigame Mode,
Left/Right = next/previous ReShade preset, Up = next FrameGen mode. Our menu opens with L3 + R3 + L1 + R1,
so a d-pad press while opening it would fire one of them. They stay off, all three:
- vt_bridge_poll: "if (g_io.write_mem && g_st.cfg.shortcuts) { read buttons, L1+R1+d-pad -> ... }" is compiled as
  "cmp [g_st.cfg.shortcuts], 0; je <after the block>". The je becomes a jmp: the block never runs, whatever
  config.txt or the web page say (2.3.1 defaults shortcuts=1 and offers a switch; both have no effect now).
- try_hook_pad_shortcut (only reached through the hook_pad_fn pointer, and in 2.3.1 no longer behind the
  config switch): the first bytes become "return 1". ViceTuner then counts the hook as done and never puts its
  own stub into the game's scePadReadState GOT slot - the slot our own cave hooks (Offsets::GOT_scePadReadState,
  src/injector.cpp), so this also keeps the two out of each other's way. With frame generation on, ViceTuner's
  FG runtime still reads the pad for ATW as before.

Usage: python3 scripts/patch_vicetuner.py in.bin out.bin [page.html]
"""
import sys

# A setting of the new status that is different from the last status, and from what the page shows.
SYNC = ("if(!full&&!state.drag){const p=state.srv||j;state.srv=j;let c=0;"
        "const d=(a,b,s)=>{for(const k in a)if(a[k]!==b[k]&&s[k]!==a[k]){s[k]=a[k];c=1;}};"
        "d(j.config,p.config,state.config);d(j.sliders,p.sliders,state.sliders);d(j.camera,p.camera,state.camera);"
        "for(const k of ['preset','lod_lock','sky_fix','quality_lock'])d({[k]:j[k]},p,state);"
        "if(c){renderPerf();renderVis();renderSliders();renderCam();}}")

# File offset = address + 0x4000 (.text: address 0, file offset 0x4000). (offset, old bytes, new bytes, what)
CODE = [
    # 0xabc7: je 0xafcf (past the whole shortcut block)  ->  nop ; jmp 0xafcf (same target, one byte later)
    (0xEBC7, "0f8402040000", "90e902040000", "vt_bridge_poll: skip the L1+R1+d-pad shortcut block"),
    # 0x82bc: push rbp / mov rbp,rsp / push r15  ->  mov eax,1 ; ret
    (0xC2BC, "554889e54157", "b801000000c3", "try_hook_pad_shortcut: return 1 without hooking the pad"),
]
CODE_CONTEXT = {0xEBC7: (0xEBC0, "833d7116060000")}  # cmp [g_st.cfg.shortcuts], 0 in front of the je


def patch(html):
    def sub(a, b, count=1):
        nonlocal html
        assert html.count(a) == count, (a, html.count(a))
        html = html.replace(a, b)

    # The switch the code patch makes pointless: out of the page, so it cannot lie (and makes room).
    sub(",{k:'shortcuts',l:'DualSense Shortcuts',s:'L1+R1+D-Pad live shortcuts (disable when entering phone cheat codes)',t:'sw'}", "")
    sub("if(full){state.preset=j.preset;", SYNC + "if(full){state.srv=j;state.preset=j.preset;")
    sub("loadStatus(true);\nsetInterval(", "onpointerdown=()=>{state.drag=1};onpointerup=onpointercancel=()=>{state.drag=0};\nloadStatus(true);\nsetInterval(")
    html = html.replace("document.getElementById(", "$i(").replace("document.createElement(", "$c(")
    sub("<script>\n", "<script>\nconst $i=x=>document.getElementById(x),$c=x=>document.createElement(x);\n")
    return html


def patch_code(d):
    d = bytearray(d)
    for off, old, new, what in CODE:
        old, new = bytes.fromhex(old), bytes.fromhex(new)
        assert len(old) == len(new)
        assert bytes(d[off:off + len(old)]) == old, "%s: unexpected bytes %s" % (what, d[off:off + len(old)].hex())
        if off in CODE_CONTEXT:
            at, ctx = CODE_CONTEXT[off]
            assert bytes(d[at:at + len(ctx) // 2]) == bytes.fromhex(ctx), what
        d[off:off + len(new)] = new
        print("ViceTuner code: " + what)
    return bytes(d)


def main(src, dst, page=None):
    d = open(src, "rb").read()
    a = d.index(b"<!DOCTYPE html>")
    b = d.index(b"</html>", a) + len(b"</html>\n")
    assert b - a == 33638 and d[b - 1:b] == b"\n"          # sizeof VT_UI_HTML of ViceTuner 2.3.1: the length it sends
    new = patch(d[a:b].decode("utf-8")).encode("utf-8")
    assert len(new) <= b - a, "%d bytes too long" % (len(new) - (b - a))
    new = new[:-1] + b" " * (b - a - len(new)) + b"\n"
    out = patch_code(d[:a] + new + d[b:])
    assert len(out) == len(d)
    open(dst, "wb").write(out)
    if page:
        open(page, "wb").write(new)
    print("ViceTuner page changed, %d bytes left" % (b - a - len(new.rstrip()) - 1))


if __name__ == "__main__":
    main(*sys.argv[1:])
