# Writing scripts for WireBlock

Give this file to any assistant, tool or person that writes Grasshopper Python
scripts for WireBlock. It is self-contained: following it produces a script
that WireBlock can load onto the canvas, wired and ready, the first time.

## What WireBlock does

WireBlock is a Grasshopper component for Rhino 8. You point it at a `.py`
file and press `run`. It reads the comment header at the top of the file,
then:

1. finds the component named in `SCRIPT_VNAME` on the canvas, or an older
   version of the same script (same base name), or creates a new Python 3
   Script component;
2. writes the script's code into it;
3. registers every input and output with its type and access (item, list,
   tree);
4. adds a slider, toggle or button for every input with a default, sets its
   range and decimals, wires it in and groups everything.

When a new version of the script is loaded, the existing component is
updated in place, so wires and slider positions stay.

**The header is the contract.** Get it exactly right and everything else
follows.

## Target environment

- Rhino 8 Script Editor, Python 3 (CPython 3.9), Grasshopper 1.
- Use Python 3.9 syntax only: no `match`, no `X | Y` type unions, no
  parenthesised context managers.
- `Rhino.Geometry` (as `rg`) is the geometry library. Inputs arrive as
  module-level variables named after the inputs; outputs are module-level
  variables named after the outputs.

## Template

Copy this and fill it in. Keep the rule lines, field names and section
titles exactly as shown.

```python
# my_script_v1.py
# ─────────────────────────────────────────────────────────────────────────
# SCRIPT_VNAME   : my_script_v1
# SCRIPT_VERSION : 1.0
# PLATFORM       : Rhino 8 Script Editor, Python 3 (CPython 3.9), Grasshopper
#
# CHANGELOG
#   1.0  2026-12-20  First version.
#
# WHAT IT DOES
#   One or two plain sentences.
#
# UNITS
#   Lengths in model units.
#
# INPUTS
#   count       Integer       Number of items (default 12, min 1, max 500, slider 1-100)
#   size        Number        Item size (default 2.0, min 0.01, max 100000.0, slider 0.1-20, dec 1)
#   closed      Boolean       Close the shape (default False)
#   bake        Boolean       Bake the result to Rhino
#   crvs        List[Curve]   Curves to work on
#   data_in     Generic       Automation pass-through input
#
# OUTPUTS
#   data        Text          Pass-through of data_in ("" if unwired)
#   result      List[Curve]   The result
#   info        Text          Summary
# ─────────────────────────────────────────────────────────────────────────

SCRIPT_NAME = "my_script"
SCRIPT_VERSION = "1.0"
SCRIPT_VNAME = "my_script_v1"

import math


# ── pure-python solve (testable outside Rhino) ──────────────────────────────

def solve(count=12, size=2.0, closed=False):
    """Plain Python: numbers and tuples in, numbers and tuples out."""
    return [(i * size, 0.0, 0.0) for i in range(int(count))]


# ── Grasshopper ─────────────────────────────────────────────────────────────

def _in(name, fallback):
    """Read an input; use the fallback when it is unwired."""
    v = globals().get(name)
    return fallback if v is None else v


def _gh_main():
    import Rhino.Geometry as rg

    count = _in("count", 12)
    size = _in("size", 2.0)
    closed = bool(_in("closed", False))
    crvs = [c for c in (_in("crvs", []) or []) if c is not None]
    data_in = globals().get("data_in")

    pts = [rg.Point3d(*p) for p in solve(count, size, closed)]
    result = [rg.PolylineCurve(pts)] if len(pts) > 1 else []

    ghenv.Component.Message = SCRIPT_VNAME  # noqa: F821
    info_s = "%d points" % len(pts)
    data_s = "" if data_in is None else str(data_in)
    return (data_s, result, info_s)


if "ghenv" in globals():
    (data, result, info) = _gh_main()
```

## Header rules

### Identity

| Field | Rule |
|---|---|
| File name | `<name>_v<major>.py`, minor versions as `<name>_v1_1.py`, `<name>_v1_2.py` |
| `SCRIPT_VNAME` | Same as the file name without `.py`. Becomes the component nickname. |
| `SCRIPT_VERSION` | `major.minor`, matching the name (`my_script_v1_2` → `1.2`) |

`SCRIPT_NAME`, `SCRIPT_VERSION` and `SCRIPT_VNAME` also appear as constants
in the code, with the same values.

