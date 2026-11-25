import sys; sys.path.insert(0, "/home/claude/acvid/scripts")
from rec9 import *
def launch(r):
    r.mark("type_claude"); r.type("claude", cps=10); r.pump(0.3); r.key(ENTER); r.mark("run")
    r.wait_for(rb"for shortcuts", 60); r.wait_idle(2.5, 20); r.mark("ready"); print("ready", r.marks["ready"], flush=True)
def bye(r):
    r.key(b"\x03"); r.pump(0.4); r.key(b"\x03"); r.pump(1.0)
which = sys.argv[1]
if which == "A":   # chapter 1: /model, /effort, /goal
    r = session(); launch(r)
    step(r, "model", typed="/model", keys=ENTER, idle=2.0, show=2500)
    for i in range(3): step(r, f"mdown{i}", keys=DOWN, idle=0.9, show=300)
    r.key(ESC); r.wait_idle(1.2, 5); r.mark("model_closed")
    step(r, "effort", typed="/effort", keys=ENTER, idle=2.0, show=2500)
    for i, k in enumerate([RIGHT, RIGHT, RIGHT, LEFT, LEFT]): step(r, f"eff{i}", keys=k, idle=0.9, show=400)
    step(r, "efftab", keys=TAB, idle=1.2, show=800)
    r.key(ESC); r.wait_idle(1.2, 5); r.mark("effort_closed"); print("--- after esc:", tail(r)[-500:])
    r.mark("type_goal"); r.type("/goal", cps=9); r.mark("typed_goal"); r.wait_idle(1.5, 5); print("--- goal menu:", tail(r)[-900:])
    r.type(" all tests pass", cps=11); r.mark("typed_goal2"); r.wait_idle(2.0, 5)
    r.save("ui_c1"); bye(r)
BS = b"\x7f"
def clear(r, n): 
    for _ in range(n): r.key(BS); r.pump(0.02)
    r.wait_idle(0.8, 5)
def shell(r, name, cmd, idle=1.5, cps=16):
    r.mark("type_" + name); r.type(cmd, cps=cps); r.mark("typed_" + name); r.pump(0.35); r.mark("enter_" + name); r.key(ENTER)
    r.wait_idle(idle, 20); r.mark(name); print(f"--- {name}:", tail(r)[-1500:], flush=True)
def menu(r, name, text, hold=2.2, cps=10):
    r.mark("type_" + name); r.type(text, cps=cps); r.mark("typed_" + name); r.wait_idle(hold, 8); r.mark(name)
    print(f"--- {name}:", tail(r)[-700:], flush=True)
if which == "B":
    r = session(cols=96, rows=30)
    shell(r, "cat_fix", "cat .claude/skills/fix-issue/SKILL.md")
    shell(r, "cat_pr", "cat .claude/skills/pr-summary/SKILL.md")
    shell(r, "clr", "clear", idle=0.8)
    launch(r)
    menu(r, "fix", "/fix"); clear(r, 4)
    step(r, "skills", typed="/skills", keys=ENTER, idle=2.5, show=2500)
    r.pump(2.0); r.key(ESC); r.wait_idle(1.0, 5); r.mark("skills_closed")
    r.save("ui_c2"); bye(r)
if which == "C":
    r = session(cols=96, rows=34)
    shell(r, "cat_agent", "cat .claude/agents/code-reviewer.md")
    shell(r, "clr", "clear", idle=0.8)
    launch(r)
    menu(r, "at", "@code", hold=2.5)
    r.save("ui_c3"); bye(r)
if which == "D":
    r = session(cols=96, rows=30)
    shell(r, "cat_hook", "cat .claude/hooks/protect-files.sh")
    shell(r, "clr", "clear", idle=0.8)
    launch(r)
    step(r, "hooks", typed="/hooks", keys=ENTER, idle=2.5, show=2500)
    for i in range(3): step(r, f"hdown{i}", keys=DOWN, idle=1.0, show=600)
    step(r, "henter", keys=ENTER, idle=2.0, show=2000)
    r.pump(1.5); r.save("ui_c4"); r.key(ESC); r.pump(0.5); r.key(ESC); r.pump(0.5); bye(r)
if which == "E":
    r = session(cols=96, rows=30); launch(r)
    step(r, "perm", typed="/permissions", keys=ENTER, idle=2.0, show=1500)
    for i in range(4): step(r, f"pright{i}", keys=RIGHT, idle=1.2, show=900)
    r.pump(1.0); r.save("ui_c5"); r.key(ESC); r.pump(0.5); bye(r)
if which == "F":
    r = session(cols=112, rows=26)
    shell(r, "mcpadd", "claude mcp add --transport http notion --scope project https://mcp.notion.com/mcp", idle=3.0, cps=18)
    shell(r, "catmcp", "cat .mcp.json; echo", idle=1.0)
    r.pump(1.5); r.save("ui_c6")
if which == "G":
    r = session(cols=96, rows=30); launch(r)
    step(r, "context", typed="/context", keys=ENTER, idle=3.5, show=2500)
    r.pump(2.0)
    menu(r, "compact", "/compact focus on the auth bug fix", hold=2.0, cps=14); clear(r, 34)
    menu(r, "rewind", "/rewind"); clear(r, 7)
    menu(r, "btw", "/btw"); clear(r, 4)
    r.save("ui_c7"); bye(r)
if which == "H":
    r = session(cols=110, rows=26)
    shell(r, "help", "claude --help | grep -A2 -E -- '^  (-p, --print|--output-format|--json-schema)'", idle=3.0, cps=20)
    shell(r, "clr", "clear", idle=0.8)
    launch(r)
    menu(r, "gh", "/install-github-app"); clear(r, 19)
    menu(r, "loop", "/loop"); clear(r, 5)
    r.save("ui_c8"); bye(r)
