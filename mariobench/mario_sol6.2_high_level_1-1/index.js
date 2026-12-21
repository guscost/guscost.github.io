"use strict";
(() => {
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

  // src/chrDecoder.ts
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

  // src/metatileResolver.ts
  var PALETTE_TABLES = [Palette0_MTiles, Palette1_MTiles, Palette2_MTiles, Palette3_MTiles];
  function resolveMetatileTilePair(byte, pairOffset) {
    const table = PALETTE_TABLES[(byte & 192) >> 6];
    const offset = (byte & 63) * 4 + pairOffset;
    return [table[offset] ?? 0, table[offset + 1] ?? 0];
  }
  var BlockBuffLowBounds = [16, 81, 136, 192];
  function toBlockBufferMetatile(byte) {
    return byte >= BlockBuffLowBounds[byte >> 6] ? byte : 0;
  }
  function isCoinMetatile(metatile) {
    return metatile === 194 || metatile === 195;
  }
  function blocksEnemy(metatile) {
    return metatile !== 0 && metatile !== 38 && metatile !== 194 && metatile !== 195 && metatile !== 95 && metatile !== 96;
  }

  // src/blockBuffer.ts
  var PAGE_WIDTH = 16;
  var PLAYFIELD_ROWS = 13;
  var PAGE_SIZE = PAGE_WIDTH * PLAYFIELD_ROWS;
  var STRUCK_BLOCK_METATILE = 35;
  function columnOffset(column) {
    return (column >> 4 & 1) * PAGE_SIZE + (column & 15);
  }
  var BlockBuffer = class {
    constructor() {
      this.metatiles = new Uint8Array(2 * PAGE_SIZE);
    }
    writeColumn(column, metatiles) {
      if (metatiles.length !== PLAYFIELD_ROWS) throw new RangeError("A block buffer column must contain 13 metatiles");
      const start = columnOffset(column);
      for (let row = 0; row < PLAYFIELD_ROWS; row++) {
        this.metatiles[start + row * PAGE_WIDTH] = toBlockBufferMetatile(metatiles[row]);
      }
    }
    getMetatile(column, row) {
      return this.metatiles[this.index(column, row)];
    }
    setMetatile(column, row, metatile) {
      this.metatiles[this.index(column, row)] = metatile;
    }
    getMetatileAtPixel(worldX, screenY) {
      return this.getMetatile(worldX >> 4, screenY - 32 >> 4);
    }
    index(column, row) {
      if (!Number.isInteger(row) || row < 0 || row >= PLAYFIELD_ROWS) throw new RangeError("Block buffer row outside the playfield");
      return columnOffset(column) + row * PAGE_WIDTH;
    }
  };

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

  // src/areaParser.ts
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
    const areaStyle = rawStyle === 3 ? 0 : rawStyle;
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
    constructor(areaData2, header, areaType, worldNumber, areaNumber) {
      this.areaNumber = areaNumber;
      this.coinBrickParsed = false;
      this.hidden1UpAvailable = false;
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
      this.areaData = areaData2;
      this.areaType = areaType;
      this.worldNumber = worldNumber;
      this.terrainControl = header.terrainControl;
      this.backgroundScenery = header.backgroundScenery;
      this.foregroundScenery = header.foregroundScenery;
      this.cloudTypeOverride = header.cloudTypeOverride;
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
  var VerticalPipeData = [
    17,
    16,
    // pipes that lead somewhere: top [right, left]
    21,
    20,
    // pipes that lead somewhere: shaft [right, left]
    19,
    18,
    // decoration pipes: top [right, left]
    21,
    20
    // decoration pipes: shaft [right, left]
  ];
  function verticalPipe(s, x) {
    const { len: remaining, justStarting } = s.chkLrgObjFixedLength(x, 1);
    const { row, len } = s.getLrgObjAttrib(x);
    if (justStarting && (s.worldNumber !== 0 || s.areaNumber !== 0)) {
      s.onPiranhaPlantParsed?.({
        x: s.currentPageLoc * 256 + s.getAreaObjXPosition() + 8,
        y: row * 16 + 32
      });
    }
    const height = len & 7;
    const pipeDataIdx = remaining + ((len & 8) === 0 ? 4 : 0);
    s.metatileBuffer[row] = VerticalPipeData[pipeDataIdx];
    s.renderUnderPart(row + 1, height - 1, VerticalPipeData[pipeDataIdx + 2]);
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
    const { len: row } = s.getLrgObjAttrib(x);
    const { len } = s.chkLrgObjFixedLength(x, 4);
    for (let rowIdx = row, dataIdx = len; rowIdx < 11; rowIdx++, dataIdx += 5) {
      s.metatileBuffer[rowIdx] = CastleMetatiles[dataIdx];
    }
    if (s.currentPageLoc === 0) return;
    if (len === 1 || row === 0 && len === 3) {
      s.metatileBuffer[10] = 82;
    } else if (len === 2) {
      s.castleFlagColumn = s.currentPageLoc << 4 | s.currentColumnPos;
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
    if (!s.hidden1UpAvailable) return;
    s.hidden1UpAvailable = false;
    brickWithItem(s, x, id);
  }
  function brickWithItem(s, x, id) {
    const adder = s.areaType === AreaType.Ground ? 0 : 5;
    const y = adder + id;
    const tile = BrickQBlockMetatiles[y];
    const { row } = s.getLrgObjAttrib(x);
    s.renderUnderPart(row, 0, tile);
  }
  function brickWithCoins(s, x, id) {
    s.coinBrickParsed = true;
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
    const { len } = s.chkLrgObjFixedLength(x, 3);
    if (renderSidewaysPipe(s, len, 10)) {
      s.metatileBuffer.fill(0, 0, 7);
      s.metatileBuffer[7] = VerticalPipeData[len];
    }
  }
  function exitPipe(s, x) {
    const { len } = s.chkLrgObjFixedLength(x, 3);
    renderSidewaysPipe(s, len, s.getLrgObjAttrib(x).len);
  }
  var SidePipeShaftData = [21, 20, 0, 0];
  var SidePipeTopPart = [21, 30, 29, 28];
  var SidePipeBottomPart = [21, 33, 32, 31];
  function renderSidewaysPipe(s, remaining, heightNibble) {
    const vLen = heightNibble - 2;
    const shaftTile = SidePipeShaftData[remaining];
    const baseRow = vLen + 1;
    if (shaftTile !== 0) {
      s.renderUnderPart(0, vLen, shaftTile);
    }
    s.metatileBuffer[baseRow] = SidePipeTopPart[remaining];
    s.metatileBuffer[baseRow + 1] = SidePipeBottomPart[remaining];
    return shaftTile !== 0;
  }
  function flagBallsResidual(s, x) {
    const { row } = s.getLrgObjAttrib(x);
    s.renderUnderPart(2, row, 109);
  }
  function flagpoleObject(s) {
    s.metatileBuffer[0] = 36;
    s.renderUnderPart(1, 8, 37);
    s.metatileBuffer[10] = 97;
    s.flagpoleColumn = s.currentPageLoc << 4 | s.currentColumnPos;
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
  function createAreaColumnParser(objectData, header, areaType, worldNumber, startPage = 0, options = {}) {
    const state = new AreaParserState(objectData, header, areaType, worldNumber, options.areaNumber ?? 0);
    state.hidden1UpAvailable = options.hidden1UpAvailable ?? false;
    function incrementColumn() {
      state.currentColumnPos = state.currentColumnPos + 1 & 15;
      if (state.currentColumnPos === 0) state.currentPageLoc++;
    }
    while (state.currentPageLoc < startPage) {
      renderSceneryTerrain(state);
      processAreaData(state);
      incrementColumn();
    }
    state.onPiranhaPlantParsed = options.onPiranhaPlantParsed;
    const blockBuffer = new BlockBuffer();
    return {
      blockBuffer,
      get currentColumnPos() {
        return state.currentColumnPos;
      },
      get metatileBuffer() {
        return state.metatileBuffer;
      },
      get hidden1UpAvailable() {
        return state.hidden1UpAvailable;
      },
      get flagpoleColumn() {
        return state.flagpoleColumn;
      },
      get castleFlagColumn() {
        return state.castleFlagColumn;
      },
      parseColumn() {
        state.coinBrickParsed = false;
        renderSceneryTerrain(state);
        processAreaData(state);
        if (state.coinBrickParsed) options.onCoinBrickParsed?.();
        const column = state.currentPageLoc << 4 | state.currentColumnPos;
        blockBuffer.writeColumn(column, state.metatileBuffer);
      },
      incrementColumn
    };
  }

  // src/constants/areaPointers.ts
  var WorldAddrOffsets = new Uint8Array([
    0,
    5,
    10,
    14,
    19,
    23,
    27,
    32
  ]);
  var AreaAddrOffsets = new Uint8Array([
    37,
    41,
    192,
    38,
    96,
    40,
    41,
    1,
    39,
    98,
    36,
    53,
    32,
    99,
    34,
    41,
    65,
    44,
    97,
    42,
    49,
    38,
    98,
    46,
    35,
    45,
    96,
    51,
    41,
    1,
    39,
    100,
    48,
    50,
    33,
    101
  ]);
  var EnemyAddrHOffsets = new Uint8Array([
    31,
    6,
    28,
    0
  ]);
  var AreaDataHOffsets = new Uint8Array([
    0,
    3,
    25,
    28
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

  // src/areaPointer.ts
  var areaData = [];
  var enemyData = [];
  areaData[AreaDataHOffsets[1] + 5] = L_GroundArea6;
  enemyData[EnemyAddrHOffsets[1] + 5] = E_GroundArea6;
  var availableAreaData = { areaData, enemyData };
  function getAreaType(areaPointer) {
    return (areaPointer & 96) >> 5;
  }
  function findAreaPointer(worldNumber, areaNumber) {
    const worldOffset = WorldAddrOffsets[worldNumber];
    if (worldOffset === void 0) {
      throw new RangeError(`Invalid world number: ${worldNumber}`);
    }
    const areaPointer = AreaAddrOffsets[worldOffset + areaNumber];
    if (areaPointer === void 0) {
      throw new RangeError(`Invalid area number ${areaNumber} for world ${worldNumber}`);
    }
    return areaPointer;
  }
  function getAreaDataOffsets(areaPointer) {
    const areaType = getAreaType(areaPointer);
    const index = areaPointer & 31;
    return {
      areaType,
      areaDataOffset: AreaDataHOffsets[areaType] + index,
      enemyDataOffset: EnemyAddrHOffsets[areaType] + index
    };
  }
  function hasAreaData(areaPointer, sources = availableAreaData) {
    const { areaDataOffset, enemyDataOffset } = getAreaDataOffsets(areaPointer);
    return sources.areaData[areaDataOffset] !== void 0 && sources.enemyData[enemyDataOffset] !== void 0;
  }
  function registerAreaData(sources, areaPointer, area, enemies) {
    if (!Number.isInteger(areaPointer) || areaPointer < 0 || areaPointer > 255) {
      throw new RangeError("Area pointer must be a byte");
    }
    let objectOffset = 2;
    while (objectOffset < area.length && area[objectOffset] !== 253) objectOffset += 2;
    if (area[objectOffset] !== 253 || objectOffset !== area.length - 1) {
      throw new RangeError("Area file must contain a two-byte header, complete object pairs, and a final $FD");
    }
    let enemyOffset = 0;
    while (enemyOffset < enemies.length && enemies[enemyOffset] !== 255) {
      enemyOffset += (enemies[enemyOffset] & 15) === 14 ? 3 : 2;
    }
    if (enemies[enemyOffset] !== 255 || enemyOffset !== enemies.length - 1) {
      throw new RangeError("Enemy file must contain complete enemy records and a final $FF");
    }
    const { areaDataOffset, enemyDataOffset } = getAreaDataOffsets(areaPointer);
    sources.areaData[areaDataOffset] = area.slice();
    sources.enemyData[enemyDataOffset] = enemies.slice();
  }
  function getAreaDataAddrs(areaPointer, sources = availableAreaData) {
    const { areaType, areaDataOffset, enemyDataOffset } = getAreaDataOffsets(areaPointer);
    const selectedAreaData = sources.areaData[areaDataOffset];
    const selectedEnemyData = sources.enemyData[enemyDataOffset];
    if (selectedAreaData === void 0 || selectedEnemyData === void 0) {
      throw new RangeError(
        `Area data is not available for pointer 0x${areaPointer.toString(16).padStart(2, "0")} (area index ${areaDataOffset}, enemy index ${enemyDataOffset})`
      );
    }
    if (selectedAreaData.length < 3) {
      throw new RangeError("Area data must contain a two-byte header and an object stream");
    }
    return {
      areaPointer,
      areaType,
      areaDataOffset,
      enemyDataOffset,
      header: decodeAreaHeader(selectedAreaData[0], selectedAreaData[1]),
      areaData: selectedAreaData,
      objectData: selectedAreaData.slice(2),
      enemyData: selectedEnemyData
    };
  }
  function resolveAreaData(worldNumber, areaNumber) {
    return getAreaDataAddrs(findAreaPointer(worldNumber, areaNumber));
  }

  // src/nametableModel.ts
  var NAMETABLE_WIDTH_TILES = 32;
  var NAMETABLE_HEIGHT_TILES = 30;
  var Nametable = class {
    constructor(widthTiles = NAMETABLE_WIDTH_TILES, heightTiles = NAMETABLE_HEIGHT_TILES) {
      this.widthTiles = widthTiles;
      this.heightTiles = heightTiles;
      this.tiles = new Uint16Array(widthTiles * heightTiles);
      this.attribute = new Uint8Array((widthTiles >> 2) * Math.ceil(heightTiles / 4));
    }
    applyVramUpdates(buffer) {
      let offset = 0;
      while (offset < buffer.length) {
        const high = buffer[offset++];
        if (high === 0) return;
        if (offset + 2 > buffer.length) throw new RangeError("Truncated VRAM update header");
        let address = high << 8 | buffer[offset++];
        const flags = buffer[offset++];
        const stride = (flags & 128) !== 0 ? 32 : 1;
        const repeat = (flags & 64) !== 0;
        const count = flags & 63 || 256;
        const payloadLength = repeat ? 1 : count;
        if (offset + payloadLength > buffer.length) throw new RangeError("Truncated VRAM update payload");
        for (let i = 0; i < count; i++, address += stride) {
          const local = address & 1023;
          const pageX = ((address & 1024) >> 10) * NAMETABLE_WIDTH_TILES;
          if (address < 8192 || address >= 10240 || pageX + NAMETABLE_WIDTH_TILES > this.widthTiles) {
            throw new RangeError(`VRAM update outside the mapped nametables: $${address.toString(16)}`);
          }
          const byte = buffer[offset + (repeat ? 0 : i)];
          if (local >= 960) {
            const attribute = local - 960;
            const row = attribute >> 3;
            if (row * 4 >= this.heightTiles) throw new RangeError("VRAM update outside the attribute rows");
            this.attribute[row * (this.widthTiles >> 2) + (pageX >> 2) + (attribute & 7)] = byte;
          } else {
            const row = local >> 5;
            if (row >= this.heightTiles) throw new RangeError("VRAM update outside the tile rows");
            this.setTile(pageX + (local & 31), row, BG_TILE_BANK_OFFSET + byte);
          }
        }
        offset += payloadLength;
      }
      throw new RangeError("Unterminated VRAM update buffer");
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

  // src/paletteModel.ts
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

  // src/backgroundRenderer.ts
  var CANVAS_WIDTH = 256;
  var CANVAS_HEIGHT = 240;
  var VISIBLE_WIDTH_TILES = NAMETABLE_WIDTH_TILES;
  function isBackgroundPixelOpaque(nametable, x, y) {
    if (y < 0 || y >= nametable.heightTiles * 8) return false;
    const tileX = ((x >> 3) % nametable.widthTiles + nametable.widthTiles) % nametable.widthTiles;
    return decodeTile(nametable.getTile(tileX, y >> 3))[(y & 7) * 8 + (x & 7)] !== 0;
  }
  function renderBackground(ctx2, nametable, palettes, scrollPixelX = 0, overlay) {
    const imageData = ctx2.createImageData(CANVAS_WIDTH, CANVAS_HEIGHT);
    const data = imageData.data;
    const putPixel = (screenX, screenY, colorIndex) => {
      if (screenX < 0 || screenX >= CANVAS_WIDTH || screenY < 0 || screenY >= CANVAS_HEIGHT) return;
      const [r, g, b] = paletteColorToRGB(colorIndex);
      const offset = (screenY * CANVAS_WIDTH + screenX) * 4;
      data[offset] = r;
      data[offset + 1] = g;
      data[offset + 2] = b;
      data[offset + 3] = 255;
    };
    const drawTileGridFixed = (source, tileRowStart, tileRowEnd, tileOffsetX) => {
      for (let ty = tileRowStart; ty < tileRowEnd; ty++) {
        for (let screenTx = 0; screenTx < VISIBLE_WIDTH_TILES; screenTx++) {
          const tx = (screenTx + tileOffsetX) % source.widthTiles;
          const tileIndex = source.getTile(tx, ty);
          const paletteIndex = source.getPalette(tx, ty);
          const pixels = decodeTile(tileIndex);
          const palette = palettes.bg[paletteIndex];
          for (let py = 0; py < 8; py++) {
            const screenY = ty * 8 + py;
            for (let px = 0; px < 8; px++) {
              putPixel(screenTx * 8 + px, screenY, palette[pixels[py * 8 + px]]);
            }
          }
        }
      }
    };
    const drawTileGridScrolled = (source, tileRowStart, tileRowEnd, pixelOffsetX) => {
      const tileBase = Math.floor(pixelOffsetX / 8);
      const fracX = pixelOffsetX - tileBase * 8;
      for (let ty = tileRowStart; ty < tileRowEnd; ty++) {
        for (let strip = 0; strip < VISIBLE_WIDTH_TILES + 1; strip++) {
          const tx = (tileBase + strip) % source.widthTiles;
          const tileIndex = source.getTile(tx, ty);
          const paletteIndex = source.getPalette(tx, ty);
          const pixels = decodeTile(tileIndex);
          const palette = palettes.bg[paletteIndex];
          for (let py = 0; py < 8; py++) {
            const screenY = ty * 8 + py;
            for (let px = 0; px < 8; px++) {
              const screenX = strip * 8 + px - fracX;
              putPixel(screenX, screenY, palette[pixels[py * 8 + px]]);
            }
          }
        }
      }
    };
    const overlayRows = overlay?.tileRows ?? 0;
    if (Number.isInteger(scrollPixelX) && scrollPixelX % 8 === 0) {
      drawTileGridFixed(nametable, overlayRows, NAMETABLE_HEIGHT_TILES, scrollPixelX / 8);
    } else {
      drawTileGridScrolled(nametable, overlayRows, NAMETABLE_HEIGHT_TILES, scrollPixelX);
    }
    if (overlay) drawTileGridFixed(overlay.nametable, 0, overlayRows, 0);
    ctx2.putImageData(imageData, 0, 0);
  }

  // src/constants/gameConstants.ts
  var World1 = 0;
  var Level1 = 0;
  var Level2 = 1;
  var WarmBootOffset = 2006 & 255;
  var ColdBootOffset = 2046 & 255;
  var A_Button = 128;
  var B_Button = 64;
  var Start_Button = 16;
  var Down_Dir = 4;
  var Left_Dir = 2;
  var Right_Dir = 1;

  // src/constants/gameTimers.ts
  var NTSC_FRAME_RATE = 60.0988;
  var GameTimerData = new Uint8Array([
    32,
    4,
    3,
    2
  ]);
  var FlagpoleScoreMods = new Uint8Array([
    5,
    2,
    8,
    4,
    1
  ]);
  var FlagpoleScoreDigits = new Uint8Array([
    3,
    3,
    4,
    4,
    4
  ]);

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

  // src/constants/bitmasks.ts
  var Sfx_SmallJump = 128;
  var Sfx_Flagpole = 64;
  var Sfx_Fireball = 32;
  var Sfx_PipeDown_Injury = 16;
  var Sfx_EnemySmack = 8;
  var Sfx_EnemyStomp = 4;
  var Sfx_Bump = 2;
  var Sfx_BigJump = 1;
  var Sfx_ExtraLife = 64;
  var Sfx_PowerUpGrab = 32;
  var Sfx_TimerTick = 16;
  var Sfx_Blast = 8;
  var Sfx_GrowPowerUp = 2;
  var Sfx_CoinGrab = 1;
  var Sfx_BrickShatter = 1;
  var Silence = 128;
  var StarPowerMusic = 64;
  var PipeIntroMusic = 32;
  var CloudMusic = 16;
  var CastleMusic = 8;
  var UndergroundMusic = 4;
  var WaterMusic = 2;
  var GroundMusic = 1;
  var TimeRunningOutMusic = 64;
  var EndOfLevelMusic = 32;
  var AltGameOverMusic = 16;
  var EndOfCastleMusic = 8;
  var VictoryMusic = 4;
  var GameOverMusic = 2;
  var DeathMusic = 1;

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

  // src/objectMotion.ts
  function moveObjectHorizontally(object) {
    const fraction = object.xPositionFraction + object.xSpeed * 16;
    object.x += fraction >> 8;
    object.xPositionFraction = fraction & 255;
  }
  function imposeGravity(object, force, maximumSpeed) {
    const positionFraction = object.yPositionFraction + object.yMoveForce;
    object.y += object.ySpeed + (positionFraction >> 8);
    object.yPositionFraction = positionFraction & 255;
    const moveForce = object.yMoveForce + force;
    object.ySpeed += moveForce >> 8;
    object.yMoveForce = moveForce & 255;
    if (object.ySpeed >= maximumSpeed && object.yMoveForce >= 128) {
      object.ySpeed = maximumSpeed;
      object.yMoveForce = 0;
    }
  }

  // src/player.ts
  var PlayerState = { Grounded: 0, Jumping: 1, Falling: 2, Climbing: 3 };
  var SMALL_PLAYER_SPRITE_Y_OFFSET = 16;
  var ENTRANCE_FALL_FORCE = 40;
  var MAX_Y_SPEED = 4;
  var DIFF_TO_HALT_JUMP = 1;
  var HORIZONTAL_BUTTONS = Left_Dir | Right_Dir;
  var SolidMTileUpperExt = [16, 97, 136, 196];
  var ClimbMTileUpperExt = [36, 109, 138, 198];
  var WALK_POSES = ["walk1", "walk2", "walk3"];
  var GROWTH_POSES = ["small", "intermediate", "small", "intermediate", "small", "intermediate", "big", "small", "intermediate", "big"];
  function blocksMovement(metatile) {
    return metatile !== 0 && metatile < ClimbMTileUpperExt[metatile >> 6] && metatile !== 95 && metatile !== 96 && !isCoinMetatile(metatile);
  }
  function signedByte(byte) {
    return byte << 24 >> 24;
  }
  var MarioPlayer = class {
    constructor(x, y, form = "small") {
      this.x = x;
      this.y = y;
      this.state = PlayerState.Grounded;
      this.pose = "standing";
      this.xSpeed = 0;
      this.xPositionFraction = 0;
      this.sideCollisionTimer = 0;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.yPositionFraction = 0;
      this.facingDirection = Right_Dir;
      this.movingDirection = 0;
      this.collisionBits = HORIZONTAL_BUTTONS;
      this.xSpeedAbsolute = 0;
      this.xMoveForce = 0;
      this.runningTimer = 0;
      this.runningSpeed = false;
      this.walkFrame = 0;
      this.walkTimer = 0;
      this.walkTimerSet = 7;
      this.climbTicks = 0;
      this.climbSideTimer = 0;
      this.previousJumpHeld = false;
      this.jumpOriginY = 0;
      this.verticalForce = ENTRANCE_FALL_FORCE;
      this.verticalForceDown = ENTRANCE_FALL_FORCE;
      this.growthTimer = 0;
      this.fireTimer = 0;
      this.starTimer = 0;
      this.fireballThrowingTimer = 0;
      this.frame = 0;
      this.injuryPause = 0;
      this.injuryTicks = 0;
      this.crouching = false;
      this.throwingRows = 0;
      this.sidePipeContact = false;
      this.verticalPipeContact = false;
      this.big = form !== "small";
      this.fiery = form === "fire";
    }
    get form() {
      return this.fiery ? "fire" : this.big ? "big" : "small";
    }
    get facingLeft() {
      return (this.facingDirection & Right_Dir) === 0;
    }
    get rightBlocked() {
      return (this.collisionBits & Right_Dir) === 0;
    }
    get isDying() {
      return this.deathTimer !== void 0;
    }
    get isBig() {
      return this.big;
    }
    get isFiery() {
      return this.fiery;
    }
    get isCrouching() {
      return this.big && this.crouching;
    }
    get bigPose() {
      return this.isCrouching && (this.state === PlayerState.Grounded || this.state === PlayerState.Jumping) ? "crouch" : this.pose;
    }
    get spritePalette() {
      return this.paletteWithStar();
    }
    paletteWithStar(starPalette = 0) {
      return this.fireTimer !== 0 && this.fireTimer !== 255 ? this.frame >> 2 & 3 : starPalette;
    }
    get isStarInvincible() {
      return this.starTimer !== 0;
    }
    get starIntervalsRemaining() {
      return this.starTimer;
    }
    startStarInvincibility() {
      this.starTimer = 35;
    }
    tickStarTimer() {
      if (this.starTimer > 0) this.starTimer--;
    }
    starPaletteForFrame(frame) {
      if (!this.isStarInvincible) return 0;
      return frame >> (this.starTimer >= 8 ? 1 : 3) & 3;
    }
    startFireballThrow() {
      this.squareOneCue = Sfx_Fireball;
      this.fireballThrowingTimer = this.walkTimerSet;
      this.walkTimer = this.walkTimerSet - 1;
    }
    updateFireballThrow(buttons) {
      this.throwingRows = 0;
      const timer = this.fireballThrowingTimer;
      this.fireballThrowingTimer = 0;
      if (!this.fiery || this.isFrozen || this.state === PlayerState.Climbing || timer === 0 || this.walkTimer >= timer) return;
      this.fireballThrowingTimer = this.walkTimer;
      this.throwingRows = this.xSpeed !== 0 || (buttons & HORIZONTAL_BUTTONS) !== 0 ? 3 : 4;
    }
    get isFrozen() {
      return this.isDying || this.growthTimer !== 0 || this.fireTimer !== 0 || this.injuryPause !== 0;
    }
    get sizePose() {
      return this.growthFrame === void 0 ? this.big ? "big" : "small" : GROWTH_POSES[this.growthFrame];
    }
    get isSpriteVisible() {
      return this.injuryTicks === 0 || (this.frame & 1) === 0;
    }
    get canTakeEnemyHit() {
      return !this.isStarInvincible && !this.isFrozen && this.injuryTicks === 0;
    }
    get hasLostLife() {
      return this.y >= (this.isDying ? 768 : 1280);
    }
    bounceFromStomp() {
      this.squareOneCue = Sfx_EnemyStomp;
      this.ySpeed = -4;
    }
    takeSquareOneCue() {
      const cue = this.squareOneCue;
      this.squareOneCue = void 0;
      return cue;
    }
    queueSquareOneCue(cue) {
      this.squareOneCue = cue;
    }
    growFromMushroom() {
      if (this.big || this.isFrozen) return;
      this.state = PlayerState.Grounded;
      this.growthTimer = 255;
    }
    applyGrowthPowerUp() {
      if (this.isFrozen || this.fiery) return;
      if (!this.big) {
        this.growFromMushroom();
      } else {
        this.fiery = true;
        this.state = PlayerState.Grounded;
        this.fireTimer = 255;
      }
    }
    overlapsBox(box) {
      if (this.state === PlayerState.Climbing || this.y < 0 || this.y >= 208) return false;
      return this.x + (this.big ? 2 : 3) <= box.right && this.x + (this.big ? 14 : 13) >= box.left && this.y + (this.big && !this.isCrouching ? 8 : 20) <= box.bottom && this.y + 32 >= box.top;
    }
    grabFlagpole(poleX, screenLeftX, keepFacing = false) {
      if (this.x - screenLeftX < 16) this.facingDirection = Left_Dir;
      else if (!keepFacing) this.facingDirection = Right_Dir;
      this.x = poleX + (this.facingLeft ? 7 : -7);
      this.xSpeed = this.xMoveForce = this.xSpeedAbsolute = 0;
      this.state = PlayerState.Climbing;
      this.pose = "climb1";
    }
    updateClimbing(buttons) {
      const down = (buttons & Down_Dir) !== 0;
      const index = down ? 2 : 0;
      this.ySpeed = Climb_Y_SpeedData[index];
      this.yMoveForce = Climb_Y_MForceData[index];
      const fraction = this.yPositionFraction + this.yMoveForce;
      this.yPositionFraction = fraction & 255;
      this.y += this.ySpeed + (fraction >> 8);
      this.pose = down && (this.climbTicks++ >> 2 & 1) !== 0 ? "climb2" : "climb1";
      if ((buttons & this.collisionBits & Right_Dir) === 0) {
        this.climbSideTimer = 0;
      } else if (this.climbSideTimer === 0) {
        this.x += this.facingLeft ? 4 : 14;
        this.facingDirection = Left_Dir;
        this.climbSideTimer = 24;
      }
    }
    takeEnemyHit() {
      if (!this.canTakeEnemyHit) return;
      if (!this.big) {
        this.dieFromEnemy();
        return;
      }
      this.big = false;
      this.fiery = false;
      this.injuryPause = 15;
      this.injuryTicks = 8 * 21;
      this.queueSquareOneCue(Sfx_PipeDown_Injury);
    }
    dieFromEnemy() {
      this.startDeath();
    }
    dieFromTimeUp() {
      this.big = this.fiery = false;
      this.growthFrame = void 0;
      this.growthTimer = this.fireTimer = 0;
      this.startDeath();
    }
    startDeath() {
      this.xSpeed = 0;
      this.ySpeed = -4;
      this.state = PlayerState.Jumping;
      this.deathTimer = 255;
    }
    step(blocks, buttons = 0, scrollView, blockObjects, pipeMotion) {
      this.frame++;
      this.flagpoleContact = void 0;
      this.sidePipeContact = false;
      this.verticalPipeContact = false;
      if (this.deathTimer !== void 0) {
        if (this.deathTimer > 0) this.deathTimer--;
        if (this.deathTimer < 240 && !this.hasLostLife) imposeGravity(this, 40, MAX_Y_SPEED);
        return;
      }
      if (this.growthTimer !== 0) {
        this.stepGrowth();
        return;
      }
      if (this.fireTimer !== 0) {
        if (--this.fireTimer === 192) this.fireTimer = 0;
        return;
      }
      if (this.injuryPause !== 0) {
        this.injuryPause--;
        return;
      }
      if (this.injuryTicks !== 0) this.injuryTicks--;
      if (this.runningTimer > 0) this.runningTimer--;
      if (this.sideCollisionTimer > 0) this.sideCollisionTimer--;
      if (this.walkTimer > 0) this.walkTimer--;
      if (this.climbSideTimer > 0) this.climbSideTimer--;
      if (pipeMotion === "entering" || pipeMotion === "exiting") {
        const aligned = (this.x & 15) === 0;
        this.xSpeed = aligned ? 0 : 8;
        if (aligned) buttons = 0;
      }
      if (this.state === PlayerState.Grounded && (buttons & Down_Dir) !== 0 && (buttons & HORIZONTAL_BUTTONS) !== 0) {
        buttons &= ~(Down_Dir | HORIZONTAL_BUTTONS);
      }
      if (!this.big || this.state === PlayerState.Grounded) this.crouching = this.big && (buttons & Down_Dir) !== 0;
      const directions = buttons & HORIZONTAL_BUTTONS;
      const previousX = this.x;
      if (this.state === PlayerState.Climbing) {
        this.updateClimbing(buttons);
        if ((directions & Right_Dir) === 0) return;
      } else {
        this.moveOnLand(buttons, directions, pipeMotion === "approach" || pipeMotion === "entering");
      }
      const bounds = scrollView?.(this.x - previousX);
      if (bounds && (this.x < bounds.minX || this.x > bounds.maxX)) {
        const leavingLeft = this.x < bounds.minX;
        this.x = leavingLeft ? bounds.minX : bounds.maxX;
        if (directions !== (leavingLeft ? Right_Dir : Left_Dir)) this.xSpeed = 0;
      }
      this.checkBackground(blocks, blockObjects, (buttons & Down_Dir) !== 0);
      this.updatePose(directions);
    }
    moveOnLand(buttons, directions, pipeIntro) {
      const jumpHeld = (buttons & A_Button) !== 0;
      const heldAcrossTicks = jumpHeld && this.previousJumpHeld;
      if (jumpHeld && !this.previousJumpHeld && this.state === PlayerState.Grounded) this.startJump();
      this.previousJumpHeld = jumpHeld;
      this.moveHorizontally(buttons, directions, pipeIntro);
      if (this.state !== PlayerState.Grounded) {
        const risen = this.jumpOriginY - this.y & 255;
        if (this.state === PlayerState.Falling || this.ySpeed >= 0 || !heldAcrossTicks && risen >= DIFF_TO_HALT_JUMP) {
          this.verticalForce = this.verticalForceDown;
        }
        imposeGravity(this, this.verticalForce, MAX_Y_SPEED);
      }
    }
    stepGrowth() {
      this.growthTimer--;
      if (this.growthTimer === 248) {
        this.big = true;
        this.growthFrame = 0;
        this.walkFrame = 0;
      }
      if (this.growthFrame !== void 0 && (this.frame & 3) === 0) {
        this.growthFrame++;
        if (this.growthFrame === GROWTH_POSES.length) {
          this.growthFrame = void 0;
          this.pose = "standing";
        }
      }
      if (this.growthTimer === 196) this.growthTimer = 0;
    }
    moveHorizontally(buttons, directions, pipeIntro) {
      const onGround = this.state === PlayerState.Grounded;
      const runHeld = (buttons & B_Button) !== 0;
      let speedIndex = 1;
      let frictionIndex = this.runningSpeed || this.xSpeedAbsolute >= 33 ? 2 : 1;
      if (onGround && directions === this.movingDirection && (runHeld || this.runningTimer > 0)) {
        if (runHeld) this.runningTimer = 10;
        speedIndex = frictionIndex = 0;
      } else if (!onGround && this.xSpeedAbsolute >= 25) {
        speedIndex = frictionIndex = 0;
      }
      const friction = FrictionData[frictionIndex] * (this.facingDirection === this.movingDirection ? 1 : 2);
      if (onGround) {
        this.updateGroundMotion(buttons, directions);
        if (directions !== 0) this.facingDirection = directions;
      }
      if (onGround || directions !== 0) {
        const allowed = directions & this.collisionBits;
        const sign = allowed !== 0 ? (allowed & Right_Dir) !== 0 ? 1 : -1 : -Math.sign(this.xSpeed);
        const force = this.xMoveForce + sign * friction;
        this.xMoveForce = force & 255;
        this.xSpeed += force >> 8;
        if (sign > 0) this.xSpeed = Math.min(this.xSpeed, MaxRightXSpdData[pipeIntro ? 3 : speedIndex]);
        if (sign < 0) this.xSpeed = Math.max(this.xSpeed, signedByte(MaxLeftXSpdData[speedIndex]));
        this.xSpeedAbsolute = Math.abs(this.xSpeed);
      }
      moveObjectHorizontally(this);
      if (this.xSpeed !== 0) this.movingDirection = this.xSpeed < 0 ? Left_Dir : Right_Dir;
    }
    updateGroundMotion(buttons, directions) {
      this.walkTimerSet = this.xSpeedAbsolute >= 28 ? 2 : this.xSpeedAbsolute >= 14 ? 4 : 7;
      if (this.xSpeedAbsolute >= 28) {
        this.runningSpeed = true;
      } else if ((buttons & (B_Button | HORIZONTAL_BUTTONS)) !== 0) {
        if (directions === this.movingDirection) {
          this.runningSpeed = false;
        } else if (this.xSpeedAbsolute < 11) {
          this.movingDirection = this.facingDirection;
          this.xSpeed = this.xMoveForce = 0;
        }
      }
    }
    checkBackground(blocks, blockObjects, down) {
      if (this.state === PlayerState.Grounded || this.state === PlayerState.Climbing) this.state = PlayerState.Falling;
      this.collisionBits = HORIZONTAL_BUTTONS;
      if (this.y < 0 || this.y >= 207) return;
      if (this.checkHead(blocks, blockObjects)) return;
      const footRow = this.y >> 4;
      const leftColumn = this.x + 3 >> 4;
      const rightColumn = this.x + 12 >> 4;
      const left = blocks.getMetatile(leftColumn, footRow);
      const footColumn = left !== 0 ? leftColumn : rightColumn;
      const metatile = left || blocks.getMetatile(footColumn, footRow);
      if (isCoinMetatile(metatile) && blockObjects?.tryCollectCoin(footColumn, footRow)) return;
      if (blocksMovement(metatile) && metatile !== 197 && this.ySpeed >= 0) {
        if ((this.y & 15) >= 5) {
          this.impedeMovement(this.movingDirection);
          return;
        }
        this.y &= 240;
        this.ySpeed = this.yMoveForce = 0;
        this.state = PlayerState.Grounded;
        this.verticalPipeContact = down && left === 16 && blocks.getMetatile(rightColumn, footRow) === 17;
      }
      if (this.y < 8) return;
      const upperSide = this.big && !this.isCrouching && this.y >= 32;
      if (upperSide && this.checkSide(blocks, 2, this.y + 8, Left_Dir, blockObjects, true)) return;
      const sideY = this.y + 24;
      if (this.checkSide(blocks, 2, sideY, Left_Dir, blockObjects)) return;
      if (upperSide && this.checkSide(blocks, 13, this.y + 8, Right_Dir, blockObjects, true)) return;
      this.checkSide(blocks, 13, sideY, Right_Dir, blockObjects);
    }
    checkSide(blocks, xOffset, y, direction, blockObjects, upper = false) {
      const column = this.x + xOffset >> 4;
      const row = y - 32 >> 4;
      const metatile = blocks.getMetatile(column, row);
      if (upper && metatile >= 36 && metatile <= 38) return false;
      if (upper && (metatile === 28 || metatile === 107)) return false;
      if (metatile === 36 || metatile === 37) {
        const offset = this.x & 15;
        if (offset >= 6 && offset < 10) this.flagpoleContact = column;
      } else if (isCoinMetatile(metatile)) {
        blockObjects?.tryCollectCoin(column, row);
      } else if (this.state === PlayerState.Grounded && !this.facingLeft && (metatile === 31 || metatile === 108)) {
        this.sidePipeContact = true;
      } else if (blocksMovement(metatile)) {
        this.impedeMovement(direction);
      }
      return metatile !== 0;
    }
    impedeMovement(direction) {
      const right = direction === Right_Dir;
      if (right ? this.xSpeed >= 0 : this.xSpeed <= 0) {
        this.x += right ? -1 : 1;
        this.xSpeed = 0;
        this.sideCollisionTimer = 16;
      }
      this.collisionBits &= ~(right ? Right_Dir : Left_Dir);
    }
    updatePose(directions) {
      if (this.state === PlayerState.Falling) {
        this.pose = WALK_POSES[this.walkFrame];
        return;
      }
      if (this.bigPose === "crouch") {
        this.pose = "standing";
      } else if (this.state === PlayerState.Jumping) {
        this.pose = "jump";
      } else if (this.xSpeed === 0 && directions === 0) {
        this.pose = "standing";
      } else if (this.xSpeedAbsolute >= 9 && (this.movingDirection & this.facingDirection) === 0) {
        this.pose = "skid";
      } else {
        this.pose = WALK_POSES[this.walkFrame];
        if (this.walkTimer === 0) {
          this.walkTimer = this.walkTimerSet;
          this.walkFrame = (this.walkFrame + 1) % WALK_POSES.length;
        }
        return;
      }
      this.walkFrame = 0;
    }
    startJump() {
      this.squareOneCue = this.big ? Sfx_BigJump : Sfx_SmallJump;
      let index = 0;
      for (const threshold of [9, 16, 25, 28]) {
        if (this.xSpeedAbsolute >= threshold) index++;
      }
      this.state = PlayerState.Jumping;
      this.jumpOriginY = this.y;
      this.yPositionFraction = 0;
      this.yMoveForce = InitMForceData[index];
      this.ySpeed = signedByte(PlayerYSpdData[index]);
      this.verticalForce = JumpMForceData[index];
      this.verticalForceDown = FallMForceData[index];
    }
    checkHead(blocks, blockObjects) {
      const tall = this.big && !this.isCrouching;
      if (this.y < (tall ? 32 : 16)) return false;
      const column = this.x + 8 >> 4;
      const row = this.y + (tall ? 4 : 18) - 32 >> 4;
      const metatile = blocks.getMetatile(column, row);
      if (isCoinMetatile(metatile)) return blockObjects?.tryCollectCoin(column, row) ?? false;
      if (metatile === 0 || this.ySpeed >= 0 || (this.y & 15) < 4) return false;
      if (metatile === STRUCK_BLOCK_METATILE || metatile >= SolidMTileUpperExt[metatile >> 6]) {
        if (metatile !== 38) this.squareOneCue = Sfx_Bump;
        this.ySpeed = 1;
      } else {
        const hit = blockObjects?.tryHit(column, row, metatile, this.big);
        if (hit === "bumped") this.squareOneCue = Sfx_Bump;
        this.ySpeed = hit === "shattered" ? -2 : blockObjects !== void 0 && hit === void 0 ? 1 : 0;
      }
      return false;
    }
  };

  // src/musicSequencer.ts
  function packedLengthIndex(value) {
    return (value & 1) << 2 | value >> 6;
  }
  function readByte(bytes, offset, table) {
    const value = bytes[offset];
    if (value === void 0) throw new RangeError(`Music: ${table} offset ${offset} is out of bounds`);
    return value;
  }
  var MusicSequencer = class {
    constructor(music, loopFrom, lengthOffset = 0, triangleMode = "normal", noiseEnabled = false) {
      this.music = music;
      this.loopFrom = loopFrom;
      this.lengthOffset = lengthOffset;
      this.triangleMode = triangleMode;
      this.noiseEnabled = noiseEnabled;
      this.section = 0;
      this.lengthBase = 0;
      this.address = 0;
      this.offset = 0;
      this.noteLength = 0;
      this.remaining = 1;
      this.sectionStarted = false;
      this.squareOneOffset = 0;
      this.squareOneRemaining = 1;
      this.squareOneSweep = 127;
      this.triangleOffset = 0;
      this.triangleEnabled = false;
      this.triangleRemaining = 1;
      this.triangleLength = 0;
      this.triangleControl = 0;
      this.triangleDivider = null;
      this.noiseStart = 0;
      this.noiseOffset = 0;
      this.noiseRemaining = 1;
      if (music.headerOrder.length === 0 || loopFrom !== null && (!Number.isInteger(loopFrom) || loopFrom < 0 || loopFrom >= music.headerOrder.length)) {
        throw new RangeError("Music has no header at the requested loop position");
      }
      this.loadHeader();
    }
    get finished() {
      return this.section === this.music.headerOrder.length;
    }
    resumeAfterWarning(lengthOffset) {
      this.section = this.loopFrom === 1 && this.section + 1 < this.music.headerOrder.length ? this.section + 1 : this.loopFrom ?? 0;
      this.lengthOffset = lengthOffset;
      this.remaining = 1;
      this.loadHeader();
    }
    step() {
      if (this.finished) return void 0;
      const squareTwo = this.stepSquareTwo();
      if (this.finished) return void 0;
      const squareOne = this.stepSquareOne();
      const triangle = this.stepTriangle();
      const noise = this.stepNoise();
      const sectionStarted = this.sectionStarted;
      this.sectionStarted = false;
      if (sectionStarted || squareOne || squareTwo || triangle || noise) return { sectionStarted, squareOne, squareTwo, triangle, noise };
    }
    stepSquareTwo() {
      if (--this.remaining !== 0) return void 0;
      let note = this.readStream();
      if (note === 0) {
        if (++this.section === this.music.headerOrder.length) {
          if (this.loopFrom === null) return void 0;
          this.section = this.loopFrom;
        }
        this.loadHeader();
        note = this.readStream();
        if (note === 0) throw new RangeError("Square-2 music section cannot be empty");
      }
      if ((note & 128) !== 0) {
        this.noteLength = this.readLength(note & 7);
        note = this.readStream();
        if (note === 0 || (note & 128) !== 0) throw new RangeError("Square-2 music length must be followed by a note or rest");
      }
      if (this.noteLength === 0) throw new RangeError("Square-2 music note has no positive length");
      this.remaining = this.noteLength;
      return { divider: this.readDivider(note), ticks: this.noteLength };
    }
    stepSquareOne() {
      if (this.squareOneOffset === 0 || --this.squareOneRemaining !== 0) return void 0;
      let writesControl = false;
      for (let read = 0; read < 256; read++) {
        const packed = this.readStreamAt(this.squareOneOffset);
        this.squareOneOffset = this.squareOneOffset + 1 & 255;
        if (packed === 0) {
          this.squareOneSweep = 148;
          writesControl = true;
          continue;
        }
        const ticks = this.readLength(packedLengthIndex(packed));
        this.squareOneRemaining = ticks;
        return { divider: this.readDivider(packed & 62), ticks, sweep: this.squareOneSweep, writesControl };
      }
      throw new RangeError("Square-1 music stream has no note after its control bytes");
    }
    stepNoise() {
      if (this.noiseStart === 0 || --this.noiseRemaining !== 0) return void 0;
      let packed = this.readStreamAt(this.noiseOffset);
      if (packed === 0) {
        this.noiseOffset = this.noiseStart;
        packed = this.readStreamAt(this.noiseOffset);
        if (packed === 0) throw new RangeError("Noise music section cannot have an empty beat loop");
      }
      this.noiseOffset = this.noiseOffset + 1 & 255;
      const ticks = this.readLength(packedLengthIndex(packed));
      this.noiseRemaining = ticks;
      const kind = packed & 62;
      return { ticks, beat: kind === 48 ? "long" : kind === 32 ? "strong" : (kind & 16) !== 0 ? "short" : "rest" };
    }
    stepTriangle() {
      if (!this.triangleEnabled || --this.triangleRemaining !== 0) return void 0;
      let note = this.readTriangleByte();
      if ((note & 128) !== 0) {
        this.triangleLength = this.readLength(note & 7);
        this.triangleControl = 31;
        note = this.readTriangleByte();
        if ((note & 128) !== 0) throw new RangeError("Triangle music length must be followed by a note or stop");
      }
      if (note === 0) {
        this.triangleRemaining = 256;
        this.triangleControl = 0;
        return { divider: null, ticks: 256, linearControl: 0 };
      }
      if (this.triangleLength === 0) throw new RangeError("Triangle music note has no positive length");
      this.triangleRemaining = this.triangleLength;
      if (this.triangleMode === "long-notes" || this.triangleMode === "castle-clear") {
        this.triangleControl = this.triangleLength >= 18 ? 255 : this.triangleMode === "castle-clear" ? 15 : 31;
      }
      this.triangleDivider = this.readDivider(note) ?? this.triangleDivider;
      return { divider: this.triangleDivider, ticks: this.triangleLength, linearControl: this.triangleControl };
    }
    readLength(index) {
      const ticks = readByte(this.music.noteLengths, this.lengthBase + index + this.lengthOffset & 255, "note length");
      if (ticks === 0) throw new RangeError("Music note has no positive length");
      return ticks;
    }
    readDivider(note) {
      const registers = this.music.frequencyRegisters;
      const low = readByte(registers, note + 1, "frequency");
      return low === 0 ? null : (readByte(registers, note, "frequency") & 7) << 8 | low;
    }
    loadHeader() {
      const { headers, headerOrder } = this.music;
      const offset = headerOrder[this.section];
      this.lengthBase = readByte(headers, offset, "header");
      this.address = readByte(headers, offset + 1, "header") | readByte(headers, offset + 2, "header") << 8;
      this.offset = 0;
      this.sectionStarted = true;
      this.squareOneOffset = readByte(headers, offset + 4, "square-1 header");
      this.squareOneRemaining = 1;
      this.squareOneSweep = 127;
      this.triangleOffset = readByte(headers, offset + 3, "triangle header");
      this.triangleEnabled = this.triangleOffset !== 0 || this.triangleMode === "shared";
      this.triangleRemaining = 1;
      this.triangleControl = 0;
      this.triangleDivider = null;
      this.noiseStart = this.noiseEnabled ? readByte(headers, offset + 5, "noise header") : 0;
      this.noiseOffset = this.noiseStart;
      this.noiseRemaining = 1;
    }
    readStream() {
      const value = this.readStreamAt(this.offset);
      this.offset = this.offset + 1 & 255;
      return value;
    }
    readStreamAt(offset) {
      return readByte(this.music.data, this.address + offset & 65535, "stream");
    }
    readTriangleByte() {
      const value = this.readStreamAt(this.triangleOffset);
      this.triangleOffset = this.triangleOffset + 1 & 255;
      return value;
    }
  };

  // src/gameAudio.ts
  var CPU_RATE = 1789773;
  var FRAME_SECONDS = 1 / NTSC_FRAME_RATE;
  var QUARTER_FRAME_RATE = CPU_RATE / 7457.5;
  var DUTY = [0.125, 0.25, 0.5, 0.75];
  var PAUSE_PROGRAM = {
    divider: 84,
    counter: 42,
    phases: [
      { frame: 0, control: 132, sweep: 127 },
      { frame: 6, divider: 106 },
      { frame: 12, divider: 84 },
      { frame: 18, divider: 106 }
    ]
  };
  var JUMP_PHASES = [
    { frame: 0, control: 130, sweep: 167 },
    { frame: 3, control: 95, sweep: 246 },
    { frame: 8, control: 72, sweep: 188 }
  ];
  var BUMP_PHASES = [
    { frame: 0, control: 158, sweep: 147 },
    { frame: 4, sweep: 187 }
  ];
  var STOMP_ENVELOPE = [147, 149, 151, 154, 144, 144, 146, 148, 149, 150, 152, 155];
  var POWER_UP_REVEAL_DIVIDERS = [
    427,
    void 0,
    285,
    269,
    403,
    void 0,
    269,
    254,
    380,
    void 0,
    254,
    239,
    359,
    void 0,
    239,
    226
  ];
  var POWER_UP_PICKUP_DIVIDERS = [
    213,
    285,
    213,
    169,
    142,
    106,
    142,
    269,
    213,
    179,
    134,
    179,
    134,
    106,
    89,
    67,
    89,
    239,
    190,
    160,
    119,
    160,
    119,
    95,
    80,
    59,
    80
  ];
  var SQUARE_ONE_PROGRAMS = {
    [Sfx_SmallJump]: { divider: 254, counter: 40, phases: JUMP_PHASES },
    [Sfx_BigJump]: { divider: 380, counter: 40, phases: JUMP_PHASES },
    [Sfx_Bump]: { divider: 570, counter: 10, phases: BUMP_PHASES },
    [Sfx_Fireball]: { divider: 570, counter: 5, phases: [{ frame: 0, control: 158, sweep: 153 }] },
    [Sfx_Flagpole]: { divider: 508, counter: 64, phases: [{ frame: 0, control: 153, sweep: 188 }] },
    [Sfx_PipeDown_Injury]: {
      divider: 84,
      counter: 47,
      phases: [
        { frame: 0, control: 144, sweep: 127 },
        // Write the tone only when (counter & $0b) == $08.
        ...[3, 7, 19, 23, 35, 39].map((frame) => ({ frame, control: 154, sweep: 145, divider: 84 }))
      ]
    },
    [Sfx_EnemyStomp]: {
      divider: 254,
      counter: 14,
      phases: [
        { frame: 0, control: 146, sweep: 156 },
        ...STOMP_ENVELOPE.map((control, index) => ({
          frame: index + 1,
          control,
          dividerLow: index + 1 === 8 ? 158 : void 0
        }))
      ]
    },
    [Sfx_EnemySmack]: {
      divider: 239,
      counter: 14,
      phases: [
        { frame: 0, control: 159, sweep: 203 },
        { frame: 1, control: 144 },
        { frame: 6, control: 159, dividerLow: 160 },
        { frame: 7, control: 144 }
      ]
    }
  };
  var SQUARE_TWO_PROGRAMS = {
    [Sfx_CoinGrab]: {
      divider: 113,
      counter: 53,
      phases: [{ frame: 0, control: 141, sweep: 127 }, { frame: 5, dividerLow: 84 }]
    },
    [Sfx_TimerTick]: {
      divider: 113,
      counter: 6,
      phases: [{ frame: 0, control: 152, sweep: 127 }]
    },
    [Sfx_Blast]: {
      divider: 761,
      counter: 32,
      phases: [{ frame: 0, control: 159, sweep: 148 }, { frame: 8, sweep: 147, divider: 380 }]
    },
    [Sfx_GrowPowerUp]: {
      divider: POWER_UP_REVEAL_DIVIDERS[0],
      counter: POWER_UP_REVEAL_DIVIDERS.length * 2,
      phases: [
        { frame: 0, control: 157, sweep: 127 },
        // The secondary counter starts at one, so only the first entry lasts one tick.
        ...POWER_UP_REVEAL_DIVIDERS.slice(1).flatMap((divider, index) => divider === void 0 ? [] : [{ frame: index * 2 + 1, divider }, { frame: index * 2 + 2, divider }])
      ]
    },
    [Sfx_PowerUpGrab]: {
      divider: POWER_UP_PICKUP_DIVIDERS[0],
      counter: POWER_UP_PICKUP_DIVIDERS.length * 2,
      phases: [
        { frame: 0, control: 93, sweep: 127 },
        ...POWER_UP_PICKUP_DIVIDERS.slice(1).map((divider, index) => ({ frame: (index + 1) * 2, divider }))
      ]
    },
    [Sfx_ExtraLife]: {
      divider: 100,
      counter: 48,
      phases: [
        { frame: 0, control: 130, sweep: 127 },
        { frame: 8, divider: 80 },
        { frame: 16, divider: 53 },
        { frame: 24, divider: 59 },
        { frame: 32, divider: 47 },
        { frame: 40, divider: 42 }
      ]
    }
  };
  function synthesizeSquareOneCue(cue, sampleRate) {
    return synthesizePulse(SQUARE_ONE_PROGRAMS[cue], sampleRate, 1);
  }
  function synthesizeSquareTwoCue(cue, sampleRate) {
    return synthesizePulse(SQUARE_TWO_PROGRAMS[cue], sampleRate, 2);
  }
  function synthesizePulse({ divider, counter, phases }, sampleRate, channel, controlWrites = []) {
    const samples = new Float32Array(Math.round((counter - 1) * sampleRate / NTSC_FRAME_RATE));
    let period = divider;
    let phaseIndex = 0;
    let controlWriteIndex = 0;
    let { control, sweep } = phases[0];
    let pulsePhase = 0;
    let envelope = 15;
    let envelopeDivider = control & 15;
    let sweepDivider = 0;
    let reloadSweep = true;
    let quarterFrame = 1;
    const fadeSamples = sampleRate * 2e-3;
    for (let i = 0; i < samples.length; i++) {
      const time = i / sampleRate;
      const next = phases[phaseIndex + 1];
      if (next && time * NTSC_FRAME_RATE >= next.frame) {
        phaseIndex++;
        if (next.control !== void 0) control = next.control;
        if (next.sweep !== void 0) {
          sweep = next.sweep;
          reloadSweep = true;
        }
        if (next.divider !== void 0) {
          period = next.divider;
          pulsePhase = 0;
          envelope = 15;
          envelopeDivider = control & 15;
        } else if (next.dividerLow !== void 0) {
          period = period & 1792 | next.dividerLow;
        }
      }
      const write = controlWrites[controlWriteIndex];
      if (write && time * NTSC_FRAME_RATE >= write.frame) {
        controlWriteIndex++;
        control = write.control;
        sweep = write.sweep;
        reloadSweep = true;
      }
      while (time * QUARTER_FRAME_RATE >= quarterFrame) {
        if (envelopeDivider === 0) {
          envelopeDivider = control & 15;
          envelope = Math.max(0, envelope - 1);
        } else {
          envelopeDivider--;
        }
        if ((quarterFrame & 1) === 0) {
          const change = period >> (sweep & 7);
          const swept = period + ((sweep & 8) === 0 ? change : -change - Number(channel === 1));
          if ((sweep & 128) !== 0 && (sweep & 7) !== 0 && sweepDivider === 0 && swept >= 8 && swept <= 2047) period = swept;
          if (sweepDivider === 0 || reloadSweep) {
            sweepDivider = sweep >> 4 & 7;
            reloadSweep = false;
          } else {
            sweepDivider--;
          }
        }
        quarterFrame++;
      }
      const duty = DUTY[control >> 6];
      const volume = (control & 16) !== 0 ? control & 15 : envelope;
      const fade = Math.min(1, (samples.length - i - 1) / fadeSamples);
      const muted = (sweep & 136) === 128 && period + (period >> (sweep & 7)) > 2047;
      samples[i] = muted ? 0 : ((pulsePhase < duty ? 1 : 0) - duty) * (volume / 15) * 0.2 * fade;
      pulsePhase = (pulsePhase + CPU_RATE / (16 * (period + 1) * sampleRate)) % 1;
    }
    return samples;
  }
  var NOISE_PERIODS = [4, 8, 16, 32, 64, 96, 128, 160, 202, 254, 380, 508, 762, 1016, 2034, 4068];
  var SHATTER_PERIOD_INDEX = [1, 14, 14, 13, 11, 6, 12, 15, 10, 9, 3, 13, 8, 13, 6, 12];
  var SHATTER_VOLUME = [5, 6, 6, 7, 7, 8, 9, 9, 10, 10, 12, 13, 13, 14, 14, 15];
  var SHATTER_TICKS = 31;
  function synthesizeNoise(sampleRate, seconds, firstSample, initialPeriod, periodAt, volumeAt) {
    const samples = new Float32Array(Math.round(seconds * sampleRate));
    let shiftRegister = 1;
    let cyclesUntilShift = initialPeriod;
    for (let i = firstSample; i < samples.length; i++) {
      const fade = Math.min(1, (samples.length - i - 1) / (sampleRate * 2e-3));
      samples[i] = ((shiftRegister & 1) === 0 ? 1 : -1) * volumeAt(i) / 15 * 0.1 * fade;
      cyclesUntilShift -= CPU_RATE / sampleRate;
      const period = periodAt(i);
      while (cyclesUntilShift <= 0) {
        const feedback = (shiftRegister ^ shiftRegister >> 1) & 1;
        shiftRegister = shiftRegister >> 1 | feedback << 14;
        cyclesUntilShift += period;
      }
    }
    return samples;
  }
  function synthesizeBrickShatter(sampleRate) {
    const tableIndex = (sample) => 32 - Math.floor(sample * NTSC_FRAME_RATE / sampleRate) >> 1;
    return synthesizeNoise(
      sampleRate,
      SHATTER_TICKS * FRAME_SECONDS,
      Math.ceil(sampleRate / NTSC_FRAME_RATE),
      NOISE_PERIODS[SHATTER_PERIOD_INDEX[15]],
      (sample) => NOISE_PERIODS[SHATTER_PERIOD_INDEX[tableIndex(sample)]],
      (sample) => SHATTER_VOLUME[tableIndex(sample)]
    );
  }
  function stopVoice(voice, time) {
    voice.source?.stop(time);
    voice.source = void 0;
  }
  function stopMusic(voice, time) {
    if (!voice.playingMusic) return;
    stopVoice(voice, time);
    voice.playingMusic = false;
  }
  var MUSIC_CONTROLS = {
    area: [144, 152, 151, 150, 149, 149, 148, 148, 144],
    waterEvent: [
      144,
      145,
      146,
      146,
      147,
      147,
      147,
      148,
      148,
      148,
      148,
      148,
      148,
      149,
      149,
      149,
      149,
      149,
      149,
      150,
      150,
      150,
      150,
      150,
      150,
      150,
      150,
      150,
      150,
      150,
      150,
      150,
      150,
      150,
      150,
      150,
      149,
      149,
      148,
      147,
      21
    ].reverse(),
    castleClear: [144, 155, 154, 153, 152],
    hardware: [130]
  };
  function eventEnvelope(track) {
    if (track === EndOfCastleMusic) return "castleClear";
    if (track === DeathMusic || track === AltGameOverMusic) return "hardware";
    return "waterEvent";
  }
  function musicPulseProgram(divider, ticks, sweep, envelope) {
    const controls = MUSIC_CONTROLS[envelope];
    return {
      divider,
      counter: ticks + 1,
      phases: [
        { frame: 0, control: controls[0], sweep },
        ...controls.slice(1, ticks).map((control, index) => ({ frame: index + 1, control }))
      ]
    };
  }
  function synthesizeTriangleNote(divider, ticks, control, sampleRate) {
    const seconds = ticks * FRAME_SECONDS;
    const gate = (control & 128) !== 0 ? seconds : (control & 127) / QUARTER_FRAME_RATE;
    const samples = new Float32Array(Math.round(Math.min(seconds, gate) * sampleRate));
    const phaseStep = CPU_RATE / ((divider + 1) * sampleRate);
    for (let i = 0; i < samples.length; i++) {
      const step = Math.floor(i * phaseStep) & 31;
      const level = step < 16 ? 15 - step : step - 16;
      const fade = Math.min(1, (samples.length - i - 1) / (sampleRate * 2e-3));
      samples[i] = (level / 7.5 - 1) * 0.1 * fade;
    }
    return samples;
  }
  var GameAudio = class {
    constructor(musicTracks, eventTracks) {
      this.musicTracks = musicTracks;
      this.eventTracks = eventTracks;
      this.areaEnvelope = "area";
      this.eventEnvelope = "waterEvent";
      this.musicLengthOffset = 0;
      this.paused = false;
      this.resumeTicks = 0;
      this.nextAudioTick = 0;
      this.squareTwoLockedUntil = 0;
      this.squareOne = { buffers: /* @__PURE__ */ new Map(), playingMusic: false, effectUntil: 0 };
      this.squareTwo = { buffers: /* @__PURE__ */ new Map(), playingMusic: false, effectUntil: 0 };
      this.triangle = { buffers: /* @__PURE__ */ new Map() };
      this.noise = { buffers: /* @__PURE__ */ new Map(), playingMusic: false, effectUntil: 0 };
    }
    get eventMusicActive() {
      return this.eventMusic !== void 0;
    }
    async activate() {
      const context = this.context ??= new AudioContext();
      if (context.state !== "running") await context.resume();
    }
    step(cues, musicArea, paused = false) {
      const musicEnabled = this.musicTracks !== void 0 || this.eventTracks !== void 0;
      const pauseChanged = this.paused !== paused;
      const pauseAudio = paused || pauseChanged || this.resumeTicks > 0;
      const context = this.context;
      const now = context?.currentTime ?? 0;
      const start = this.nextAudioTick > now ? this.nextAudioTick : now + FRAME_SECONDS;
      if (context) this.nextAudioTick = start + FRAME_SECONDS;
      if (pauseAudio) {
        this.queuedAreaMusic = cues?.areaMusic ?? this.queuedAreaMusic;
        this.queuedEventMusic = cues?.eventMusic ?? this.queuedEventMusic;
        if (pauseChanged) {
          this.paused = paused;
          this.resumeTicks = paused ? 0 : PAUSE_PROGRAM.counter - 1;
          if (context) {
            stopVoice(this.triangle, start);
            for (const voice of [this.squareOne, this.squareTwo, this.noise]) {
              stopVoice(voice, start);
              voice.playingMusic = false;
              voice.effectUntil = 0;
            }
            this.playVoice(context, start, this.squareOne, "pause", (_, rate) => synthesizePulse(PAUSE_PROGRAM, rate, 1));
          }
          this.squareTwoLockedUntil = 0;
          this.squareOnePlayback = void 0;
        } else if (this.resumeTicks > 0) {
          this.resumeTicks--;
        }
        return;
      }
      const areaChanged = musicEnabled && musicArea !== this.musicArea;
      const requestedArea = cues?.areaMusic ?? this.queuedAreaMusic;
      const areaRequested = requestedArea !== void 0 && this.musicTracks !== void 0 && (requestedArea !== StarPowerMusic || this.musicTracks[requestedArea] !== void 0);
      const event = cues?.eventMusic ?? this.queuedEventMusic;
      this.queuedAreaMusic = void 0;
      this.queuedEventMusic = void 0;
      const eventData = event === void 0 || event === Silence ? void 0 : this.eventTracks?.[event];
      const eventRequested = musicEnabled && (event === Silence || eventData !== void 0);
      if (event !== Silence || musicArea === void 0 || !areaChanged) this.musicArea = musicArea;
      let undergroundLoaded = false;
      if (eventRequested) {
        if (event !== TimeRunningOutMusic || this.eventMusic || this.areaMusic?.finished) this.areaMusic = void 0;
        this.musicLengthOffset = event === TimeRunningOutMusic ? 8 : 0;
        if (event !== void 0) this.eventEnvelope = eventEnvelope(event);
        this.eventMusic = eventData ? new MusicSequencer(
          eventData,
          event === VictoryMusic ? 0 : null,
          this.musicLengthOffset,
          event === EndOfCastleMusic ? "castle-clear" : event !== void 0 && (event & 110) !== 0 ? "long-notes" : "normal"
        ) : void 0;
      } else if (areaChanged || areaRequested) {
        const track = areaRequested ? requestedArea : musicArea?.musicTrack;
        const data = track === void 0 ? void 0 : this.musicTracks?.[track];
        undergroundLoaded = track === UndergroundMusic && data !== void 0;
        this.eventMusic = void 0;
        this.areaEnvelope = track === WaterMusic ? "waterEvent" : "area";
        this.areaMusic = data ? new MusicSequencer(
          data,
          track === PipeIntroMusic ? null : track === GroundMusic ? 1 : 0,
          this.musicLengthOffset,
          track === CastleMusic || track === WaterMusic ? "long-notes" : track === UndergroundMusic ? "shared" : "normal",
          track !== void 0 && (track & 243) !== 0
        ) : void 0;
      }
      const sequence = this.eventMusic ?? this.areaMusic;
      let notes = sequence?.step();
      if (this.eventMusic?.finished) {
        this.eventMusic = void 0;
        this.areaMusic?.resumeAfterWarning(this.musicLengthOffset);
        notes = this.areaMusic?.step();
      }
      if (!context || !cues && !musicEnabled) return;
      if (areaChanged || areaRequested || eventRequested || notes?.sectionStarted || sequence?.finished) {
        stopMusic(this.squareOne, start);
        stopMusic(this.squareTwo, start);
        stopVoice(this.triangle, start);
        stopMusic(this.noise, start);
      }
      const squareOneEffect = cues?.squareOne;
      if (squareOneEffect !== void 0) {
        this.playSquareOneEffect(context, start, squareOneEffect);
      }
      const effect = cues?.squareTwo;
      if (effect !== void 0 && start >= this.squareTwoLockedUntil - 1e-9) {
        this.playVoice(context, start, this.squareTwo, effect, (_, rate) => synthesizeSquareTwoCue(effect, rate));
        this.squareTwo.playingMusic = false;
        this.squareTwo.effectUntil = start + (SQUARE_TWO_PROGRAMS[effect].counter - 1) * FRAME_SECONDS;
        if (effect === Sfx_ExtraLife) {
          this.squareTwoLockedUntil = this.squareTwo.effectUntil + FRAME_SECONDS;
        }
      }
      const deathLoaded = event === DeathMusic && eventData !== void 0;
      if (deathLoaded || undergroundLoaded) {
        stopVoice(this.squareOne, start);
        this.squareOne.effectUntil = 0;
        this.squareOnePlayback = void 0;
      }
      if (deathLoaded) {
        stopVoice(this.squareTwo, start);
      }
      const envelope = this.eventMusic ? this.eventEnvelope : this.areaEnvelope;
      if (notes?.squareOne?.writesControl && start < this.squareOne.effectUntil - 1e-9) {
        this.writeSquareOneEffectControl(context, start, notes.squareOne.sweep);
      }
      this.playMusicNote(context, start, this.squareOne, notes?.squareOne, 1, notes?.squareOne?.sweep ?? 127, envelope);
      this.playMusicNote(context, start, this.squareTwo, notes?.squareTwo, 2, 127, envelope);
      if (notes?.triangle) {
        const { divider, ticks, linearControl } = notes.triangle;
        if (divider === null || linearControl === 0) stopVoice(this.triangle, start);
        else this.playVoice(context, start, this.triangle, `${divider}:${ticks}:${linearControl}`, (_, rate) => synthesizeTriangleNote(divider, ticks, linearControl, rate));
      }
      if (cues?.noise !== void 0) {
        this.playVoice(context, start, this.noise, cues.noise, (_, rate) => synthesizeBrickShatter(rate));
        this.noise.playingMusic = false;
        this.noise.effectUntil = start + SHATTER_TICKS * FRAME_SECONDS;
      }
      if (notes?.noise && start >= this.noise.effectUntil - 1e-9) {
        const { beat, ticks } = notes.noise;
        if (beat === "rest") stopMusic(this.noise, start);
        else {
          const period = NOISE_PERIODS[beat === "strong" ? 12 : 3];
          const seconds = Math.min(ticks * FRAME_SECONDS, (beat === "long" ? 10 : 2) * 2 / QUARTER_FRAME_RATE);
          this.playVoice(context, start, this.noise, `${beat}:${ticks}`, (_, rate) => synthesizeNoise(rate, seconds, 0, period, () => period, () => 12));
          this.noise.playingMusic = true;
        }
      }
    }
    playSquareOneEffect(context, start, cue) {
      const program = SQUARE_ONE_PROGRAMS[cue];
      const previous = this.squareOnePlayback;
      const elapsed2 = previous ? (start - previous.start) * NTSC_FRAME_RATE : 0;
      if (cue === Sfx_PipeDown_Injury && this.squareOne.source && previous && elapsed2 < previous.program.counter - 1 - 1e-9) {
        const [initial, ...phases] = previous.program.phases;
        const continued = {
          start: previous.start,
          program: {
            divider: previous.program.divider,
            counter: elapsed2 + program.counter,
            phases: [
              initial,
              ...phases.filter((phase) => phase.frame < elapsed2 - 1e-9),
              ...program.phases.slice(1).map((phase) => ({ ...phase, frame: phase.frame + elapsed2 }))
            ]
          },
          controlWrites: previous.controlWrites
        };
        this.squareOnePlayback = continued;
        this.renderSquareOneRemainder(context, start, continued);
      } else {
        this.playVoice(context, start, this.squareOne, cue, (_, rate) => synthesizeSquareOneCue(cue, rate));
        this.squareOnePlayback = { program, start, controlWrites: [] };
      }
      this.squareOne.playingMusic = false;
      this.squareOne.effectUntil = start + (program.counter - 1) * FRAME_SECONDS;
    }
    writeSquareOneEffectControl(context, start, sweep) {
      const playback = this.squareOnePlayback;
      if (!playback) return;
      playback.controlWrites.push({ frame: (start - playback.start) * NTSC_FRAME_RATE, control: 131, sweep });
      this.renderSquareOneRemainder(context, start, playback);
    }
    renderSquareOneRemainder(context, start, playback) {
      const waveform = synthesizePulse(playback.program, context.sampleRate, 1, playback.controlWrites);
      const buffer = context.createBuffer(1, waveform.length, context.sampleRate);
      buffer.getChannelData(0).set(waveform);
      this.startVoice(context, start, this.squareOne, buffer, start - playback.start);
    }
    playMusicNote(context, start, voice, note, channel, sweep, envelope) {
      if (!note || start < voice.effectUntil - 1e-9) return;
      const { divider, ticks } = note;
      if (divider === null) {
        stopMusic(voice, start);
        return;
      }
      const program = musicPulseProgram(divider, ticks, sweep, envelope);
      this.playVoice(context, start, voice, `${divider}:${ticks}:${sweep}:${envelope}`, (_, rate) => synthesizePulse(program, rate, channel));
      if (channel === 1) this.squareOnePlayback = { program, start, controlWrites: [] };
      voice.playingMusic = true;
    }
    playVoice(context, start, voice, cue, synthesize) {
      let buffer = voice.buffers.get(cue);
      if (!buffer) {
        const waveform = synthesize(cue, context.sampleRate);
        buffer = context.createBuffer(1, waveform.length, context.sampleRate);
        buffer.getChannelData(0).set(waveform);
        voice.buffers.set(cue, buffer);
      }
      this.startVoice(context, start, voice, buffer);
    }
    startVoice(context, start, voice, buffer, offset = 0) {
      voice.source?.stop(start);
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(context.destination);
      source.onended = () => {
        source.disconnect();
        if (voice.source === source) voice.source = void 0;
      };
      source.start(start, offset);
      voice.source = source;
    }
  };

  // src/spriteRenderer.ts
  var MarioPoses = {
    standing: [58, 55, 79, 79],
    walk1: [50, 51, 52, 53],
    walk2: [54, 55, 56, 57],
    walk3: [58, 55, 59, 60],
    skid: [61, 62, 63, 64],
    jump: [50, 65, 66, 67],
    climb1: [50, 51, 144, 145],
    climb2: [58, 55, 146, 147]
  };
  var bigMarioPoses = {
    walk1: [0, 1, 2, 3, 4, 5, 6, 7],
    walk2: [8, 9, 10, 11, 12, 13, 14, 15],
    walk3: [16, 17, 18, 19, 20, 21, 22, 23],
    skid: [24, 25, 26, 27, 28, 29, 30, 31],
    jump: [32, 33, 34, 35, 36, 37, 38, 39],
    standing: [0, 1, 76, 77, 74, 74, 75, 75],
    climb1: [8, 9, 40, 41, 42, 43, 92, 93],
    climb2: [8, 9, 10, 11, 12, 13, 94, 95],
    crouch: [252, 252, 8, 9, 88, 89, 90, 90]
  };
  var intermediateMario = [252, 252, 0, 1, 76, 77, 78, 78];
  var throwingMario = [8, 9, 40, 41, 42, 43, 14, 15];
  var flagpoleScoreTiles = [[249, 80], [247, 80], [250, 251], [248, 251], [246, 251]];
  var scorePopupTiles = [
    [246, 251],
    [247, 251],
    [248, 251],
    [249, 251],
    [250, 251],
    [246, 80],
    [247, 80],
    [248, 80],
    [249, 80],
    [250, 80],
    [253, 254]
  ];
  var GoombaPose = [112, 113, 114, 115];
  var koopaTiles = {
    walk1: [252, 165, 166, 167, 168, 169],
    walk2: [252, 160, 161, 162, 163, 164],
    shell: [111, 111, 110, 110],
    wakingShell: [111, 111, 109, 109],
    upsideDownShell: [110, 110, 111, 111],
    wakingUpsideDownShell: [109, 109, 111, 111]
  };
  function drawTile(ctx2, tileIndex, screenX, screenY, palette, flipH, flipV = false, occluded) {
    const pixels = decodeTile(tileIndex);
    for (let py = 0; py < 8; py++) {
      const srcPy = flipV ? 7 - py : py;
      for (let px = 0; px < 8; px++) {
        const srcPx = flipH ? 7 - px : px;
        const colorIndex = pixels[srcPy * 8 + srcPx];
        if (colorIndex === 0) continue;
        if (occluded?.(screenX + px, screenY + py)) continue;
        const [r, g, b] = paletteColorToRGB(palette[colorIndex]);
        ctx2.fillStyle = `rgb(${r},${g},${b})`;
        ctx2.fillRect(screenX + px, screenY + py, 1, 1);
      }
    }
  }
  function renderFlagpole(ctx2, pole, scrollX, palettes) {
    const flagX = pole.x - 8 - scrollX;
    if (flagX < -15 || flagX >= 256) return;
    const palette = palettes.sprite[1];
    drawTile(ctx2, 126, flagX, pole.flagY, palette, false);
    drawTile(ctx2, 127, flagX + 8, pole.flagY, palette, false);
    drawTile(ctx2, 126, flagX + 8, pole.flagY + 8, palette, false);
    if (pole.phase !== "waiting") {
      const [left, right] = flagpoleScoreTiles[pole.scoreIndex];
      drawTile(ctx2, left, flagX + 20, pole.scoreY, palette, false);
      drawTile(ctx2, right, flagX + 28, pole.scoreY, palette, false);
    }
  }
  function renderCastleFlag(ctx2, x, y, palettes, occluded) {
    for (let tile = 0; tile < 4; tile++) {
      drawTile(ctx2, 84 + tile, x + (tile & 1) * 8, y + (tile >> 1) * 8, palettes.sprite[2], false, false, occluded);
    }
  }
  function renderBrickChunk(ctx2, x, y, palettes, flipH, flipV) {
    drawTile(ctx2, 132, x, y, palettes.sprite[3], flipH, flipV);
  }
  function renderFireball(ctx2, sprite, scrollX, palettes) {
    const { y } = sprite;
    const x = sprite.x - scrollX;
    const palette = palettes.sprite[2];
    if (sprite.kind === "fireball") {
      drawTile(ctx2, sprite.alternate ? 101 : 100, x, y, palette, sprite.flip, sprite.flip);
    } else {
      renderExplosion(ctx2, x, y, sprite.frame, palettes);
    }
  }
  function renderExplosion(ctx2, x, y, frame, palettes) {
    const tile = 104 - frame;
    const palette = palettes.sprite[2];
    drawTile(ctx2, tile, x - 4, y - 4, palette, false);
    drawTile(ctx2, tile, x - 4, y + 4, palette, false, true);
    drawTile(ctx2, tile, x + 4, y - 4, palette, true);
    drawTile(ctx2, tile, x + 4, y + 4, palette, true, true);
  }
  function renderMarioSprite(ctx2, x, y, palettes, pose, flipH = false, paletteIndex = 0, flipV = false, occluded) {
    const palette = palettes.sprite[paletteIndex];
    const [tl, tr, bl, br] = flipV ? [pose[2], pose[3], pose[0], pose[1]] : pose;
    const topLeftTile = flipH ? tr : tl;
    const topRightTile = flipH ? tl : tr;
    const botLeftTile = flipH ? br : bl;
    const botRightTile = flipH ? bl : br;
    drawTile(ctx2, topLeftTile, x, y, palette, flipH, flipV, occluded);
    drawTile(ctx2, topRightTile, x + 8, y, palette, flipH, flipV, occluded);
    drawTile(ctx2, botLeftTile, x, y + 8, palette, flipH, flipV, occluded);
    drawTile(ctx2, botRightTile, x + 8, y + 8, palette, flipH, flipV, occluded);
  }
  function renderMarioStanding(ctx2, x, y, palettes, flipH = false, paletteIndex = 0, occluded) {
    const palette = palettes.sprite[paletteIndex];
    const [tl, tr, bl, br] = MarioPoses.standing;
    drawTile(ctx2, flipH ? tr : tl, x, y, palette, flipH, false, occluded);
    drawTile(ctx2, flipH ? tl : tr, x + 8, y, palette, flipH, false, occluded);
    drawTile(ctx2, bl, x, y + 8, palette, false, false, occluded);
    drawTile(ctx2, br, x + 8, y + 8, palette, true, false, occluded);
  }
  function renderBigMario(ctx2, x, y, palettes, pose, flipH, paletteIndex = 0, throwingRows = 0, occluded) {
    const tiles = pose === "intermediate" ? intermediateMario : bigMarioPoses[pose];
    const mirrorFeet = pose === "intermediate" || pose === "standing" || pose === "crouch";
    for (let row = 0; row < 4; row++) {
      const throwing = row < throwingRows;
      const rowTiles = throwing ? throwingMario : tiles;
      for (let col = 0; col < 2; col++) {
        const tile = rowTiles[row * 2 + (flipH ? 1 - col : col)];
        const flip = !throwing && row === 3 && mirrorFeet ? col === 1 : flipH;
        if (tile !== 252) drawTile(ctx2, tile, x + col * 8, y + row * 8, palettes.sprite[paletteIndex], flip, false, occluded);
      }
    }
  }
  function renderEnemySprite(ctx2, x, y, palettes, pose, paletteIndex, flipH = false, flipV = false) {
    renderMarioSprite(ctx2, x, y, palettes, pose, flipH, paletteIndex, flipV);
  }
  function renderFlattenedGoomba(ctx2, x, y, palettes) {
    drawTile(ctx2, 239, x, y, palettes.sprite[3], false, true);
    drawTile(ctx2, 239, x + 8, y, palettes.sprite[3], true, true);
  }
  var piranhaTiles = [[229, 230, 235], [236, 237, 238]];
  function renderPiranhaPlant(ctx2, x, y, palettes, frame, occluded, flipV = false) {
    const tiles = piranhaTiles[frame];
    for (let row = 0; row < tiles.length; row++) {
      const tile = tiles[flipV && row > 0 ? 3 - row : row];
      drawTile(ctx2, tile, x, y + row * 8, palettes.sprite[1], false, flipV, occluded);
      drawTile(ctx2, tile, x + 8, y + row * 8, palettes.sprite[1], true, flipV, occluded);
    }
  }
  function renderKoopa(ctx2, x, y, palettes, pose, flipH, red = false) {
    const tiles = koopaTiles[pose];
    const uprightShell = pose === "shell" || pose === "wakingShell";
    const shell = uprightShell || pose === "upsideDownShell" || pose === "wakingUpsideDownShell";
    for (let row = 0; row < tiles.length / 2; row++) {
      for (let col = 0; col < 2; col++) {
        const tile = tiles[row * 2 + (flipH ? 1 - col : col)];
        if (tile !== 252) {
          drawTile(ctx2, tile, x + col * 8, y + row * 8, palettes.sprite[red ? 2 : 1], shell ? col === 1 : flipH, uprightShell);
        }
      }
    }
  }
  function renderMarioKilled(ctx2, x, y, palettes) {
    drawTile(ctx2, 158, x, y, palettes.sprite[0], false);
    drawTile(ctx2, 158, x + 8, y, palettes.sprite[0], true);
    drawTile(ctx2, 159, x, y + 8, palettes.sprite[0], false);
    drawTile(ctx2, 159, x + 8, y + 8, palettes.sprite[0], true);
  }
  function renderBlockBounce(ctx2, x, y, palettes, used) {
    const palette = palettes.sprite[3];
    drawTile(ctx2, used ? 135 : 133, x, y, palette, false);
    drawTile(ctx2, used ? 135 : 133, x + 8, y, palette, used);
    drawTile(ctx2, used ? 135 : 134, x, y + 8, palette, false, used);
    drawTile(ctx2, used ? 135 : 134, x + 8, y + 8, palette, used, used);
  }
  function renderJumpingCoin(ctx2, x, y, palettes, spinFrame) {
    const palette = palettes.sprite[2];
    if (spinFrame === void 0) {
      drawTile(ctx2, 247, x, y, palette, false);
      drawTile(ctx2, 251, x + 8, y, palette, false);
    } else {
      const tile = 96 + spinFrame;
      drawTile(ctx2, tile, x, y, palette, false);
      drawTile(ctx2, tile, x, y + 8, palette, false, true);
    }
  }
  function renderMushroom(ctx2, x, y, palettes, extraLife, occluded) {
    const palette = palettes.sprite[extraLife ? 1 : 2];
    drawTile(ctx2, 118, x, y, palette, false, false, occluded);
    drawTile(ctx2, 119, x + 8, y, palette, false, false, occluded);
    drawTile(ctx2, 120, x, y + 8, palette, false, false, occluded);
    drawTile(ctx2, 121, x + 8, y + 8, palette, false, false, occluded);
  }
  function renderFireFlower(ctx2, x, y, palettes, petalPalette, occluded) {
    drawTile(ctx2, 214, x, y, palettes.sprite[petalPalette], false, false, occluded);
    drawTile(ctx2, 214, x + 8, y, palettes.sprite[petalPalette], true, false, occluded);
    drawTile(ctx2, 217, x, y + 8, palettes.sprite[1], false, false, occluded);
    drawTile(ctx2, 217, x + 8, y + 8, palettes.sprite[1], true, false, occluded);
  }
  function renderPowerUpStar(ctx2, x, y, palettes, paletteIndex, occluded) {
    const palette = palettes.sprite[paletteIndex];
    drawTile(ctx2, 141, x, y, palette, false, false, occluded);
    drawTile(ctx2, 141, x + 8, y, palette, true, false, occluded);
    drawTile(ctx2, 228, x, y + 8, palette, false, false, occluded);
    drawTile(ctx2, 228, x + 8, y + 8, palette, true, false, occluded);
  }
  function renderScorePopup(ctx2, popup, palettes) {
    const [left, right] = scorePopupTiles[popup.scoreCode - 1];
    drawTile(ctx2, left, popup.x, popup.y, palettes.sprite[2], false);
    drawTile(ctx2, right, popup.x + 8, popup.y, palettes.sprite[2], false);
  }

  // src/statusBarRenderer.ts
  var SPACE_TILE = 36;
  var DASH_TILE = 40;
  var COIN_ICON_TILE = 46;
  var COIN_X_TILE = 41;
  var STATUS_BAR_PALETTE = 2;
  function charTile(ch) {
    if (ch === " ") return SPACE_TILE;
    if (ch === "-") return DASH_TILE;
    if (ch >= "0" && ch <= "9") return ch.charCodeAt(0) - "0".charCodeAt(0);
    if (ch >= "A" && ch <= "Z") return 10 + (ch.charCodeAt(0) - "A".charCodeAt(0));
    return SPACE_TILE;
  }
  function offsetToTileXY(offset, colOffset) {
    return { tileX: (offset & 31) + colOffset, tileY: offset >> 5 };
  }
  function writeText(nametable, offset, text, colOffset) {
    const { tileX, tileY } = offsetToTileXY(offset, colOffset);
    for (let i = 0; i < text.length; i++) {
      nametable.setTile(tileX + i, tileY, BG_TILE_BANK_OFFSET + charTile(text[i]));
    }
  }
  function writeTile(nametable, offset, tile, colOffset) {
    const { tileX, tileY } = offsetToTileXY(offset, colOffset);
    nametable.setTile(tileX, tileY, BG_TILE_BANK_OFFSET + tile);
  }
  function writeDigits(nametable, offset, value, digitCount, colOffset) {
    const { tileX, tileY } = offsetToTileXY(offset, colOffset);
    const str = value.toString().padStart(digitCount, "0").slice(-digitCount);
    for (let i = 0; i < digitCount; i++) {
      nametable.setTile(tileX + i, tileY, BG_TILE_BANK_OFFSET + charTile(str[i]));
    }
  }
  function renderStatusBar(nametable, values, colOffset = 0) {
    for (let tileY = 0; tileY < 4; tileY++) {
      for (let tileX = 0; tileX < 32; tileX++) {
        nametable.setPalette(tileX + colOffset, tileY, STATUS_BAR_PALETTE);
      }
    }
    writeText(nametable, 67, "MARIO", colOffset);
    writeText(nametable, 82, "WORLD  TIME", colOffset);
    writeDigits(nametable, 98, values.score, 6, colOffset);
    writeTile(nametable, 107, COIN_ICON_TILE, colOffset);
    writeTile(nametable, 108, COIN_X_TILE, colOffset);
    writeDigits(nametable, 109, values.coins, 2, colOffset);
    {
      const { tileX, tileY } = offsetToTileXY(107, colOffset);
      nametable.setPalette(tileX, tileY, 3);
    }
    writeDigits(nametable, 115, values.worldNumber + 1, 1, colOffset);
    writeTile(nametable, 116, DASH_TILE, colOffset);
    writeDigits(nametable, 117, values.levelNumber + 1, 1, colOffset);
    if (values.time === void 0) {
      writeText(nametable, 122, "   ", colOffset);
    } else {
      writeDigits(nametable, 122, values.time, 3, colOffset);
    }
  }
  function renderLifeScreen(nametable, lives, timeUp = false, levelNumber = 0) {
    nametable.tiles.fill(BG_TILE_BANK_OFFSET + SPACE_TILE);
    nametable.attribute.fill(170);
    if (timeUp) {
      writeText(nametable, 524, "TIME UP", 0);
    } else if (lives === 0) {
      writeText(nametable, 523, "GAME OVER", 0);
      writeText(nametable, 585, "PRESS ENTER", 0);
    } else {
      writeText(nametable, 331, "WORLD 1-", 0);
      writeDigits(nametable, 339, levelNumber + 1, 1, 0);
      writeTile(nametable, 463, COIN_X_TILE, 0);
      if (lives >= 10 && lives < 20) {
        writeTile(nametable, 465, 159, 0);
        writeDigits(nametable, 466, lives - 10, 1, 0);
      } else {
        writeDigits(nametable, lives < 10 ? 466 : 465, lives, lives < 10 ? 1 : 2, 0);
      }
    }
  }

  // src/areaParserTasks.ts
  var AreaParserTaskHandler = class {
    constructor(parser, startPage = 0) {
      this.parser = parser;
      this.taskNumber = 0;
      this.attributeBuffer = new Uint8Array(7);
      this.vramBuffer = [];
      this.nextTileAddress = (startPage & 1) === 0 ? 8320 : 9344;
    }
    get remainingTasks() {
      return this.taskNumber;
    }
    step() {
      if (this.taskNumber === 0) this.taskNumber = 8;
      switch (this.taskNumber) {
        case 8:
        case 4:
          this.parser.parseColumn();
          break;
        case 7:
        case 6:
        case 3:
        case 2:
          this.renderAreaGraphics();
          break;
        case 5:
        case 1:
          this.parser.incrementColumn();
          break;
      }
      if (--this.taskNumber === 0) this.renderAttributeTables();
      return this.taskNumber;
    }
    takeVramUpdates() {
      this.vramBuffer.push(0);
      const updates = Uint8Array.from(this.vramBuffer);
      this.vramBuffer.length = 0;
      return updates;
    }
    renderAreaGraphics() {
      const metatiles = this.parser.metatileBuffer;
      const pairOffset = (this.taskNumber & 1) === 1 ? 0 : 2;
      const columnShift = (this.parser.currentColumnPos & 1) * 2;
      this.vramBuffer.push(this.nextTileAddress >> 8, this.nextTileAddress & 255, 128 | metatiles.length * 2);
      for (let row = 0; row < metatiles.length; row++) {
        const metatile = metatiles[row];
        this.vramBuffer.push(...resolveMetatileTilePair(metatile, pairOffset));
        const shift = (row & 1) * 4 + columnShift;
        this.attributeBuffer[row >> 1] |= metatile >> 6 << shift;
      }
      this.nextTileAddress++;
      if ((this.nextTileAddress & 31) === 0) {
        this.nextTileAddress = 8320 | (this.nextTileAddress ^ 1024) & 1024;
      }
    }
    renderAttributeTables() {
      const nextColumn = this.nextTileAddress & 31;
      const pageBit = this.nextTileAddress & 1024 ^ (nextColumn < 4 ? 1024 : 0);
      const attributeColumn = (nextColumn - 4 & 31) >> 2;
      let address = (9160 | pageBit) + attributeColumn;
      for (const attribute of this.attributeBuffer) {
        this.vramBuffer.push(address >> 8, address & 255, 1, attribute);
        address += 8;
      }
      this.attributeBuffer.fill(0);
    }
  };

  // src/areaScroll.ts
  function getScrollAmount(previousSpriteX, displacement, sideCollisionTimer) {
    if (previousSpriteX < 80 || displacement <= 0 || sideCollisionTimer !== 0) return 0;
    return previousSpriteX < 112 && displacement > 1 ? displacement - 1 : displacement;
  }
  var AreaColumnStream = class {
    constructor(tasks, nametable) {
      this.tasks = tasks;
      this.nametable = nametable;
      this.scrollSinceSet = 0;
    }
    preload() {
      for (let columnSet = 11; columnSet >= 0; columnSet--) {
        while (this.tasks.step() !== 0) {
        }
        this.upload();
      }
    }
    upload() {
      const updates = this.tasks.takeVramUpdates();
      if (updates[0] !== 0) this.nametable.applyVramUpdates(updates);
    }
    step(scrollAmount) {
      this.scrollSinceSet += scrollAmount;
      if (this.tasks.remainingTasks === 0) {
        if (this.scrollSinceSet < 32) return;
        this.scrollSinceSet -= 32;
      }
      this.tasks.step();
    }
  };

  // src/jumpingCoins.ts
  var JumpingCoin = class {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.ySpeed = -5;
      this.yPositionFraction = 0;
      this.yMoveForce = 0;
      this.state = 1;
    }
    tick(frame, scrollAmount) {
      if (this.state === 1) {
        imposeGravity(this, 80, 6);
        if (this.ySpeed === 5) this.state++;
      } else {
        this.x += scrollAmount;
        if (++this.state === 48) return false;
      }
      if (this.state >= 2 && (frame & 1) === 0) this.y--;
      return true;
    }
  };
  var JumpingCoins = class {
    constructor() {
      // FindEmptyMiscSlot scans slots 8 through 6, overwriting 8 only if all are occupied.
      this.slots = new Array(3).fill(void 0);
      this.visible = [];
    }
    get sprites() {
      return this.visible;
    }
    spawn(blockX, blockY) {
      const free = this.slots.indexOf(void 0);
      this.slots[free === -1 ? 0 : free] = new JumpingCoin(blockX + 5, blockY - 16);
    }
    step(frame, scrollAmount) {
      this.visible.length = 0;
      for (let i = 0; i < this.slots.length; i++) {
        const coin = this.slots[i];
        if (coin === void 0) continue;
        if (!coin.tick(frame, scrollAmount)) {
          this.slots[i] = void 0;
        } else {
          this.visible.push({ x: coin.x, y: coin.y, spinFrame: coin.state === 1 ? frame >> 1 & 3 : void 0 });
        }
      }
    }
  };

  // src/scorePopup.ts
  var EXTRA_LIFE_CODE = 11;
  var FloatingScore = class {
    constructor(x, y, scoreCode) {
      this.x = x;
      this.y = y;
      this.scoreCode = scoreCode;
      this.ticks = 48;
    }
    get grantsLifeThisTick() {
      return this.scoreCode === EXTRA_LIFE_CODE && this.ticks === 43;
    }
    step() {
      if (this.ticks === 0) return void 0;
      this.ticks--;
      const rising = this.y >= 24;
      if (rising) this.y--;
      return { x: this.x, y: this.y - (rising ? 8 : 9), scoreCode: this.scoreCode };
    }
  };

  // src/powerUps.ts
  var PowerUp = class {
    constructor(x, y, kind) {
      this.x = x;
      this.y = y;
      this.kind = kind;
      this.xSpeed = 0;
      this.ySpeed = 0;
      this.xPositionFraction = 0;
      this.yPositionFraction = 0;
      this.yMoveForce = 0;
      this.state = 1;
      this.falling = false;
    }
    step(frame, blocks, frozen) {
      if (this.state < 128) {
        if ((frame & 3) === 0) {
          this.y--;
          if (this.state++ === 17) {
            this.state = 128;
            this.xSpeed = 16;
          }
        }
        return;
      }
      if (frozen || this.kind === "flower") return;
      if (this.kind === "star") {
        this.moveStar(blocks);
        return;
      }
      if (this.falling) imposeGravity(this, 61, 3);
      moveObjectHorizontally(this);
      if ((this.y + 62 & 255) < 68) return;
      const under = blocks.getMetatileAtPixel(this.x + 8, this.y + 24);
      const penetration = (this.y & 15) - 8 & 255;
      if (!blocksEnemy(under) || penetration >= 5) {
        this.falling = true;
      } else if (this.falling) {
        this.y = this.y & 240 | 8;
        this.ySpeed = this.yMoveForce = 0;
        this.falling = false;
        return;
      }
      this.reverseAtWall(blocks);
    }
    moveStar(blocks) {
      imposeGravity(this, 28, 3);
      moveObjectHorizontally(this);
      if ((this.y + 62 & 255) >= 68 && (this.ySpeed + 2 & 255) >= 3 && blocksEnemy(blocks.getMetatileAtPixel(this.x + 8, this.y + 24))) {
        this.y = this.y & 240 | 8;
        this.ySpeed = -3;
        this.yMoveForce = 0;
      }
      this.reverseAtWall(blocks);
    }
    reverseAtWall(blocks) {
      const sideY = this.y + 20;
      if (this.y < 32 || sideY >= 240) return;
      const sideX = this.x + (this.xSpeed < 0 ? 0 : 16);
      if (blocksEnemy(blocks.getMetatileAtPixel(sideX, sideY))) this.xSpeed = -this.xSpeed;
    }
  };
  var PowerUpSlot = class {
    constructor(blocks) {
      this.blocks = blocks;
    }
    spawn(blockX, blockY, kind = "mushroom") {
      this.item = new PowerUp(blockX, blockY - 8, kind);
    }
    step(frame, scrollX, frozen) {
      this.sprite = void 0;
      const item = this.item;
      if (item === void 0) return;
      item.step(frame, this.blocks, frozen);
      if (item.state < 6) return;
      if (item.x < scrollX - 72 || item.x >= scrollX + 255 + 72 || item.y >= 256) {
        this.item = void 0;
        return;
      }
      this.sprite = { x: item.x, y: item.y + 8, behindBackground: item.state < 128 };
      if (item.kind === "extraLife") this.sprite.extraLife = true;
      if (item.kind === "flower") this.sprite.flowerPalette = frame >> 1 & 3 | 1;
      if (item.kind === "star") this.sprite.starPalette = frame >> 1 & 3;
    }
    collect(frame, scrollX, player) {
      const item = this.item;
      if (item === void 0 || this.sprite === void 0 || (frame & 1) !== 0 || player.isFrozen) return;
      const relativeX = item.x - scrollX;
      if (relativeX < 0 || relativeX > 240 || !player.overlapsBox({
        left: item.x + 2,
        top: item.y + 9,
        right: item.x + 14,
        bottom: item.y + 21
      })) return;
      this.item = void 0;
      this.popup = new FloatingScore(relativeX, item.y, item.kind === "extraLife" ? EXTRA_LIFE_CODE : 6);
      if (item.kind === "extraLife") return "extraLife";
      if (item.kind === "star") {
        player.startStarInvincibility();
        return "star";
      }
      player.applyGrowthPowerUp();
      return "growth";
    }
    stepScorePopup() {
      const grantsLife = this.popup?.grantsLifeThisTick ?? false;
      this.scorePopup = this.popup?.step();
      if (this.scorePopup === void 0) this.popup = void 0;
      return grantsLife;
    }
  };

  // src/blockObjects.ts
  var BrickChunkPair = class {
    constructor(x, y, ySpeed) {
      this.x = x;
      this.y = y;
      this.ySpeed = ySpeed;
      this.xSpeed = -16;
      this.xPositionFraction = 0;
      this.yMoveForce = 0;
      this.yPositionFraction = 0;
    }
    step() {
      imposeGravity(this, 80, 8);
      moveObjectHorizontally(this);
    }
  };
  var ShatteredBrick = class {
    constructor(x, y) {
      this.x = x;
      this.top = new BrickChunkPair(x, y, -6);
      this.bottom = new BrickChunkPair(x, y + 8, -4);
    }
  };
  var BouncingBlock = class {
    constructor(column, row, replacement) {
      this.column = column;
      this.row = row;
      this.replacement = replacement;
      this.ySpeed = -2;
      this.yMoveForce = 0;
      this.yPositionFraction = 0;
      this.settled = false;
      this.x = column * 16;
      this.y = row * 16 + 32;
    }
  };
  var BlockObjects = class {
    constructor(blocks, world) {
      this.blocks = blocks;
      this.world = world;
      this.jumpingCoins = new JumpingCoins();
      this.pendingTiles = [];
      this.shatteredBricks = [void 0, void 0];
      this.nextSlot = 0;
      this.nextChunks = [];
      this.visibleChunks = [];
      this.cooldown = 0;
      this.intervalControl = 0;
      this.brickCoinTimer = 0;
      this.brickCoinTimerStarted = false;
      this._coins = 0;
      this._score = 0;
      this.powerUp = new PowerUpSlot(blocks);
    }
    get coins() {
      return this._coins;
    }
    get score() {
      return this._score;
    }
    get intervalEnding() {
      return this.intervalControl === 0;
    }
    takeSquareTwoCue() {
      const cue = this.squareTwoCue;
      this.squareTwoCue = void 0;
      return cue;
    }
    queueSquareTwoCue(cue) {
      this.squareTwoCue = cue;
    }
    takeNoiseCue() {
      const cue = this.noiseCue;
      this.noiseCue = void 0;
      return cue;
    }
    get sprite() {
      return this.visibleSprite;
    }
    get chunks() {
      return this.visibleChunks;
    }
    resetBrickCoinTimerFlag() {
      this.brickCoinTimerStarted = false;
    }
    tryHit(column, row, metatile, big = false) {
      if (this.cooldown !== 0 || this.active !== void 0) return;
      const slot = this.nextSlot;
      this.nextSlot ^= 1;
      const coinBrick = metatile === 88 || metatile === 93;
      const coinBlock = metatile === 192 || metatile === 95 || coinBrick;
      const growthBlock = metatile === 193 || metatile === 85 || metatile === 90;
      const starBlock = metatile === 87 || metatile === 92;
      const extraLifeBlock = metatile === 96 || metatile === 89 || metatile === 94;
      this.pendingTiles.push({ column, row, metatile: 0 });
      this.blocks.setMetatile(column, row, STRUCK_BLOCK_METATILE);
      this.cooldown = 16;
      const x = column * 16;
      const y = row * 16 + 32;
      if (row > 0 && this.blocks.getMetatile(column, row - 1) === 194 && this.tryCollectCoin(column, row - 1)) {
        this.jumpingCoins.spawn(x, y);
      }
      if (big && (metatile === 81 || metatile === 82)) {
        this.shatteredTile = { column, row };
        this.shatteredBricks[slot] = new ShatteredBrick(x, y);
        this.noiseCue = Sfx_BrickShatter;
        this._score += 50;
        return "shattered";
      }
      this.shatteredBricks[slot] = void 0;
      if (coinBrick && !this.brickCoinTimerStarted) {
        this.brickCoinTimer = 11;
        this.brickCoinTimerStarted = true;
      }
      const used = growthBlock || starBlock || extraLifeBlock || coinBlock && (!coinBrick || this.brickCoinTimer === 0);
      this.active = new BouncingBlock(column, row, used ? 196 : metatile);
      if (coinBlock) {
        this.jumpingCoins.spawn(x, y);
        this.awardCoin();
      } else if (starBlock || growthBlock || extraLifeBlock) {
        this.powerUp.spawn(x, y, starBlock ? "star" : extraLifeBlock ? "extraLife" : big ? "flower" : "mushroom");
        this.queueSquareTwoCue(Sfx_GrowPowerUp);
      }
      return "bumped";
    }
    tryCollectCoin(column, row) {
      if (!isCoinMetatile(this.blocks.getMetatile(column, row))) return false;
      this.blocks.setMetatile(column, row, 0);
      this.pendingTiles.push({ column, row, metatile: 0 });
      this.awardCoin();
      return true;
    }
    awardCoin() {
      this.queueSquareTwoCue(Sfx_CoinGrab);
      this._coins++;
      this._score += 200;
    }
    upload() {
      for (const { column, row, metatile } of this.pendingTiles) {
        const pageBase = (column & 16) === 0 ? 8320 : 9344;
        const address = pageBase + row * 64 + (column & 15) * 2;
        const [tl, bl] = resolveMetatileTilePair(metatile, 0);
        const [tr, br] = resolveMetatileTilePair(metatile, 2);
        this.world.applyVramUpdates(Uint8Array.of(
          address >> 8,
          address & 255,
          2,
          tl,
          tr,
          address + 32 >> 8,
          address + 32 & 255,
          2,
          bl,
          br,
          0
        ));
      }
      if (this.pendingTiles.length !== 0 && this.active?.settled) this.active = void 0;
      this.pendingTiles.length = 0;
      const block = this.active;
      this.visibleSprite = block && { x: block.x, y: block.y, used: block.replacement === 196 };
      this.visibleChunks = this.nextChunks;
    }
    tickTimers(frozen) {
      if (frozen) return false;
      if (this.cooldown > 0) this.cooldown--;
      if (--this.intervalControl >= 0) return false;
      this.intervalControl = 20;
      if (this.brickCoinTimer > 0) this.brickCoinTimer--;
      return true;
    }
    step(frame, scrollX = 0) {
      if (this.shatteredTile !== void 0 && this.pendingTiles.length === 0) {
        this.blocks.setMetatile(this.shatteredTile.column, this.shatteredTile.row, 0);
        this.shatteredTile = void 0;
      }
      this.stepChunks(frame, scrollX);
      const block = this.active;
      if (block === void 0) return;
      if (block.settled) {
        this.blocks.setMetatile(block.column, block.row, block.replacement);
        this.pendingTiles.push({ column: block.column, row: block.row, metatile: block.replacement });
        return;
      }
      imposeGravity(block, 80, 8);
      block.settled = (block.y & 15) < 5;
    }
    stepChunks(frame, scrollX) {
      this.nextChunks = [];
      const flipH = (frame & 4) !== 0;
      const flipV = (frame & 8) !== 0;
      for (let slot = 0; slot < this.shatteredBricks.length; slot++) {
        const brick = this.shatteredBricks[slot];
        if (brick === void 0) continue;
        for (const pair of [brick.top, brick.bottom]) {
          pair.step();
          if (pair.y >= 240) continue;
          this.nextChunks.push({ x: pair.x, y: pair.y, flipH, flipV });
          const origin = brick.x - scrollX & 255;
          const left = pair.x - scrollX & 255;
          const sum = (origin - left & 255) + origin + Number(origin >= left);
          const right = brick.x * 2 - pair.x + 6 + Number(origin >= left) + Number(sum > 255);
          this.nextChunks.push({ x: right, y: pair.y, flipH, flipV });
        }
        if (brick.bottom.y > 240) brick.bottom.y = 240;
        if (brick.top.y >= 240) this.shatteredBricks[slot] = void 0;
      }
    }
  };

  // src/constants/enemyIds.ts
  var GreenKoopa = 0;
  var RedKoopa = 3;
  var Goomba = 6;

  // src/enemyData.ts
  var EnemyDataStream = class {
    constructor(bytes) {
      this.bytes = bytes;
      this.offset = 0;
      this.page = 0;
      this.pageSelected = false;
    }
    /** ProcessEnemyData: process at most one eligible record for this free slot. */
    take(screenRightX) {
      const extendedRight = screenRightX + 48 & ~15;
      for (; ; ) {
        const first = this.bytes[this.offset];
        if (first === 255) return;
        const row = first & 15;
        const length = row === 14 ? 3 : 2;
        if (this.offset + length > this.bytes.length) {
          throw new RangeError(`Truncated enemy stream at byte ${this.offset}`);
        }
        const second = this.bytes[this.offset + 1];
        const nextPage = !this.pageSelected && (second & 128) !== 0;
        if (row === 15 && !this.pageSelected && !nextPage) {
          this.page = second & 63;
          this.pageSelected = true;
          this.offset += 2;
          continue;
        }
        const page = this.page + Number(nextPage) & 255;
        const x = page * 256 + (first & 240);
        if (x > extendedRight) return;
        const third = this.bytes[this.offset + 2];
        this.offset += length;
        this.page = page;
        this.pageSelected = false;
        if (row === 14) {
          return { kind: "entrance", x, areaPointer: second, world: third >> 5, page: third & 31 };
        }
        if (x < screenRightX) return;
        const id = second & 63;
        const hardOnly = (second & 64) !== 0;
        if (id >= 55 && id < 63) {
          const group = id - 55;
          return {
            kind: "group",
            id: group < 4 ? Goomba : GreenKoopa,
            x,
            y: (group & 2) === 0 ? 176 : 112,
            count: 2 + (group & 1),
            hardOnly
          };
        }
        return { kind: "enemy", id, x, y: row << 4, hardOnly };
      }
    }
  };

  // src/enemies.ts
  var ENEMY_POINTS = [0, 100, 200, 400, 500, 800, 1e3, 2e3, 4e3, 5e3, 8e3];
  var KICK_POINTS = [10, 6, 4];
  function boxesOverlap(a, b) {
    return a.left <= b.right && a.right >= b.left && a.top <= b.bottom && a.bottom >= b.top;
  }
  var NormalEnemy = class {
    constructor(id, x, recordY) {
      this.id = id;
      this.x = x;
      this.xSpeed = -8;
      this.xPositionFraction = 0;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.yPositionFraction = 0;
      this.intervalTimer = 0;
      this.state = "walking";
      this.shellChain = 0;
      this.playerContact = false;
      this.enemyContacts = 0;
      this.screenX = 0;
      this.falling = false;
      this.y = recordY + 8;
      this.falling = id === RedKoopa;
    }
    box() {
      return this.id === Goomba ? { left: this.x + 3, top: this.y + 14, right: this.x + 13, bottom: this.y + 20 } : { left: this.x + 2, top: this.y + 9, right: this.x + 14, bottom: this.y + 21 };
    }
    get restingShell() {
      return this.state === "stunned" || this.state === "upsideDown";
    }
    get flattened() {
      return this.id === Goomba && this.state === "stunned";
    }
    sprite(screenLeftX, frame, frozen) {
      const x = this.x - screenLeftX;
      if (this.id !== Goomba) {
        const color = this.id === RedKoopa ? { red: true } : void 0;
        const alternate = !frozen && (frame & 8) === 0;
        if (this.state === "defeated" || this.state === "knocked" || this.state === "upsideDown") {
          const waking2 = this.state !== "defeated" && this.intervalTimer < 5 && alternate;
          return { x, y: this.y + 8, flipH: false, koopa: waking2 ? "wakingUpsideDownShell" : "upsideDownShell", ...color };
        }
        if (this.state === "walking") {
          return { x, y: this.y, flipH: this.xSpeed < 0, koopa: alternate ? "walk2" : "walk1", ...color };
        }
        const waking = this.state === "stunned" && this.intervalTimer < 5 && alternate;
        return { x, y: this.y + 10, flipH: false, koopa: waking ? "wakingShell" : "shell", ...color };
      }
      if (this.flattened) {
        return { x, y: this.y + 17, flipH: false, flattened: true };
      }
      if (this.state === "defeated") {
        return { x, y: this.y + 10, flipH: this.xSpeed < 0, flipV: true };
      }
      return {
        x,
        y: this.y + 8,
        flipH: this.xSpeed < 0 !== (!frozen && (frame & 8) === 0)
      };
    }
    checkBackground(blocks, playerX) {
      if ((this.y + 62 & 255) >= 68) {
        const column = this.x + 8 >> 4;
        const row = this.y + 24 - 32 >> 4;
        const under = blocks.getMetatile(column, row);
        if (under === STRUCK_BLOCK_METATILE) {
          blocks.setMetatile(column, row, 0);
          this.hitFromBelow(playerX);
          return true;
        }
        const penetration = (this.y & 15) - 8 & 255;
        if (!blocksEnemy(under) || penetration >= 5) {
          if (this.id === RedKoopa && this.state === "walking" && !this.falling) {
            this.turnAround();
            return false;
          }
          this.falling = true;
          if (this.state === "upsideDown") this.state = "knocked";
        } else if (this.falling) {
          this.y = this.y & 240 | 8;
          this.ySpeed = this.yMoveForce = 0;
          this.falling = false;
          if (this.state === "knocked") {
            this.state = "upsideDown";
            this.intervalTimer = 16;
          }
        } else if (!this.restingShell && this.y >= 32) {
          const sideX = this.x + (this.xSpeed < 0 ? 0 : 16);
          if (blocksEnemy(blocks.getMetatileAtPixel(sideX, this.y + 20))) this.turnAround();
        }
      }
      return false;
    }
    move(frame) {
      if (this.falling || this.state === "defeated") imposeGravity(this, 61, 3);
      if (!this.restingShell) {
        moveObjectHorizontally(this);
      } else if (this.id !== Goomba && this.intervalTimer === 0) {
        this.state = "walking";
        this.xSpeed = (frame & 1) === 0 ? 8 : -8;
      }
    }
    turnAround() {
      this.xSpeed = -this.xSpeed;
    }
    defeat(playerX) {
      this.state = "defeated";
      this.launchFromBlock(playerX);
    }
    hitFromBelow(playerX) {
      if (this.id === Goomba) {
        this.defeat(playerX);
      } else if (this.state !== "sliding") {
        this.state = "knocked";
        this.falling = true;
      }
      this.launchFromBlock(playerX);
    }
    launchFromBlock(playerX) {
      this.y -= 2;
      this.ySpeed = -3;
      this.xSpeed = this.x >= playerX ? 16 : -16;
    }
  };
  var PipePlant = class {
    constructor(x, downY) {
      this.x = x;
      this.downY = downY;
      this.ySpeed = 1;
      this.moving = false;
      this.frameTimer = 0;
      this.boundBoxControl = 9;
      this.defeated = false;
      this.playerContact = false;
      this.screenX = 0;
      this.y = downY;
      this.upY = downY - 24;
    }
    step(frame, player) {
      if (this.frameTimer !== 0) return;
      if (!this.moving) {
        if (this.ySpeed > 0 && (Math.abs(this.x - player.x) & 255) < 33) return;
        this.ySpeed = -this.ySpeed;
        this.moving = true;
      }
      if ((frame & 1) === 0 || player.isFrozen) return;
      this.y += this.ySpeed;
      if (this.y === (this.ySpeed < 0 ? this.upY : this.downY)) {
        this.moving = false;
        this.frameTimer = 64;
      }
    }
    box() {
      return { left: this.x + 3, top: this.y + 14, right: this.x + 13, bottom: this.y + 20 };
    }
  };
  var EnemySystem = class {
    constructor(data, blocks, worldNumber = World1, queueSquareOneCue) {
      this.blocks = blocks;
      this.worldNumber = worldNumber;
      this.queueSquareOneCue = queueSquareOneCue;
      this.slots = new Array(5).fill(void 0);
      this.output = [];
      this.popupOutput = [];
      this.frame = 0;
      this.lastScreenLeftX = 0;
      this.intervalControl = 0;
      this.stompChain = 0;
      this.stompTimer = 0;
      this._score = 0;
      this._extraLives = 0;
      this.stream = new EnemyDataStream(data);
    }
    get sprites() {
      return this.output;
    }
    get scorePopups() {
      return this.popupOutput;
    }
    get entrance() {
      return this.currentEntrance;
    }
    get score() {
      return this._score;
    }
    get extraLives() {
      return this._extraLives;
    }
    /** FindEmptyEnemySlot / InitPiranhaPlant: the pipe gets one allocation attempt. */
    spawnPiranhaPlant({ x, y }) {
      const slot = this.slots.indexOf(void 0);
      if (slot === -1) return false;
      this.slots[slot] = new PipePlant(x, y);
      return true;
    }
    get pipePlants() {
      return this.slots.filter((enemy) => enemy instanceof PipePlant);
    }
    hitByFireball(x, y, screenLeftX, playerX) {
      const left = x - screenLeftX + this.lastScreenLeftX;
      const shot = { left, top: y, right: left + 8, bottom: y + 8 };
      let hit = false;
      for (let slot = this.slots.length - 1; slot >= 0; slot--) {
        const enemy = this.slots[slot];
        if (enemy?.collisionBox === void 0 || !boxesOverlap(shot, enemy.collisionBox)) continue;
        if (enemy instanceof PipePlant) {
          if (enemy.defeated) continue;
          this.defeatPlant(enemy);
        } else {
          if (enemy.state === "defeated" || enemy.flattened) continue;
          this.defeatAndAward(enemy, playerX);
        }
        hit = true;
      }
      return hit;
    }
    step(screenLeftX, areaTasksRemaining, areaPlayer, scriptedMovement = false, timersRunning = !areaPlayer?.isFrozen) {
      const player = scriptedMovement ? void 0 : areaPlayer;
      this.lastScreenLeftX = screenLeftX;
      const screenRightX = screenLeftX + 255;
      this.frame++;
      const intervalTick = !player?.isFrozen && --this.intervalControl < 0;
      if (intervalTick) this.intervalControl = 20;
      if (!player?.isFrozen && this.stompTimer > 0) this.stompTimer--;
      if (player?.state === PlayerState.Grounded) this.stompChain = 0;
      this.output.length = 0;
      this.popupOutput.length = 0;
      for (let slot = 0; slot < this.slots.length; slot++) {
        const enemy = this.slots[slot];
        if (enemy instanceof PipePlant) {
          if (timersRunning && enemy.frameTimer > 0) enemy.frameTimer--;
          const x = enemy.x - screenLeftX;
          enemy.screenX = x;
          if (x > -16 && x < 256 && (enemy.ySpeed < 0 || enemy.frameTimer === 0)) {
            this.output.push({
              x,
              y: enemy.y,
              flipH: false,
              flipV: enemy.defeated ? true : void 0,
              piranhaFrame: !enemy.defeated && !areaPlayer?.isFrozen && (this.frame & 8) === 0 ? 1 : 0
            });
          }
          enemy.collisionBox = !enemy.defeated && x >= 0 && x <= 240 && enemy.y < 240 ? enemy.box() : void 0;
          if (enemy.collisionBox && player && !player.isFrozen && (this.frame & 1) === 0) {
            this.checkPlantContact(enemy, enemy.collisionBox, player);
          }
          if (!enemy.defeated && areaPlayer) enemy.step(this.frame, areaPlayer);
          if (enemy.x < screenLeftX - 16) this.eraseSlot(slot);
          else this.composeScorePopup(enemy);
          continue;
        }
        if (enemy !== void 0) {
          if (intervalTick && enemy.intervalTimer > 0) enemy.intervalTimer--;
          const sprite = enemy.sprite(screenLeftX, this.frame, player?.isFrozen ?? false);
          enemy.screenX = sprite.x;
          if (sprite.x > -16 && sprite.x < 256 && sprite.y < 240) this.output.push(sprite);
          enemy.collisionBox = enemy.state !== "defeated" && sprite.x >= 0 && sprite.x <= 240 && sprite.y < 240 ? enemy.box() : void 0;
          if (!player?.isFrozen) {
            if (!enemy.flattened && enemy.state !== "defeated" && enemy.checkBackground(this.blocks, player?.x ?? enemy.x)) {
              if (enemy.id === Goomba) this.queueSquareOneCue?.(Sfx_EnemySmack);
              this.awardPoints(enemy, 1, enemy.y + 2);
            }
            if (enemy.state !== "defeated" && enemy.collisionBox !== void 0) {
              if ((this.frame & 1) !== 0) {
                this.checkEnemyContacts(slot, enemy, enemy.collisionBox, player?.x);
              } else if (player && (!enemy.flattened || player.isStarInvincible)) {
                this.checkPlayerContact(enemy, enemy.collisionBox, player);
              }
            }
            if (!enemy.flattened && !player?.isFrozen) enemy.move(this.frame);
          }
          if (!player?.isFrozen && enemy.flattened && enemy.intervalTimer === 14 || enemy.x < screenLeftX - 72 || enemy.x >= screenRightX + 72 || enemy.y >= 256) {
            this.eraseSlot(slot);
          } else {
            this.composeScorePopup(enemy);
          }
        } else if (!player?.isFrozen && areaTasksRemaining !== 7) {
          const record = this.stream.take(screenRightX);
          if (record === void 0) continue;
          if (record.kind === "entrance") {
            if (record.world === this.worldNumber) this.currentEntrance = record;
            continue;
          }
          if (record.hardOnly || record.id !== Goomba && record.id !== GreenKoopa && record.id !== RedKoopa) continue;
          if (record.kind === "enemy") {
            this.slots[slot] = new NormalEnemy(record.id, record.x, record.y);
          } else {
            let count = 0;
            for (let i = 0; i < this.slots.length && count < record.count; i++) {
              if (this.slots[i] !== void 0) continue;
              this.slots[i] = new NormalEnemy(record.id, screenRightX + count * 24, record.y);
              count++;
            }
          }
        }
      }
    }
    checkPlantContact(plant, box, player) {
      if (!player.overlapsBox(box)) {
        plant.playerContact = false;
      } else if (player.isStarInvincible) {
        this.defeatPlant(plant);
      } else if (!plant.playerContact) {
        plant.playerContact = true;
        player.takeEnemyHit();
      }
    }
    defeatPlant(plant) {
      plant.defeated = true;
      plant.y = plant.y + 23 & 255;
      plant.ySpeed = -1;
      this.awardPoints(plant, 2);
      this.queueSquareOneCue?.(Sfx_EnemySmack);
    }
    checkEnemyContacts(slot, enemy, box, playerX) {
      const mask = 128 >> slot;
      for (let otherSlot = slot - 1; otherSlot >= 0; otherSlot--) {
        const other = this.slots[otherSlot];
        if (enemy.state === "defeated") break;
        if (!(other instanceof NormalEnemy) || other.collisionBox === void 0 || other.state === "defeated") continue;
        const otherBox = other.collisionBox;
        if (!boxesOverlap(box, otherBox)) {
          other.enemyContacts &= ~mask;
        } else if (enemy.state === "sliding") {
          if (other.state === "sliding") {
            this.defeatAndAward(enemy, playerX ?? other.x, 2);
          }
          this.defeatAndAward(other, playerX ?? enemy.x, 4 + enemy.shellChain++);
        } else if (other.state === "sliding") {
          this.defeatAndAward(enemy, playerX ?? other.x, 4 + other.shellChain++);
        } else if ((other.enemyContacts & mask) === 0) {
          other.enemyContacts |= mask;
          other.turnAround();
          enemy.turnAround();
        }
      }
    }
    eraseSlot(slot) {
      this.slots[slot] = void 0;
      const mask = 128 >> slot;
      for (let otherSlot = 0; otherSlot < slot; otherSlot++) {
        const other = this.slots[otherSlot];
        if (other instanceof NormalEnemy) other.enemyContacts &= ~mask;
      }
    }
    checkPlayerContact(enemy, box, player) {
      if (!player.overlapsBox(box)) {
        enemy.playerContact = false;
        return;
      }
      if (player.isStarInvincible) {
        this.defeatAndAward(enemy, player.x);
        return;
      }
      if (enemy.playerContact) return;
      enemy.playerContact = true;
      if (enemy.restingShell || enemy.state === "knocked") {
        enemy.state = "sliding";
        enemy.xSpeed = player.x <= enemy.x ? 48 : -48;
        const scoreIndex = enemy.intervalTimer < 3 ? KICK_POINTS[enemy.intervalTimer] : 3 + this.stompChain;
        this.awardPoints(enemy, scoreIndex);
        this.queueSquareOneCue?.(Sfx_EnemySmack);
      } else if (player.ySpeed > 0 || player.y + 12 < enemy.y || this.stompTimer !== 0) {
        enemy.state = "stunned";
        enemy.intervalTimer = 16;
        player.bounceFromStomp();
        this.awardPoints(enemy, ++this.stompChain + this.stompTimer);
        this.stompTimer++;
      } else if (player.canTakeEnemyHit) {
        if (player.x < enemy.x === enemy.xSpeed > 0) enemy.turnAround();
        player.takeEnemyHit();
      }
    }
    defeatAndAward(enemy, playerX, index = enemy.id === Goomba ? 1 : 2) {
      enemy.defeat(playerX);
      this.awardPoints(enemy, index);
      this.queueSquareOneCue?.(Sfx_EnemySmack);
    }
    awardPoints(enemy, index, popupY = enemy.y) {
      if (index < ENEMY_POINTS.length) {
        this._score += ENEMY_POINTS[index];
      } else {
        this._extraLives++;
      }
      enemy.scorePopup = new FloatingScore(enemy.screenX, popupY, Math.min(index, EXTRA_LIFE_CODE));
    }
    composeScorePopup(enemy) {
      const sprite = enemy.scorePopup?.step();
      if (sprite) this.popupOutput.push(sprite);
      else enemy.scorePopup = void 0;
    }
  };

  // src/fireballs.ts
  var Fireball = class {
    constructor() {
      this.state = 0;
      this.x = 0;
      this.y = 0;
      this.xSpeed = 0;
      this.ySpeed = 0;
      this.xPositionFraction = 0;
      this.yPositionFraction = 0;
      this.yMoveForce = 0;
      this.bouncing = false;
    }
    launch(player) {
      this.state = 1;
      this.x = player.x + 4;
      this.y = player.y;
      this.xSpeed = player.facingLeft ? -64 : 64;
      this.ySpeed = 4;
    }
    step(blocks, scrollX, frame) {
      if (this.state === 0) return;
      if (this.state >= 128) {
        const explosionFrame = (this.state++ & 7) >> 1;
        if (explosionFrame < 3) return { kind: "explosion", x: this.x, y: this.y, frame: explosionFrame };
        this.state = 0;
        return;
      }
      imposeGravity(this, 80, 3);
      moveObjectHorizontally(this);
      const { x, y } = this;
      const screenX = x - scrollX;
      if (screenX < -7 || screenX >= 240 || y < 0 || y >= 240) {
        this.state = 0;
        return;
      }
      if (y >= 24 && blocksEnemy(blocks.getMetatileAtPixel(x + 4, y + 8))) {
        if (this.ySpeed < 0 || this.bouncing) {
          this.state = 128;
        } else {
          this.ySpeed = -3;
          this.y &= 248;
          this.bouncing = true;
        }
      } else {
        this.bouncing = false;
      }
      return { kind: "fireball", x, y, alternate: (frame & 4) !== 0, flip: (frame & 8) !== 0 };
    }
  };
  var FireballSystem = class {
    constructor(blocks, enemies) {
      this.blocks = blocks;
      this.enemies = enemies;
      this.slots = [new Fireball(), new Fireball()];
      this.visible = [];
      this.nextSlot = 0;
      this.previousBHeld = false;
    }
    get sprites() {
      return this.visible;
    }
    step(frame, scrollX, buttons, player) {
      const bHeld = (buttons & B_Button) !== 0;
      const slot = this.slots[this.nextSlot];
      if (bHeld && !this.previousBHeld && player.isFiery && !player.isFrozen && !player.isCrouching && player.state !== PlayerState.Climbing && player.y >= 0 && player.y < 256 && slot.state === 0) {
        slot.launch(player);
        player.startFireballThrow();
        this.nextSlot ^= 1;
      }
      this.previousBHeld = bHeld;
      this.visible.length = 0;
      for (const fireball of this.slots) {
        const sprite = fireball.step(this.blocks, scrollX, frame);
        if (sprite?.kind === "fireball" && fireball.state === 1 && (frame & 1) === 0 && this.enemies?.hitByFireball(sprite.x, sprite.y, scrollX, player.x)) {
          fireball.state = 128;
        }
        if (sprite !== void 0) this.visible.push(sprite);
      }
    }
  };

  // src/flagpole.ts
  var SCORE_HEIGHTS = [0, 34, 80, 104, 144];
  var Flagpole = class {
    constructor(x) {
      this.x = x;
      this.phase = "waiting";
      this.flagY = 48;
      this.scoreY = 176;
      this.scoreIndex = 0;
      this.score = 0;
      this.flagFraction = 0;
      this.scoreFraction = 0;
    }
    grab(playerY) {
      if (this.phase !== "waiting") return;
      let index = SCORE_HEIGHTS.length - 1;
      while (index > 0 && playerY < SCORE_HEIGHTS[index]) index--;
      this.scoreIndex = index;
      this.phase = "sliding";
    }
    slideButtons(playerY) {
      return this.phase === "sliding" && playerY < 158 ? Down_Dir : 0;
    }
    step(playerY) {
      if (this.phase !== "sliding") return;
      if (this.flagY >= 170 || playerY >= 162) {
        const index = this.scoreIndex;
        this.score = FlagpoleScoreMods[index] * 10 ** (6 - FlagpoleScoreDigits[index]);
        this.phase = "finished";
        return;
      }
      const flagFraction = this.flagFraction + 255;
      this.flagFraction = flagFraction & 255;
      this.flagY += 1 + (flagFraction >> 8);
      const scoreFraction = this.scoreFraction - 255;
      this.scoreFraction = scoreFraction & 255;
      this.scoreY -= scoreFraction < 0 ? 2 : 1;
    }
  };

  // src/worldOneGame.ts
  var HALFWAY_PAGE = 5;
  var INTERMISSION_TICKS = 7 * 21;
  var PAUSE_DEBOUNCE_TICKS = 43;
  var GAME_TIMER_TICKS = 24;
  var AREA_MUSIC_TRACKS = [WaterMusic, GroundMusic, UndergroundMusic, CastleMusic];
  var ENTRANCE_Y = [0, 32, 176, 80, 0, 0, 176, 176];
  var ENTRY_CONTROL_Y = 48;
  var PIPE_EMERGENCE_Y = 144;
  var FOREGROUND_PRIORITY_Y = 64;
  var VERTICAL_PIPE_TICKS = 48;
  var FIREWORKS_INTERVAL = 32;
  var FIREWORKS_FRAME_TICKS = 8;
  var FIREWORKS_OFFSETS = [
    [0, 96],
    [48, 64],
    [96, 112],
    [96, 64],
    [0, 96],
    [32, 48]
  ];
  var AreaAttempt = class {
    constructor(area, startPage, hidden1UpAvailable, areaNumber, form = "small", pipeArrival) {
      this.area = area;
      this.pipeArrival = pipeArrival;
      this.world = new Nametable(2 * NAMETABLE_WIDTH_TILES);
      this.castleFlagTask = "waiting";
      this.castleScore = 0;
      this.fireworksRemaining = 0;
      this.fireworksPattern = 0;
      this.powerUpScore = 0;
      this.powerUpLives = 0;
      this.timedOut = false;
      this.playerPalette = 0;
      this.fireworksTimer = 0;
      this.areaEndIntervals = 0;
      this.timerTicks = GAME_TIMER_TICKS;
      this.pipeChangeTicks = 0;
      this.lastPlayerDisplacement = 0;
      this.frame = 0;
      this.flagpoleSoundPending = false;
      this.deathMusicRequested = false;
      this.queuedStarPalette = 0;
      this.scrollLocked = false;
      const { gameTimerSetting: timerSetting, playerEntranceCtrl } = area.header;
      this.musicTrack = !pipeArrival?.useAreaMusic && (playerEntranceCtrl === 6 || playerEntranceCtrl === 7) ? PipeIntroMusic : area.header.cloudTypeOverride ? CloudMusic : AREA_MUSIC_TRACKS[area.areaType];
      this.timeRemaining = pipeArrival ? pipeArrival.remainingTime : timerSetting === 0 ? void 0 : GameTimerData[timerSetting] * 100;
      if (pipeArrival) this.timerTicks = 0;
      this.entranceRise = pipeArrival?.mode === "rise";
      if (!this.entranceRise && playerEntranceCtrl >= 6) this.pipeIntroPhase = "approach";
      const entryY = this.entranceRise ? 240 : ENTRANCE_Y[playerEntranceCtrl];
      this.entranceDrop = !this.entranceRise && (pipeArrival !== void 0 || entryY < ENTRY_CONTROL_Y);
      this.entranceBehindBackground = this.entranceRise || playerEntranceCtrl === 1;
      this.scrollX = startPage * 256;
      this.spriteX = this.entranceRise ? 56 : pipeArrival ? 24 : 40;
      this.player = new MarioPlayer(this.scrollX + this.spriteX, entryY, form);
      this.parser = createAreaColumnParser(area.objectData, area.header, area.areaType, World1, startPage, {
        areaNumber,
        hidden1UpAvailable,
        onCoinBrickParsed: () => this.blockObjects.resetBrickCoinTimerFlag(),
        onPiranhaPlantParsed: (spawn) => this.enemies.spawnPiranhaPlant(spawn)
      });
      this.blockObjects = new BlockObjects(this.parser.blockBuffer, this.world);
      this.tasks = new AreaParserTaskHandler(this.parser, startPage);
      this.columnStream = new AreaColumnStream(this.tasks, this.world);
      this.enemies = new EnemySystem(area.enemyData, this.parser.blockBuffer, World1, (cue) => this.player.queueSquareOneCue(cue));
      this.columnStream.preload();
      this.loadFlagpole();
      this.fireballs = new FireballSystem(this.parser.blockBuffer, this.enemies);
    }
    get hidden1UpAvailable() {
      return this.parser.hidden1UpAvailable;
    }
    get time() {
      return this.entranceActive ? void 0 : this.timeRemaining;
    }
    get entranceActive() {
      return this.entranceDrop || this.entranceRise || this.pipeIntroPhase !== void 0;
    }
    get playerBehindBackground() {
      return this.entranceBehindBackground || this.castleEntered || this.verticalPipeTicks !== void 0 || this.sideExitPhase !== void 0 || this.pipeIntroPhase === "entering" || this.pipeIntroPhase === "complete";
    }
    get verticalPipeComplete() {
      return this.verticalPipeTicks === 0;
    }
    get castleEntered() {
      return this.castleFlagTask !== "waiting";
    }
    get castleFlagSprite() {
      const column = this.parser.castleFlagColumn;
      if (column !== void 0 && this.castleFlagY !== void 0) {
        return { x: column * 16, y: this.castleFlagY };
      }
      return void 0;
    }
    get fireworkSprite() {
      const burst = this.firework;
      if (!burst || burst.age === 0) return void 0;
      return { x: burst.x, y: burst.y, frame: Math.floor(burst.age / FIREWORKS_FRAME_TICKS) };
    }
    loadFlagpole() {
      const column = this.parser.flagpoleColumn;
      if (this.flagpole === void 0 && column !== void 0) this.flagpole = new Flagpole(column * 16);
    }
    upload() {
      this.columnStream.upload();
      this.blockObjects.upload();
    }
    step(buttons, eventMusicActive) {
      this.upload();
      const timersRunning = !this.player.isFrozen;
      const intervalTick = this.blockObjects.tickTimers(!timersRunning);
      if (intervalTick) this.player.tickStarTimer();
      if (timersRunning && this.timerTicks > 0) this.timerTicks--;
      const flagpole = this.flagpole;
      if (this.flagpoleSoundPending) {
        this.flagpoleSoundPending = false;
        if (flagpole?.phase === "sliding") this.player.queueSquareOneCue(Sfx_Flagpole);
      }
      const walkingToCastle = flagpole?.phase === "finished";
      const pipeIntro = this.pipeIntroPhase === "complete" ? void 0 : this.pipeIntroPhase;
      const pipeMotion = this.sideExitPhase === "entering" ? "exiting" : pipeIntro;
      const entranceMotion = this.entranceDrop || this.entranceRise;
      const playerButtons = entranceMotion || this.verticalPipeTicks !== void 0 ? 0 : flagpole?.phase === "sliding" ? flagpole.slideButtons(this.player.y) : walkingToCastle || pipeMotion ? Right_Dir : buttons;
      let scrollAmount = 0;
      const scrollView = (displacement) => {
        if (!this.scrollLocked) {
          scrollAmount = getScrollAmount(this.spriteX, displacement, this.player.sideCollisionTimer);
          this.scrollX += scrollAmount;
        }
        return { minX: this.scrollX, maxX: this.scrollX + 239 };
      };
      if (this.entranceRise) {
        if (--this.player.y <= PIPE_EMERGENCE_Y) this.entranceRise = false;
      } else if (this.verticalPipeTicks !== void 0) {
        this.player.y++;
        this.verticalPipeTicks--;
        scrollView(this.lastPlayerDisplacement);
      } else if (this.entranceDrop && this.player.y >= ENTRY_CONTROL_Y) {
        this.entranceDrop = false;
        if (!this.pipeArrival) this.timerTicks = GAME_TIMER_TICKS;
      } else if (!this.castleEntered) {
        this.player.step(this.parser.blockBuffer, playerButtons, (displacement) => {
          this.lastPlayerDisplacement = displacement;
          return scrollView(displacement);
        }, this.blockObjects, pipeMotion);
        if (!entranceMotion && !walkingToCastle && this.player.verticalPipeContact) {
          this.verticalPipeTicks = VERTICAL_PIPE_TICKS;
          this.player.queueSquareOneCue(Sfx_PipeDown_Injury);
        }
        if (!entranceMotion && !walkingToCastle && this.player.sidePipeContact) {
          if (pipeMotion !== "entering" && pipeMotion !== "exiting") this.player.queueSquareOneCue(Sfx_PipeDown_Injury);
          if (pipeIntro) this.pipeIntroPhase = "entering";
          else this.sideExitPhase = "entering";
          if ((this.player.x & 15) !== 0) this.pipeChangeTicks = this.scrollX < 256 ? 160 : 52;
        }
      }
      if (!entranceMotion && this.player.y >= FOREGROUND_PRIORITY_Y) this.entranceBehindBackground = false;
      if (pipeMotion === "entering" || pipeMotion === "exiting") {
        this.pipeChangeTicks = this.pipeChangeTicks - 1 & 255;
        if (this.pipeChangeTicks === 0) {
          if (pipeMotion === "exiting") this.sideExitPhase = "complete";
          else this.pipeIntroPhase = "complete";
        }
      }
      let eventMusic;
      const contact = this.player.flagpoleContact;
      if (this.verticalPipeTicks === void 0 && flagpole && contact !== void 0 && contact * 16 === flagpole.x) {
        if (flagpole.phase === "waiting") {
          this.scrollLocked = true;
          flagpole.grab(this.player.y);
          eventMusic = Silence;
          this.flagpoleSoundPending = true;
          this.player.grabFlagpole(flagpole.x, this.scrollX);
        } else if (walkingToCastle) {
          this.player.grabFlagpole(flagpole.x, this.scrollX, true);
        }
      }
      flagpole?.step(this.player.y);
      if (walkingToCastle) {
        if (this.player.y >= 174 && this.scrollLocked) {
          this.scrollLocked = false;
          eventMusic = EndOfLevelMusic;
        }
        if (this.player.rightBlocked && !this.castleEntered) this.castleFlagTask = "selectFireworks";
      }
      if (this.player.y >= 256) this.scrollLocked = true;
      this.spriteX = this.player.x - this.scrollX;
      const enteringPipe = this.verticalPipeTicks !== void 0 || this.sideExitPhase !== void 0;
      const actorButtons = enteringPipe ? 0 : playerButtons;
      this.fireballs.step(++this.frame, this.scrollX, actorButtons, this.player);
      const scriptedMovement = walkingToCastle || pipeMotion !== void 0 || entranceMotion || enteringPipe;
      this.enemies.step(this.scrollX, this.tasks.remainingTasks, this.player, scriptedMovement, timersRunning);
      const castleFlagColumn = this.parser.castleFlagColumn;
      if (castleFlagColumn !== void 0) {
        this.runCastleFlagTask(intervalTick, eventMusicActive);
        this.runFireworks(castleFlagColumn * 16);
      }
      const powerUp = this.blockObjects.powerUp;
      powerUp.step(this.frame, this.scrollX, this.player.isFrozen);
      const collected = scriptedMovement ? void 0 : powerUp.collect(this.frame, this.scrollX, this.player);
      if (collected !== void 0) this.blockObjects.queueSquareTwoCue(Sfx_PowerUpGrab);
      if (collected === "growth" || collected === "star") this.powerUpScore += 1e3;
      if (powerUp.stepScorePopup()) this.powerUpLives++;
      this.player.updateFireballThrow(actorButtons);
      this.blockObjects.step(this.frame, this.scrollX);
      this.blockObjects.jumpingCoins.step(this.frame, scrollAmount);
      const timerMusic = this.runGameTimer();
      const areaMusic = collected === "star" ? StarPowerMusic : timersRunning && this.player.y < 256 && this.player.starIntervalsRemaining === 4 && this.blockObjects.intervalEnding ? this.musicTrack : void 0;
      if (!this.deathMusicRequested && (this.player.isDying || this.player.y >= 256 && !this.area.header.cloudTypeOverride)) {
        this.deathMusicRequested = true;
        eventMusic = DeathMusic;
      }
      this.playerPalette = this.player.paletteWithStar(this.queuedStarPalette);
      this.queuedStarPalette = this.player.starPaletteForFrame(this.frame);
      this.columnStream.step(scrollAmount);
      this.loadFlagpole();
      eventMusic ??= timerMusic;
      return areaMusic === void 0 && eventMusic === void 0 ? void 0 : { areaMusic, eventMusic };
    }
    runCastleFlagTask(intervalTick, eventMusicActive) {
      if (this.castleFlagTask === "selectFireworks") {
        const lastDigit = (this.timeRemaining ?? 0) % 10;
        this.fireworksRemaining = lastDigit === 1 || lastDigit === 3 || lastDigit === 6 ? lastDigit : 0;
        this.fireworksPattern = lastDigit === 1 ? 5 : lastDigit === 3 ? 3 : 0;
        this.castleFlagTask = "awardTime";
      } else if (this.castleFlagTask === "awardTime") {
        if (this.timeRemaining === void 0 || this.timeRemaining === 0) {
          this.castleFlagTask = "raiseFlag";
        } else {
          if ((this.frame & 4) !== 0) this.blockObjects.queueSquareTwoCue(Sfx_TimerTick);
          this.timeRemaining--;
          this.castleScore += 50;
        }
      } else if (this.castleFlagTask === "raiseFlag") {
        const y = this.castleFlagY ?? 144;
        if (y >= 114) this.castleFlagY = y - 1;
        else this.castleFlagTask = "flagRaised";
      } else if (this.castleFlagTask === "areaEndDelay") {
        if (intervalTick && this.areaEndIntervals > 0) this.areaEndIntervals--;
        if (this.areaEndIntervals === 0 && !eventMusicActive) this.castleFlagTask = "areaReady";
      }
    }
    runFireworks(flagX) {
      if (this.firework && ++this.firework.age === 3 * FIREWORKS_FRAME_TICKS) {
        this.firework = void 0;
        this.blockObjects.queueSquareTwoCue(Sfx_Blast);
        this.castleScore += 500;
      }
      if (this.fireworksTimer > 0) this.fireworksTimer--;
      if (this.castleFlagTask !== "flagRaised") return;
      if (this.fireworksRemaining === 0) {
        this.castleFlagTask = "areaEndDelay";
        this.areaEndIntervals = 6;
      } else if (this.fireworksTimer === 0) {
        const offset = --this.fireworksRemaining + this.fireworksPattern;
        const [xOffset, y] = FIREWORKS_OFFSETS[offset];
        this.firework = { x: flagX - 48 + xOffset, y, age: 0 };
        this.fireworksTimer = FIREWORKS_INTERVAL;
      }
    }
    runGameTimer() {
      if (this.entranceActive || this.verticalPipeTicks !== void 0 || this.sideExitPhase !== void 0 || this.timeRemaining === void 0 || this.timerTicks !== 0 || this.player.isDying || this.player.y >= 256) return;
      if (this.flagpole && this.flagpole.phase !== "waiting") return;
      if (this.timeRemaining === 0) {
        this.player.dieFromTimeUp();
        this.timedOut = true;
      } else {
        const warning = this.timeRemaining === 100 ? TimeRunningOutMusic : void 0;
        this.timeRemaining--;
        this.timerTicks = GAME_TIMER_TICKS;
        return warning;
      }
    }
  };
  var WorldOneGame = class {
    constructor(initialArea, areaSources2 = availableAreaData) {
      this.initialArea = initialArea;
      this.areaSources = areaSources2;
      this.lives = 3;
      this.levelNumber = Level1;
      this.screen = "playing";
      this.scoreBeforeAttempt = 0;
      this.coinsBeforeAttempt = 0;
      this.intermissionTicks = 0;
      this.previousStartHeld = false;
      this.pauseTimer = 0;
      this._paused = false;
      this.areaNumber = 0;
      this.checkpointArea = initialArea;
      this.attempt = new AreaAttempt(initialArea, 0, true, this.areaNumber);
    }
    get score() {
      return this.scoreBeforeAttempt + this.attempt.enemies.score + this.attempt.blockObjects.score + this.attempt.powerUpScore + (this.attempt.flagpole?.score ?? 0) + this.attempt.castleScore;
    }
    get coins() {
      return (this.coinsBeforeAttempt + this.attempt.blockObjects.coins) % 100;
    }
    get time() {
      return this.screen === "playing" ? this.attempt.time : void 0;
    }
    get nextArea() {
      return this.pendingArea;
    }
    get paused() {
      return this._paused;
    }
    step(buttons = 0, eventMusicActive = false) {
      const wasGameOver = this.screen === "gameOver";
      const startHeld = (buttons & Start_Button) !== 0;
      const pressedStart = startHeld && !this.previousStartHeld;
      this.previousStartHeld = startHeld;
      if (this.screen === "playing") {
        if (this.pauseTimer > 0) this.pauseTimer--;
        else if (pressedStart) {
          this._paused = !this._paused;
          this.pauseTimer = PAUSE_DEBOUNCE_TICKS;
        }
        if (this._paused) {
          this.attempt.upload();
          return void 0;
        }
      }
      if (this.screen === "gameOver") {
        if (pressedStart) {
          this.lives = 3;
          this.levelNumber = Level1;
          this.areaNumber = 0;
          this.checkpointArea = this.initialArea;
          this.scoreBeforeAttempt = 0;
          this.coinsBeforeAttempt = 0;
          this.startAttempt(this.initialArea, 0, true);
          return { eventMusic: Silence };
        }
      } else if (this.screen === "timeUp") {
        if (--this.intermissionTicks === 0) {
          this.screen = this.lives > 0 ? "retry" : "gameOver";
          this.intermissionTicks = INTERMISSION_TICKS;
        }
      } else if (this.screen === "retry") {
        if (--this.intermissionTicks === 0) {
          const page = this.levelNumber === Level1 && this.attempt.scrollX >= HALFWAY_PAGE * 256 ? HALFWAY_PAGE : 0;
          this.scoreBeforeAttempt = this.score;
          this.coinsBeforeAttempt = this.coins;
          this.startAttempt(this.checkpointArea, page, this.attempt.hidden1UpAvailable);
        }
      } else if (this.screen === "areaIntro") {
        if (--this.intermissionTicks === 0) this.screen = "playing";
      } else if (this.attempt.castleFlagTask === "areaReady") {
        const firstRequest = this.pendingArea === void 0;
        this.loadRequestedArea(this.requestArea(1, Level2), true);
        if (firstRequest) return { eventMusic: Silence };
      } else if (this.attempt.pipeIntroPhase === "complete") {
        this.loadRequestedArea(this.requestArea(2, this.levelNumber), false);
      } else if (this.attempt.verticalPipeComplete || this.attempt.sideExitPhase === "complete") {
        this.loadRequestedArea(this.requestPipeDestination(this.attempt.sideExitPhase === "complete"), false);
      } else if (this.attempt.player.hasLostLife) {
        if (eventMusicActive) return void 0;
        this.lives--;
        this.screen = this.attempt.timedOut ? "timeUp" : this.lives > 0 ? "retry" : "gameOver";
        this.intermissionTicks = INTERMISSION_TICKS;
        if (this.screen !== "gameOver") return { eventMusic: Silence };
      } else {
        const previousExtraLives = this.attempt.enemies.extraLives + this.attempt.powerUpLives;
        const previousCoins = this.coins;
        const music = this.attempt.step(buttons, eventMusicActive);
        const awardedLives = this.attempt.enemies.extraLives + this.attempt.powerUpLives - previousExtraLives + Number(this.coins < previousCoins);
        this.lives += awardedLives;
        if (awardedLives > 0) this.attempt.blockObjects.queueSquareTwoCue(Sfx_ExtraLife);
        const squareOne = this.attempt.player.takeSquareOneCue();
        const squareTwo = this.attempt.blockObjects.takeSquareTwoCue();
        const noise = this.attempt.blockObjects.takeNoiseCue();
        return squareOne === void 0 && squareTwo === void 0 && noise === void 0 && music === void 0 ? void 0 : { squareOne, squareTwo, noise, ...music };
      }
      return !wasGameOver && this.screen === "gameOver" ? { eventMusic: GameOverMusic } : void 0;
    }
    loadRequestedArea(request, showLivesCard) {
      if (!hasAreaData(request.areaPointer, this.areaSources)) return;
      const nextArea = getAreaDataAddrs(request.areaPointer, this.areaSources);
      const fromPipe = request.entrancePage !== void 0;
      const attempt = new AreaAttempt(
        nextArea,
        request.entrancePage ?? 0,
        fromPipe && this.attempt.hidden1UpAvailable,
        request.areaNumber,
        this.attempt.player.form,
        fromPipe ? {
          mode: request.pipeExit ? "rise" : "drop",
          remainingTime: this.attempt.time,
          useAreaMusic: request.pipeExit === true || this.attempt.area.areaType === 3
        } : void 0
      );
      this.scoreBeforeAttempt = this.score;
      this.coinsBeforeAttempt = this.coins;
      this.levelNumber = request.levelNumber;
      this.areaNumber = request.areaNumber;
      if (!fromPipe) this.checkpointArea = nextArea;
      this.attempt = attempt;
      this.pendingArea = void 0;
      this.screen = showLivesCard ? "areaIntro" : "playing";
      if (showLivesCard) this.intermissionTicks = INTERMISSION_TICKS;
    }
    requestArea(areaNumber, levelNumber) {
      return this.pendingArea ??= { worldNumber: World1, levelNumber, areaNumber, areaPointer: findAreaPointer(World1, areaNumber) };
    }
    requestPipeDestination(pipeExit) {
      if (this.pendingArea) return this.pendingArea;
      const entrance = this.attempt.enemies.entrance;
      if (!entrance) throw new RangeError("Pipe transition has no active destination in the enemy stream");
      return this.pendingArea = {
        worldNumber: entrance.world,
        levelNumber: this.levelNumber,
        areaNumber: this.areaNumber,
        areaPointer: entrance.areaPointer,
        entrancePage: entrance.page,
        ...pipeExit ? { pipeExit: true } : {}
      };
    }
    startAttempt(area, page, hidden1UpAvailable) {
      this.attempt = new AreaAttempt(area, page, hidden1UpAvailable, this.areaNumber);
      this.pauseTimer = 0;
      this.screen = "playing";
    }
  };

  // src/index.ts
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  var BackgroundColors = [34, 34, 15, 15, 15, 34, 15, 15];
  var AreaPaletteData = [WaterPaletteData, GroundPaletteData, UndergroundPaletteData, CastlePaletteData];
  var areaSources = { areaData: [...availableAreaData.areaData], enemyData: [...availableAreaData.enemyData] };
  var game = new WorldOneGame(resolveAreaData(0, 0), areaSources);
  var gameAudio = new GameAudio();
  var areaImport = document.querySelector("#area-import");
  var areaRequest = document.getElementById("area-request");
  var areaFields = areaImport.querySelector("fieldset");
  var areaFile = document.querySelector("#area-file");
  var enemyFile = document.querySelector("#enemy-file");
  var areaImportStatus = document.getElementById("area-import-status");
  var displayedRequest;
  areaImport.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (areaFields.disabled) return;
    const request = game.nextArea;
    const area = areaFile.files?.[0];
    const enemies = enemyFile.files?.[0];
    if (!request || !area || !enemies) {
      areaImportStatus.textContent = "Select both binary files for the pending area.";
      return;
    }
    areaFields.disabled = true;
    areaImportStatus.textContent = "Reading local files...";
    try {
      const [areaBytes, enemyBytes] = await Promise.all([area.arrayBuffer(), enemies.arrayBuffer()]);
      if (game.nextArea !== request) throw new Error("The requested area has changed. Select files for the new destination.");
      registerAreaData(areaSources, request.areaPointer, new Uint8Array(areaBytes), new Uint8Array(enemyBytes));
      areaImport.reset();
      areaImportStatus.textContent = "Area loaded.";
    } catch (error) {
      areaImportStatus.textContent = error instanceof Error ? error.message : String(error);
    } finally {
      areaFields.disabled = false;
    }
  });
  var statusBar = new Nametable();
  for (let tileY = 0; tileY < 4; tileY++) {
    for (let tileX = 0; tileX < 32; tileX++) {
      statusBar.setTile(tileX, tileY, BG_TILE_BANK_OFFSET + 36);
    }
  }
  var statusValues = {
    worldNumber: 0,
    levelNumber: game.levelNumber,
    score: 0,
    coins: 0,
    time: game.time
  };
  renderStatusBar(statusBar, statusValues);
  function resolvePlayfieldPalettes(area) {
    const backdropColor = BackgroundColors[area.header.backgroundColorCtrl || area.areaType];
    const palettes = resolvePalettes(AreaPaletteData[area.areaType], backdropColor);
    return { palettes, fieryPalettes: { sprite: [[backdropColor, 55, 39, 22], ...palettes.sprite.slice(1)] } };
  }
  var displayedArea = game.attempt.area;
  var playfieldPalettes = resolvePlayfieldPalettes(displayedArea);
  var lifePalettes = resolvePalettes(GroundPaletteData, 15);
  var lifeScreen = new Nametable();
  var displayedLives;
  var displayedLevel;
  var displayedScreen;
  var hud = { nametable: statusBar, tileRows: 4 };
  var keyButtons = /* @__PURE__ */ new Map([
    ["ArrowLeft", Left_Dir],
    ["ArrowRight", Right_Dir],
    ["ShiftLeft", B_Button],
    ["ShiftRight", B_Button],
    ["ArrowDown", Down_Dir],
    ["KeyX", B_Button],
    ["Space", A_Button],
    ["KeyZ", A_Button],
    ["Enter", Start_Button]
  ]);
  var pressedKeys = /* @__PURE__ */ new Map();
  window.addEventListener("keydown", (event) => {
    const button = keyButtons.get(event.code);
    if (button === void 0 || event.altKey || event.ctrlKey || event.metaKey || event.target instanceof Node && areaImport.contains(event.target)) return;
    event.preventDefault();
    if (!event.repeat) {
      pressedKeys.set(event.code, button);
      if (event.isTrusted) void gameAudio.activate().catch((error) => console.error("Could not activate game audio", error));
    }
  });
  window.addEventListener("keyup", (event) => pressedKeys.delete(event.code));
  window.addEventListener("blur", () => pressedKeys.clear());
  var gameFrameMs = 1e3 / NTSC_FRAME_RATE;
  var previousFrameTime = performance.now();
  var elapsed = 0;
  function loop(now) {
    if (window.__mariobenchPaused) { if (__mariobenchChrDirty) { __mariobenchChrDirty = false; renderGame(); } requestAnimationFrame(loop); return; }
    elapsed += Math.min(now - previousFrameTime, 5 * gameFrameMs);
    previousFrameTime = now;
    let buttons = 0;
    for (const button of pressedKeys.values()) buttons |= button;
    while (elapsed >= gameFrameMs) {
      const cues = game.step(buttons, gameAudio.eventMusicActive);
      gameAudio.step(cues, game.screen === "playing" ? game.attempt : void 0, game.paused);
      elapsed -= gameFrameMs;
    }
    const request = game.nextArea;
    if (request !== displayedRequest) {
      displayedRequest = request;
      areaImport.hidden = request === void 0;
      areaImportStatus.textContent = "";
      areaRequest.textContent = request ? `Waiting for area $${request.areaPointer.toString(16).toUpperCase().padStart(2, "0")}.` : "";
    }
    const time = game.time;
    if (statusValues.score !== game.score || statusValues.coins !== game.coins || statusValues.time !== time || statusValues.levelNumber !== game.levelNumber) {
      statusValues.score = game.score;
      statusValues.coins = game.coins;
      statusValues.time = time;
      statusValues.levelNumber = game.levelNumber;
      renderStatusBar(statusBar, statusValues);
    }
    renderGame();
    requestAnimationFrame(loop);
  }
  function renderGame() {
    if (game.screen !== "playing") {
      if (displayedLives !== game.lives || displayedScreen !== game.screen || displayedLevel !== game.levelNumber) {
        renderLifeScreen(lifeScreen, game.lives, game.screen === "timeUp", game.levelNumber);
        displayedLives = game.lives;
        displayedScreen = game.screen;
        displayedLevel = game.levelNumber;
      }
      renderBackground(ctx, lifeScreen, lifePalettes, 0, hud);
      if (game.screen === "retry" || game.screen === "areaIntro") renderMarioStanding(ctx, 96, 104, lifePalettes);
      return;
    }
    const {
      area,
      world,
      player,
      scrollX,
      spriteX,
      enemies,
      fireballs,
      blockObjects,
      flagpole,
      playerBehindBackground,
      castleFlagSprite,
      fireworkSprite,
      playerPalette
    } = game.attempt;
    if (area !== displayedArea) {
      displayedArea = area;
      playfieldPalettes = resolvePlayfieldPalettes(area);
    }
    const { palettes, fieryPalettes } = playfieldPalettes;
    const backgroundOccludes = (x, y) => y < hud.tileRows * 8 ? isBackgroundPixelOpaque(statusBar, x, y) : isBackgroundPixelOpaque(world, x + scrollX, y);
    renderBackground(ctx, world, palettes, scrollX, hud);
    if (flagpole) renderFlagpole(ctx, flagpole, scrollX, palettes);
    if (castleFlagSprite) renderCastleFlag(ctx, castleFlagSprite.x - scrollX, castleFlagSprite.y, palettes, backgroundOccludes);
    if (fireworkSprite) renderExplosion(ctx, fireworkSprite.x - scrollX, fireworkSprite.y, fireworkSprite.frame, palettes);
    for (const fireball of fireballs.sprites) renderFireball(ctx, fireball, scrollX, palettes);
    for (const enemy of enemies.sprites) {
      if (enemy.piranhaFrame !== void 0) {
        renderPiranhaPlant(ctx, enemy.x, enemy.y, palettes, enemy.piranhaFrame, backgroundOccludes, enemy.flipV);
      } else if (enemy.koopa) {
        renderKoopa(ctx, enemy.x, enemy.y, palettes, enemy.koopa, enemy.flipH, enemy.red);
      } else if (enemy.flattened) {
        renderFlattenedGoomba(ctx, enemy.x, enemy.y, palettes);
      } else {
        renderEnemySprite(ctx, enemy.x, enemy.y, palettes, GoombaPose, 3, enemy.flipH, enemy.flipV);
      }
      for (const popup of enemies.scorePopups) renderScorePopup(ctx, popup, palettes);
    }
    const powerUp = blockObjects.powerUp.sprite;
    if (powerUp !== void 0) {
      const occluded = powerUp.behindBackground ? backgroundOccludes : void 0;
      if (powerUp.flowerPalette !== void 0) {
        renderFireFlower(ctx, powerUp.x - scrollX, powerUp.y, palettes, powerUp.flowerPalette, occluded);
      } else if (powerUp.starPalette !== void 0) {
        renderPowerUpStar(ctx, powerUp.x - scrollX, powerUp.y, palettes, powerUp.starPalette, occluded);
      } else {
        renderMushroom(ctx, powerUp.x - scrollX, powerUp.y, palettes, powerUp.extraLife === true, occluded);
      }
    }
    const pickupPopup = blockObjects.powerUp.scorePopup;
    if (pickupPopup) renderScorePopup(ctx, pickupPopup, palettes);
    const spriteY = player.y + SMALL_PLAYER_SPRITE_Y_OFFSET;
    if (player.isDying) {
      renderMarioKilled(ctx, spriteX, spriteY, palettes);
    } else if (player.isSpriteVisible) {
      const size = player.sizePose;
      const occluded = playerBehindBackground ? backgroundOccludes : void 0;
      if (size === "intermediate") {
        renderBigMario(ctx, spriteX, player.y, palettes, size, player.facingLeft, playerPalette, 0, occluded);
      } else if (size === "big") {
        renderBigMario(
          ctx,
          spriteX,
          player.y,
          player.isFiery ? fieryPalettes : palettes,
          player.isFrozen ? "standing" : player.bigPose,
          player.facingLeft,
          playerPalette,
          player.throwingRows,
          occluded
        );
      } else if (player.pose === "standing" || player.isFrozen) {
        renderMarioStanding(ctx, spriteX, spriteY, palettes, player.facingLeft, playerPalette, occluded);
      } else {
        renderMarioSprite(ctx, spriteX, spriteY, palettes, MarioPoses[player.pose], player.facingLeft, playerPalette, false, occluded);
      }
    }
    const block = blockObjects.sprite;
    if (block !== void 0) renderBlockBounce(ctx, block.x - scrollX, block.y, palettes, block.used);
    for (const chunk of blockObjects.chunks) {
      renderBrickChunk(ctx, chunk.x - scrollX, chunk.y, palettes, chunk.flipH, chunk.flipV);
    }
    for (const coin of blockObjects.jumpingCoins.sprites) {
      renderJumpingCoin(ctx, coin.x - scrollX, coin.y, palettes, coin.spinFrame);
    }
  }
  loop(previousFrameTime);
})();
