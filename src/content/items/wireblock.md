---
# First offering. Still being finalized: fill in the [bracketed] parts, then set the file key once the zip is in R2.
title: WireBlock
category: grasshopper
summary: >-
  Loads a Grasshopper Python script from a .py file onto the canvas, ready to use: inputs and outputs typed,
  sliders, toggles and buttons wired in and grouped. Load a new version and the component updates in place,
  keeping your wires and slider positions.
specs: ['Rhino 8', 'Grasshopper 1', 'Python 3']
# file: wireblock-1.0.0.zip      # uncomment after: npx wrangler r2 object put maximumjeff-files/wireblock-1.0.0.zip --file ./wireblock-1.0.0.zip --remote
# image: ../../assets/items/wireblock.png
# imageAlt: WireBlock on the Grasshopper canvas

version: 1.0.0                   # [confirm]
released: 2027-01-01             # [release date]
requires:
  - Rhino 8 (Script Editor, CPython 3.9)
  - Grasshopper 1
  - '[Windows / Mac]'
  - '[No other plugins | list them]'
install:
  - Download and unzip.
  - '[How WireBlock itself goes onto the canvas, e.g. drop `WireBlock.ghuser` on the canvas or copy it to File → Special Folders → User Object Folder.]'
usage:
  - Write a script with the WireBlock header, or have an AI write one by handing it the script guide below.
  - Set WireBlock's `file_path` to the `.py` file and press `run`.
  - Check the `status` output for what was parsed, found and done.
  - For a new version, save `name_v1_1.py` next to `name_v1.py` and run again. The existing component updates in place.
changelog:
  - version: 1.0.0
    date: 2027-01-01
    notes: ['First public release.']
knownIssues:
  - Inputs or outputs removed from a script stay on the component unless `remove_stale` is on.
  - Scripts must use Python 3.9 syntax (no `match`, no `X | Y` type unions).
docs:
  - { label: script guide (.md) — hand it to any AI, href: /wireblock/wireblock-script-guide.md }
license: Free for personal and commercial use. Don't resell it.
# supportUrl: https://github.com/jeffconefry/wireblock/issues   # leave out to use the contact email
order: 1
---
