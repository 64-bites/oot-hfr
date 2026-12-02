# OoT HFR

Early test release.

A fan patch that runs The Legend of Zelda: Ocarina of Time (USA 1.0) at higher frame rates on N64 hardware. Game logic stays at the original 20 updates per second, so the game does not run faster.

**Patcher page: https://64-bites.github.io/oot-hfr/**

No ROM comes with this patch. You need your own legally obtained copy of the game. This project is free, and it is not affiliated with or endorsed by Nintendo.

## Install

There are two ways to install. Both give the same ROMs.

**The patcher page (the easy way)**

1. Open the patcher page.
2. Tick the options you want. There are two: Text Speed and Shadows (experimental). You can tick none, one or both.
3. Choose your USA 1.0 ROM. `.z64`, `.n64` and `.v64` files all work. The ROM stays on your computer, and the page does not upload or store it.
4. Your browser saves one patched ROM with everything you chose. Its name tells you what it holds: `OoT HFR.z64` with no option, `OoT HFR Text Speed.z64`, `OoT HFR Shadows.z64`, or `OoT HFR Text Speed Shadows.z64` with both. Your original file does not change.
5. Copy that file to your flash cart, or open it in an emulator.

The patcher rejects any other version of the game. It checks your ROM and the result by MD5.

**Your own patcher**

Take one BPS file from the Releases page and apply it to a `.z64` ROM. Each file is a complete patch for the original ROM. Do not apply one on top of another.

| File | What you get | MD5 of the patched ROM |
|---|---|---|
| `OoT-HFR-usa-1.0.bps` | OoT HFR | `2ab4eabc111c47d4d1785b7e214886ef` |
| `OoT-HFR-TextSpeed-usa-1.0.bps` | OoT HFR with the Text Speed option | `432b7cd5d9786d1381fc7edb6b52054b` |
| `OoT-HFR-Shadows-usa-1.0.bps` | OoT HFR with the Shadows option (experimental) | `1d2197b9e2b25487cb9596ae87a17627` |
| `OoT-HFR-TextSpeed-Shadows-usa-1.0.bps` | OoT HFR with the Text Speed and Shadows options | `7b75c02216b6e83c6fe5775e4c219fde` |

All four ROMs use the same save format. A flash cart keeps one save file for each ROM file, so when you change from one ROM to another, copy your save file and give the copy the new ROM's name. A save keeps its Text Speed and Shadows values when you play it in a ROM without that option and come back.

## Requirements

- USA 1.0 ROM, MD5 `5bd1fe107bf8106b2ab6650abecd54d6` (`.z64` byte order). The MD5 of each patched ROM is in the table above.
- An Expansion Pak. The patch needs one. Without it, the game does not start: the screen shows "This patch needs an Expansion Pak." and stays there. Fit an Expansion Pak, or turn it on in your emulator, and start the game again.

## Settings

The settings are in two places. Both show the same options with the same values.

- **Before you start a game:** on the file select screen, open Options. Below the game's own rows are Performance, Anti-aliasing and Flipbooks, then Shadows and Text Speed if your ROM has them. The rows work as the game's own rows do: move the stick left or right to change a row's value, move it up or down to change rows, press A to go to the next row, and press B to save and return.
- **During a game:** press Start, then B, move the stick down to Options, and press A. A card with the title "Options" opens. Each option is one line, a name and its value, for example "Performance: Enhanced (up to 30 fps)". Move the stick up or down to a line and press A to step to its next value. After the last value comes the first one again. The value on the line is the value in use. Two lines at the bottom of the card explain the line you are on. Press B to return. Changes take effect when the pause menu closes.

The game remembers your settings.

| Performance | What it does |
|---|---|
| Standard (20 fps) | The original frame rate. |
| Enhanced (up to 30 fps) | Falls to 20 under load, to keep the pacing even. |
| Variable (smoothed) | Up to 60 fps. Lowers its target under load, to keep the pacing even. |
| Variable | Up to 60 fps. Never lowers its target, so the pacing may vary. |

