"use strict";
(() => {
  // src/rendering/nametable.ts
  var NAMETABLE_WIDTH_TILES = 32;
  var NAMETABLE_HEIGHT_TILES = 30;
  var Nametable = class {
    constructor(widthTiles = NAMETABLE_WIDTH_TILES, heightTiles = NAMETABLE_HEIGHT_TILES) {
      this.widthTiles = widthTiles;
      this.heightTiles = heightTiles;
      this.tiles = new Uint16Array(widthTiles * heightTiles);
      this.attribute = new Uint8Array((widthTiles >> 2) * (heightTiles >> 2));
    }
    setTile(tileX, tileY, tileIndex) {
      this.tiles[tileY * this.widthTiles + tileX] = tileIndex;
    }
    getTile(tileX, tileY) {
      return this.tiles[tileY * this.widthTiles + tileX];
    }
    /** Sets the 2-bit palette index for the 2x2-tile quadrant containing (tileX, tileY). */
    setPalette(tileX, tileY, paletteIndex) {
      const attrCols = this.widthTiles >> 2;
      const attrIndex = (tileY >> 2) * attrCols + (tileX >> 2);
      const quadCol = tileX >> 1 & 1;
      const quadRow = tileY >> 1 & 1;
      const shift = (quadRow * 2 + quadCol) * 2;
      const mask = 3 << shift;
      this.attribute[attrIndex] = this.attribute[attrIndex] & ~mask | (paletteIndex & 3) << shift;
    }
    getPalette(tileX, tileY) {
      const attrCols = this.widthTiles >> 2;
      const attrIndex = (tileY >> 2) * attrCols + (tileX >> 2);
      const quadCol = tileX >> 1 & 1;
      const quadRow = tileY >> 1 & 1;
      const shift = (quadRow * 2 + quadCol) * 2;
      return this.attribute[attrIndex] >> shift & 3;
    }
    /**
     * Places a 16x16 metatile (2x2 tiles) at metatile grid coordinates.
     * `tiles` is column-major [top-left, bottom-left, top-right, bottom-right],
     * matching the PaletteN_MTiles table layout (see docs/FACTS.md).
     */
    setMetatile(metatileCol, metatileRow, tiles, paletteIndex) {
      const tx = metatileCol * 2;
      const ty = metatileRow * 2;
      const [tl, bl, tr, br] = tiles;
      this.setTile(tx, ty, tl);
      this.setTile(tx, ty + 1, bl);
      this.setTile(tx + 1, ty, tr);
      this.setTile(tx + 1, ty + 1, br);
      this.setPalette(tx, ty, paletteIndex);
      this.setPalette(tx + 1, ty, paletteIndex);
      this.setPalette(tx, ty + 1, paletteIndex);
      this.setPalette(tx + 1, ty + 1, paletteIndex);
    }
  };

  // src/constants/chrBytes.ts
  var chrBytes = new Uint8Array(8192);
  var __mariobenchChrDirty = false;
  window.__mariobenchSetChrBytes = function (bytes) {
    if (bytes && bytes.length >= chrBytes.length) chrBytes.set(bytes.subarray(0, chrBytes.length));
    if (typeof tileCache !== "undefined") tileCache.clear();
    __mariobenchChrDirty = true;
  };
  window.addEventListener("message", function (event) {
    var data = event.data;
    if (data && data.type === "mariobench-chr" && data.bytes) {
      window.__mariobenchSetChrBytes(new Uint8Array(data.bytes));
    }
  });

  // src/rendering/chr.ts
  var TILE_SIZE_BYTES = 16;
  var TILE_W = 8;
  var TILE_H = 8;
  var BG_TILE_BANK_OFFSET = 256;
  var tileCache = /* @__PURE__ */ new Map();
  function decodeTile(tileIndex) {
    const cached = tileCache.get(tileIndex);
    if (cached) return cached;
    const pixels = new Uint8Array(TILE_W * TILE_H);
    const base = tileIndex * TILE_SIZE_BYTES;
    for (let row = 0; row < TILE_H; row++) {
      const plane0 = chrBytes[base + row];
      const plane1 = chrBytes[base + TILE_H + row];
      for (let x = 0; x < TILE_W; x++) {
        const bit = 7 - x;
        const lo = plane0 >> bit & 1;
        const hi = plane1 >> bit & 1;
        pixels[row * TILE_W + x] = lo | hi << 1;
      }
    }
    tileCache.set(tileIndex, pixels);
    return pixels;
  }

  // src/constants/nesPalette.ts
  var nesPalette = [
    "#7C7C7C",
    "#0000FC",
    "#0000BC",
    "#4428BC",
    "#940084",
    "#A80020",
    "#A81000",
    "#881400",
    "#503000",
    "#007800",
    "#006800",
    "#005800",
    "#004058",
    "#000000",
    "#000000",
    "#000000",
    "#BCBCBC",
    "#0078F8",
    "#0058F8",
    "#6844FC",
    "#D800CC",
    "#E40058",
    "#F83800",
    "#E45C10",
    "#AC7C00",
    "#00B800",
    "#00A800",
    "#00A844",
    "#008888",
    "#000000",
    "#000000",
    "#000000",
    "#F8F8F8",
    "#3CB8FC",
    "#6888FC",
    "#9878F8",
    "#F838F8",
    "#F85898",
    "#F87822",
    "#F8A412",
    "#F8B800",
    "#B8F818",
    "#58D854",
    "#00F8A8",
    "#00E8D8",
    "#787878",
    "#000000",
    "#000000",
    "#FCFCFC",
    "#A4E4FC",
    "#B8B8F8",
    "#D8B8F8",
    "#F8B8F8",
    "#F8A4C0",
    "#F8B898",
    "#F8D878",
    "#F8D800",
    "#D8F878",
    "#B8F8B8",
    "#B8F8D8",
    "#00F8F8",
    "#F8D8F8",
    "#000000",
    "#000000"
  ];

  // src/rendering/paletteRam.ts
  var HEADER_LEN = 3;
  var PALETTES_PER_GROUP = 4;
  var COLORS_PER_PALETTE = 4;
  function resolvePalettes(data, backdropColor) {
    const bg = [];
    const sprite = [];
    for (let p = 0; p < PALETTES_PER_GROUP; p++) {
      const off = HEADER_LEN + p * COLORS_PER_PALETTE;
      bg.push([backdropColor, data[off + 1], data[off + 2], data[off + 3]]);
    }
    for (let p = 0; p < PALETTES_PER_GROUP; p++) {
      const off = HEADER_LEN + PALETTES_PER_GROUP * COLORS_PER_PALETTE + p * COLORS_PER_PALETTE;
      sprite.push([backdropColor, data[off + 1], data[off + 2], data[off + 3]]);
    }
    return { bg, sprite };
  }
  function paletteColorToRGB(colorIndex) {
    const hex = nesPalette[colorIndex];
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return [r, g, b];
  }

  // src/rendering/renderer.ts
  var CANVAS_WIDTH = 256;
  var CANVAS_HEIGHT = 240;
  var VISIBLE_WIDTH_TILES = NAMETABLE_WIDTH_TILES;
  function renderBackground(ctx2, nametable2, palettes2, scrollTileX = 0, overlay) {
    const imageData = ctx2.createImageData(CANVAS_WIDTH, CANVAS_HEIGHT);
    const data = imageData.data;
    const drawTileGrid = (source, tileRowStart, tileRowEnd, sourceScrollTileX) => {
      for (let ty = tileRowStart; ty < tileRowEnd; ty++) {
        for (let screenTx = 0; screenTx < VISIBLE_WIDTH_TILES; screenTx++) {
          const tx = screenTx + sourceScrollTileX;
          const tileIndex = source.getTile(tx, ty);
          const paletteIndex = source.getPalette(tx, ty);
          const pixels = decodeTile(tileIndex);
          const palette = palettes2.bg[paletteIndex];
          for (let py = 0; py < 8; py++) {
            const screenY = ty * 8 + py;
            if (screenY >= CANVAS_HEIGHT) continue;
            for (let px = 0; px < 8; px++) {
              const screenX = screenTx * 8 + px;
              if (screenX >= CANVAS_WIDTH) continue;
              const colorIndex = palette[pixels[py * 8 + px]];
              const [r, g, b] = paletteColorToRGB(colorIndex);
              const offset = (screenY * CANVAS_WIDTH + screenX) * 4;
              data[offset] = r;
              data[offset + 1] = g;
              data[offset + 2] = b;
              data[offset + 3] = 255;
            }
          }
        }
      }
    };
    const overlayRows = overlay?.tileRows ?? 0;
    drawTileGrid(nametable2, overlayRows, NAMETABLE_HEIGHT_TILES, scrollTileX);
    if (overlay) drawTileGrid(overlay.nametable, 0, overlayRows, 0);
    ctx2.putImageData(imageData, 0, 0);
  }
  function renderMetatileSprite(ctx2, x, y, tiles, palettes2, paletteIndex) {
    const [tl, bl, tr, br] = tiles;
    const palette = palettes2.bg[paletteIndex];
    const positions = [
      [tl, x, y],
      [tr, x + 8, y],
      [bl, x, y + 8],
      [br, x + 8, y + 8]
    ];
    for (const [tileIndex, tx, ty] of positions) {
      const pixels = decodeTile(tileIndex);
      for (let py = 0; py < 8; py++) {
        for (let px = 0; px < 8; px++) {
          const colorIndex = pixels[py * 8 + px];
          if (colorIndex === 0) continue;
          const [r, g, b] = paletteColorToRGB(palette[colorIndex]);
          ctx2.fillStyle = `rgb(${r},${g},${b})`;
          ctx2.fillRect(tx + px, ty + py, 1, 1);
        }
      }
    }
  }

  // src/constants/metatileGraphics.ts
  var Palette0_MTiles = new Uint8Array([
    36,
    36,
    36,
    36,
    39,
    39,
    39,
    39,
    36,
    36,
    36,
    53,
    54,
    37,
    55,
    37,
    36,
    56,
    36,
    36,
    36,
    48,
    48,
    38,
    38,
    38,
    52,
    38,
    36,
    49,
    36,
    50,
    51,
    38,
    36,
    51,
    52,
    38,
    38,
    38,
    38,
    38,
    38,
    38,
    36,
    192,
    36,
    192,
    36,
    127,
    127,
    36,
    184,
    186,
    185,
    187,
    184,
    188,
    185,
    189,
    186,
    188,
    187,
    189,
    96,
    100,
    97,
    101,
    98,
    102,
    99,
    103,
    96,
    100,
    97,
    101,
    98,
    102,
    99,
    103,
    104,
    104,
    105,
    105,
    38,
    38,
    106,
    106,
    75,
    76,
    77,
    78,
    77,
    79,
    77,
    79,
    77,
    78,
    80,
    81,
    107,
    112,
    44,
    45,
    108,
    113,
    109,
    114,
    110,
    115,
    111,
    116,
    134,
    138,
    135,
    139,
    136,
    140,
    136,
    140,
    137,
    141,
    105,
    105,
    142,
    145,
    143,
    146,
    38,
    147,
    38,
    147,
    144,
    148,
    105,
    105,
    164,
    233,
    234,
    235,
    36,
    36,
    36,
    36,
    36,
    47,
    36,
    61,
    162,
    162,
    163,
    163,
    36,
    36,
    36,
    36
  ]);
  var Palette1_MTiles = new Uint8Array([
    162,
    162,
    163,
    163,
    153,
    36,
    153,
    36,
    36,
    162,
    62,
    63,
    91,
    92,
    36,
    163,
    36,
    36,
    36,
    36,
    157,
    71,
    158,
    71,
    71,
    71,
    39,
    39,
    71,
    71,
    71,
    71,
    39,
    39,
    71,
    71,
    169,
    71,
    170,
    71,
    155,
    39,
    156,
    39,
    39,
    39,
    39,
    39,
    82,
    82,
    82,
    82,
    128,
    160,
    129,
    161,
    190,
    190,
    191,
    191,
    117,
    186,
    118,
    187,
    186,
    186,
    187,
    187,
    69,
    71,
    69,
    71,
    71,
    71,
    71,
    71,
    69,
    71,
    69,
    71,
    180,
    182,
    181,
    183,
    69,
    71,
    69,
    71,
    69,
    71,
    69,
    71,
    69,
    71,
    69,
    71,
    69,
    71,
    69,
    71,
    69,
    71,
    69,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    71,
    36,
    36,
    36,
    36,
    36,
    36,
    36,
    36,
    171,
    172,
    173,
    174,
    93,
    94,
    93,
    94,
    193,
    36,
    193,
    36,
    198,
    200,
    199,
    201,
    202,
    204,
    203,
    205,
    42,
    42,
    64,
    64,
    36,
    36,
    36,
    36,
    36,
    71,
    36,
    71,
    130,
    131,
    132,
    133,
    36,
    71,
    36,
    71,
    134,
    138,
    135,
    139,
    142,
    145,
    143,
    146,
    36,
    47,
    36,
    61
  ]);
  var Palette2_MTiles = new Uint8Array([
    36,
    36,
    36,
    53,
    54,
    37,
    55,
    37,
    36,
    56,
    36,
    36,
    36,
    36,
    57,
    36,
    58,
    36,
    59,
    36,
    60,
    36,
    36,
    36,
    65,
    38,
    65,
    38,
    38,
    38,
    38,
    38,
    176,
    177,
    178,
    179,
    119,
    121,
    119,
    121
  ]);
  var Palette3_MTiles = new Uint8Array([
    83,
    85,
    84,
    86,
    83,
    85,
    84,
    86,
    165,
    167,
    166,
    168,
    194,
    196,
    195,
    197,
    87,
    89,
    88,
    90,
    123,
    125,
    124,
    126
  ]);

  // src/rendering/metatiles.ts
  var PALETTE_TABLES = [Palette0_MTiles, Palette1_MTiles, Palette2_MTiles, Palette3_MTiles];
  function resolveMetatileByte(byte) {
    const paletteIndex = (byte & 192) >> 6;
    const id = byte & 63;
    const table = PALETTE_TABLES[paletteIndex];
    const off = id * 4;
    const tiles = [
      BG_TILE_BANK_OFFSET + (table[off] ?? 0),
      BG_TILE_BANK_OFFSET + (table[off + 1] ?? 0),
      BG_TILE_BANK_OFFSET + (table[off + 2] ?? 0),
      BG_TILE_BANK_OFFSET + (table[off + 3] ?? 0)
    ];
    return { tiles, paletteIndex };
  }
  var BlockBuffLowBounds = [16, 81, 136, 192];
  function isSolidMetatileByte(byte) {
    if (byte === 36 || byte === 37 || byte === 38) return false;
    const paletteGroup = (byte & 192) >> 6;
    return byte >= BlockBuffLowBounds[paletteGroup];
  }

  // src/constants/scenery.ts
  var BSceneDataOffsets = new Uint8Array([0, 48, 96]);
  var BackSceneryData = new Uint8Array([
    // clouds
    147,
    0,
    0,
    17,
    18,
    18,
    19,
    0,
    0,
    81,
    82,
    83,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    2,
    2,
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    145,
    146,
    147,
    0,
    0,
    0,
    0,
    81,
    82,
    83,
    65,
    66,
    67,
    0,
    0,
    0,
    0,
    0,
    145,
    146,
    // mountains and bushes
    151,
    135,
    136,
    137,
    153,
    0,
    0,
    0,
    17,
    18,
    19,
    164,
    165,
    165,
    165,
    166,
    151,
    152,
    153,
    1,
    2,
    3,
    0,
    164,
    165,
    166,
    0,
    17,
    18,
    18,
    18,
    19,
    0,
    0,
    0,
    0,
    1,
    2,
    2,
    3,
    0,
    164,
    165,
    165,
    166,
    0,
    0,
    0,
    // trees and fences
    17,
    18,
    18,
    19,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    156,
    0,
    139,
    170,
    170,
    170,
    170,
    17,
    18,
    19,
    139,
    0,
    156,
    156,
    0,
    0,
    1,
    2,
    3,
    17,
    18,
    18,
    19,
    0,
    0,
    0,
    0,
    170,
    170,
    156,
    170,
    0,
    139,
    0,
    1,
    2,
    3
  ]);
  var BackSceneryMetatiles = new Uint8Array([
    128,
    131,
    0,
    // cloud left
    129,
    132,
    0,
    // cloud middle
    130,
    133,
    0,
    // cloud right
    2,
    0,
    0,
    // bush left
    3,
    0,
    0,
    // bush middle
    4,
    0,
    0,
    // bush right
    0,
    5,
    6,
    // mountain left
    7,
    6,
    10,
    // mountain middle
    0,
    8,
    9,
    // mountain right
    77,
    0,
    0,
    // fence
    13,
    15,
    78,
    // tall tree
    14,
    78,
    78
    // short tree
  ]);
  var FSceneDataOffsets = new Uint8Array([0, 13, 26]);
  var ForeSceneryData = new Uint8Array([
    // in water
    134,
    135,
    135,
    135,
    135,
    135,
    135,
    135,
    135,
    135,
    135,
    105,
    105,
    // wall
    0,
    0,
    0,
    0,
    0,
    69,
    71,
    71,
    71,
    71,
    71,
    0,
    0,
    // over water
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    134,
    135
  ]);

  // src/constants/terrain.ts
  var TerrainMetatiles = new Uint8Array([
    105,
    84,
    82,
    98
  ]);
  var TerrainRenderBits = new Uint8Array([
    0,
    0,
    0,
    24,
    1,
    24,
    7,
    24,
    15,
    24,
    255,
    24,
    1,
    31,
    7,
    31,
    15,
    31,
    129,
    31,
    1,
    0,
    143,
    31,
    241,
    31,
    249,
    24,
    241,
    24,
    255,
    31
  ]);

  // src/rendering/areaParser.ts
  var Bitmasks = [1, 2, 4, 8, 16, 32, 64, 128];
  var AreaType = {
    Water: 0,
    Ground: 1,
    Underground: 2,
    Castle: 3
  };
  function decodeAreaHeader(byte0, byte1) {
    const rawFS = byte0 & 7;
    const foregroundScenery = rawFS >= 4 ? 0 : rawFS;
    const backgroundColorCtrl = rawFS >= 4 ? rawFS : 0;
    const playerEntranceCtrl = byte0 >> 3 & 7;
    const gameTimerSetting = byte0 >> 6 & 3;
    const terrainControl = byte1 & 15;
    const backgroundScenery = byte1 >> 4 & 3;
    const rawStyle = byte1 >> 6 & 3;
    const cloudTypeOverride = rawStyle === 3 ? 1 : 0;
    const areaStyle = rawStyle === 3 ? 0 : (rawStyle << 1 | rawStyle >> 1) & 3;
    return {
      foregroundScenery,
      backgroundColorCtrl,
      playerEntranceCtrl,
      gameTimerSetting,
      terrainControl,
      backgroundScenery,
      areaStyle,
      cloudTypeOverride
    };
  }
  var AreaParserState = class {
    constructor(areaData, header2, areaType, worldNumber) {
      this.areaDataOffset = 0;
      this.currentColumnPos = 0;
      this.currentPageLoc = 0;
      this.areaObjectPageSel = 0;
      this.areaObjectPageLoc = 0;
      this.behindAreaParserFlag = 0;
      this.objectOffset = 2;
      this.areaObjectLength = new Int16Array(3).fill(-1);
      this.areaObjOffsetBuffer = new Int32Array(3);
      this.loopCommand = 0;
      this.metatileBuffer = new Uint8Array(13);
      this.areaData = areaData;
      this.areaType = areaType;
      this.worldNumber = worldNumber;
      this.terrainControl = header2.terrainControl;
      this.backgroundScenery = header2.backgroundScenery;
      this.foregroundScenery = header2.foregroundScenery;
      this.cloudTypeOverride = header2.cloudTypeOverride;
    }
    /** RenderUnderPart: writes `tile` from `startRow` downward for `height` extra rows,
     * honoring the original's "wait one row" priority rules for certain existing tiles. */
    renderUnderPart(startRow, height, tile) {
      let x = startRow;
      let h = height;
      for (; ; ) {
        const cur = this.metatileBuffer[x];
        let draw = true;
        if (cur !== 0) {
          if (cur === 23 || cur === 26) draw = false;
          else if (cur === 192) draw = true;
          else if (cur >= 192) draw = false;
          else if (cur === 84) draw = tile !== 80;
        }
        if (draw) this.metatileBuffer[x] = tile;
        x++;
        if (x >= 13) break;
        h--;
        if (h < 0) break;
      }
    }
    /** GetLrgObjAttrib: reads the object's own 2 bytes (via the offset buffer) for row + length/height. */
    getLrgObjAttrib(x) {
      const y = this.areaObjOffsetBuffer[x];
      const row = this.areaData[y] & 15;
      const len = this.areaData[y + 1] & 15;
      return { row, len };
    }
    /** ChkLrgObjFixedLength: initializes AreaObjectLength[x] to `defaultLen` on first visit. */
    chkLrgObjFixedLength(x, defaultLen) {
      if (this.areaObjectLength[x] >= 0) {
        return { len: this.areaObjectLength[x], justStarting: false };
      }
      this.areaObjectLength[x] = defaultLen;
      return { len: defaultLen, justStarting: true };
    }
    /** ChkLrgObjLength: like ChkLrgObjFixedLength, but the default length comes from the object's own bytes. */
    chkLrgObjLength(x) {
      const { row, len } = this.getLrgObjAttrib(x);
      const result = this.chkLrgObjFixedLength(x, len);
      return { row, len: result.len, justStarting: result.justStarting };
    }
    getAreaObjXPosition() {
      return this.currentColumnPos * 16;
    }
  };
  function verticalPipe(s, x) {
    s.chkLrgObjFixedLength(x, 1);
    const { len } = s.getLrgObjAttrib(x);
    const height = len & 7;
    const topRow = Math.max(0, 12 - height);
    s.renderUnderPart(topRow, 12 - topRow, 16);
    s.metatileBuffer[topRow] = 17;
  }
  var SolidBlockMetatiles = [105, 97, 97, 98];
  var BrickMetatiles = [34, 81, 82, 82, 136];
  function rowOfBricks(s, x) {
    const areaTypeIdx = s.cloudTypeOverride ? 4 : s.areaType;
    const tile = BrickMetatiles[areaTypeIdx];
    const { row } = s.chkLrgObjLength(x);
    s.renderUnderPart(row, 0, tile);
  }
  function rowOfSolidBlocks(s, x) {
    const tile = SolidBlockMetatiles[s.areaType];
    const { row } = s.chkLrgObjLength(x);
    s.renderUnderPart(row, 0, tile);
  }
  var CoinMetatileData = [195, 194, 194, 194];
  function rowOfCoins(s, x) {
    const tile = CoinMetatileData[s.areaType];
    const { row } = s.chkLrgObjLength(x);
    s.renderUnderPart(row, 0, tile);
  }
  function columnOfBricks(s, x) {
    const tile = BrickMetatiles[s.areaType];
    const { row, len } = s.getLrgObjAttrib(x);
    s.renderUnderPart(row, len, tile);
  }
  function columnOfSolidBlocks(s, x) {
    const tile = SolidBlockMetatiles[s.areaType];
    const { row, len } = s.getLrgObjAttrib(x);
    s.renderUnderPart(row, len, tile);
  }
  var HoleMetatiles = [135, 0, 0, 0];
  function holeEmpty(s, x) {
    s.chkLrgObjLength(x);
    const tile = HoleMetatiles[s.areaType];
    s.renderUnderPart(8, 15, tile);
  }
  var PulleyRopeMetatiles = [66, 65, 67];
  function pulleyRopeObject(s, x) {
    const { len, justStarting } = s.chkLrgObjLength(x);
    let idx = 0;
    if (!justStarting) {
      idx = len > 0 ? 1 : 2;
    }
    s.metatileBuffer[0] = PulleyRopeMetatiles[idx];
  }
  function bridgeAt(row) {
    return (s, x) => {
      const { row: r } = s.chkLrgObjLength(x);
      void r;
      s.metatileBuffer[row] = 11;
      s.renderUnderPart(row + 1, 0, 99);
    };
  }
  function holeWater(s, x) {
    s.chkLrgObjLength(x);
    s.metatileBuffer[10] = 134;
    s.renderUnderPart(11, 1, 135);
  }
  function questionBlockRowHigh(s, x) {
    const { row } = s.chkLrgObjLength(x);
    void row;
    s.metatileBuffer[3] = 192;
  }
  function questionBlockRowLow(s, x) {
    s.chkLrgObjLength(x);
    s.metatileBuffer[7] = 192;
  }
  function endlessRope(s) {
    s.renderUnderPart(0, 15, 64);
  }
  function balancePlatRope(s, x) {
    s.renderUnderPart(1, 15, 68);
    s.getLrgObjAttrib(x);
    s.renderUnderPart(1, 0, 64);
  }
  var CastleMetatiles = [
    0,
    69,
    69,
    69,
    0,
    0,
    72,
    71,
    70,
    0,
    69,
    73,
    73,
    73,
    69,
    71,
    71,
    74,
    71,
    71,
    71,
    71,
    75,
    71,
    71,
    73,
    73,
    73,
    73,
    73,
    71,
    74,
    71,
    74,
    71,
    71,
    75,
    71,
    75,
    71,
    71,
    71,
    71,
    71,
    71,
    74,
    71,
    74,
    71,
    74,
    75,
    71,
    75,
    71,
    75
  ];
  function castleObject(s, x) {
    const { row } = s.getLrgObjAttrib(x);
    const { len } = s.chkLrgObjFixedLength(x, 4);
    let rowIdx = row;
    let dataIdx = len;
    let remaining = 11;
    for (; ; ) {
      s.metatileBuffer[rowIdx] = CastleMetatiles[dataIdx] ?? 0;
      rowIdx++;
      if (remaining === 0) break;
      dataIdx += 5;
      remaining--;
      if (rowIdx >= 11) break;
    }
  }
  var StaircaseHeightData = [7, 7, 6, 5, 4, 3, 2, 1, 0];
  var StaircaseRowData = [3, 3, 4, 5, 6, 7, 8, 9, 10];
  var staircaseControl = 0;
  function staircaseObject(s, x) {
    const { justStarting } = s.chkLrgObjLength(x);
    if (justStarting) staircaseControl = 9;
    staircaseControl--;
    const idx = staircaseControl;
    const row = StaircaseRowData[idx];
    const height = StaircaseHeightData[idx];
    s.renderUnderPart(row, height, 97);
  }
  function jumpspring(s, x) {
    const { row } = s.getLrgObjAttrib(x);
    s.metatileBuffer[row] = 103;
    s.metatileBuffer[row + 1] = 104;
  }
  function getAreaObjectId(id) {
    return id;
  }
  var BrickQBlockMetatiles = [193, 192, 95, 96, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94];
  function questionBlock(s, x, id) {
    const y = getAreaObjectId(id);
    const tile = BrickQBlockMetatiles[y];
    const { row } = s.getLrgObjAttrib(x);
    s.renderUnderPart(row, 0, tile);
  }
  function hidden1UpBlock(s, x, id) {
    void s;
    void x;
    void id;
  }
  function brickWithItem(s, x, id) {
    const adder = s.areaType === AreaType.Ground ? 0 : 5;
    const y = adder + id;
    const tile = BrickQBlockMetatiles[y];
    const { row } = s.getLrgObjAttrib(x);
    s.renderUnderPart(row, 0, tile);
  }
  function brickWithCoins(s, x, id) {
    brickWithItem(s, x, id);
  }
  function waterPipe(s, x) {
    const { row } = s.getLrgObjAttrib(x);
    s.metatileBuffer[row] = 107;
    s.metatileBuffer[row + 1] = 108;
  }
  function emptyBlock(s, x) {
    const { row } = s.getLrgObjAttrib(x);
    s.renderUnderPart(row, 0, 196);
  }
  function introPipe(s, x) {
    s.chkLrgObjFixedLength(x, 3);
    renderSidewaysPipe(s, x, 10);
  }
  function exitPipe(s, x) {
    s.chkLrgObjFixedLength(x, 3);
    const { row } = s.getLrgObjAttrib(x);
    renderSidewaysPipe(s, x, row);
  }
  var SidePipeShaftData = [21, 20, 0, 0];
  var SidePipeTopPart = [21, 30, 29, 28];
  var SidePipeBottomPart = [21, 33, 32, 31];
  function renderSidewaysPipe(s, x, heightNibble) {
    const vLen = heightNibble - 2;
    const remaining = s.areaObjectLength[x];
    const shaftIdx = vLen;
    const shaftTile = SidePipeShaftData[shaftIdx] ?? 0;
    let baseRow = vLen + 1;
    if (shaftTile !== 0) {
      s.renderUnderPart(0, vLen, shaftTile);
    }
    const sideIdx = remaining;
    s.metatileBuffer[baseRow] = SidePipeTopPart[sideIdx] ?? 0;
    s.metatileBuffer[baseRow + 1] = SidePipeBottomPart[sideIdx] ?? 0;
  }
  function flagBallsResidual(s, x) {
    const { row } = s.getLrgObjAttrib(x);
    s.renderUnderPart(2, row, 109);
  }
  function flagpoleObject(s) {
    s.metatileBuffer[0] = 36;
    s.renderUnderPart(1, 8, 37);
    s.metatileBuffer[10] = 97;
  }
  function axeObj(s, x, id) {
    chainObj(s, x, id);
  }
  var C_ObjectRow = [6, 7, 8];
  var C_ObjectMetatile = [197, 12, 137];
  function chainObj(s, x, id) {
    const idx = id - 2;
    const row = C_ObjectRow[idx];
    const tile = C_ObjectMetatile[idx];
    if (row === void 0) return;
    s.renderUnderPart(row, 0, tile);
  }
  function castleBridgeObj(s, x, id) {
    s.chkLrgObjFixedLength(x, 12);
    chainObj(s, x, id);
  }
  function scrollLockObjectWarp() {
  }
  function scrollLockObject() {
  }
  function areaFrenzy() {
  }
  function loopCmdE() {
  }
  function alterAreaAttributes(s, x) {
    const y = s.areaObjOffsetBuffer[x] + 1;
    const b = s.areaData[y];
    if ((b & 64) === 0) {
      s.terrainControl = b & 15;
      s.backgroundScenery = (b & 48) >> 4;
    } else {
      const v = b & 7;
      if (v >= 4) {
      } else {
        s.foregroundScenery = v;
      }
    }
  }
  function areaStyleObject() {
  }
  var HANDLERS = [
    // Large objects, rows 0-11 (adder 0)
    verticalPipe,
    areaStyleObject,
    rowOfBricks,
    rowOfSolidBlocks,
    rowOfCoins,
    columnOfBricks,
    columnOfSolidBlocks,
    verticalPipe,
    // Row 12 special objects (adder 8)
    holeEmpty,
    pulleyRopeObject,
    bridgeAt(6),
    bridgeAt(7),
    bridgeAt(9),
    holeWater,
    questionBlockRowHigh,
    questionBlockRowLow,
    // Row 15 special objects (adder 16)
    endlessRope,
    balancePlatRope,
    castleObject,
    staircaseObject,
    exitPipe,
    flagBallsResidual,
    // Small objects, rows 0-11 (adder 22)
    questionBlock,
    questionBlock,
    questionBlock,
    hidden1UpBlock,
    brickWithItem,
    brickWithItem,
    brickWithItem,
    brickWithCoins,
    brickWithItem,
    waterPipe,
    emptyBlock,
    jumpspring,
    // Row 13 objects with d6 set (adder 34)
    introPipe,
    flagpoleObject,
    axeObj,
    chainObj,
    castleBridgeObj,
    scrollLockObjectWarp,
    scrollLockObject,
    scrollLockObject,
    areaFrenzy,
    areaFrenzy,
    areaFrenzy,
    loopCmdE,
    // Row 14 handler (fixed id 0x2e = 46)
    alterAreaAttributes
  ];
  function decodeAreaData(s, x) {
    const y = s.areaObjectLength[x] >= 0 ? s.areaObjOffsetBuffer[x] : s.areaDataOffset;
    const b0 = s.areaData[y];
    if (b0 === 253) return;
    const rowNibble = b0 & 15;
    let adder;
    let id;
    if (rowNibble === 14) {
      runObject(s, x, 46, 46);
      return;
    }
    if (rowNibble === 13) {
      const b1 = s.areaData[y + 1];
      if ((b1 & 64) === 0) return;
      if ((b1 & 127) === 75) s.loopCommand++;
      id = b1 & 63;
      adder = 34;
      runObject(s, x, adder + id, id);
      return;
    }
    if (rowNibble === 15) {
      adder = 16;
      const b1 = s.areaData[y + 1];
      id = (b1 & 112) >> 4;
    } else if (rowNibble === 12) {
      adder = 8;
      const b1 = s.areaData[y + 1];
      id = (b1 & 112) >> 4;
    } else {
      const b1 = s.areaData[y + 1];
      if ((b1 & 112) !== 0) {
        let val = b1 & 112;
        if (val === 112 && (b1 & 8) !== 0) val = 0;
        adder = 0;
        id = val >> 4;
      } else {
        adder = 22;
        id = b1 & 15;
      }
    }
    runObject(s, x, adder + id, id);
  }
  function runObject(s, x, dispatchIndex, id) {
    if (s.areaObjectLength[x] >= 0) {
      HANDLERS[dispatchIndex]?.(s, x, id);
      return;
    }
    if (s.areaObjectPageLoc !== s.currentPageLoc) {
      return;
    }
    const y = s.areaDataOffset;
    const objColumn = (s.areaData[y] & 240) >> 4;
    if (objColumn !== s.currentColumnPos) return;
    s.areaObjOffsetBuffer[x] = s.areaDataOffset;
    incAreaObjOffset(s);
    HANDLERS[dispatchIndex]?.(s, x, id);
  }
  function incAreaObjOffset(s) {
    s.areaDataOffset += 2;
    s.areaObjectPageSel = 0;
  }
  function processAreaData(s) {
    let guard = 0;
    do {
      s.behindAreaParserFlag = 0;
      for (let x = 2; x >= 0; x--) {
        s.objectOffset = x;
        const b0 = s.areaData[s.areaDataOffset];
        if (b0 !== 253 && s.areaObjectLength[x] < 0) {
          const b1 = s.areaData[s.areaDataOffset + 1];
          if ((b1 & 128) !== 0 && s.areaObjectPageSel === 0) {
            s.areaObjectPageSel = 1;
            s.areaObjectPageLoc++;
          }
          const rowNibble = b0 & 15;
          if (rowNibble === 13) {
            if ((b1 & 64) === 0 && s.areaObjectPageSel === 0) {
              s.areaObjectPageLoc = b1 & 31;
              s.areaObjectPageSel = 1;
              incAreaObjOffset(s);
              advanceLength(s, x);
              continue;
            }
          }
          if (s.areaObjectPageLoc < s.currentPageLoc) {
            s.behindAreaParserFlag = 1;
          } else {
            decodeAreaData(s, x);
          }
        } else {
          decodeAreaData(s, x);
        }
        advanceLength(s, x);
      }
      guard++;
    } while (s.behindAreaParserFlag !== 0 && guard < 1e3);
  }
  function advanceLength(s, x) {
    if (s.areaObjectLength[x] < 0) return;
    s.areaObjectLength[x]--;
  }
  function renderSceneryTerrain(s) {
    s.metatileBuffer.fill(0);
    if (s.backgroundScenery !== 0) {
      const pageOffset = s.currentPageLoc % 3;
      const idx = (pageOffset << 4) + BSceneDataOffsets[s.backgroundScenery - 1] + s.currentColumnPos;
      const val = BackSceneryData[idx];
      if (val !== 0) {
        const lowNibble = (val & 15) - 1;
        let metatileOffset = lowNibble * 3;
        let row = (val & 240) >> 4;
        let counter = 3;
        for (; ; ) {
          s.metatileBuffer[row] = BackSceneryMetatiles[metatileOffset];
          metatileOffset++;
          row++;
          if (row === 11) break;
          counter--;
          if (counter === 0) break;
        }
      }
    }
    if (s.foregroundScenery !== 0) {
      let y2 = FSceneDataOffsets[s.foregroundScenery - 1];
      for (let col2 = 0; col2 < 13; col2++) {
        const val = ForeSceneryData[y2];
        if (val !== 0) s.metatileBuffer[col2] = val;
        y2++;
      }
    }
    let terrainTile;
    if (s.areaType === AreaType.Water && s.worldNumber === 7) {
      terrainTile = 98;
    } else {
      terrainTile = TerrainMetatiles[s.areaType];
      if (s.cloudTypeOverride) terrainTile = 136;
    }
    let col = 0;
    let y = s.terrainControl * 2;
    outer: for (; ; ) {
      let bits = TerrainRenderBits[y];
      y++;
      if (s.cloudTypeOverride && col !== 0) bits &= 8;
      for (let bit = 0; bit < 8; bit++) {
        if (bits & Bitmasks[bit]) s.metatileBuffer[col] = terrainTile;
        col++;
        if (col === 13) break outer;
        if (s.areaType === AreaType.Underground && col === 11) terrainTile = 84;
      }
    }
  }
  function parseArea(objectData2, header2, areaType, worldNumber, columnCount) {
    const s = new AreaParserState(objectData2, header2, areaType, worldNumber);
    const columns = [];
    for (let i = 0; i < columnCount; i++) {
      renderSceneryTerrain(s);
      processAreaData(s);
      columns.push(s.metatileBuffer.slice());
      s.currentColumnPos++;
      if ((s.currentColumnPos & 15) === 0) {
        s.currentPageLoc++;
      }
      s.currentColumnPos &= 15;
    }
    return { columns };
  }

  // src/rendering/statusBar.ts
  var SPACE_TILE = 36;
  var DASH_TILE = 40;
  var COIN_X_TILE = 46;
  var COIN_ICON_TILE = 41;
  var STATUS_BAR_PALETTE = 2;
  function charTile(ch) {
    if (ch === " ") return SPACE_TILE;
    if (ch >= "0" && ch <= "9") return ch.charCodeAt(0) - "0".charCodeAt(0);
    if (ch >= "A" && ch <= "Z") return 10 + (ch.charCodeAt(0) - "A".charCodeAt(0));
    return SPACE_TILE;
  }
  function offsetToTileXY(offset, colOffset) {
    return { tileX: (offset & 31) + colOffset, tileY: offset >> 5 };
  }
  function writeText(nametable2, offset, text, colOffset) {
    const { tileX, tileY } = offsetToTileXY(offset, colOffset);
    for (let i = 0; i < text.length; i++) {
      nametable2.setTile(tileX + i, tileY, BG_TILE_BANK_OFFSET + charTile(text[i]));
    }
  }
  function writeTile(nametable2, offset, tile, colOffset) {
    const { tileX, tileY } = offsetToTileXY(offset, colOffset);
    nametable2.setTile(tileX, tileY, BG_TILE_BANK_OFFSET + tile);
  }
  function writeDigits(nametable2, offset, value, digitCount, colOffset) {
    const { tileX, tileY } = offsetToTileXY(offset, colOffset);
    const str = value.toString().padStart(digitCount, "0").slice(-digitCount);
    for (let i = 0; i < digitCount; i++) {
      nametable2.setTile(tileX + i, tileY, BG_TILE_BANK_OFFSET + charTile(str[i]));
    }
  }
  function renderStatusBar(nametable2, values, colOffset = 0) {
    for (let tileY = 0; tileY < 4; tileY++) {
      for (let tileX = 0; tileX < 32; tileX++) {
        nametable2.setPalette(tileX + colOffset, tileY, STATUS_BAR_PALETTE);
      }
    }
    writeText(nametable2, 67, "MARIO", colOffset);
    writeText(nametable2, 82, "WORLD  TIME", colOffset);
    writeDigits(nametable2, 98, values.score, 6, colOffset);
    writeTile(nametable2, 104, 0, colOffset);
    writeTile(nametable2, 107, COIN_X_TILE, colOffset);
    writeTile(nametable2, 108, COIN_ICON_TILE, colOffset);
    writeDigits(nametable2, 109, values.coins, 2, colOffset);
    {
      const { tileX, tileY } = offsetToTileXY(108, colOffset);
      nametable2.setPalette(tileX, tileY, 0);
    }
    writeDigits(nametable2, 115, values.worldNumber + 1, 1, colOffset);
    writeTile(nametable2, 116, DASH_TILE, colOffset);
    writeDigits(nametable2, 117, values.levelNumber + 1, 1, colOffset);
    writeDigits(nametable2, 122, values.time, 3, colOffset);
  }

  // src/rendering/sprite.ts
  var MarioPoses = {
    standing: [58, 55, 79, 79],
    walk1: [50, 51, 52, 53],
    walk2: [54, 55, 56, 57],
    walk3: [58, 55, 59, 60],
    skid: [61, 62, 63, 64],
    jump: [50, 65, 66, 67]
  };
  var GoombaPose = [112, 113, 114, 115];
  var MushroomPose = [118, 119, 120, 121];
  var BigMarioPoses = {
    standing: [0, 1, 76, 77, 74, 74, 75, 75],
    walk1: [0, 1, 2, 3, 4, 5, 6, 7],
    walk2: [8, 9, 10, 11, 12, 13, 14, 15],
    walk3: [16, 17, 18, 19, 20, 21, 22, 23],
    skid: [24, 25, 26, 27, 28, 29, 30, 31],
    jump: [32, 33, 34, 35, 36, 37, 38, 39]
  };
  function drawTile(ctx2, tileIndex, screenX, screenY, palette, flipH) {
    const pixels = decodeTile(tileIndex);
    for (let py = 0; py < 8; py++) {
      for (let px = 0; px < 8; px++) {
        const srcPx = flipH ? 7 - px : px;
        const colorIndex = pixels[py * 8 + srcPx];
        if (colorIndex === 0) continue;
        const [r, g, b] = paletteColorToRGB(palette[colorIndex]);
        ctx2.fillStyle = `rgb(${r},${g},${b})`;
        ctx2.fillRect(screenX + px, screenY + py, 1, 1);
      }
    }
  }
  function renderMarioSprite(ctx2, x, y, palettes2, pose, flipH = false, paletteIndex = 0) {
    const palette = palettes2.sprite[paletteIndex];
    const [tl, tr, bl, br] = pose;
    const topLeftTile = flipH ? tr : tl;
    const topRightTile = flipH ? tl : tr;
    const botLeftTile = flipH ? br : bl;
    const botRightTile = flipH ? bl : br;
    drawTile(ctx2, topLeftTile, x, y, palette, flipH);
    drawTile(ctx2, topRightTile, x + 8, y, palette, flipH);
    drawTile(ctx2, botLeftTile, x, y + 8, palette, flipH);
    drawTile(ctx2, botRightTile, x + 8, y + 8, palette, flipH);
  }
  function renderEnemySprite(ctx2, x, y, palettes2, pose, paletteIndex) {
    renderMarioSprite(ctx2, x, y, palettes2, pose, false, paletteIndex);
  }
  function renderBigMarioSprite(ctx2, x, y, palettes2, pose, flipH = false, paletteIndex = 0) {
    const palette = palettes2.sprite[paletteIndex];
    const [r1l, r1r, r2l, r2r, r3l, r3r, r4l, r4r] = pose;
    const rows = [
      [r1l, r1r],
      [r2l, r2r],
      [r3l, r3r],
      [r4l, r4r]
    ];
    rows.forEach(([left, right], rowIndex) => {
      const rowY = y + rowIndex * 8;
      const leftTile = flipH ? right : left;
      const rightTile = flipH ? left : right;
      drawTile(ctx2, leftTile, x, rowY, palette, flipH);
      drawTile(ctx2, rightTile, x + 8, rowY, palette, flipH);
    });
  }

  // src/constants/physics.ts
  var JumpMForceData = new Uint8Array([
    32,
    32,
    30,
    40,
    40,
    13,
    4
  ]);
  var FallMForceData = new Uint8Array([
    112,
    112,
    96,
    144,
    144,
    10,
    9
  ]);
  var PlayerYSpdData = new Uint8Array([
    252,
    252,
    252,
    251,
    251,
    254,
    255
  ]);
  var InitMForceData = new Uint8Array([
    0,
    0,
    0,
    0,
    0,
    128,
    0
  ]);
  var MaxLeftXSpdData = new Uint8Array([
    216,
    232,
    240
  ]);
  var MaxRightXSpdData = new Uint8Array([
    40,
    24,
    16,
    12
  ]);
  var FrictionData = new Uint8Array([
    228,
    152,
    208
  ]);
  var Climb_Y_SpeedData = new Uint8Array([
    0,
    255,
    1
  ]);
  var Climb_Y_MForceData = new Uint8Array([
    0,
    32,
    255
  ]);

  // src/constants/gameConstants.ts
  var WarmBootOffset = 2006 & 255;
  var ColdBootOffset = 2046 & 255;
  var A_Button = 128;
  var B_Button = 64;
  var Up_Dir = 8;
  var Down_Dir = 4;
  var Left_Dir = 2;
  var Right_Dir = 1;

  // src/rendering/collision.ts
  var LevelCollision = class _LevelCollision {
    constructor(columns, metatileRowOffset) {
      this.columns = columns;
      this.metatileRowOffset = metatileRowOffset;
    }
    /** Raw metatile byte at (metatile column, metatile row), 0 (non-solid) if out of the parsed vertical range. */
    metatileByteAt(col, metatileRow) {
      if (col < 0) return 84;
      if (col >= this.columns.length) return 84;
      const bufferRow = metatileRow - this.metatileRowOffset;
      if (bufferRow < 0 || bufferRow >= 13) return 0;
      return this.columns[col][bufferRow];
    }
    /** True if the metatile containing the given world pixel coordinates is solid. */
    isSolidAt(worldX, worldY) {
      const col = Math.floor(worldX / 16);
      const metatileRow = Math.floor(worldY / 16);
      return isSolidMetatileByte(this.metatileByteAt(col, metatileRow));
    }
    /** Top pixel Y of the metatile row containing worldY. */
    static metatileTopY(worldY) {
      return Math.floor(worldY / 16) * 16;
    }
    /** Bottom pixel Y (exclusive) of the metatile row containing worldY. */
    static metatileBottomY(worldY) {
      return _LevelCollision.metatileTopY(worldY) + 16;
    }
  };

  // src/player.ts
  function u8(n) {
    return n & 255;
  }
  function s8(n) {
    const b = n & 255;
    return b >= 128 ? b - 256 : b;
  }
  var GROUND_Y = 192;
  var PlayerState = {
    Ground: 0,
    Jumping: 1,
    Falling: 2
  };
  var PlayerPhysics = class {
    constructor() {
      this.xPosition = 40;
      // PlayerStarting_X_Pos[0] = 0x28 (see memory/RESEARCH.md); wraps 0-255, see pageLoc
      this.pageLoc = 0;
      // Player_PageLoc: which 256px page xPosition wraps within (see moveHorizontally)
      this.xSpeed = 0;
      // Player_X_Speed (signed byte: high nibble whole px, low nibble subpixel)
      this.xMoveForce = 0;
      // Player_X_MoveForce (fractional accumulator)
      this.xSpeedAbsolute = 0;
      this.facingDir = Right_Dir;
      this.movingDir = Right_Dir;
      // World-space horizontal movement bounds, in the same flattened `pageLoc*256 +
      // xPosition` coordinate space as `worldX()` (see its doc comment) — NOT raw
      // `xPosition` byte values. The caller (index.ts) sets `maxX` to the full
      // scrollable world width once level content beyond one screen exists.
      this.minX = 0;
      this.maxX = 240;
      // 256 - 16 (sprite width), i.e. a single screen by default
      this.yPosition = GROUND_Y;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.verticalForce = FallMForceData[0];
      // current gravity/jump accel term in use; default matches an un-jumped fall
      this.fallForce = FallMForceData[0];
      // FallMForceData[tier], swapped in once descending
      this.state = PlayerState.Ground;
      this.previousAButton = 0;
      // Set to the world pixel coordinates of a solid tile bonked from below this
      // frame (see resolveVerticalCollision), or null otherwise. index.ts uses this
      // to react to question-block/brick bumps; cleared at the start of every step().
      this.ceilingBumpAt = null;
      // Player size (`PlayerSize` in the real game, inverted: 0=big, 1=small there,
      // but a plain string here reads clearer). Growing keeps the feet planted at
      // the same world position by shifting `yPosition` up by the height delta
      // (16px) rather than the real `PlayerChangeSizeFlag`/`GrowPlayerObjects`
      // flashing transition animation, which isn't ported (see grow()).
      this.size = "small";
      // Animation state (see docs/SMBDIS_ASM.txt's GetPlayerAnimSpeed/AnimationControl
      // for the real, more elaborate version; this is a simplified 3-frame walk
      // cycle timed by PlayerAnimTmrData's speed tiers — see sprite.ts).
      this.animTimer = 0;
      this.animFrame = 0;
    }
    // 0-2, cycles through the walk1/walk2/walk3 poses
    facingRight() {
      return this.facingDir === Right_Dir;
    }
    isRunning(input2) {
      return (input2.buttons & B_Button) !== 0;
    }
    /** Sprite/collision-box height in pixels for the current size (public - used by
     * playerEnemyCollision.ts's overlap check too, since it must also be size-aware). */
    spriteHeight() {
      return this.size === "big" ? 32 : 16;
    }
    /** Grows the player to big Mario (from a mushroom touch - see index.ts). No-op if already big. */
    grow() {
      if (this.size === "big") return;
      this.size = "big";
      this.yPosition -= 16;
    }
    /** Shrinks big Mario back to small (from an enemy touch - see playerEnemyCollision.ts). No-op if already small. */
    shrink() {
      if (this.size === "small") return;
      this.size = "small";
      this.yPosition += 16;
    }
    /** Small upward bounce after stomping an enemy (see index.ts's player/enemy collision check). */
    bounce() {
      this.state = PlayerState.Jumping;
      this.ySpeed = PlayerYSpdData[0];
      this.yMoveForce = InitMForceData[0];
      this.verticalForce = JumpMForceData[0];
      this.fallForce = FallMForceData[0];
    }
    /** Resets the player to a given world position with speeds cleared (placeholder for real death/respawn). */
    respawnAt(worldX, y) {
      this.setWorldX(worldX);
      this.yPosition = y;
      this.xSpeed = 0;
      this.xMoveForce = 0;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.state = PlayerState.Ground;
    }
    applyFriction(input2) {
      const leftRight = input2.buttons & (Left_Dir | Right_Dir);
      const running = this.isRunning(input2);
      const maxRight = running ? MaxRightXSpdData[0] : MaxRightXSpdData[1];
      const maxLeft = running ? MaxLeftXSpdData[0] : MaxLeftXSpdData[1];
      const skidding = leftRight !== 0 && this.facingDir !== this.movingDir;
      const frictionLow = FrictionData[0];
      const rate = skidding ? u8(frictionLow << 1) : frictionLow;
      const rateCarryHigh = skidding && frictionLow << 1 > 255 ? 255 : 0;
      const addBranch = () => {
        const mf = this.xMoveForce + rate;
        this.xMoveForce = u8(mf);
        const carry = mf > 255 ? 1 : 0;
        let xs = u8(this.xSpeed + rateCarryHigh + carry);
        if (s8(xs) >= s8(maxRight)) xs = maxRight;
        this.xSpeed = xs;
      };
      const subBranch = () => {
        const mf = this.xMoveForce - rate;
        const borrow = mf < 0 ? 1 : 0;
        this.xMoveForce = u8(mf);
        let xs = u8(this.xSpeed - rateCarryHigh - borrow);
        if (s8(xs) < s8(maxLeft)) xs = maxLeft;
        this.xSpeed = xs;
      };
      if (leftRight === 0) {
        if (this.xSpeed === 0) {
          this.xSpeedAbsolute = 0;
          return;
        }
        if (s8(this.xSpeed) >= 0) subBranch();
        else addBranch();
      } else if ((leftRight & Right_Dir) === 0) {
        subBranch();
      } else {
        addBranch();
      }
      this.xSpeedAbsolute = s8(this.xSpeed) >= 0 ? this.xSpeed : u8(-s8(this.xSpeed));
    }
    moveHorizontally() {
      const speed = this.xSpeed;
      const lowNibbleShifted = u8((speed & 15) << 4);
      let highNibble = speed >> 4 & 15;
      if (highNibble >= 8) highNibble |= 240;
      highNibble = u8(highNibble);
      const mf = this.xMoveForce + lowNibbleShifted;
      this.xMoveForce = u8(mf);
      const carry = mf > 255 ? 1 : 0;
      const posSum = this.xPosition + s8(highNibble) + carry;
      this.xPosition = u8(posSum);
      if (posSum >= 256) this.pageLoc = u8(this.pageLoc + 1);
      else if (posSum < 0) this.pageLoc = u8(this.pageLoc - 1);
    }
    beginJump() {
      const xAbs = this.xSpeedAbsolute;
      let tier = 0;
      if (xAbs >= 28) tier = 4;
      else if (xAbs >= 25) tier = 3;
      else if (xAbs >= 16) tier = 2;
      else if (xAbs >= 9) tier = 1;
      this.verticalForce = JumpMForceData[tier];
      this.fallForce = FallMForceData[tier];
      this.yMoveForce = InitMForceData[tier];
      this.ySpeed = PlayerYSpdData[tier];
      this.state = PlayerState.Jumping;
    }
    imposeGravity() {
      this.yPosition = u8(this.yPosition + s8(this.ySpeed));
      const mf = this.yMoveForce + this.verticalForce;
      this.yMoveForce = u8(mf);
      const carry = mf > 255 ? 1 : 0;
      let ySpeed = u8(this.ySpeed + carry);
      const maxSpeed = 4;
      if (s8(ySpeed) >= maxSpeed && this.yMoveForce >= 128) {
        ySpeed = maxSpeed;
        this.yMoveForce = 0;
      }
      this.ySpeed = ySpeed;
    }
    step(input2, world) {
      this.ceilingBumpAt = null;
      const leftRight = input2.buttons & (Left_Dir | Right_Dir);
      if (leftRight !== 0) {
        this.facingDir = (leftRight & Right_Dir) !== 0 ? Right_Dir : Left_Dir;
        this.movingDir = this.facingDir;
      }
      const aPressed = (input2.buttons & A_Button) !== 0;
      const aJustPressed = aPressed && this.previousAButton === 0;
      if (this.state === PlayerState.Ground) {
        if (aJustPressed) {
          this.beginJump();
        } else {
          this.applyFriction(input2);
          this.moveHorizontally();
        }
      } else {
        if (s8(this.ySpeed) >= 0 || !aPressed) {
          this.verticalForce = this.fallForce;
          this.state = PlayerState.Falling;
        }
        if (leftRight !== 0) this.applyFriction(input2);
        this.moveHorizontally();
        this.imposeGravity();
      }
      if (world) {
        this.resolveHorizontalCollision(world);
        this.resolveVerticalCollision(world);
      } else if (this.state !== PlayerState.Ground && s8(this.ySpeed) >= 0 && this.yPosition >= GROUND_Y) {
        this.yPosition = GROUND_Y;
        this.ySpeed = 0;
        this.yMoveForce = 0;
        this.state = PlayerState.Ground;
      }
      const worldX = this.worldX();
      if (worldX < this.minX) {
        this.setWorldX(this.minX);
        this.xSpeed = 0;
      } else if (worldX > this.maxX) {
        this.setWorldX(this.maxX);
        this.xSpeed = 0;
      }
      this.previousAButton = aPressed ? 1 : 0;
      this.updateAnimation();
    }
    /** Simplified port of GetPlayerAnimSpeed's speed-tiered walk-cycle timing (PlayerAnimTmrData = [2,4,7]). */
    updateAnimation() {
      if (this.state !== PlayerState.Ground || this.xSpeedAbsolute === 0) {
        this.animTimer = 0;
        this.animFrame = 0;
        return;
      }
      const timerSetting = this.xSpeedAbsolute >= 28 ? 2 : this.xSpeedAbsolute >= 14 ? 4 : 7;
      this.animTimer++;
      if (this.animTimer >= timerSetting) {
        this.animTimer = 0;
        this.animFrame = (this.animFrame + 1) % 3;
      }
    }
    isSkidding() {
      return this.state === PlayerState.Ground && this.xSpeedAbsolute > 0 && this.facingDir !== this.movingDir;
    }
    /** Selects the current sprite pose + horizontal-flip state for rendering (see sprite.ts). */
    getPose() {
      const flipH = this.facingDir === Left_Dir;
      const size = this.size;
      const poses = size === "big" ? BigMarioPoses : MarioPoses;
      if (this.state !== PlayerState.Ground) return { pose: poses.jump, flipH, size };
      if (this.isSkidding()) return { pose: poses.skid, flipH, size };
      if (this.xSpeedAbsolute === 0) return { pose: poses.standing, flipH, size };
      const walkPoses = [poses.walk1, poses.walk2, poses.walk3];
      return { pose: walkPoses[this.animFrame], flipH, size };
    }
    /** Flattened world-pixel X position (`pageLoc * 256 + xPosition`), for rendering/camera/bounds use. */
    worldX() {
      return this.pageLoc * 256 + this.xPosition;
    }
    setWorldX(worldX) {
      this.pageLoc = Math.floor(worldX / 256);
      this.xPosition = worldX - this.pageLoc * 256;
    }
    /**
     * Blocks horizontal movement into a solid metatile (pipes, bricks, blocks),
     * snapping to the tile edge and zeroing horizontal speed. Probes near the
     * top and bottom of the sprite (not the exact corners) on the leading
     * edge only. See collision.ts's doc comment for how this differs from the
     * real `PlayerBGCollision`.
     */
    resolveHorizontalCollision(world) {
      const topY = this.yPosition + 1;
      const botY = this.yPosition + this.spriteHeight() - 2;
      if (s8(this.xSpeed) > 0) {
        const rightX = this.worldX() + 15;
        if (world.isSolidAt(rightX, topY) || world.isSolidAt(rightX, botY)) {
          const tileLeftX = Math.floor(rightX / 16) * 16;
          this.setWorldX(tileLeftX - 16);
          this.xSpeed = 0;
          this.xMoveForce = 0;
        }
      } else if (s8(this.xSpeed) < 0) {
        const leftX = this.worldX();
        if (world.isSolidAt(leftX, topY) || world.isSolidAt(leftX, botY)) {
          const tileRightX = Math.floor(leftX / 16) * 16 + 16;
          this.setWorldX(tileRightX);
          this.xSpeed = 0;
          this.xMoveForce = 0;
        }
      }
    }
    /**
     * Handles landing on solid ground (including falling off a ledge while
     * `state === Ground` and no longer being supported) and bonking a ceiling
     * while ascending. Runs every frame (not just while airborne) so ledges are
     * detected. See collision.ts's doc comment for how this differs from the
     * real `PlayerBGCollision`.
     */
    resolveVerticalCollision(world) {
      const leftFootX = this.worldX() + 2;
      const rightFootX = this.worldX() + 13;
      const feetY = this.yPosition + this.spriteHeight();
      const supported = world.isSolidAt(leftFootX, feetY) || world.isSolidAt(rightFootX, feetY);
      if (this.state === PlayerState.Ground) {
        if (!supported) {
          this.state = PlayerState.Falling;
          this.verticalForce = this.fallForce;
        }
        return;
      }
      if (s8(this.ySpeed) >= 0) {
        if (supported) {
          this.yPosition = LevelCollision.metatileTopY(feetY) - this.spriteHeight();
          this.ySpeed = 0;
          this.yMoveForce = 0;
          this.state = PlayerState.Ground;
        }
      } else {
        const headY = this.yPosition - 1;
        if (world.isSolidAt(leftFootX, headY) || world.isSolidAt(rightFootX, headY)) {
          this.yPosition = LevelCollision.metatileBottomY(headY);
          this.ySpeed = 0;
          this.state = PlayerState.Falling;
          this.verticalForce = this.fallForce;
          const hitX = world.isSolidAt(leftFootX, headY) ? leftFootX : rightFootX;
          this.ceilingBumpAt = { worldX: hitX, worldY: headY };
        }
      }
    }
  };

  // src/input.ts
  var KEY_TO_BUTTON = {
    ArrowLeft: Left_Dir,
    KeyA: Left_Dir,
    ArrowRight: Right_Dir,
    KeyD: Right_Dir,
    ArrowUp: Up_Dir,
    KeyW: Up_Dir,
    ArrowDown: Down_Dir,
    KeyS: Down_Dir,
    Space: A_Button,
    KeyZ: A_Button,
    KeyX: B_Button,
    ShiftLeft: B_Button,
    ShiftRight: B_Button
  };
  var KeyboardInput = class {
    constructor() {
      this.held = /* @__PURE__ */ new Set();
      window.addEventListener("keydown", (e) => this.onKey(e, true));
      window.addEventListener("keyup", (e) => this.onKey(e, false));
    }
    onKey(e, isDown) {
      const button = KEY_TO_BUTTON[e.code];
      if (button === void 0) return;
      e.preventDefault();
      if (isDown) this.held.add(button);
      else this.held.delete(button);
    }
    get buttons() {
      let mask = 0;
      for (const b of this.held) mask |= b;
      return mask;
    }
  };

  // src/constants/enemyIds.ts
  var GreenKoopa = 0;
  var Goomba = 6;

  // src/rendering/enemyParser.ts
  var GROUP_ENEMY_MIN = 55;
  var GROUP_ENEMY_MAX = 62;
  var GROUP_ENEMY_SPACING = 24;
  function decodeEnemySpawns(data) {
    const spawns = [];
    let i = 0;
    let pageLoc = 0;
    let pageSel = false;
    while (i < data.length) {
      const b0 = data[i];
      if (b0 === 255) break;
      const rowNibble = b0 & 15;
      if (rowNibble === 14) {
        i += 3;
        continue;
      }
      const b1 = data[i + 1];
      if ((b1 & 128) !== 0 && !pageSel) {
        pageSel = true;
        pageLoc++;
      }
      const col = (b0 & 240) >> 4;
      const rawId = b1 & 63;
      if (rawId >= GROUP_ENEMY_MIN && rawId <= GROUP_ENEMY_MAX) {
        const val = rawId - GROUP_ENEMY_MIN;
        const enemyId = val < 4 ? Goomba : GreenKoopa;
        const count = (val & 1) !== 0 ? 3 : 2;
        const groupRow = (val & 2) !== 0 ? 7 : 11;
        let spawnPageLoc = pageLoc;
        let spawnPixelX = col * 16;
        for (let n = 0; n < count; n++) {
          spawns.push({
            id: enemyId,
            pageLoc: spawnPageLoc,
            col: Math.floor(spawnPixelX / 16),
            row: groupRow,
            xOffset: spawnPixelX % 16
          });
          spawnPixelX += GROUP_ENEMY_SPACING;
          if (spawnPixelX >= 256) {
            spawnPixelX -= 256;
            spawnPageLoc++;
          }
        }
      } else {
        spawns.push({ id: rawId, pageLoc, col, row: rowNibble });
      }
      i += 2;
      pageSel = false;
    }
    return spawns;
  }

  // src/rendering/enemy.ts
  var WALK_SPEED = 0.75;
  var GRAVITY = 0.2;
  var MAX_FALL_SPEED = 4;
  var Enemy = class {
    constructor(id, worldX, worldY) {
      this.id = id;
      this.velocityX = -WALK_SPEED;
      this.velocityY = 0;
      this.alive = true;
      this.worldX = worldX;
      this.worldY = worldY;
    }
    step(world) {
      if (!this.alive) return;
      const probeY = this.worldY + 8;
      const leadingX = this.velocityX < 0 ? this.worldX + this.velocityX : this.worldX + 16 + this.velocityX;
      if (world.isSolidAt(leadingX, probeY)) {
        this.velocityX = -this.velocityX;
      } else {
        this.worldX += this.velocityX;
      }
      this.velocityY = Math.min(this.velocityY + GRAVITY, MAX_FALL_SPEED);
      const newY = this.worldY + this.velocityY;
      const feetY = newY + 16;
      const leftFootX = this.worldX + 2;
      const rightFootX = this.worldX + 13;
      if (this.velocityY >= 0 && (world.isSolidAt(leftFootX, feetY) || world.isSolidAt(rightFootX, feetY))) {
        this.worldY = LevelCollision.metatileTopY(feetY) - 16;
        this.velocityY = 0;
      } else {
        this.worldY = newY;
      }
    }
  };
  function spawnsToEnemies(spawns) {
    return spawns.map((s) => new Enemy(s.id, s.pageLoc * 256 + s.col * 16 + (s.xOffset ?? 0), s.row * 16));
  }

  // src/rendering/mushroom.ts
  var RISE_TOTAL_PX = 16;
  var WALK_SPEED2 = 0.5;
  var GRAVITY2 = 0.2;
  var MAX_FALL_SPEED2 = 4;
  var Mushroom = class {
    constructor(worldX, spawnWorldY) {
      this.velocityX = WALK_SPEED2;
      this.velocityY = 0;
      this.alive = true;
      this.risingPxRemaining = RISE_TOTAL_PX;
      this.worldX = worldX;
      this.worldY = spawnWorldY;
    }
    step(world) {
      if (!this.alive) return;
      if (this.risingPxRemaining > 0) {
        this.worldY -= 1;
        this.risingPxRemaining--;
        return;
      }
      const probeY = this.worldY + 8;
      const leadingX = this.velocityX < 0 ? this.worldX + this.velocityX : this.worldX + 16 + this.velocityX;
      if (world.isSolidAt(leadingX, probeY)) {
        this.velocityX = -this.velocityX;
      } else {
        this.worldX += this.velocityX;
      }
      this.velocityY = Math.min(this.velocityY + GRAVITY2, MAX_FALL_SPEED2);
      const newY = this.worldY + this.velocityY;
      const feetY = newY + 16;
      const leftFootX = this.worldX + 2;
      const rightFootX = this.worldX + 13;
      if (this.velocityY >= 0 && (world.isSolidAt(leftFootX, feetY) || world.isSolidAt(rightFootX, feetY))) {
        this.worldY = LevelCollision.metatileTopY(feetY) - 16;
        this.velocityY = 0;
      } else {
        this.worldY = newY;
      }
    }
  };

  // src/rendering/playerEnemyCollision.ts
  var STOMP_PENETRATION_THRESHOLD = 8;
  var GOOMBA_STOMP_SCORE = 100;
  function s82(n) {
    const b = n & 255;
    return b >= 128 ? b - 256 : b;
  }
  function checkPlayerEnemyCollisions(player2, enemies2, respawnX, respawnY) {
    const px = player2.worldX();
    const py = player2.yPosition;
    const height = player2.spriteHeight();
    let scoreAwarded = 0;
    let playerHurt = false;
    let playerShrunk = false;
    for (const enemy of enemies2) {
      if (!enemy.alive) continue;
      const ex = enemy.worldX;
      const ey = enemy.worldY;
      const overlapX = px < ex + 16 && px + 16 > ex;
      const overlapY = py < ey + 16 && py + height > ey;
      if (!overlapX || !overlapY) continue;
      const penetrationFromTop = py + height - ey;
      const isStomp = s82(player2.ySpeed) >= 0 && penetrationFromTop <= STOMP_PENETRATION_THRESHOLD;
      if (isStomp) {
        enemy.alive = false;
        player2.bounce();
        scoreAwarded += GOOMBA_STOMP_SCORE;
      } else if (player2.size === "big") {
        player2.shrink();
        playerShrunk = true;
      } else {
        player2.respawnAt(respawnX, respawnY);
        playerHurt = true;
      }
    }
    return { scoreAwarded, playerHurt, playerShrunk };
  }

  // src/rendering/blockBump.ts
  var QUESTION_BLOCK_BYTES = /* @__PURE__ */ new Set([192, 193]);
  var USED_BLOCK_BYTE = 196;
  function handleBlockBump(columns, metatileRowOffset, worldX, worldY) {
    const col = Math.floor(worldX / 16);
    const metatileRow = Math.floor(worldY / 16);
    const bufferRow = metatileRow - metatileRowOffset;
    if (col < 0 || col >= columns.length || bufferRow < 0 || bufferRow >= 13) return null;
    const byte = columns[col][bufferRow];
    if (!isSolidMetatileByte(byte)) return null;
    if (!QUESTION_BLOCK_BYTES.has(byte)) return null;
    const coinAwarded = byte === 192;
    const powerUpSpawn = byte === 193;
    columns[col][bufferRow] = USED_BLOCK_BYTE;
    return { col, metatileRow, coinAwarded, powerUpSpawn };
  }

  // src/constants/palettes.ts
  var WaterPaletteData = new Uint8Array([
    63,
    0,
    32,
    15,
    21,
    18,
    37,
    15,
    58,
    26,
    15,
    15,
    48,
    18,
    15,
    15,
    39,
    18,
    15,
    34,
    22,
    39,
    24,
    15,
    16,
    48,
    39,
    15,
    22,
    48,
    39,
    15,
    15,
    48,
    16,
    0
  ]);
  var GroundPaletteData = new Uint8Array([
    63,
    0,
    32,
    15,
    41,
    26,
    15,
    15,
    54,
    23,
    15,
    15,
    48,
    33,
    15,
    15,
    39,
    23,
    15,
    15,
    22,
    39,
    24,
    15,
    26,
    48,
    39,
    15,
    22,
    48,
    39,
    15,
    15,
    54,
    23,
    0
  ]);
  var UndergroundPaletteData = new Uint8Array([
    63,
    0,
    32,
    15,
    41,
    26,
    9,
    15,
    60,
    28,
    15,
    15,
    48,
    33,
    28,
    15,
    39,
    23,
    28,
    15,
    22,
    39,
    24,
    15,
    28,
    54,
    23,
    15,
    22,
    48,
    39,
    15,
    12,
    60,
    28,
    0
  ]);
  var CastlePaletteData = new Uint8Array([
    63,
    0,
    32,
    15,
    48,
    16,
    0,
    15,
    48,
    16,
    0,
    15,
    48,
    22,
    0,
    15,
    39,
    23,
    0,
    15,
    22,
    39,
    24,
    15,
    28,
    54,
    23,
    15,
    22,
    48,
    39,
    15,
    0,
    48,
    16,
    0
  ]);
  var DaySnowPaletteData = new Uint8Array([
    63,
    0,
    4,
    34,
    48,
    0,
    16,
    0
  ]);
  var NightSnowPaletteData = new Uint8Array([
    63,
    0,
    4,
    15,
    48,
    0,
    16,
    0
  ]);
  var MushroomPaletteData = new Uint8Array([
    63,
    0,
    4,
    34,
    39,
    22,
    15,
    0
  ]);
  var BowserPaletteData = new Uint8Array([
    63,
    20,
    4,
    15,
    26,
    48,
    39,
    0
  ]);

  // src/constants/levelData1_1.ts
  var L_GroundArea6 = new Uint8Array([
    80,
    33,
    7,
    129,
    71,
    36,
    87,
    0,
    99,
    1,
    119,
    1,
    201,
    113,
    104,
    242,
    231,
    115,
    151,
    251,
    6,
    131,
    92,
    1,
    215,
    34,
    231,
    0,
    3,
    167,
    108,
    2,
    179,
    34,
    227,
    1,
    231,
    7,
    71,
    160,
    87,
    6,
    167,
    1,
    211,
    0,
    215,
    1,
    7,
    129,
    103,
    32,
    147,
    34,
    3,
    163,
    28,
    97,
    23,
    33,
    111,
    51,
    199,
    99,
    216,
    98,
    233,
    97,
    250,
    96,
    79,
    179,
    135,
    99,
    156,
    1,
    183,
    99,
    200,
    98,
    217,
    97,
    234,
    96,
    57,
    241,
    135,
    33,
    167,
    1,
    183,
    32,
    57,
    241,
    95,
    56,
    109,
    193,
    175,
    38,
    253
  ]);
  var E_GroundArea6 = new Uint8Array([
    30,
    194,
    0,
    107,
    6,
    139,
    134,
    99,
    183,
    15,
    5,
    3,
    6,
    35,
    6,
    75,
    183,
    187,
    0,
    91,
    183,
    251,
    55,
    59,
    183,
    15,
    11,
    27,
    55,
    255
  ]);

  // src/index.ts
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  var palettes = resolvePalettes(GroundPaletteData, 34);
  var header = decodeAreaHeader(L_GroundArea6[0], L_GroundArea6[1]);
  var objectData = L_GroundArea6.slice(2);
  var COLUMN_COUNT = 208;
  var parsed = parseArea(objectData, header, AreaType.Ground, 0, COLUMN_COUNT);
  var METATILE_ROW_OFFSET = 2;
  var WORLD_WIDTH_TILES = COLUMN_COUNT * 2;
  var nametable = new Nametable(WORLD_WIDTH_TILES);
  for (let col = 0; col < COLUMN_COUNT; col++) {
    const column = parsed.columns[col];
    for (let row = 0; row < column.length; row++) {
      const { tiles, paletteIndex } = resolveMetatileByte(column[row]);
      nametable.setMetatile(col, row + METATILE_ROW_OFFSET, tiles, paletteIndex);
    }
  }
  var statusBarNametable = new Nametable(32, 4);
  var blank = resolveMetatileByte(0);
  for (let col = 0; col < 16; col++) {
    statusBarNametable.setMetatile(col, 0, blank.tiles, blank.paletteIndex);
    statusBarNametable.setMetatile(col, 1, blank.tiles, blank.paletteIndex);
  }
  renderStatusBar(statusBarNametable, { worldNumber: 0, levelNumber: 0, score: 0, coins: 0, time: 400 });
  var hud = { worldNumber: 0, levelNumber: 0, score: 0, coins: 0, time: 400 };
  function redrawStatusBar() {
    for (let col = 0; col < 16; col++) {
      statusBarNametable.setMetatile(col, 0, blank.tiles, blank.paletteIndex);
      statusBarNametable.setMetatile(col, 1, blank.tiles, blank.paletteIndex);
    }
    renderStatusBar(statusBarNametable, hud);
  }
  var collision = new LevelCollision(parsed.columns, METATILE_ROW_OFFSET);
  var GROUND_TOP_PIXEL_Y = (METATILE_ROW_OFFSET + 11) * 16;
  var PLAYER_SPAWN_X = 40;
  var PLAYER_SPAWN_Y = GROUND_TOP_PIXEL_Y - 16;
  var player = new PlayerPhysics();
  player.yPosition = PLAYER_SPAWN_Y;
  player.maxX = WORLD_WIDTH_TILES * 8 - 16;
  var input = new KeyboardInput();
  window.__debug = { player, getEnemies: () => enemies, getLives: () => lives, getGameOver: () => gameOver };
  var enemies = spawnsToEnemies(decodeEnemySpawns(E_GroundArea6));
  var ENEMY_SPRITE_PALETTE = 3;
  var mushrooms = [];
  var MUSHROOM_SPRITE_PALETTE = 2;
  var POWERUP_SCORE = 1e3;
  var lives = 3;
  var gameOver = false;
  var COIN_BLOCK_SCORE = 200;
  var invulnerableFrames = 0;
  var RESPAWN_INVULNERABLE_FRAMES = 60;
  var FLAGPOLE_METATILE_COL = 198;
  var FLAGPOLE_WORLD_X = FLAGPOLE_METATILE_COL * 16 + 4;
  var FLAGPOLE_GROUND_Y = PLAYER_SPAWN_Y;
  var FLAGPOLE_Y_THRESHOLDS = [24, 34, 80, 104, 144];
  var FLAGPOLE_SCORES = [5e3, 2e3, 800, 400, 100];
  var FLAGPOLE_SLIDE_SPEED = 2;
  var WALK_TO_CASTLE_SPEED = 1;
  var WALK_TO_CASTLE_FRAMES = 90;
  var levelState = "playing";
  var walkToCastleFramesRemaining = 0;
  var walkAnimCounter = 0;
  function getFlagpoleScoreIndex(playerY) {
    for (let x = 4; x >= 0; x--) {
      if (playerY >= FLAGPOLE_Y_THRESHOLDS[x]) return x;
    }
    return 0;
  }
  var CANVAS_WIDTH_TILES = 32;
  var MAX_SCROLL_TILE_X = WORLD_WIDTH_TILES - CANVAS_WIDTH_TILES;
  var STATUS_BAR_TILE_ROWS = 4;
  var bumpAnimations = [];
  var BUMP_ANIMATION_OFFSETS = [-3, -5, -6, -5, -3, -1, 0];
  function loop() {
    if (window.__mariobenchPaused) { if (__mariobenchChrDirty) { __mariobenchChrDirty = false; renderBackground(ctx, nametable, palettes, 0, { nametable: statusBarNametable, tileRows: STATUS_BAR_TILE_ROWS }); } requestAnimationFrame(loop); return; }
    if (gameOver) return;
    if (levelState === "levelComplete") {
      return;
    }
    if (levelState === "playing") {
      player.step({ buttons: input.buttons }, collision);
      for (const enemy of enemies) enemy.step(collision);
      for (const mushroom of mushrooms) mushroom.step(collision);
      if (invulnerableFrames > 0) invulnerableFrames--;
      const { scoreAwarded, playerHurt, playerShrunk } = invulnerableFrames > 0 ? { scoreAwarded: 0, playerHurt: false, playerShrunk: false } : checkPlayerEnemyCollisions(player, enemies, PLAYER_SPAWN_X, PLAYER_SPAWN_Y);
      if (scoreAwarded > 0) {
        hud.score += scoreAwarded;
        redrawStatusBar();
      }
      if (playerShrunk) {
        invulnerableFrames = RESPAWN_INVULNERABLE_FRAMES;
      }
      if (playerHurt) {
        lives--;
        if (lives <= 0) gameOver = true;
        invulnerableFrames = RESPAWN_INVULNERABLE_FRAMES;
      }
      for (const mushroom of mushrooms) {
        if (!mushroom.alive) continue;
        const overlapX = player.worldX() < mushroom.worldX + 16 && player.worldX() + 16 > mushroom.worldX;
        const overlapY = player.yPosition < mushroom.worldY + 16 && player.yPosition + 16 > mushroom.worldY;
        if (overlapX && overlapY) {
          mushroom.alive = false;
          player.grow();
          hud.score += POWERUP_SCORE;
          redrawStatusBar();
        }
      }
      if (player.ceilingBumpAt) {
        const bump = handleBlockBump(parsed.columns, METATILE_ROW_OFFSET, player.ceilingBumpAt.worldX, player.ceilingBumpAt.worldY);
        if (bump) {
          const { tiles, paletteIndex } = resolveMetatileByte(196);
          nametable.setMetatile(bump.col, bump.metatileRow, blank.tiles, blank.paletteIndex);
          bumpAnimations.push({ col: bump.col, metatileRow: bump.metatileRow, frame: 0, tiles, paletteIndex });
          if (bump.coinAwarded) {
            hud.coins++;
            hud.score += COIN_BLOCK_SCORE;
            redrawStatusBar();
          }
          if (bump.powerUpSpawn) {
            mushrooms.push(new Mushroom(bump.col * 16, bump.metatileRow * 16));
          }
        }
      }
      if (!gameOver && player.worldX() + 15 >= FLAGPOLE_WORLD_X && player.yPosition < FLAGPOLE_GROUND_Y) {
        const scoreIndex = getFlagpoleScoreIndex(player.yPosition);
        hud.score += FLAGPOLE_SCORES[scoreIndex];
        redrawStatusBar();
        player.respawnAt(FLAGPOLE_WORLD_X, player.yPosition);
        player.xSpeedAbsolute = 0;
        levelState = "flagpoleSlide";
      }
    } else if (levelState === "flagpoleSlide") {
      player.yPosition = Math.min(FLAGPOLE_GROUND_Y, player.yPosition + FLAGPOLE_SLIDE_SPEED);
      if (player.yPosition >= FLAGPOLE_GROUND_Y) {
        player.facingDir = Right_Dir;
        player.movingDir = Right_Dir;
        levelState = "walkToCastle";
        walkToCastleFramesRemaining = WALK_TO_CASTLE_FRAMES;
      }
    } else if (levelState === "walkToCastle") {
      const newWorldX = player.worldX() + WALK_TO_CASTLE_SPEED;
      player.pageLoc = Math.floor(newWorldX / 256);
      player.xPosition = newWorldX - player.pageLoc * 256;
      player.xSpeedAbsolute = 8;
      walkAnimCounter++;
      if (walkAnimCounter >= 8) {
        walkAnimCounter = 0;
        player.animFrame = (player.animFrame + 1) % 3;
      }
      walkToCastleFramesRemaining--;
      if (walkToCastleFramesRemaining <= 0) {
        levelState = "levelComplete";
      }
    }
    const playerTileX = Math.floor(player.worldX() / 8);
    let scrollTileX = playerTileX - 16;
    if (scrollTileX < 0) scrollTileX = 0;
    if (scrollTileX > MAX_SCROLL_TILE_X) scrollTileX = MAX_SCROLL_TILE_X;
    const offscreenLeftX = scrollTileX * 8 - 32;
    for (const enemy of enemies) {
      if (enemy.alive && enemy.worldX < offscreenLeftX) enemy.alive = false;
    }
    for (const mushroom of mushrooms) {
      if (mushroom.alive && mushroom.worldX < offscreenLeftX) mushroom.alive = false;
    }
    renderBackground(ctx, nametable, palettes, scrollTileX, {
      nametable: statusBarNametable,
      tileRows: STATUS_BAR_TILE_ROWS
    });
    for (let i = bumpAnimations.length - 1; i >= 0; i--) {
      const anim = bumpAnimations[i];
      const yOffset = BUMP_ANIMATION_OFFSETS[anim.frame];
      renderMetatileSprite(ctx, anim.col * 16 - scrollTileX * 8, anim.metatileRow * 16 + yOffset, anim.tiles, palettes, anim.paletteIndex);
      anim.frame++;
      if (anim.frame >= BUMP_ANIMATION_OFFSETS.length) {
        nametable.setMetatile(anim.col, anim.metatileRow, anim.tiles, anim.paletteIndex);
        bumpAnimations.splice(i, 1);
      }
    }
    const { pose, flipH, size } = player.getPose();
    if (size === "big") {
      renderBigMarioSprite(ctx, player.worldX() - scrollTileX * 8, player.yPosition, palettes, pose, flipH);
    } else {
      renderMarioSprite(ctx, player.worldX() - scrollTileX * 8, player.yPosition, palettes, pose, flipH);
    }
    if (levelState === "playing") {
      for (const enemy of enemies) {
        if (!enemy.alive) continue;
        renderEnemySprite(ctx, enemy.worldX - scrollTileX * 8, enemy.worldY, palettes, GoombaPose, ENEMY_SPRITE_PALETTE);
      }
      for (const mushroom of mushrooms) {
        if (!mushroom.alive) continue;
        renderEnemySprite(ctx, mushroom.worldX - scrollTileX * 8, mushroom.worldY, palettes, MushroomPose, MUSHROOM_SPRITE_PALETTE);
      }
    }
    if (gameOver) {
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(0, 96, 256, 32);
      ctx.fillStyle = "#F8F8F8";
      ctx.font = "16px monospace";
      ctx.textAlign = "center";
      ctx.fillText("GAME OVER", 128, 116);
    } else if (levelState === "levelComplete") {
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(0, 96, 256, 32);
      ctx.fillStyle = "#F8F8F8";
      ctx.font = "16px monospace";
      ctx.textAlign = "center";
      ctx.fillText("LEVEL COMPLETE", 128, 116);
    }
    requestAnimationFrame(loop);
  }
  loop();
})();
