<div align="center">

# 바람의 전설 제나두 한글판

**PC엔진 CD 「바람의 전설 제나두」(니혼 팔콤)를 한글로 즐기는 패치.**
시스템 카드를 바꾸지 않아도 됩니다.

![version](https://img.shields.io/github/v/release/ataho99/xanadu-pce-kr?label=version&color=fca024)
![platform](https://img.shields.io/badge/platform-PC%20Engine%20CD-4848a4)

한국어 · [English](README.en.md)

![프롤로그](docs/img/1_프롤로그.png)

**[▶ 브라우저에서 한글판 만들기](https://ataho99.github.io/xanadu-pce-kr/)**

**[💖 후원](https://litt.ly/smash99)** · **[☕ Ko-fi](https://ko-fi.com/smash99)** — 도구 개발을 돕습니다. 게임 파일은 배포하지 않습니다.

</div>

---

| | |
|---|---|
| ![메뉴](docs/img/2_메뉴.png) | ![서장의 대화](docs/img/3_대화.png) |
| ![상점](docs/img/4_상점.png) | ![이어하기](docs/img/5_이어하기.png) |

## 만드는 법

1. [만들기 페이지](https://ataho99.github.io/xanadu-pce-kr/)를 PC의 크롬이나 엣지로 엽니다.
2. CloneCD로 뜬 원본 `Kaze no Densetsu Xanadu (Japan).img`를 넣습니다. `.ccd`, `.sub`까지 셋을 함께 넣으면 폴더째 zip으로 받습니다.
3. 받은 `.img`를 원래 `.ccd`, `.sub`와 같은 폴더에 두고 `.ccd`를 엽니다. 시스템 카드는 쓰시던 3.0 그대로입니다.

파일은 브라우저 안에서만 읽고 어디로도 보내지 않습니다. 만든 횟수만 셉니다. 저장 공간이 약 1.5GB 필요합니다.

### 직접 적용하기

[릴리즈](https://github.com/ataho99/xanadu-pce-kr/releases/latest)에 xdelta가 셋 있습니다. 갖고 계신 파일에 맞는 하나만 적용하시면 됩니다.

- 원본 `.img`: `Xanadu_PCE-CD_KP_v0.9.2_for_ORIGINAL.xdelta`. 페이지가 쓰는 패치와 같은 파일입니다.
- v0.9로 만든 `.img`: `Xanadu_PCE-CD_KP_v0.9.2_UPDATE_from_v0.9.xdelta` (554,822바이트, SHA-1 2a41e3c8edb6aedd3eb6a7d20339e3cda3e469d7). 원본은 필요 없습니다.
- v0.9.1로 만든 `.img`: `Xanadu_PCE-CD_KP_v0.9.2_UPDATE_from_v0.9.1.xdelta` (13,031바이트, SHA-1 c4cb3ba9120c32d835148956b996899f5dfdbb83). 원본은 필요 없습니다.

    xdelta3 -d -s "<갖고 계신 .img>" "<패치>.xdelta" "<결과 .img>"

결과 파일 이름은 원래 `.img` 이름으로 두세요.

## 전 버전을 쓰시던 분

- v0.8과 v0.9는 마지막 싸움 앞에서 멈춥니다. v0.9.1은 엔딩의 「The End」에서 가만히 두면 클리어 기록이 남지 않습니다. v0.9.2로 바꿔 주세요.
- v0.9나 v0.9.1로 만든 `.img`에는 위의 **업데이트용 xdelta** 가운데 그 버전에 맞는 하나만 적용하시면 됩니다. v0.8이나 그 밖의 파일은 **원본에 새로** 만들어 주세요.
- 전 버전 때 게임 안에서 저장한 것은 그대로 이어집니다. 전 버전에서 만든 에뮬레이터 상태 저장은 불러오지 마세요.
- 전에 패치한 시스템 카드로 켜도 그대로 됩니다.

## 잘 안 될 때

- **맞는 파일이 아니라고 나옵니다**: 트랙별 bin과 chd는 구조가 달라 쓸 수 없습니다. CloneCD로 뜬 `.img`가 필요합니다. 크기와 해시가 아래 원본과 같으면 이름이 `.bin`이어도 됩니다.
- **자막이 말보다 빠르거나 늦습니다**: 자막 싱크는 RetroArch 기준입니다. Mesen은 CD 오디오 타이밍이 달라 어긋납니다.
- **이상한 대사를 보았습니다**: 그 줄만, 되도록 화면 한 장과 함께 [이슈](https://github.com/ataho99/xanadu-pce-kr/issues)로 알려 주세요. 에뮬레이터 이름과 버전도 적어 주시면 고치기 쉽습니다.

## 파일 확인

| 파일 | 크기 | SHA-1 | SHA-256 |
|---|---|---|---|
| 원본 .img | 628,753,104 | 8e244da0235ff0dfee285e1cd8f62c706dd27283 | 62768dc008663019fbc28174ab377082ba116febefaaf4a0d4c4b753ff0a8c3f |
| 적용 결과 .img | 628,753,104 | 840d01b67f364e652ce80afef1c91eece7ba2b40 | 21f9569e333ac9fa87161824f92b1d3abb5e6ca119c93950426b1e2e82297e88 |
| 패치 .xdelta | 2,305,162 | 01cb1cd0d0f6dd09112593afac14f4932dc6901f | 64fc34144fc5923441fae6ffc56c9843f549561718baad2903b6a7274a18936e |

## 만든 이야기와 분석 문서

이 패치는 디스크를 직접 뜯는 데서 시작했습니다. 그 과정은 [만든 이야기](docs/00_만든이야기.md)에, 밝혀낸 구조는 아래 문서에 있습니다.

[디스크 구조](docs/01_디스크구조.md) · [압축](docs/02_압축.md) · [데이터 상자와 창](docs/03_청크와창.md) · [메모리 배치](docs/04_메모리배치.md) · [대사 그리기](docs/05_대사렌더러.md) · [한글화 방식](docs/06_한글화방식.md) · [시네마 자막](docs/07_시네마자막.md) · [시네마 화면](screenshots/README.md) · [만들기 페이지 소스](web/README.md)

## 참고한 작업

2026년 10월에 영어 번역 패치 「The Legend of Xanadu」 English v1.0(John Brandwood · SamIam, [GitLab](https://gitlab.com/legend-of-xanadu-translation/legend-of-xanadu1-english))이 공개됐습니다. 저희가 그 패치를 처음 열어 본 것은 10월 말로, 대사 삽입 · 한글 글꼴 · 압축 도구 · 시네마 자막은 그 전에 이미 저희 손으로 돌아가고 있었습니다.

그 뒤로는 패치 프로그램 소스(Apache 2.0)를 대조 자료로 읽었습니다. 저희가 먼저 풀어 둔 압축 형식과 데이터 묶음 표의 해석을 맞춰 봤고, 특히 표의 한 칸(보스 장면 블록을 올릴 때 쓰는 섹터 수)이 무엇인지 확인하는 데 도움을 받았습니다. 그 패치가 바꾼 위치 정보도 분석에 참고했습니다. 영어 문장이나 번역 데이터는 이 패치에 쓰지 않았습니다.

같은 게임을 다른 언어로 옮기는 길을 15년 가까이 걸어 온 두 분이 작업을 공개해 주신 덕분에, 저희 해석을 바깥에서 한 번 더 확인할 수 있었습니다. 감사드립니다.

## 다른 한글 패치

[폴리스너츠 (PC-98)](https://ataho99.github.io/policenauts-pc98-kr/) · [월하의 야상곡 Ultimate (PS1)](https://ataho99.github.io/sotn-ultimate-kr/) · [GTA 산안드레아스 (PS2)](https://github.com/ataho99/gta-sa-ps2-kr) · [건그리폰 블레이즈 (PS2)](https://github.com/ataho99/gungriffon-blaze-ps2-kr) · [전국무쌍2 (PS2)](https://github.com/ataho99/sengoku-warrior-2-ps2-kr) · [스타워즈: 구 공화국의 기사단 (Switch)](https://github.com/ataho99/kotor-switch-kr)

PC-98 플레이어 [큐하치 X](https://github.com/ataho99/kyuhachi-x)

## 글꼴과 권리

- x12y12pxMaruMinyaHangul © 2026 The x12y12pxMaruMinya Project Authors, quiple. [SIL Open Font License 1.1](licenses/OFL.txt)
- 비공식 팬 번역입니다. 원작의 권리는 니혼 팔콤에 있습니다.