| Anti-aliasing | What it does |
|---|---|
| Full | The original edge smoothing. |
| Reduced | Draws room surfaces faster, with less smoothing on their edges. The higher rates are easier to hold. |

| Flipbook animations | What it does |
|---|---|
| Enhanced | Gives effects that the game animates picture by picture, such as explosions, flames and smoke, new in-between pictures at the higher frame rates. Their color fades are smooth too. It also gives the flickering energy balls of Phantom Ganon and Ganondorf a new angle in every picture. |
| Original | Shows only the game's own pictures. |

### Text Speed (an option of the patcher page, or its own BPS file)

The original game prints the text of a message box slowly. Text Speed makes it print faster. It is in both Options menus, as the last line.

| Text speed | What it does |
|---|---|
| Standard | The original speed. |
| 2x | Text prints at two times the speed. |
| 4x | Text prints at four times the speed. |
| Instant | The whole box of text shows at once. |

- It changes only how fast a message box prints its text. It never closes a box for you and never skips one. A box that waits for you to press A in the original game still waits for A.
- A few boxes do not wait for A in the original game: the game closes them, or goes to the next box, after a set time, and some of them fade in and out. Cutscenes use these. They keep the original pace and close at the same moment as before.
- This text also keeps the original pace at every value: text that the game slows down on purpose, the boxes of ocarina songs, the credits, and a choice that a cutscene shows while it runs.
- At Standard, the game behaves as OoT HFR without the option.

### Shadows (experimental; an option of the patcher page, or its own BPS file)

In the original game, Link has small shadows under his feet. With this option, Link casts one shadow in the shape of his pose. The shadow falls along the light, on floors and on walls. Outdoors, when scenery hides the sun or the moon, the shadow becomes short and stays under him.

The setting is "Shadows". It is in both Options menus, above Text speed if your ROM has both.

| Shadows | What it does |
|---|---|
| Original | The game's own shadows. The patch does no shadow work. |
| Soft | Link's new shadow, with soft edges. This is the start value. |
| Hard | The same shadow, with hard edges. |

- A new save starts with Soft. A save from v0.6.0 starts with Soft too. After you choose a value, the game remembers it.
- While Link rides Epona, the game draws its own shadows. Link's new shadow fades out in about half a second when he mounts, and fades in again when he dismounts. With Soft or Hard, the game's round shadow under Link is hidden while he rides, so only the horse's shadow shows.
- Shadows works at every Performance setting.
- It costs time, so it can lower the frame rate at every Performance setting, most of all in busy places. In the ares emulator, Soft and Hard showed about 1 to 3 pictures a second fewer than Original in Kokiri Forest and in the Market. In Hyrule Field the result was between no change and about 5 fewer. That last figure also moves by several pictures a second with small changes in the code's layout, so it is not exact. In a Water Temple test, the rate stayed at 60. These figures come from an emulator, at Variable. The emulator does not count the time that the console's graphics chip takes to draw, so the cost on a console can differ. The cost is not measured on a console.
- It is experimental. It is newer and less tested than the rest of the patch: it is tested in an emulator, and it had one short test on a console. See Known limits below.
- To turn it off, set Shadows to Original in either Options menu. The game then draws its own shadows, no shadow code runs, and the game behaves as OoT HFR without the option. You can also use a ROM without the option.

## What to expect

The higher settings are for overclocked hardware. Rates depend on your console and the scene. The FPGA rows are bench results from 13 scenes on a scripted walk, measured on an earlier version with full anti-aliasing. Real play can differ.

| Console | Enhanced | Variable (smoothed) |
|---|---|---|
| FPGA N64, overclocked | 30 fps in all 13 scenes | 58 fps or better in 9 of 13 scenes |
| FPGA N64, stock speed | About 30 fps in 4 of 13 scenes, 20 to 24 in the others | About 30 fps in 5 of 13 scenes, 19 to 25 in the others |
| Original N64 console | In play, mostly 20 fps, and 30 fps when few actors are on screen | Not measured |