### Input and output lines

```
#   name        Type          Description (default …)
```

- Indent two spaces after `#`, then three columns separated by spaces.
- `name` is a valid Python identifier, unique within the script.
- Description is free text. Only the `(default …)` bracket is parsed.

### Types

`Number`, `Integer`, `Boolean`, `Text`, `Generic`, `Point`, `Vector`,
`Plane`, `Curve`, `Surface`, `Brep`, `Mesh`.

Wrap for access: `List[Curve]` (list), `Tree[Curve]` or `DataTree[Curve]`
(tree). A bare type is item access. Unknown types fall back to `Generic`.

### The default bracket

```
(default 10.0, min 0.001, max 1000000.0, slider 1-200, dec 1, step 0.5)
```

| Key | Use |
|---|---|
| `default` | Required for any input that should get a slider or toggle |
| `min`, `max` | Required on every `Number` and `Integer` input. Hard limits. |
| `slider A-B` | Narrower slider range when min/max are wide safety limits |
| `dec N` | Slider decimals |
| `step X` | Snap value; the script applies it, sliders cannot |

- `Number` and `Integer`: always `(default X, min Y, max Z)`, with
  `min ≤ default ≤ max`.
- `Boolean`: `(default True)` or `(default False)` → a toggle.
- `(default None)` → no slider; use it for geometry inputs such as a point.
- Colours and vectors: `(default 255,140,60)`, `(default 0,0,1)`, type
  `Generic`.
- Write numbers out (`1000000.0`) rather than `1e6`, for readability.

### Buttons

A `Boolean` input named `run`, `reset`, `bake`, `clear`, `trigger`, `fire`
or `go`, or starting or ending with one of them plus `_` (`bake_now`,
`do_reset`), gets a button. Use buttons for one-off actions, toggles for
settings. A button is `True` only during the solve when it is pressed.

### Pass-through

Every script has `data_in` (`Generic`) as its last input and `data`
(`Text`) as its first output, passing `data_in` through as text, or `""`
when unwired.

## Code rules

1. **Runs with nothing wired.** Every input has a fallback equal to its
   header default.
2. **Code defaults match the header.** The fallback in `_in(...)` and the
   default in `solve(...)` are the same values as the header.
3. **Never output `None`.** Use `[]`, `""`, `0` or another valid value.
4. **Assign outputs in the last statement**, as one tuple, in header order:
   `(data, result, info) = _gh_main()`.
5. **Separate the math.** Put geometry-free logic in `solve()` so it can be
   tested without Rhino.
6. **No `ExpireSolution(True)` and no `NewSolution`** during a solve.
7. **Drop `None` items** from list inputs before using them.
8. **Trees**: use `DataTree[object]`; inputs that may hold nulls use
   `Tree[Point]` / `Tree[Vector]` (no type hint is applied to those).
9. **Units**: state them in `UNITS`; convert explicitly
   (`Rhino.RhinoMath.UnitScale`) if inputs are in other units.
10. **No external packages** unless asked. If one is needed, declare it on a
    `# r: package==x.y.z` line after the header so Rhino installs it.

## New versions

- Never overwrite a version: save `my_script_v1_1.py` next to
  `my_script_v1.py`, bump `SCRIPT_VNAME`, `SCRIPT_VERSION` and the three
  constants, and add a `CHANGELOG` line.
- Keep it backward compatible: with any new input unwired, the output is
  identical to the previous version.
- Removing an input or output leaves it on the component unless the user
  turns on WireBlock's `remove_stale`; mention removals in the changelog.

## Checklist before handing over

- [ ] File name, `SCRIPT_VNAME`, `SCRIPT_VERSION` and the constants agree.
- [ ] Both rule lines present; `INPUTS` and `OUTPUTS` sections present.
- [ ] Every `Number` / `Integer` input has `default`, `min`, `max`.
- [ ] Every `Boolean` setting has `(default True/False)`.
- [ ] `data_in` last input, `data` first output.
- [ ] Output tuple order matches the `OUTPUTS` order.
- [ ] Code defaults equal header defaults.
- [ ] The file parses (`python -c "import ast; ast.parse(open('f.py').read())"`)
      and `solve()` runs with its defaults.

## To load it

Save the file, set WireBlock's `file_path` to it and press `run`. The
`status` output reports what was parsed, found and done.
