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

Apply the single xdelta from [Releases](https://github.com/ataho99/xanadu-pce-kr/releases/latest) to the original `.img`. The build page uses the same file.

    xdelta3 -d -s "<original .img>" "<patch>.xdelta" "<result .img>"

Give the result the original `.img` file name.

## Coming from v0.8

- Apply the patch to the **original image**, not to a file with v0.8 applied.
- In-game saves made with v0.8 carry over. Do not load emulator save states from v0.8.
- The system card you patched earlier still works.

## If something goes wrong

- **It says the file is not the right one**: per-track bin dumps and chd files are laid out differently and cannot be used. You need the CloneCD `.img`. If the size and hash match the original below, a `.bin` extension is fine too.
- **Subtitles run early or late**: they are timed for RetroArch. Mesen times CD audio differently.
- **You found a strange line**: please send it as an [issue](https://github.com/ataho99/xanadu-pce-kr/issues), with a screenshot if you can, and the name and version of your emulator.

## Checksums

| File | Size | SHA-1 | SHA-256 |
|---|---|---|---|
| Original .img | 628,753,104 | 8e244da0235ff0dfee285e1cd8f62c706dd27283 | 62768dc008663019fbc28174ab377082ba116febefaaf4a0d4c4b753ff0a8c3f |
| Result .img | 628,753,104 | 1e2ec6e81c8846000bbd99f4f4d3ef202d7113ac | 52f7f5543f48f1210d490fdff70341d39452403d3302e65b61c26d54c9a8ce5a |
| Patch .xdelta | 2,688,420 | 1c1781f2f5765e2c293f1f909f780b24b4d199aa | dc05d7305b79970d988821325e3426a4d4ec92a0b2610c3a69129b70ffc76c39 |

## Documentation

Notes on the disc layout, compression, memory map and subtitle engine are in [docs](docs) (in Korean).

## Acknowledgements

An English translation, [The Legend of Xanadu English v1.0](https://gitlab.com/legend-of-xanadu-translation/legend-of-xanadu1-english) by John Brandwood and SamIam, was released in October 2026. Our text insertion, font, compression tools and cinema subtitles were already running by then. We later read its patch source (Apache 2.0) to cross-check our reading of the compression format and data tables, and it helped us confirm one field in particular. None of its English text or translation data is used here. Thank you both for sharing nearly fifteen years of work.

## Typeface and rights

- x12y12pxMaruMinyaHangul © 2026 The x12y12pxMaruMinya Project Authors, quiple. [SIL Open Font License 1.1](licenses/OFL.txt)
- Unofficial fan translation. The original game belongs to Nihon Falcom.