In play at stock speed, expect mostly 20 fps, the same as the original game. 30 fps holds only when little is on screen.

On an overclocked FPGA N64, Reduced anti-aliasing gave about 5 to 6 fps more in busy scenes at 60 fps.

## Known limits

- Some motion can still look stepped at high frame rates: the start of a thrown cuckoo's arc, and the slow drift of some water textures.
- At the fastest point of a sword swing, the blade and its trail move 20 times a second for one game update.
- When Volvagia comes out of the lava, its large clouds of fire lower the rate for a second or two. The original game slows down here too, to about 12 to 14 fps on a stock console. This version draws the clouds faster: in a bench run on a stock console, the worst moment is about 16 fps at Standard and about 19 fps at the higher settings. On an overclocked FPGA N64 at Variable, the lowest rate went from about 20 fps to about 33 to 35 fps.
- Some things that the game turns to a random angle at each update keep that flicker at 20 per second, by design, while their movement is smooth: the pieces of a rupee broken in the shooting gallery and, with Flipbook animations set to Original, Phantom Ganon's and Ganondorf's energy balls.
- The patch needs an Expansion Pak. A console without one shows a notice and does not start the game.
- At the higher frame rates, when Link takes out the ocarina while he is running, his legs can jiggle during the camera zoom. A fix is in work.
- Shadows (experimental): only Link casts the new shadow. Other characters, enemies and objects keep the game's own shadows. The ground and objects do not catch the shadow as real ones would: when Link stands on a ridge, a ledge or the top of a wall, his shadow can fall on the ground below and look as if it floats.
- Shadows (experimental): when Link hangs from a ledge, his shadow sometimes shows above him.
- Shadows (experimental): its frame rate cost is measured in an emulator only. The race against Ingo and riding a horse other than Epona are not tested with it.
- v0.6.0 was tested on an FPGA N64 with a flash cart, and its Expansion Pak notice on an original N64 with a flash cart. The changes of v0.7.0 are tested in the ares emulator. On a console with a flash cart, they had short tests only: the frame rate with the new warp sparkles, and a look at the Shadows option.

## Changes

**v0.7.0**

- New option: Shadows (experimental), with the values Original, Soft and Hard, as an option of the patcher page or as its own BPS file. With Soft or Hard, Link casts a shadow in the shape of his pose, on floors and on walls. See "Shadows (experimental)" above.
- Warp songs are smoother at high frame rates. The sparkles of light around Link now move in every picture. Before, many of them moved only 20 times a second, most of all at the start and the end of the warp.
- At high frame rates, each sparkle now grows and shrinks smoothly. Before, it appeared and went out in steps.
- The same sparkles are smooth where a chest appears, and at the fairy spots that the Sun's Song or the Song of Storms opens.
- The screen fades of a warp and of a change of scene are smoother at high frame rates.
- Navi's glow moves with her at high frame rates. Before, the glow moved 20 times a second. The glows of the fairies in a fairy fountain are smooth too.

**v0.6.0**

- New option: Text Speed (Standard, 2x, 4x, Instant), as an option of the patcher page or as its own BPS file. Message boxes print their text faster. Timed text keeps its own pace.
- Fixes a rare freeze at high frame rates with an Expansion Pak. It was a known issue of every earlier version.
- Fixes a rare stop of about 90 seconds when the pause menu opens or when you change equipment. It was a known issue of earlier versions.
- New Options card in the pause menu: the title is "Options", each option is one line with its name and value, and A steps the value.
- On the file select screen, the patch's Options rows work as the game's own rows: the stick changes a value and moves between rows, A goes to the next row, B saves and returns.
- The patch now needs an Expansion Pak. Without one, the game shows a notice and does not start.
- Reflections on shiny surfaces, such as the Master Sword's blade, move smoothly at high frame rates.
- During the Song of Storms, the color fade of the layer over the screen is smooth at high frame rates. So are the color fades of Din's Fire, Farore's Wind and the Great Fairy's beam, and the blue light in the Temple of Time when Link pulls the Master Sword.
- At Variable and Variable (smoothed), the game does less work for each picture and prepares the next picture earlier. Busy scenes can show more pictures a second.
- The Market draws faster. Volvagia's clouds of fire cost less: the worst moment of its entrance is faster at every setting. See Known limits above.

