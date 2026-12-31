<div align="center">

# The Legend of Xanadu in Korean

**A Korean patch for Kaze no Densetsu Xanadu (Nihon Falcom) on PC Engine CD.**
No system card patch needed.

![version](https://img.shields.io/github/v/release/ataho99/xanadu-pce-kr?label=version&color=fca024)
![platform](https://img.shields.io/badge/platform-PC%20Engine%20CD-4848a4)

[한국어](README.md) · English

![Prologue](docs/img/1_프롤로그.png)

**[▶ Build it in your browser](https://ataho99.github.io/xanadu-pce-kr/)**

**[☕ Support on Ko-fi](https://ko-fi.com/smash99)** — Supports tool development. Game files are not distributed.

</div>

---

| | |
|---|---|
| ![Menu](docs/img/2_메뉴.png) | ![Dialogue](docs/img/3_대화.png) |
| ![Shop](docs/img/4_상점.png) | ![Continue](docs/img/5_이어하기.png) |

## How to build

1. Open the [build page](https://ataho99.github.io/xanadu-pce-kr/) in Chrome or Edge on a PC.
2. Add the original CloneCD image, `Kaze no Densetsu Xanadu (Japan).img`. Add the `.ccd` and `.sub` as well to get the whole folder as a zip.
3. Put the new `.img` next to the original `.ccd` and `.sub`, then open the `.ccd`. Use the System Card 3.0 you already have.

Your files stay in the browser and are never uploaded. Only the number of builds is counted. You need about 1.5 GB of free disk space.

### Patching by hand

[Releases](https://github.com/ataho99/xanadu-pce-kr/releases/latest) has three xdelta files. Apply only the one that matches your file.

- Original `.img`: `Xanadu_PCE-CD_KP_v0.9.2_for_ORIGINAL.xdelta`, the same patch the build page uses.
- `.img` built with v0.9: `Xanadu_PCE-CD_KP_v0.9.2_UPDATE_from_v0.9.xdelta` (554,822 bytes, SHA-1 2a41e3c8edb6aedd3eb6a7d20339e3cda3e469d7). You do not need the original.
- `.img` built with v0.9.1: `Xanadu_PCE-CD_KP_v0.9.2_UPDATE_from_v0.9.1.xdelta` (13,031 bytes, SHA-1 c4cb3ba9120c32d835148956b996899f5dfdbb83). You do not need the original.

    xdelta3 -d -s "<your .img>" "<patch>.xdelta" "<result .img>"

Give the result the original `.img` file name.

## Coming from an earlier version

- v0.8 and v0.9 freeze just before the final battle. v0.9.1 does not keep your clear record if you wait on the “The End” screen. Please move to v0.9.2.
- For an `.img` built with v0.9 or v0.9.1, apply the **update xdelta** above that matches it. For v0.8 or anything else, start again from the **original image**.
- In-game saves made with earlier versions carry over. Do not load emulator save states from them.
- The system card you patched earlier still works.

## If something goes wrong

- **It says the file is not the right one**: per-track bin dumps and chd files are laid out differently and cannot be used. You need the CloneCD `.img`. If the size and hash match the original below, a `.bin` extension is fine too.
- **Subtitles run early or late**: they are timed for RetroArch. Mesen times CD audio differently.
- **You found a strange line**: please send it as an [issue](https://github.com/ataho99/xanadu-pce-kr/issues), with a screenshot if you can, and the name and version of your emulator.

## Checksums

| File | Size | SHA-1 | SHA-256 |
|---|---|---|---|
| Original .img | 628,753,104 | 8e244da0235ff0dfee285e1cd8f62c706dd27283 | 62768dc008663019fbc28174ab377082ba116febefaaf4a0d4c4b753ff0a8c3f |
| Result .img | 628,753,104 | 840d01b67f364e652ce80afef1c91eece7ba2b40 | 21f9569e333ac9fa87161824f92b1d3abb5e6ca119c93950426b1e2e82297e88 |
| Patch .xdelta | 2,305,162 | 01cb1cd0d0f6dd09112593afac14f4932dc6901f | 64fc34144fc5923441fae6ffc56c9843f549561718baad2903b6a7274a18936e |

## Documentation

Notes on the disc layout, compression, memory map and subtitle engine are in [docs](docs) (in Korean).

## Acknowledgements

An English translation, [The Legend of Xanadu English v1.0](https://gitlab.com/legend-of-xanadu-translation/legend-of-xanadu1-english) by John Brandwood and SamIam, was released in October 2026. Our text insertion, font, compression tools and cinema subtitles were already running by then. We later read its patch source (Apache 2.0) to cross-check our reading of the compression format and data tables, and it helped us confirm one field in particular. None of its English text or translation data is used here. Thank you both for sharing nearly fifteen years of work.

## Other Korean patches

[Policenauts (PC-98)](https://ataho99.github.io/policenauts-pc98-kr/) · [SOTN Ultimate (PS1)](https://ataho99.github.io/sotn-ultimate-kr/) · [Grand Theft Auto: San Andreas (PS2)](https://github.com/ataho99/gta-sa-ps2-kr) · [GunGriffon Blaze (PS2)](https://github.com/ataho99/gungriffon-blaze-ps2-kr) · [Sengoku Musou 2 (PS2)](https://github.com/ataho99/sengoku-warrior-2-ps2-kr) · [Star Wars: Knights of the Old Republic (Switch)](https://github.com/ataho99/kotor-switch-kr)

PC-98 player [Kyuhachi X](https://github.com/ataho99/kyuhachi-x)

## Typeface and rights

- x12y12pxMaruMinyaHangul © 2026 The x12y12pxMaruMinya Project Authors, quiple. [SIL Open Font License 1.1](licenses/OFL.txt)
- Unofficial fan translation. The original game belongs to Nihon Falcom.