**v0.5.0**

- Fixes characters, enemies and chests that could fail to appear in busy rooms. In the Fire Temple, this could leave a room's doors shut. With an Expansion Pak, the game now gives them a much larger block of memory.
- The effects of the songs are smooth at high frame rates: the Song of Time's blue vignette, and the effects of Epona's Song, Saria's Song, Scarecrow's Song, the Song of Storms and the Sun's Song.
- In the Fire Temple, the puffs of fire from the flame jets and the fireballs of the moving fire platform no longer move back and forth.
- The Great Fairy's sparkles are smooth at high frame rates.
- Smoother at high frame rates: the Poe Sisters' torches and flame trails, the fireballs of Anubis, the glow of the light that the Mirror Shield reflects, and the floor tiles that fall in Ganondorf's fight.
- Fixes a rare fault: when the game skipped drawing an update because its drawing memory was full, the next pictures could use old data.

**v0.4.0**

- New setting, Flipbook animations, in both Options menus. Enhanced (the default) gives effects that the game animates picture by picture new in-between pictures at the higher frame rates: explosions, flames, smoke, hit sparks, dust, Barinade's electricity, the Biri jellyfish's tentacles, the lava in Dodongo's Cavern and more. Their color fades are smooth too. Enhanced also gives the flickering energy balls of Phantom Ganon and Ganondorf a new angle in every picture. Original shows only the game's own pictures.
- Sword trails now grow with the blade instead of reaching ahead of it. The same holds for arrows, the boomerang and the weapons of enemies such as Stalfos, Lizalfos and Iron Knuckles.
- Smoother at high frame rates: the boomerang, the hookshot's chain, Phantom Ganon's and Ganondorf's energy balls, the light around a new sage, the flames in the Deku Tree Sprout's story, the walls inside Jabu-Jabu's Belly, the waterfall under King Zora, rolling Gorons, the pieces of a rupee broken in the shooting gallery, Freezards, Morpha's core, Volvagia's mane, and the fishing rod, lure and line.
- The pause menu's item cursor shows again. In v0.3.0 it could be missing.

**v0.3.0**

- In the pause menu's Options card, A chooses a row and the card stays open. B returns. The card now covers the whole save page.
- Smoother at high frame rates: horses, the Z-targeting triangles and the arrow over a target, the Z-targeting letterbox bars, the fade when you enter a house, the wipe between some scenes, and moving textures such as water, waterfalls, lava and torch flames.
- The fade when you enter a house now also covers the corners of the screen. The original game leaves them uncovered, and modern displays show them.
- Opening the pause menu no longer flashes garbage at the top of the screen.

**v0.2.0**

- New Anti-aliasing setting. Reduced draws room surfaces faster.
- With the Expansion Pak, the depth buffer uses the Pak's memory. Drawing is slightly faster, mostly at stock speed.
- The sky no longer stutters when you switch to first person or pan the camera quickly.
- The camera no longer hitches when it pans past the sun.
- The Great Fairy's appearance, and Link as he walks in her fountain, no longer look stepped.
- Auto-jumps, Z-targeting backflips and rolling uphill no longer look stepped. A thrown cuckoo is smooth after the start of its arc.
- At 60 fps, the motion stays even when the console falls behind for a moment.

**v0.1.0**

- First test release.

## How it was made

Made with [Claude Code](https://claude.com/claude-code), an AI coding agent, working from the [Ocarina of Time decompilation project](https://github.com/zeldaret/oot).

The patcher page uses modules from [Rom Patcher JS](https://github.com/marcrobledo/RomPatcher.js) by Marc Robledo, under the MIT License.
