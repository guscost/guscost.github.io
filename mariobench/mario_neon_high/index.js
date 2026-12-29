"use strict";
(() => {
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
  var PALETTE_TABLES = [Palette0_MTiles, Palette1_MTiles, Palette2_MTiles, Palette3_MTiles];
  var BlockBuffLowBounds = [16, 81, 136, 192];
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
    constructor(areaData, header, areaType, worldNumber2) {
      this.areaDataOffset = 0;
      this.currentColumnPos = 0;
      this.currentPageLoc = 0;
      this.areaObjectPageSel = 0;
      this.areaObjectPageLoc = 0;
      this.behindAreaParserFlag = 0;
      this.objectOffset = 2;
      this.areaObjectLength = new Int16Array(3).fill(-1);
      this.areaObjOffsetBuffer = new Int32Array(3);
      this.mushroomLedgeHalfLen = new Int16Array(3);
      this.loopCommand = 0;
      this.staircaseControl = 0;
      this.scrollLock = false;
      this.metatileBuffer = new Uint8Array(13);
      this.attributeBuffer = new Uint8Array(7);
      this.blockBufferColumnPos = 0;
      /** Block_Buffer_1 ($0500): 13 rows x 16 cols for even pages. */
      this.blockBuffer1 = new Uint8Array(208);
      /** Block_Buffer_2 ($05D0): 13 rows x 16 cols for odd pages. */
      this.blockBuffer2 = new Uint8Array(208);
      this.currentNTAddrHigh = 32;
      this.currentNTAddrLow = 128;
      this.areaParserTaskNum = 0;
      this.columnSets = 11;
      this.vramBuffer2 = new Uint8Array(256);
      this.vramBuffer2Offset = 0;
      this.vramBufferAddrCtrl = 0;
      this.spawnPiranhaPlants = false;
      this.pendingPiranhaSpawns = [];
      this.pendingCannonSpawns = [];
      this.warpZoneTriggered = false;
      this.areaData = areaData;
      this.areaType = areaType;
      this.worldNumber = worldNumber2;
      this.terrainControl = header.terrainControl;
      this.backgroundScenery = header.backgroundScenery;
      this.foregroundScenery = header.foregroundScenery;
      this.areaStyle = header.areaStyle;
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
  function verticalPipe(s, x, id) {
    const { len: remaining } = s.chkLrgObjFixedLength(x, 1);
    const { row, len } = s.getLrgObjAttrib(x);
    const vLen = len & 7;
    const pipeDataIdx = remaining + (id === 0 ? 0 : 4);
    const topTile = VerticalPipeData[pipeDataIdx];
    const shaftTile = VerticalPipeData[pipeDataIdx + 2];
    s.metatileBuffer[row] = topTile;
    if (row + 1 < 13 && vLen >= 1) {
      s.renderUnderPart(row + 1, vLen - 1, shaftTile);
    }
    if (s.spawnPiranhaPlants && remaining === 1) {
      const xPos = s.currentColumnPos * 16 + 8;
      const page = s.currentPageLoc + (xPos >= 256 ? 1 : 0);
      const pipeTopY = (row + 2) * 16;
      s.pendingPiranhaSpawns.push({ page, x: xPos & 255, y: pipeTopY });
    }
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
    const { len: startRow } = s.getLrgObjAttrib(x);
    const { len: remaining } = s.chkLrgObjFixedLength(x, 4);
    let rowIdx = startRow;
    let dataIdx = remaining;
    let limit = 11;
    for (; ; ) {
      s.metatileBuffer[rowIdx] = CastleMetatiles[dataIdx] ?? 0;
      rowIdx++;
      if (limit !== 0) {
        dataIdx += 5;
        limit--;
      }
      if (rowIdx >= 11) break;
    }
    if (s.currentPageLoc !== 0) {
      if (remaining === 1 || startRow === 0 && remaining === 3) {
        s.metatileBuffer[10] = 82;
      }
    }
  }
  var StaircaseHeightData = [7, 7, 6, 5, 4, 3, 2, 1, 0];
  var StaircaseRowData = [3, 3, 4, 5, 6, 7, 8, 9, 10];
  function staircaseObject(s, x) {
    const { justStarting } = s.chkLrgObjLength(x);
    if (justStarting) s.staircaseControl = 9;
    s.staircaseControl--;
    const idx = s.staircaseControl;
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
    const remaining = s.areaObjectLength[x];
    renderSidewaysPipe(s, x, 10);
    if (SidePipeShaftData[remaining] !== 0) {
      for (let r = 0; r <= 6; r++) s.metatileBuffer[r] = 0;
      s.metatileBuffer[7] = VerticalPipeData[remaining];
    }
  }
  function exitPipe(s, x) {
    s.chkLrgObjFixedLength(x, 3);
    const { len } = s.getLrgObjAttrib(x);
    renderSidewaysPipe(s, x, len);
  }
  var SidePipeShaftData = [21, 20, 0, 0];
  var SidePipeTopPart = [21, 30, 29, 28];
  var SidePipeBottomPart = [21, 33, 32, 31];
  function renderSidewaysPipe(s, x, heightNibble) {
    const vLen = heightNibble - 2;
    const remaining = s.areaObjectLength[x];
    const shaftTile = SidePipeShaftData[remaining] ?? 0;
    const baseRow = vLen + 1;
    if (shaftTile !== 0) {
      s.renderUnderPart(0, vLen, shaftTile);
    }
    s.metatileBuffer[baseRow] = SidePipeTopPart[remaining] ?? 0;
    s.metatileBuffer[baseRow + 1] = SidePipeBottomPart[remaining] ?? 0;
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
  function scrollLockObjectWarp(s) {
    s.scrollLock = true;
    s.warpZoneTriggered = true;
  }
  function scrollLockObject(s) {
    s.scrollLock = true;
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
  function areaStyleObject(s, x) {
    if (s.areaStyle === 0) {
      const { row, len } = s.getLrgObjAttrib(x);
      const curLen = s.areaObjectLength[x];
      if (curLen === 0) {
        s.renderUnderPart(row, 0, 24);
        return;
      }
      if (curLen < 0) {
        s.areaObjectLength[x] = len;
        if (s.currentPageLoc !== 0 || s.currentColumnPos !== 0) {
          s.renderUnderPart(row, 0, 22);
          return;
        }
      }
      s.metatileBuffer[row] = 23;
      if (row + 1 < 13) s.renderUnderPart(row + 1, 15, 76);
    } else if (s.areaStyle === 1) {
      const { row, len, justStarting } = s.chkLrgObjLength(x);
      if (justStarting) {
        s.mushroomLedgeHalfLen[x] = len >> 1;
        s.renderUnderPart(row, 0, 25);
        return;
      }
      const rem = s.areaObjectLength[x];
      if (rem === 0) {
        s.renderUnderPart(row, 0, 27);
        return;
      }
      s.metatileBuffer[row] = 26;
      if (rem === s.mushroomLedgeHalfLen[x] && row + 1 < 13) {
        s.metatileBuffer[row + 1] = 79;
        if (row + 2 < 13) s.renderUnderPart(row + 2, 15, 80);
      }
    } else if (s.areaStyle === 2) {
      const { row, len } = s.getLrgObjAttrib(x);
      s.metatileBuffer[row] = 100;
      if (len >= 1 && row + 1 < 13) {
        s.metatileBuffer[row + 1] = 101;
        if (len >= 2 && row + 2 < 13) {
          s.renderUnderPart(row + 2, len - 2, 102);
        }
      }
      s.pendingCannonSpawns.push({
        page: s.currentPageLoc,
        x: s.currentColumnPos * 16,
        y: (row + 2) * 16
      });
    }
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
  var AreaParser = class {
    constructor(objectData, header, areaType, worldNumber2, startPage = 0, spawnPiranhaPlants = false) {
      this.state = new AreaParserState(objectData, header, areaType, worldNumber2);
      this.state.spawnPiranhaPlants = spawnPiranhaPlants;
      this.state.currentPageLoc = startPage;
      this.state.currentColumnPos = 0;
      this.state.currentNTAddrHigh = (startPage & 1) !== 0 ? 36 : 32;
      this.state.currentNTAddrLow = 128;
      this.state.blockBufferColumnPos = (startPage & 1) << 4;
      this.state.columnSets = 11;
    }
    get areaParserTaskNum() {
      return this.state.areaParserTaskNum;
    }
    get vramBufferAddrCtrl() {
      return this.state.vramBufferAddrCtrl;
    }
    set vramBufferAddrCtrl(v) {
      this.state.vramBufferAddrCtrl = v;
    }
    get scrollLock() {
      return this.state.scrollLock;
    }
    get currentPageLoc() {
      return this.state.currentPageLoc;
    }
    get currentColumnPos() {
      return this.state.currentColumnPos;
    }
    /**
     * AreaParserTaskHandler (SMBDIS_ASM.txt 3126-3151).
     * Counts down AreaParserTaskNum from 8 to 0 across 8 calls:
     *   task 7 -> AreaParserCore
     *   task 6 -> RenderAreaGraphics (taskNum=7 odd  -> left tile pair)
     *   task 5 -> RenderAreaGraphics (taskNum=6 even -> right tile pair)
     *   task 4 -> IncrementColumnPos
     *   task 3 -> AreaParserCore
     *   task 2 -> RenderAreaGraphics (taskNum=3 odd  -> left tile pair)
     *   task 1 -> RenderAreaGraphics (taskNum=2 even -> right tile pair)
     *   task 0 -> IncrementColumnPos, then RenderAttributeTables
     */
    areaParserTaskHandler() {
      const s = this.state;
      if (s.areaParserTaskNum === 0) {
        s.areaParserTaskNum = 8;
      }
      const taskIndex = s.areaParserTaskNum - 1;
      switch (taskIndex) {
        case 7:
        case 3:
          this.areaParserCore();
          break;
        case 6:
        case 5:
        case 2:
        case 1:
          this.renderAreaGraphics();
          break;
        case 4:
        case 0:
          this.incrementColumnPos();
          break;
      }
      s.areaParserTaskNum--;
      if (s.areaParserTaskNum === 0) {
        this.renderAttributeTables();
      }
    }
    /**
     * AreaParserCore (SMBDIS_ASM.txt 3245-3383):
     * 1. RenderSceneryTerrain
     * 2. ProcessAreaData
     * 3. Copy solid/special metatiles into Block_Buffer_1/2 using BlockBuffLowBounds.
     */
    areaParserCore() {
      const s = this.state;
      renderSceneryTerrain(s);
      processAreaData(s);
      const buf = (s.blockBufferColumnPos & 16) === 0 ? s.blockBuffer1 : s.blockBuffer2;
      const col = s.blockBufferColumnPos & 15;
      for (let row = 0; row < 13; row++) {
        const mt = s.metatileBuffer[row];
        const paletteGroup = (mt & 192) >> 6;
        buf[row * 16 + col] = mt >= BlockBuffLowBounds[paletteGroup] ? mt : 0;
      }
    }
    /**
     * RenderAreaGraphics (SMBDIS_ASM.txt 1848-1938):
     * Queues one vertical 26-tile column (left OR right half of the 13 metatiles in
     * MetatileBuffer) into VRAM_Buffer2, accumulates AttributeBuffer bits for the
     * current metatile column, and advances CurrentNTAddr_Low/High.
     */
    renderAreaGraphics() {
      const s = this.state;
      const colLsb = s.currentColumnPos & 1;
      let bufOffset = s.vramBuffer2Offset;
      s.vramBuffer2[bufOffset] = s.currentNTAddrHigh;
      s.vramBuffer2[bufOffset + 1] = s.currentNTAddrLow;
      s.vramBuffer2[bufOffset + 2] = 154;
      const pairOffset = (s.areaParserTaskNum & 1 ^ 1) << 1;
      let attrRow = 0;
      for (let row = 0; row < 13; row++) {
        const mtByte = s.metatileBuffer[row];
        const paletteGroup = (mtByte & 192) >> 6;
        const mtId = mtByte & 63;
        const table = PALETTE_TABLES[paletteGroup];
        const tileOff = (mtId << 2) + pairOffset;
        s.vramBuffer2[bufOffset + 3] = table[tileOff] ?? 0;
        s.vramBuffer2[bufOffset + 4] = table[tileOff + 1] ?? 0;
        if (colLsb === 0) {
          if ((row & 1) === 0) {
            s.attributeBuffer[attrRow] |= paletteGroup;
          } else {
            s.attributeBuffer[attrRow] |= paletteGroup << 4;
            attrRow++;
          }
        } else {
          if ((row & 1) === 0) {
            s.attributeBuffer[attrRow] |= paletteGroup << 2;
          } else {
            s.attributeBuffer[attrRow] |= paletteGroup << 6;
            attrRow++;
          }
        }
        bufOffset += 2;
      }
      bufOffset += 3;
      s.vramBuffer2[bufOffset] = 0;
      s.vramBuffer2Offset = bufOffset;
      s.currentNTAddrLow = s.currentNTAddrLow + 1 & 255;
      if ((s.currentNTAddrLow & 31) === 0) {
        s.currentNTAddrLow = 128;
        s.currentNTAddrHigh ^= 4;
      }
      s.vramBufferAddrCtrl = 6;
    }
    /**
     * RenderAttributeTables (SMBDIS_ASM.txt 1947-1991):
     * Emits the 7 staged AttributeBuffer bytes into VRAM_Buffer2 targeting
     * $23C8..$23FF (NT 0) or $27C8..$27FF (NT 1), clearing AttributeBuffer.
     */
    renderAttributeTables() {
      const s = this.state;
      const nextCoarseX = s.currentNTAddrLow & 31;
      let coarseX = nextCoarseX - 4;
      let ntHigh = s.currentNTAddrHigh;
      if (coarseX < 0) {
        coarseX &= 31;
        ntHigh ^= 4;
      }
      const attrHigh = ntHigh & 4 | 35;
      let attrLow = 192 + (coarseX >> 2) & 255;
      let y = s.vramBuffer2Offset;
      for (let x = 0; x < 7; x++) {
        attrLow = attrLow + 8 & 255;
        s.vramBuffer2[y] = attrHigh;
        s.vramBuffer2[y + 1] = attrLow;
        s.vramBuffer2[y + 2] = 1;
        s.vramBuffer2[y + 3] = s.attributeBuffer[x];
        s.attributeBuffer[x] = 0;
        y += 4;
      }
      s.vramBuffer2[y] = 0;
      s.vramBuffer2Offset = y;
      s.vramBufferAddrCtrl = 6;
    }
    /** IncrementColumnPos (SMBDIS_ASM.txt 3153-3165). */
    incrementColumnPos() {
      const s = this.state;
      s.currentColumnPos = s.currentColumnPos + 1 & 15;
      if (s.currentColumnPos === 0) {
        s.currentPageLoc++;
      }
      s.blockBufferColumnPos = s.blockBufferColumnPos + 1 & 31;
    }
    /**
     * Flushes VRAM_Buffer2 to the PPU via WriteBufferToScreen and resets the buffer
     * header/offset (matching NMI handler lines 781-795 when VRAM_Buffer_AddrCtrl == 6).
     */
    flushVramBuffer2(ppu2) {
      const s = this.state;
      if (s.vramBuffer2[0] !== 0) {
        ppu2.writeBufferToScreen(s.vramBuffer2);
      }
      s.vramBuffer2Offset = 0;
      s.vramBuffer2[0] = 0;
      s.vramBufferAddrCtrl = 0;
    }
    /**
     * Runs one full 8-step column set (2 metatile columns = 4 tile columns + attributes)
     * and flushes VRAM_Buffer2 to the PPU, matching AreaParserTaskControl during level init.
     */
    runColumnSet(ppu2) {
      const s = this.state;
      s.vramBuffer2Offset = 0;
      s.vramBuffer2[0] = 0;
      do {
        this.areaParserTaskHandler();
      } while (s.areaParserTaskNum !== 0);
      this.flushVramBuffer2(ppu2);
    }
    /**
     * Runs initial column sets (`columnSets + 1` sets; default 12 sets = 24 metatile columns
     * = 1.5 screens) just like InitializeArea + AreaParserTaskControl.
     * When `startPage > 0`, fast-forwards the object stream from page 0 to `startPage` first
     * so terrainControl, active objects, and page selection stay in sync (Backloading).
     */
    runInitialScreenSetup(ppu2) {
      const s = this.state;
      const targetPage = s.currentPageLoc;
      if (targetPage > 0) {
        s.currentPageLoc = 0;
        s.currentColumnPos = 0;
        while (s.currentPageLoc < targetPage) {
          renderSceneryTerrain(s);
          processAreaData(s);
          s.currentColumnPos = s.currentColumnPos + 1 & 15;
          if (s.currentColumnPos === 0) {
            s.currentPageLoc++;
          }
        }
        s.currentNTAddrHigh = (targetPage & 1) !== 0 ? 36 : 32;
        s.currentNTAddrLow = 128;
        s.blockBufferColumnPos = (targetPage & 1) << 4;
        s.scrollLock = false;
        s.warpZoneTriggered = false;
        s.pendingPiranhaSpawns.length = 0;
        s.pendingCannonSpawns.length = 0;
      }
      while (s.columnSets >= 0) {
        this.runColumnSet(ppu2);
        s.columnSets--;
      }
    }
    /** Reads a metatile byte from Block_Buffer_1 (even page) or Block_Buffer_2 (odd page). */
    getBlockBufferByte(pageLoc, col, row) {
      if (row < 0 || row >= 13) return 0;
      const buf = (pageLoc & 1) === 0 ? this.state.blockBuffer1 : this.state.blockBuffer2;
      return buf[row * 16 + (col & 15)];
    }
    /** Writes a metatile byte into Block_Buffer_1 (even page) or Block_Buffer_2 (odd page). */
    setBlockBufferByte(pageLoc, col, row, value) {
      if (row < 0 || row >= 13) return;
      const buf = (pageLoc & 1) === 0 ? this.state.blockBuffer1 : this.state.blockBuffer2;
      buf[row * 16 + (col & 15)] = value & 255;
    }
    /** ExecGameLoopback (SMBDIS_ASM.txt 7980-8009): rewind parser state 4 pages to `areaDataOfs`. */
    execLoopback(areaDataOfs) {
      const s = this.state;
      s.currentPageLoc = Math.max(0, s.currentPageLoc - 4);
      s.areaObjectPageLoc = Math.max(0, s.areaObjectPageLoc - 4);
      s.areaObjectPageSel = 0;
      s.areaDataOffset = areaDataOfs;
      s.loopCommand = 0;
    }
  };

  // src/constants/allLevels.ts
  var AllAreaDataStreams = [
    new Uint8Array([65, 1, 180, 52, 200, 82, 242, 81, 71, 211, 108, 3, 101, 73, 158, 7, 190, 1, 204, 3, 254, 7, 13, 201, 30, 1, 108, 1, 98, 53, 99, 83, 138, 65, 172, 1, 179, 83, 233, 81, 38, 195, 39, 51, 99, 67, 100, 51, 186, 96, 201, 97, 206, 11, 229, 9, 238, 15, 125, 202, 125, 71, 253]),
    // L_WaterArea1
    new Uint8Array([65, 1, 184, 82, 234, 65, 39, 178, 179, 66, 22, 212, 74, 66, 165, 81, 167, 49, 39, 211, 8, 226, 22, 100, 44, 4, 56, 66, 118, 100, 136, 98, 222, 7, 254, 1, 13, 201, 35, 50, 49, 81, 152, 82, 13, 201, 89, 66, 99, 83, 103, 49, 20, 194, 54, 49, 135, 83, 23, 227, 41, 97, 48, 98, 60, 8, 66, 55, 89, 64, 106, 66, 153, 64, 201, 97, 215, 99, 57, 209, 88, 82, 195, 103, 211, 49, 220, 6, 247, 66, 250, 66, 35, 177, 67, 103, 195, 52, 199, 52, 209, 81, 67, 179, 71, 51, 154, 48, 169, 97, 184, 98, 190, 11, 213, 9, 222, 15, 13, 202, 125, 71, 253]),
    // L_WaterArea2
    new Uint8Array([73, 15, 30, 1, 57, 115, 94, 7, 174, 11, 30, 130, 110, 136, 158, 2, 13, 4, 46, 11, 69, 9, 78, 15, 237, 71, 253]),
    // L_WaterArea3
    new Uint8Array([148, 17, 15, 38, 254, 16, 40, 148, 101, 21, 235, 18, 250, 65, 74, 150, 84, 64, 164, 66, 183, 19, 233, 25, 245, 21, 17, 128, 71, 66, 113, 19, 128, 65, 21, 146, 27, 31, 36, 64, 85, 18, 100, 64, 149, 18, 164, 64, 210, 18, 225, 64, 19, 192, 44, 23, 47, 18, 73, 19, 131, 64, 159, 20, 163, 64, 23, 146, 131, 19, 146, 65, 185, 20, 197, 18, 200, 64, 212, 64, 75, 146, 120, 27, 156, 148, 159, 17, 223, 20, 254, 17, 125, 193, 158, 66, 207, 32, 253]),
    // L_GroundArea1
    new Uint8Array([144, 177, 15, 38, 41, 145, 126, 66, 254, 64, 40, 146, 78, 66, 46, 192, 87, 115, 195, 37, 199, 39, 35, 132, 51, 32, 92, 1, 119, 99, 136, 98, 153, 97, 170, 96, 188, 1, 238, 66, 78, 192, 105, 17, 126, 66, 222, 64, 248, 98, 14, 194, 174, 64, 215, 99, 231, 99, 51, 167, 55, 39, 67, 4, 204, 1, 231, 115, 12, 129, 62, 66, 13, 10, 94, 64, 136, 114, 190, 66, 231, 135, 254, 64, 57, 225, 78, 0, 105, 96, 135, 96, 165, 96, 195, 49, 254, 49, 109, 193, 190, 66, 239, 32, 253]),
    // L_GroundArea2
    new Uint8Array([82, 33, 15, 32, 110, 64, 88, 242, 147, 1, 151, 0, 12, 129, 151, 64, 166, 65, 199, 64, 13, 4, 3, 1, 7, 1, 35, 1, 39, 1, 236, 3, 172, 243, 195, 3, 120, 226, 148, 67, 71, 243, 116, 67, 71, 251, 116, 67, 44, 241, 76, 99, 71, 0, 87, 33, 92, 1, 124, 114, 57, 241, 236, 2, 76, 129, 216, 98, 236, 1, 13, 13, 15, 56, 199, 7, 237, 74, 29, 193, 95, 38, 253]),
    // L_GroundArea3
    new Uint8Array([84, 33, 15, 38, 167, 34, 55, 251, 115, 32, 131, 7, 135, 2, 147, 32, 199, 115, 4, 241, 6, 49, 57, 113, 89, 113, 231, 115, 55, 160, 71, 4, 134, 124, 229, 113, 231, 49, 51, 164, 57, 113, 169, 113, 211, 35, 8, 242, 19, 5, 39, 2, 73, 113, 117, 117, 232, 114, 103, 243, 153, 113, 231, 32, 244, 114, 247, 49, 23, 160, 51, 32, 57, 113, 115, 40, 188, 5, 57, 241, 121, 113, 166, 33, 195, 6, 211, 32, 220, 0, 252, 0, 7, 162, 19, 33, 95, 50, 140, 0, 152, 122, 199, 99, 217, 97, 3, 162, 7, 34, 116, 114, 119, 49, 231, 115, 57, 241, 88, 114, 119, 115, 216, 114, 127, 177, 151, 115, 182, 100, 197, 101, 212, 102, 227, 103, 243, 103, 141, 193, 207, 38, 253]),
    // L_GroundArea4
    new Uint8Array([82, 49, 15, 32, 110, 102, 7, 129, 54, 1, 102, 0, 167, 34, 8, 242, 103, 123, 220, 2, 152, 242, 215, 32, 57, 241, 159, 51, 220, 39, 220, 87, 35, 131, 87, 99, 108, 81, 135, 99, 153, 97, 163, 6, 179, 33, 119, 243, 243, 33, 247, 42, 19, 129, 35, 34, 83, 0, 99, 34, 233, 11, 12, 131, 19, 33, 22, 34, 51, 5, 143, 53, 236, 1, 99, 160, 103, 32, 115, 1, 119, 1, 131, 32, 135, 32, 179, 32, 183, 32, 195, 1, 199, 0, 211, 32, 215, 32, 103, 160, 119, 7, 135, 34, 232, 98, 245, 101, 28, 130, 127, 56, 141, 193, 207, 38, 253]),
    // L_GroundArea5
    new Uint8Array([80, 33, 7, 129, 71, 36, 87, 0, 99, 1, 119, 1, 201, 113, 104, 242, 231, 115, 151, 251, 6, 131, 92, 1, 215, 34, 231, 0, 3, 167, 108, 2, 179, 34, 227, 1, 231, 7, 71, 160, 87, 6, 167, 1, 211, 0, 215, 1, 7, 129, 103, 32, 147, 34, 3, 163, 28, 97, 23, 33, 111, 51, 199, 99, 216, 98, 233, 97, 250, 96, 79, 179, 135, 99, 156, 1, 183, 99, 200, 98, 217, 97, 234, 96, 57, 241, 135, 33, 167, 1, 183, 32, 57, 241, 95, 56, 109, 193, 175, 38, 253]),
    // L_GroundArea6
    new Uint8Array([144, 17, 15, 38, 254, 16, 42, 147, 135, 23, 163, 20, 178, 66, 10, 146, 25, 64, 54, 20, 80, 65, 130, 22, 43, 147, 36, 65, 187, 20, 184, 0, 194, 67, 195, 19, 27, 148, 103, 18, 196, 21, 83, 193, 210, 65, 18, 193, 41, 19, 133, 23, 27, 146, 26, 66, 71, 19, 131, 65, 167, 19, 14, 145, 167, 99, 183, 99, 197, 101, 213, 101, 221, 74, 227, 103, 243, 103, 141, 193, 174, 66, 223, 32, 253]),
    // L_GroundArea7
    new Uint8Array([144, 17, 15, 38, 110, 16, 139, 23, 175, 50, 216, 98, 232, 98, 252, 63, 173, 200, 248, 100, 12, 190, 67, 67, 248, 100, 12, 191, 115, 64, 132, 64, 147, 64, 164, 64, 179, 64, 248, 100, 72, 228, 92, 57, 131, 64, 146, 65, 179, 64, 248, 100, 72, 228, 92, 57, 248, 100, 19, 194, 55, 101, 76, 36, 99, 0, 151, 101, 195, 66, 11, 151, 172, 50, 248, 100, 12, 190, 83, 69, 157, 72, 248, 100, 42, 226, 60, 71, 86, 67, 186, 98, 248, 100, 12, 183, 136, 100, 188, 49, 212, 69, 252, 49, 60, 177, 120, 100, 140, 56, 11, 156, 26, 51, 24, 97, 40, 97, 57, 96, 93, 74, 238, 17, 15, 184, 29, 193, 62, 66, 111, 32, 253]),
    // L_GroundArea8
    new Uint8Array([82, 49, 15, 32, 110, 64, 247, 32, 7, 132, 23, 32, 79, 52, 195, 3, 199, 2, 211, 34, 39, 227, 57, 97, 231, 115, 92, 228, 87, 0, 108, 115, 71, 160, 83, 6, 99, 34, 167, 115, 252, 115, 19, 161, 51, 5, 67, 33, 92, 114, 195, 35, 204, 3, 119, 251, 172, 2, 57, 241, 167, 115, 211, 4, 232, 114, 227, 34, 38, 244, 188, 2, 140, 129, 168, 98, 23, 135, 67, 36, 167, 1, 195, 4, 8, 242, 151, 33, 163, 2, 201, 11, 225, 105, 241, 105, 141, 193, 207, 38, 253]),
    // L_GroundArea9
    new Uint8Array([56, 17, 15, 38, 173, 64, 61, 199, 253]),
    // L_GroundArea10
    new Uint8Array([149, 177, 15, 38, 13, 2, 200, 114, 28, 129, 56, 114, 13, 5, 151, 52, 152, 98, 163, 32, 179, 6, 195, 32, 204, 3, 249, 145, 44, 129, 72, 98, 13, 9, 55, 99, 71, 3, 87, 33, 140, 2, 197, 121, 199, 49, 249, 17, 57, 241, 169, 17, 111, 180, 211, 101, 227, 101, 125, 193, 191, 38, 253]),
    // L_GroundArea11
    new Uint8Array([0, 193, 76, 0, 244, 79, 13, 2, 2, 66, 67, 79, 82, 194, 222, 0, 90, 194, 77, 199, 253]),
    // L_GroundArea12
    new Uint8Array([144, 81, 15, 38, 238, 16, 11, 148, 51, 20, 66, 66, 119, 22, 134, 68, 2, 146, 74, 22, 105, 66, 115, 20, 176, 0, 199, 18, 5, 192, 28, 23, 31, 17, 54, 18, 143, 20, 145, 64, 27, 148, 53, 18, 52, 66, 96, 66, 97, 18, 135, 18, 150, 64, 163, 20, 28, 152, 31, 17, 71, 18, 159, 21, 204, 21, 207, 17, 5, 192, 31, 21, 57, 18, 124, 22, 127, 17, 130, 64, 152, 18, 223, 21, 22, 196, 23, 20, 84, 18, 155, 22, 40, 148, 206, 1, 61, 193, 94, 66, 143, 32, 253]),
    // L_GroundArea13
    new Uint8Array([151, 17, 15, 38, 254, 16, 43, 146, 87, 18, 139, 18, 192, 65, 247, 19, 91, 146, 105, 11, 187, 18, 178, 70, 25, 147, 113, 0, 23, 148, 124, 20, 127, 17, 147, 65, 191, 21, 252, 19, 255, 17, 47, 149, 80, 66, 81, 18, 88, 20, 166, 18, 219, 18, 27, 147, 70, 67, 123, 18, 141, 73, 183, 20, 27, 148, 73, 11, 187, 18, 252, 19, 255, 18, 3, 193, 47, 21, 67, 18, 75, 19, 119, 19, 157, 74, 21, 193, 161, 65, 195, 18, 254, 1, 125, 193, 158, 66, 207, 32, 253]),
    // L_GroundArea14
    new Uint8Array([82, 33, 15, 32, 110, 68, 12, 241, 76, 1, 170, 53, 217, 52, 238, 32, 8, 179, 55, 50, 67, 4, 78, 33, 83, 32, 124, 1, 151, 33, 183, 7, 156, 129, 231, 66, 95, 179, 151, 99, 172, 2, 197, 65, 73, 224, 88, 97, 118, 100, 133, 101, 148, 102, 164, 34, 166, 3, 200, 34, 220, 2, 104, 242, 150, 66, 19, 130, 23, 2, 175, 52, 246, 33, 252, 6, 38, 128, 42, 36, 54, 1, 140, 0, 255, 53, 78, 160, 85, 33, 119, 32, 135, 7, 137, 34, 174, 33, 76, 130, 159, 52, 236, 1, 3, 231, 19, 103, 141, 74, 173, 65, 15, 166, 253]),
    // L_GroundArea15
    new Uint8Array([16, 81, 76, 0, 199, 18, 198, 66, 3, 146, 2, 66, 41, 18, 99, 18, 98, 66, 105, 20, 165, 18, 164, 66, 226, 20, 225, 68, 248, 22, 55, 193, 143, 56, 2, 187, 40, 122, 104, 122, 168, 122, 224, 106, 240, 106, 109, 197, 253]),
    // L_GroundArea16
    new Uint8Array([146, 49, 15, 32, 110, 64, 13, 2, 55, 115, 236, 0, 12, 128, 60, 0, 108, 0, 156, 0, 6, 192, 199, 115, 6, 131, 40, 114, 150, 64, 231, 115, 38, 192, 135, 123, 210, 65, 57, 241, 200, 242, 151, 227, 163, 35, 231, 2, 227, 7, 243, 34, 55, 227, 156, 0, 188, 0, 236, 0, 12, 128, 60, 0, 134, 33, 166, 6, 182, 36, 92, 128, 124, 0, 156, 0, 41, 225, 220, 5, 246, 65, 220, 128, 232, 114, 12, 129, 39, 115, 76, 1, 102, 116, 13, 17, 63, 53, 182, 65, 44, 130, 54, 64, 124, 2, 134, 64, 249, 97, 57, 225, 172, 4, 198, 65, 12, 131, 22, 65, 136, 242, 57, 241, 124, 0, 137, 97, 156, 0, 167, 99, 188, 0, 197, 101, 220, 0, 227, 103, 243, 103, 141, 193, 207, 38, 253]),
    // L_GroundArea17
    new Uint8Array([85, 177, 15, 38, 207, 51, 7, 178, 21, 17, 82, 66, 153, 11, 172, 2, 211, 36, 214, 66, 215, 37, 35, 132, 207, 51, 7, 227, 25, 97, 120, 122, 239, 51, 44, 129, 70, 100, 85, 101, 101, 101, 236, 116, 71, 130, 83, 5, 99, 33, 98, 65, 150, 34, 154, 65, 204, 3, 185, 145, 57, 241, 99, 38, 103, 39, 211, 6, 252, 1, 24, 226, 217, 7, 233, 4, 12, 134, 55, 34, 147, 36, 135, 132, 172, 2, 194, 65, 195, 35, 217, 113, 252, 1, 127, 177, 156, 0, 167, 99, 182, 100, 204, 0, 212, 102, 227, 103, 243, 103, 141, 193, 207, 38, 253]),
    // L_GroundArea18
    new Uint8Array([80, 177, 15, 38, 252, 0, 31, 179, 92, 0, 101, 101, 116, 102, 131, 103, 147, 103, 220, 115, 76, 128, 179, 32, 201, 11, 195, 8, 211, 47, 220, 0, 44, 128, 76, 0, 140, 0, 211, 46, 237, 74, 252, 0, 215, 161, 236, 1, 76, 128, 89, 17, 216, 17, 218, 16, 55, 160, 71, 4, 153, 17, 231, 33, 58, 144, 103, 32, 118, 16, 119, 96, 135, 7, 216, 18, 57, 241, 172, 0, 233, 113, 12, 128, 44, 0, 76, 5, 199, 123, 57, 241, 236, 0, 249, 17, 12, 130, 111, 52, 248, 17, 250, 16, 127, 178, 172, 0, 182, 100, 204, 1, 227, 103, 243, 103, 141, 193, 207, 38, 253]),
    // L_GroundArea19
    new Uint8Array([82, 177, 15, 32, 110, 69, 57, 145, 179, 4, 195, 33, 200, 17, 202, 16, 73, 145, 124, 115, 232, 18, 136, 145, 138, 16, 231, 33, 5, 145, 7, 48, 23, 7, 39, 32, 73, 17, 156, 1, 200, 114, 35, 166, 39, 38, 211, 3, 216, 122, 137, 145, 216, 114, 57, 241, 169, 17, 9, 241, 99, 36, 103, 36, 216, 98, 40, 145, 42, 16, 86, 33, 112, 4, 121, 11, 140, 0, 148, 33, 159, 53, 47, 184, 61, 193, 127, 38, 253]),
    // L_GroundArea20
    new Uint8Array([6, 193, 76, 0, 244, 79, 13, 2, 6, 32, 36, 79, 53, 160, 54, 32, 83, 70, 213, 32, 214, 32, 52, 161, 115, 73, 116, 32, 148, 32, 180, 32, 212, 32, 244, 32, 46, 128, 89, 66, 77, 199, 253]),
    // L_GroundArea21
    new Uint8Array([150, 49, 15, 38, 13, 3, 26, 96, 119, 66, 196, 0, 200, 98, 185, 225, 211, 6, 215, 7, 249, 97, 12, 129, 78, 177, 142, 177, 188, 1, 228, 80, 233, 97, 12, 129, 13, 10, 132, 67, 152, 114, 13, 12, 15, 56, 29, 193, 95, 38, 253]),
    // L_GroundArea22
    new Uint8Array([72, 15, 14, 1, 94, 2, 167, 0, 188, 115, 26, 224, 57, 97, 88, 98, 119, 99, 151, 99, 184, 98, 214, 7, 248, 98, 25, 225, 117, 82, 134, 64, 135, 80, 149, 82, 147, 67, 165, 33, 197, 82, 214, 64, 215, 32, 229, 6, 230, 81, 62, 141, 94, 3, 103, 82, 119, 82, 126, 2, 158, 3, 166, 67, 167, 35, 222, 5, 254, 2, 30, 131, 51, 84, 70, 64, 71, 33, 86, 4, 94, 2, 131, 84, 147, 82, 150, 7, 151, 80, 190, 3, 199, 35, 254, 2, 12, 130, 67, 69, 69, 36, 70, 36, 144, 8, 149, 81, 120, 250, 215, 115, 57, 241, 140, 1, 168, 82, 184, 82, 204, 1, 95, 179, 151, 99, 158, 0, 14, 129, 22, 36, 102, 4, 142, 0, 254, 1, 8, 210, 14, 6, 111, 71, 158, 15, 14, 130, 45, 71, 40, 122, 104, 122, 168, 122, 174, 1, 222, 15, 109, 197, 253]),
    // L_UndergroundArea1
    new Uint8Array([72, 15, 14, 1, 94, 2, 188, 1, 252, 1, 44, 130, 65, 82, 78, 4, 103, 37, 104, 36, 105, 36, 186, 66, 199, 4, 222, 11, 178, 135, 254, 2, 44, 225, 44, 113, 103, 1, 119, 0, 135, 1, 142, 0, 238, 1, 246, 2, 3, 133, 5, 2, 19, 33, 22, 2, 39, 2, 46, 2, 136, 114, 199, 32, 215, 7, 228, 118, 7, 160, 23, 6, 72, 122, 118, 32, 152, 114, 121, 225, 136, 98, 156, 1, 183, 115, 220, 1, 248, 98, 254, 1, 8, 226, 14, 0, 110, 2, 115, 32, 119, 35, 131, 4, 147, 32, 174, 0, 254, 10, 14, 130, 57, 113, 168, 114, 231, 115, 12, 129, 143, 50, 174, 0, 254, 4, 4, 209, 23, 4, 38, 73, 39, 41, 223, 51, 254, 2, 68, 246, 124, 1, 142, 6, 191, 71, 238, 15, 77, 199, 14, 130, 104, 122, 174, 1, 222, 15, 109, 197, 253]),
    // L_UndergroundArea2
    new Uint8Array([72, 1, 14, 1, 0, 90, 62, 6, 69, 70, 71, 70, 83, 68, 174, 1, 223, 74, 77, 199, 14, 129, 0, 90, 46, 4, 55, 40, 58, 72, 70, 71, 199, 7, 206, 15, 223, 74, 77, 199, 14, 129, 0, 90, 51, 83, 67, 81, 70, 64, 71, 80, 83, 4, 85, 64, 86, 80, 98, 67, 100, 64, 101, 80, 113, 65, 115, 81, 131, 81, 148, 64, 149, 80, 163, 80, 165, 64, 166, 80, 179, 81, 182, 64, 183, 80, 195, 83, 223, 74, 77, 199, 14, 129, 0, 90, 46, 2, 54, 71, 55, 82, 58, 73, 71, 37, 167, 82, 215, 4, 223, 74, 77, 199, 14, 129, 0, 90, 62, 2, 68, 81, 83, 68, 84, 68, 85, 36, 161, 84, 174, 1, 180, 33, 223, 74, 229, 7, 77, 199, 253]),
    // L_UndergroundArea3
    new Uint8Array([155, 7, 5, 50, 6, 51, 7, 52, 206, 3, 220, 81, 238, 7, 115, 224, 116, 10, 126, 6, 158, 10, 206, 6, 228, 0, 232, 10, 254, 10, 46, 137, 78, 11, 84, 10, 20, 138, 196, 10, 52, 138, 126, 6, 199, 10, 1, 224, 2, 10, 71, 10, 129, 96, 130, 10, 199, 10, 14, 135, 126, 2, 167, 2, 179, 2, 215, 2, 227, 2, 7, 130, 19, 2, 62, 6, 126, 2, 174, 7, 254, 10, 13, 196, 205, 67, 206, 9, 222, 11, 221, 66, 254, 2, 93, 199, 253]),
    // L_CastleArea1
    new Uint8Array([91, 7, 5, 50, 6, 51, 7, 52, 94, 10, 104, 100, 152, 100, 168, 100, 206, 6, 254, 2, 13, 1, 30, 14, 126, 2, 148, 99, 180, 99, 212, 99, 244, 99, 20, 227, 46, 14, 94, 2, 100, 53, 136, 114, 190, 14, 13, 4, 174, 2, 206, 8, 205, 75, 254, 2, 13, 5, 104, 49, 126, 10, 150, 49, 169, 99, 168, 51, 213, 48, 238, 2, 230, 98, 244, 97, 4, 177, 8, 63, 68, 51, 148, 99, 164, 49, 228, 49, 4, 191, 8, 63, 4, 191, 8, 63, 205, 75, 3, 228, 14, 3, 46, 1, 126, 6, 190, 2, 222, 6, 254, 10, 13, 196, 205, 67, 206, 9, 222, 11, 221, 66, 254, 2, 93, 199, 253]),
    // L_CastleArea2
    new Uint8Array([155, 7, 5, 50, 6, 51, 7, 52, 254, 0, 39, 177, 101, 50, 117, 10, 113, 0, 183, 49, 8, 228, 24, 100, 30, 4, 87, 59, 187, 10, 23, 138, 39, 58, 115, 10, 123, 10, 215, 10, 231, 58, 59, 138, 151, 10, 254, 8, 36, 138, 46, 0, 62, 64, 56, 100, 111, 0, 159, 0, 190, 67, 200, 10, 201, 99, 206, 7, 254, 7, 46, 129, 102, 66, 106, 66, 121, 10, 190, 0, 200, 100, 248, 100, 8, 228, 46, 7, 126, 3, 158, 7, 190, 3, 222, 7, 254, 10, 3, 165, 13, 68, 205, 67, 206, 9, 221, 66, 222, 11, 254, 2, 93, 199, 253]),
    // L_CastleArea3
    new Uint8Array([155, 7, 5, 50, 6, 51, 7, 52, 254, 6, 12, 129, 57, 10, 92, 1, 137, 10, 172, 1, 217, 10, 252, 1, 46, 131, 167, 1, 183, 0, 199, 1, 222, 10, 254, 2, 78, 131, 90, 50, 99, 10, 105, 10, 126, 2, 238, 3, 250, 50, 3, 138, 9, 10, 30, 2, 238, 3, 250, 50, 3, 138, 9, 10, 20, 66, 30, 2, 126, 10, 158, 7, 254, 10, 46, 134, 94, 10, 142, 6, 190, 10, 238, 7, 62, 131, 94, 7, 254, 10, 13, 196, 65, 82, 81, 82, 205, 67, 206, 9, 222, 11, 221, 66, 254, 2, 93, 199, 253]),
    // L_CastleArea4
    new Uint8Array([91, 7, 5, 50, 6, 51, 7, 52, 254, 10, 174, 134, 190, 7, 254, 2, 13, 2, 39, 50, 70, 97, 85, 98, 94, 14, 30, 130, 104, 60, 116, 58, 125, 75, 94, 142, 125, 75, 126, 130, 132, 98, 148, 97, 164, 49, 189, 75, 206, 6, 254, 2, 13, 6, 52, 49, 62, 10, 100, 50, 117, 10, 123, 97, 164, 51, 174, 2, 222, 14, 62, 130, 100, 50, 120, 50, 180, 54, 200, 54, 221, 75, 68, 178, 88, 50, 148, 99, 164, 62, 186, 48, 201, 97, 206, 6, 221, 75, 206, 134, 221, 75, 254, 2, 46, 134, 94, 2, 126, 6, 254, 2, 30, 134, 62, 2, 94, 6, 126, 2, 158, 6, 254, 10, 13, 196, 205, 67, 206, 9, 222, 11, 221, 66, 254, 2, 93, 199, 253]),
    // L_CastleArea5
    new Uint8Array([91, 6, 5, 50, 6, 51, 7, 52, 94, 10, 174, 2, 13, 1, 57, 115, 13, 3, 57, 123, 77, 75, 222, 6, 30, 138, 174, 6, 196, 51, 22, 254, 165, 119, 254, 2, 254, 130, 13, 7, 57, 115, 168, 116, 237, 75, 73, 251, 232, 116, 254, 10, 46, 130, 103, 2, 132, 122, 135, 49, 13, 11, 254, 2, 13, 12, 57, 115, 94, 6, 198, 118, 69, 255, 190, 10, 221, 72, 254, 6, 61, 203, 70, 126, 173, 74, 254, 130, 57, 243, 169, 123, 78, 138, 158, 7, 254, 10, 13, 196, 205, 67, 206, 9, 222, 11, 221, 66, 254, 2, 93, 199, 253])
    // L_CastleArea6
  ];
  var AllEnemyDataStreams = [
    new Uint8Array([118, 221, 187, 76, 234, 29, 27, 204, 86, 93, 22, 157, 198, 29, 54, 157, 201, 29, 4, 219, 73, 29, 132, 27, 201, 93, 136, 149, 15, 8, 48, 76, 120, 45, 166, 40, 144, 181, 255]),
    // E_CastleArea1
    new Uint8Array([15, 3, 86, 27, 201, 27, 15, 7, 54, 27, 170, 27, 72, 149, 15, 10, 42, 27, 91, 12, 120, 45, 144, 181, 255]),
    // E_CastleArea2
    new Uint8Array([11, 140, 75, 76, 119, 95, 235, 12, 189, 219, 25, 157, 117, 29, 125, 91, 217, 29, 61, 221, 153, 29, 38, 157, 90, 43, 138, 44, 202, 27, 32, 149, 123, 92, 219, 76, 27, 204, 59, 204, 120, 45, 166, 40, 144, 181, 255]),
    // E_CastleArea3
    new Uint8Array([11, 140, 59, 29, 139, 29, 171, 12, 219, 29, 15, 3, 101, 29, 107, 27, 5, 157, 11, 27, 5, 155, 11, 29, 139, 12, 27, 140, 112, 21, 123, 12, 219, 12, 15, 8, 120, 45, 166, 40, 144, 181, 255]),
    // E_CastleArea4
    new Uint8Array([39, 169, 75, 12, 104, 41, 15, 6, 119, 27, 15, 11, 96, 21, 75, 140, 120, 45, 144, 181, 255]),
    // E_CastleArea5
    new Uint8Array([15, 3, 142, 101, 225, 187, 56, 109, 168, 62, 229, 231, 15, 8, 11, 2, 43, 2, 94, 101, 225, 187, 14, 219, 14, 187, 142, 219, 14, 254, 101, 236, 15, 13, 78, 101, 225, 15, 14, 78, 2, 224, 15, 16, 254, 229, 225, 27, 133, 123, 12, 91, 149, 120, 45, 144, 181, 255]),
    // E_CastleArea6
    new Uint8Array([165, 134, 228, 40, 24, 168, 69, 131, 105, 3, 198, 41, 155, 131, 22, 164, 136, 36, 233, 40, 5, 168, 123, 40, 36, 143, 200, 3, 232, 3, 70, 168, 133, 36, 200, 36, 255]),
    // E_GroundArea1
    new Uint8Array([235, 142, 15, 3, 251, 5, 23, 133, 219, 142, 15, 7, 87, 5, 123, 5, 155, 128, 43, 133, 251, 5, 15, 11, 27, 5, 155, 5, 255]),
    // E_GroundArea2
    new Uint8Array([46, 194, 102, 226, 17, 15, 7, 2, 17, 15, 12, 18, 17, 255]),
    // E_GroundArea3
    new Uint8Array([14, 194, 168, 171, 0, 187, 142, 107, 130, 222, 0, 160, 51, 134, 67, 6, 62, 180, 160, 203, 2, 15, 7, 126, 66, 166, 131, 2, 15, 10, 59, 2, 203, 55, 15, 12, 227, 14, 255]),
    // E_GroundArea4
    new Uint8Array([155, 142, 202, 14, 238, 66, 68, 91, 134, 128, 184, 27, 128, 80, 186, 16, 183, 91, 0, 23, 133, 75, 5, 254, 52, 64, 183, 134, 198, 6, 91, 128, 131, 0, 208, 56, 91, 142, 138, 14, 166, 0, 187, 14, 197, 128, 243, 0, 255]),
    // E_GroundArea5
    new Uint8Array([30, 194, 0, 107, 6, 139, 134, 99, 183, 15, 5, 3, 6, 35, 6, 75, 183, 187, 0, 91, 183, 251, 55, 59, 183, 15, 11, 27, 55, 255]),
    // E_GroundArea6
    new Uint8Array([43, 215, 227, 3, 194, 134, 226, 6, 118, 165, 163, 143, 3, 134, 43, 87, 104, 40, 233, 40, 229, 131, 36, 143, 54, 168, 91, 3, 255]),
    // E_GroundArea7
    new Uint8Array([15, 2, 120, 64, 72, 206, 248, 195, 248, 195, 15, 7, 123, 67, 198, 208, 15, 138, 200, 80, 255]),
    // E_GroundArea8
    new Uint8Array([133, 134, 11, 128, 27, 0, 219, 55, 119, 128, 235, 55, 254, 43, 32, 43, 128, 123, 56, 171, 184, 119, 134, 254, 66, 32, 73, 134, 139, 6, 155, 128, 123, 142, 91, 183, 155, 14, 187, 14, 155, 128, 255]),
    // E_GroundArea9
    new Uint8Array([255]),
    // E_GroundArea10
    new Uint8Array([11, 128, 96, 56, 16, 184, 192, 59, 219, 142, 64, 184, 240, 56, 123, 142, 160, 184, 192, 184, 251, 0, 160, 184, 48, 187, 238, 66, 136, 15, 11, 43, 14, 103, 14, 255]),
    // E_GroundArea11
    new Uint8Array([10, 170, 14, 40, 42, 14, 49, 136, 255]),
    // E_GroundArea12
    new Uint8Array([199, 131, 215, 3, 66, 143, 122, 3, 5, 164, 120, 36, 166, 37, 228, 37, 75, 131, 227, 3, 5, 164, 137, 36, 181, 36, 9, 164, 101, 36, 201, 36, 15, 8, 133, 37, 255]),
    // E_GroundArea13
    new Uint8Array([205, 165, 181, 168, 7, 168, 118, 40, 204, 37, 101, 164, 169, 36, 229, 36, 25, 164, 15, 7, 149, 40, 230, 36, 25, 164, 215, 41, 22, 169, 88, 41, 151, 41, 255]),
    // E_GroundArea14
    new Uint8Array([15, 2, 2, 17, 15, 7, 2, 17, 255]),
    // E_GroundArea15
    new Uint8Array([255]),
    // E_GroundArea16
    new Uint8Array([43, 130, 171, 56, 222, 66, 226, 27, 184, 235, 59, 219, 128, 139, 184, 27, 130, 251, 184, 123, 128, 251, 60, 91, 188, 123, 184, 27, 142, 203, 14, 27, 142, 15, 13, 43, 59, 187, 184, 235, 130, 75, 184, 187, 56, 59, 183, 187, 2, 15, 19, 27, 0, 203, 128, 107, 188, 255]),
    // E_GroundArea17
    new Uint8Array([123, 128, 174, 0, 128, 139, 142, 232, 5, 249, 134, 23, 134, 22, 133, 78, 43, 128, 171, 142, 135, 133, 195, 5, 139, 130, 155, 2, 171, 2, 187, 134, 203, 6, 211, 3, 59, 142, 107, 14, 167, 142, 255]),
    // E_GroundArea18
    new Uint8Array([41, 142, 82, 17, 131, 14, 15, 3, 155, 14, 43, 142, 91, 14, 203, 142, 251, 14, 251, 130, 155, 130, 187, 2, 254, 66, 232, 187, 142, 15, 10, 171, 14, 203, 14, 249, 14, 136, 134, 166, 6, 219, 2, 182, 142, 255]),
    // E_GroundArea19
    new Uint8Array([171, 206, 222, 66, 192, 203, 206, 91, 142, 27, 206, 75, 133, 103, 69, 15, 7, 43, 0, 123, 133, 151, 5, 15, 10, 146, 2, 255]),
    // E_GroundArea20
    new Uint8Array([10, 170, 14, 36, 74, 30, 35, 170, 255]),
    // E_GroundArea21
    new Uint8Array([27, 128, 187, 56, 75, 188, 235, 59, 15, 4, 43, 0, 171, 56, 235, 0, 203, 142, 251, 128, 171, 184, 107, 128, 251, 60, 155, 187, 91, 188, 251, 0, 107, 184, 251, 56, 255]),
    // E_GroundArea22
    new Uint8Array([11, 134, 26, 6, 219, 6, 222, 194, 2, 240, 59, 187, 128, 235, 6, 11, 134, 147, 6, 240, 57, 15, 6, 96, 184, 27, 134, 160, 185, 183, 39, 189, 39, 43, 131, 161, 38, 169, 38, 238, 37, 11, 39, 180, 255]),
    // E_UndergroundArea1
    new Uint8Array([15, 2, 30, 47, 96, 224, 58, 165, 167, 219, 128, 59, 130, 139, 2, 254, 66, 104, 112, 187, 37, 167, 44, 39, 178, 38, 185, 38, 155, 128, 168, 130, 181, 39, 188, 39, 176, 187, 59, 130, 135, 52, 238, 37, 107, 255]),
    // E_UndergroundArea2
    new Uint8Array([30, 165, 10, 46, 40, 39, 46, 51, 199, 15, 3, 30, 64, 7, 46, 48, 231, 15, 5, 30, 36, 68, 15, 7, 30, 34, 106, 46, 35, 171, 15, 9, 30, 65, 104, 30, 42, 138, 46, 35, 162, 46, 50, 234, 255]),
    // E_UndergroundArea3
    new Uint8Array([59, 135, 102, 39, 204, 39, 238, 49, 135, 238, 35, 167, 59, 135, 219, 7, 255]),
    // E_WaterArea1
    new Uint8Array([15, 1, 46, 37, 43, 46, 37, 75, 78, 37, 203, 107, 7, 151, 71, 233, 135, 71, 199, 122, 7, 214, 199, 120, 7, 56, 135, 171, 71, 227, 7, 155, 135, 15, 9, 104, 71, 219, 199, 59, 199, 255]),
    // E_WaterArea2
    new Uint8Array([71, 155, 203, 7, 250, 29, 134, 155, 58, 135, 86, 7, 136, 27, 7, 157, 46, 101, 240, 255])
    // E_WaterArea3
  ];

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

  // src/areaPointer.ts
  var availableAreaData = {
    areaData: AllAreaDataStreams,
    enemyData: AllEnemyDataStreams
  };
  function getAreaType(areaPointer) {
    return (areaPointer & 96) >> 5;
  }
  function findAreaPointer(worldNumber2, areaNumber2) {
    const worldOffset = WorldAddrOffsets[worldNumber2];
    if (worldOffset === void 0) {
      throw new RangeError(`Invalid world number: ${worldNumber2}`);
    }
    const areaPointer = AreaAddrOffsets[worldOffset + areaNumber2];
    if (areaPointer === void 0) {
      throw new RangeError(`Invalid area number ${areaNumber2} for world ${worldNumber2}`);
    }
    return areaPointer;
  }
  function getAreaDataAddrs(areaPointer, sources = availableAreaData) {
    const areaType = getAreaType(areaPointer);
    const areaAddrsLOffset = areaPointer & 31;
    const areaDataOffset = AreaDataHOffsets[areaType] + areaAddrsLOffset;
    const enemyDataOffset = EnemyAddrHOffsets[areaType] + areaAddrsLOffset;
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
  function resolveAreaData(worldNumber2, areaNumber2) {
    return getAreaDataAddrs(findAreaPointer(worldNumber2, areaNumber2));
  }
  function resolveWorldLevel(worldNumber2, levelNumber2) {
    const hasIntro = findAreaPointer(worldNumber2, 1) === 41;
    const areaNumber2 = levelNumber2 === 0 ? 0 : hasIntro ? levelNumber2 + 1 : levelNumber2;
    return { areaNumber: areaNumber2, area: resolveAreaData(worldNumber2, areaNumber2) };
  }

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
  var Sfx_GrowVine = 4;
  var Sfx_GrowPowerUp = 2;
  var Sfx_CoinGrab = 1;
  var Sfx_BrickShatter = 1;
  var Silence = 128;
  var StarPowerMusic = 64;
  var CastleMusic = 8;
  var UndergroundMusic = 4;
  var WaterMusic = 2;
  var GroundMusic = 1;
  var EndOfLevelMusic = 32;
  var EndOfCastleMusic = 8;
  var VictoryMusic = 4;
  var GameOverMusic = 2;
  var DeathMusic = 1;

  // src/constants/gameConstants.ts
  var WarmBootOffset = 2006 & 255;
  var ColdBootOffset = 2046 & 255;
  var A_Button = 128;
  var B_Button = 64;
  var Select_Button = 32;
  var Start_Button = 16;
  var Up_Dir = 8;
  var Down_Dir = 4;
  var Left_Dir = 2;
  var Right_Dir = 1;
  var TitleScreenModeValue = 0;
  var GameModeValue = 1;
  var GameOverModeValue = 3;

  // src/constants/gameTimers.ts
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

  // src/constants/chrBytes.ts
  var chrBytes = new Uint8Array(8192);
  var __mariobenchChrDirty = false;
  window.__mariobenchSetChrBytes = function (bytes) {
    if (bytes && bytes.length >= chrBytes.length) chrBytes.set(bytes.subarray(0, chrBytes.length));
    if (typeof tileCache !== "undefined") tileCache.clear();
    __mariobenchChrDirty = true;
    // The title-screen overlay copies its VRAM update records out of
    // chrBytes (TITLE_SCREEN_CHR_OFFSET..END) when enterTitleScreen() runs.
    // If CHR arrives after that (ROM injection), those records were all
    // zeros and the overlay never landed in the nametables, so re-draw it.
    if (typeof ppu !== "undefined" && ppu && typeof screenPhase !== "undefined" && screenPhase === "title") {
      drawTitleScreenOverlayToPpu(ppu, topScore);
    }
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

  // src/constants/enemyIds.ts
  var GreenKoopa = 0;
  var BuzzyBeetle = 2;
  var RedKoopa = 3;
  var HammerBro = 5;
  var Goomba = 6;
  var Bloober = 7;
  var BulletBill_FrenzyVar = 8;
  var GreyCheepCheep = 10;
  var RedCheepCheep = 11;
  var Podoboo = 12;
  var PiranhaPlant = 13;
  var GreenParatroopaJump = 14;
  var RedParatroopa = 15;
  var Lakitu = 17;
  var Spiny = 18;
  var BowserFlame = 21;
  var Bowser = 45;
  var BulletBill_CannonVar = 51;
  var RetainerObject = 53;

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
  function paletteColorToRGB(colorIndex) {
    const hex = nesPalette[colorIndex];
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return [r, g, b];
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

  // src/player.ts
  function toS8(v) {
    return (v & 255) << 24 >> 24;
  }
  function toU8(v) {
    return v & 255;
  }
  var BlockBufferAdderData = [0, 7, 14];
  var BlockBuffer_X_Adder = [
    8,
    3,
    12,
    2,
    2,
    13,
    13,
    8,
    3,
    12,
    2,
    2,
    13,
    13,
    8,
    3,
    12,
    2,
    2,
    13,
    13
  ];
  var BlockBuffer_Y_Adder = [
    4,
    32,
    32,
    8,
    24,
    8,
    24,
    2,
    32,
    32,
    8,
    24,
    8,
    24,
    18,
    32,
    32,
    24,
    24,
    24,
    24
  ];
  var PlayerBGUpperExtent = [32, 16];
  var SolidMTileUpperExt = [16, 97, 136, 196];
  var ClimbMTileUpperExt = [36, 109, 138, 198];
  var PlayerAnimTmrData = [2, 4, 7];
  var PlayerGfxTblOffsets = [
    32,
    40,
    200,
    24,
    0,
    64,
    80,
    88,
    128,
    136,
    184,
    120,
    96,
    160,
    176,
    184
  ];
  var Player = class {
    constructor() {
      // Position (Player_Y_Position is the top of the 4-row 32px sprite block; 0xB0 = 176 on ground)
      this.pageLoc = 0;
      this.x = 40;
      this.xMoveForce = 0;
      this.yHighPos = 1;
      this.y = 176;
      this.yMoveForce = 0;
      this.yMfDummy = 0;
      // Relative screen coordinates
      this.relXPos = 40;
      this.relYPos = 176;
      this.playerPosForScroll = 40;
      // Velocity & physics (u8 representations with two's complement where signed)
      this.xSpeed = 0;
      this.xSpeedAbsolute = 0;
      this.ySpeed = 0;
      this.verticalForce = 32;
      this.verticalForceDown = 112;
      this.frictionAdderLow = 0;
      this.frictionAdderHigh = 0;
      this.maximumLeftSpeed = 232;
      this.maximumRightSpeed = 24;
      this.jumpOriginYPos = 176;
      this.jumpOriginYHighPos = 1;
      this.diffToHaltJump = 1;
      this.runningSpeed = 0;
      this.runningTimer = 0;
      this.jumpSwimTimer = 0;
      // State & flags
      /** 0 = on ground, 1 = jumping/swimming, 2 = falling, 3 = climbing */
      this.playerState = 0;
      /** 0 = big, 1 = small (authentic SMB convention!) */
      this.playerSize = 1;
      /** 0 = small, 1 = big, 2 = fiery */
      this.playerStatus = 0;
      this.crouchingFlag = 0;
      this.swimmingFlag = 0;
      /** 1 = right, 2 = left */
      this.facingDir = Right_Dir;
      /** 1 = right, 2 = left */
      this.movingDir = Right_Dir;
      this.collisionBits = 255;
      this.sideCollisionTimer = 0;
      this.blockBounceTimer = 0;
      this.injuryTimer = 0;
      this.starInvincibleTimer = 0;
      this.playerChangeSizeFlag = 0;
      this.playerXScroll = 0;
      this.playerSprAttrib = 0;
      this.stompChainCounter = 0;
      // Input latching
      this.savedJoypadBits = 0;
      this.aBButtons = 0;
      this.previousABButtons = 0;
      this.leftRightButtons = 0;
      this.upDownButtons = 0;
      // Animation
      this.playerAnimTimer = 0;
      this.playerAnimTimerSet = 7;
      this.playerAnimCtrl = 0;
      this.playerGfxOffset = 184;
      // Game engine subroutine (8 = PlayerCtrlRoutine, 4 = FlagpoleSlide, 5 = EndLevel, 11 = PlayerDeath)
      this.gameEngineSubroutine = 8;
      this.areaType = 1;
      this.dead = false;
    }
    reset(startX = 40, startY = 176, startPage = 0, areaType = 1) {
      this.pageLoc = startPage;
      this.x = startX & 255;
      this.xMoveForce = 0;
      this.yHighPos = 1;
      this.y = startY & 255;
      this.yMoveForce = 0;
      this.yMfDummy = 0;
      this.relXPos = this.x;
      this.relYPos = this.y;
      this.playerPosForScroll = this.x;
      this.xSpeed = 0;
      this.xSpeedAbsolute = 0;
      this.ySpeed = 0;
      this.verticalForce = 32;
      this.verticalForceDown = 112;
      this.runningSpeed = 0;
      this.runningTimer = 0;
      this.jumpSwimTimer = 0;
      this.playerState = 0;
      this.crouchingFlag = 0;
      this.facingDir = Right_Dir;
      this.movingDir = Right_Dir;
      this.collisionBits = 255;
      this.sideCollisionTimer = 0;
      this.blockBounceTimer = 0;
      this.injuryTimer = 0;
      this.playerChangeSizeFlag = 0;
      this.playerXScroll = 0;
      this.playerSprAttrib = 0;
      this.stompChainCounter = 0;
      this.aBButtons = 0;
      this.previousABButtons = 0;
      this.leftRightButtons = 0;
      this.upDownButtons = 0;
      this.playerAnimTimer = 0;
      this.playerAnimTimerSet = 7;
      this.playerAnimCtrl = 0;
      this.playerGfxOffset = this.playerSize === 0 ? 200 : 184;
      this.gameEngineSubroutine = 8;
      this.areaType = areaType;
      this.swimmingFlag = areaType === 0 ? 1 : 0;
      this.dead = false;
    }
    /** World X coordinate in pixels. */
    get worldX() {
      return this.pageLoc * 256 + this.x;
    }
    /** Decrements per-frame player timers (matching NMI handler Timers loop). */
    tickTimers() {
      if (this.runningTimer > 0) this.runningTimer--;
      if (this.jumpSwimTimer > 0) this.jumpSwimTimer--;
      if (this.sideCollisionTimer > 0) this.sideCollisionTimer--;
      if (this.blockBounceTimer > 0) this.blockBounceTimer--;
      if (this.playerAnimTimer > 0) this.playerAnimTimer--;
    }
    /**
     * PlayerCtrlRoutine (SMBDIS_ASM.txt 5686-5775):
     * Runs one frame of player input, physics, scrolling, BG collision, and animation.
     */
    update(joypadBits, scroll2, parser, callbacks = {}) {
      this.savedJoypadBits = joypadBits & 255;
      if (this.gameEngineSubroutine === 11) {
        this.leftRightButtons = 0;
        this.aBButtons = 0;
        this.upDownButtons = 0;
        this.xSpeed = 0;
        this.xSpeedAbsolute = 0;
        this.verticalForce = 40;
        this.movePlayerVertically();
        this.updateRelativePosition(scroll2);
        this.playerGfxOffset = PlayerGfxTblOffsets[14];
        if (this.yHighPos >= 3) {
          this.dead = true;
        }
        return;
      }
      this.aBButtons = this.savedJoypadBits & (A_Button | B_Button);
      this.leftRightButtons = this.savedJoypadBits & (Left_Dir | Right_Dir);
      this.upDownButtons = this.savedJoypadBits & 12;
      if ((this.upDownButtons & Down_Dir) !== 0 && this.playerState === 0 && this.leftRightButtons !== 0) {
        this.leftRightButtons = 0;
        this.upDownButtons = 0;
      }
      this.playerMovementSubs(callbacks);
      const sx = toS8(this.xSpeed);
      if (sx > 0) {
        this.movingDir = Right_Dir;
      } else if (sx < 0) {
        this.movingDir = Left_Dir;
      }
      scroll2.scrollHandler(this, 0);
      this.updateRelativePosition(scroll2);
      this.playerBGCollision(parser, callbacks);
      this.updateRelativePosition(scroll2);
      if (this.yHighPos >= 2) {
        scroll2.scrollLock = true;
        if (this.yHighPos >= 3) {
          this.dead = true;
          callbacks.onPitDeath?.();
        }
      }
      this.playerGfxOffset = this.processPlayerAction();
      this.previousABButtons = this.aBButtons;
    }
    updateRelativePosition(scroll2) {
      const relX = this.worldX - scroll2.worldLeftX;
      this.relXPos = relX;
      this.playerPosForScroll = relX < 0 ? 0 : relX > 255 ? 255 : relX;
      this.relYPos = this.yHighPos === 1 ? this.y : this.yHighPos === 0 ? this.y - 256 : this.y + 256;
    }
    /** Trigger PlayerDeath (GameEngineSubroutine = $0b): upward hop off screen. */
    startDeath() {
      if (this.gameEngineSubroutine === 11) return;
      this.gameEngineSubroutine = 11;
      this.playerState = 1;
      this.xSpeed = 0;
      this.xSpeedAbsolute = 0;
      this.ySpeed = 252;
      this.yMoveForce = 0;
      this.yMfDummy = 0;
      this.verticalForce = 40;
      this.verticalForceDown = 40;
    }
    // ---------------------------------------------------------------------------
    // PlayerMovementSubs / PlayerPhysicsSub / ImposeFriction
    // ---------------------------------------------------------------------------
    playerMovementSubs(callbacks) {
      if (this.playerSize !== 0) {
        this.crouchingFlag = 0;
      } else if (this.playerState === 0) {
        this.crouchingFlag = (this.upDownButtons & Down_Dir) !== 0 ? Down_Dir : 0;
      }
      this.playerPhysicsSub(callbacks);
      if (this.playerChangeSizeFlag !== 0) return;
      switch (this.playerState) {
        case 0:
          this.onGroundStateSub();
          break;
        case 1:
          this.jumpSwimSub();
          break;
        case 2:
          this.fallingSub();
          break;
        case 3:
          this.climbingSub(callbacks);
          break;
      }
    }
    /** ClimbingSub (SMBDIS_ASM.txt 6095-6175): vertical motion on vines using Climb_Y tables. */
    climbingSub(callbacks) {
      const dirIdx = (this.upDownButtons & Up_Dir) !== 0 ? 1 : (this.upDownButtons & Down_Dir) !== 0 ? 2 : 0;
      this.ySpeed = Climb_Y_SpeedData[dirIdx];
      this.yMoveForce = Climb_Y_MForceData[dirIdx];
      this.playerAnimTimerSet = dirIdx === 1 ? 4 : 8;
      const sumDummy = this.yMfDummy + this.yMoveForce;
      this.yMfDummy = sumDummy & 255;
      const c1 = sumDummy >> 8;
      const hiAdd = (this.ySpeed & 128) !== 0 ? 255 : 0;
      const sumY = this.y + this.ySpeed + c1;
      this.y = sumY & 255;
      this.yHighPos = this.yHighPos + hiAdd + (sumY >> 8) & 255;
      this.xSpeed = 0;
      this.xSpeedAbsolute = 0;
      this.playerXScroll = 0;
      const aPressed = (this.aBButtons & A_Button) !== 0;
      const aWasPressed = (this.previousABButtons & A_Button) !== 0;
      if (aPressed && !aWasPressed || this.leftRightButtons !== 0) {
        this.playerState = 2;
        this.ySpeed = aPressed && !aWasPressed ? 252 : 0;
        return;
      }
      if (this.yHighPos === 0 || this.y < 24) {
        callbacks.onClimbTop?.();
      }
    }
    onGroundStateSub() {
      this.getPlayerAnimSpeed();
      if (this.leftRightButtons !== 0) {
        this.facingDir = this.leftRightButtons;
      }
      this.imposeFriction(this.leftRightButtons);
      this.playerXScroll = this.movePlayerHorizontally();
    }
    fallingSub() {
      this.verticalForce = this.verticalForceDown;
      this.airMovement();
    }
    jumpSwimSub() {
      const sy = toS8(this.ySpeed);
      if (sy >= 0) {
        this.verticalForce = this.verticalForceDown;
      } else if (this.swimmingFlag === 0) {
        const holdingA = (this.aBButtons & A_Button) !== 0 && (this.previousABButtons & A_Button) !== 0;
        if (!holdingA) {
          const riseDist = this.jumpOriginYPos - this.y & 255;
          if (riseDist >= this.diffToHaltJump) {
            this.verticalForce = this.verticalForceDown;
          }
        }
      }
      if (this.swimmingFlag !== 0) {
        this.getPlayerAnimSpeed();
        if (this.y < 20) {
          this.verticalForce = 24;
        }
        if (this.leftRightButtons !== 0) {
          this.facingDir = this.leftRightButtons;
        }
      }
      this.airMovement();
    }
    airMovement() {
      if (this.leftRightButtons !== 0) {
        this.imposeFriction(this.leftRightButtons);
      }
      this.playerXScroll = this.movePlayerHorizontally();
      if (this.gameEngineSubroutine === 11) {
        this.verticalForce = 40;
      }
      this.movePlayerVertically();
    }
    playerPhysicsSub(callbacks) {
      const aPressed = (this.aBButtons & A_Button) !== 0;
      const aWasPressed = (this.previousABButtons & A_Button) !== 0;
      const canSwimStroke = this.swimmingFlag !== 0 && (this.jumpSwimTimer !== 0 || toS8(this.ySpeed) >= 0);
      if (aPressed && !aWasPressed && (this.playerState === 0 || canSwimStroke)) {
        this.jumpSwimTimer = 32;
        this.yMfDummy = 0;
        this.yMoveForce = 0;
        this.jumpOriginYHighPos = this.yHighPos;
        this.jumpOriginYPos = this.y;
        this.playerState = 1;
        let idx = 0;
        if (this.swimmingFlag !== 0) {
          idx = 5;
        } else {
          const absX = this.xSpeedAbsolute;
          if (absX >= 9) idx++;
          if (absX >= 16) idx++;
          if (absX >= 25) idx++;
          if (absX >= 28) idx++;
        }
        this.diffToHaltJump = 1;
        this.verticalForce = JumpMForceData[idx];
        this.verticalForceDown = FallMForceData[idx];
        this.yMoveForce = InitMForceData[idx];
        this.ySpeed = this.swimmingFlag !== 0 && this.y < 20 ? 0 : PlayerYSpdData[idx];
        callbacks.onJump?.(this.playerSize === 0);
      }
      let maxIdx = 0;
      let fricIdx = 0;
      if (this.playerState !== 0) {
        if (this.xSpeedAbsolute < 25) {
          maxIdx++;
          fricIdx++;
          if (this.runningSpeed !== 0 || this.xSpeedAbsolute >= 33) {
            fricIdx++;
          }
        }
      } else {
        if (this.areaType === 0) {
          maxIdx = 2;
          fricIdx = 1;
          if (this.runningSpeed !== 0 || this.xSpeedAbsolute >= 33) {
            fricIdx++;
          }
        } else if (this.leftRightButtons === this.movingDir && (this.aBButtons & B_Button) !== 0) {
          this.runningTimer = 10;
        } else if (this.leftRightButtons === this.movingDir && this.runningTimer !== 0) {
        } else {
          maxIdx++;
          fricIdx++;
          if (this.runningSpeed !== 0 || this.xSpeedAbsolute >= 33) {
            fricIdx++;
          }
        }
      }
      this.maximumLeftSpeed = MaxLeftXSpdData[maxIdx];
      const rightIdx = this.gameEngineSubroutine === 7 ? 3 : maxIdx;
      this.maximumRightSpeed = MaxRightXSpdData[rightIdx];
      let fLow = FrictionData[fricIdx];
      let fHigh = 0;
      if (this.facingDir !== this.movingDir) {
        const doubled = fLow << 1;
        fLow = doubled & 255;
        fHigh = doubled >> 8 & 1;
      }
      this.frictionAdderLow = fLow;
      this.frictionAdderHigh = fHigh;
    }
    getPlayerAnimSpeed() {
      let idx = 0;
      const absX = this.xSpeedAbsolute;
      if (absX >= 28) {
        this.runningSpeed = absX;
        this.playerAnimTimerSet = PlayerAnimTmrData[0];
        return;
      }
      idx = absX >= 14 ? 1 : 2;
      const nonA = this.savedJoypadBits & 127;
      if (nonA !== 0) {
        const lr = nonA & 3;
        if (lr === this.movingDir) {
          this.runningSpeed = 0;
        } else if (absX < 11) {
          this.movingDir = this.facingDir;
          this.xSpeed = 0;
          this.xMoveForce = 0;
        }
      }
      this.playerAnimTimerSet = PlayerAnimTmrData[idx];
    }
    imposeFriction(lrButtons) {
      const allowed = lrButtons & this.collisionBits;
      let goRight = false;
      let goLeft = false;
      if (allowed !== 0) {
        if ((allowed & Right_Dir) !== 0) {
          goRight = true;
        } else {
          goLeft = true;
        }
      } else {
        const sx = toS8(this.xSpeed);
        if (sx === 0) {
          this.xSpeedAbsolute = 0;
          return;
        }
        if (sx > 0) {
          goLeft = true;
        } else {
          goRight = true;
        }
      }
      if (goRight) {
        const sumF = this.xMoveForce + this.frictionAdderLow;
        this.xMoveForce = sumF & 255;
        const carry = sumF >> 8;
        this.xSpeed = toU8(this.xSpeed + this.frictionAdderHigh + carry);
        if (toS8(this.xSpeed) >= toS8(this.maximumRightSpeed)) {
          this.xSpeed = this.maximumRightSpeed;
        }
      } else if (goLeft) {
        const diffF = this.xMoveForce - this.frictionAdderLow;
        this.xMoveForce = diffF & 255;
        const borrow = diffF < 0 ? 1 : 0;
        this.xSpeed = toU8(this.xSpeed - this.frictionAdderHigh - borrow);
        if (toS8(this.xSpeed) < toS8(this.maximumLeftSpeed)) {
          this.xSpeed = this.maximumLeftSpeed;
        }
      }
      this.xSpeedAbsolute = Math.abs(toS8(this.xSpeed));
    }
    /** MovePlayerHorizontally / MoveObjectHorizontally (SMBDIS_ASM.txt 7697-7745). */
    movePlayerHorizontally() {
      const lowNyb = this.xSpeed << 4 & 255;
      let hiNyb = this.xSpeed >> 4 & 15;
      if (hiNyb >= 8) hiNyb |= 240;
      const pageAdder = hiNyb >= 128 ? 255 : 0;
      const sumForce = this.xMoveForce + lowNyb;
      this.xMoveForce = sumForce & 255;
      const carry1 = sumForce >> 8;
      const sumX = this.x + hiNyb + carry1;
      this.x = sumX & 255;
      const carry2 = sumX >> 8;
      this.pageLoc = this.pageLoc + pageAdder + carry2 & 255;
      return toS8(hiNyb + carry1 & 255);
    }
    /** MovePlayerVertically / ImposeGravity (SMBDIS_ASM.txt 7751-7765, 7876-7930). */
    movePlayerVertically() {
      const maxSpeed = 4;
      const downForce = this.verticalForce;
      const sumDummy = this.yMfDummy + this.yMoveForce;
      this.yMfDummy = sumDummy & 255;
      const carry1 = sumDummy >> 8;
      const hiAdder = (this.ySpeed & 128) !== 0 ? 255 : 0;
      const sumY = this.y + this.ySpeed + carry1;
      this.y = sumY & 255;
      const carry2 = sumY >> 8;
      this.yHighPos = this.yHighPos + hiAdder + carry2 & 255;
      const sumForce = this.yMoveForce + downForce;
      this.yMoveForce = sumForce & 255;
      const carry3 = sumForce >> 8;
      this.ySpeed = this.ySpeed + carry3 & 255;
      if (toS8(this.ySpeed) >= maxSpeed && this.yMoveForce >= 128) {
        this.ySpeed = maxSpeed;
        this.yMoveForce = 0;
      }
    }
    // ---------------------------------------------------------------------------
    // PlayerBGCollision & BlockBufferCollision (SMBDIS_ASM.txt 12105-12625, 13319-13395)
    // ---------------------------------------------------------------------------
    blockBufferCollision(parser, adderIndex, isSide) {
      const xFull = this.x + BlockBuffer_X_Adder[adderIndex];
      const page = this.pageLoc + (xFull >> 8) & 255;
      const col = (xFull & 255) >> 4;
      const probeY = this.y + BlockBuffer_Y_Adder[adderIndex] & 255;
      const rowY = (probeY & 240) - 32 & 255;
      const row = rowY >> 4;
      const mt = row < 13 ? parser.getBlockBufferByte(page, col, row) : 0;
      const lowNybble = (isSide ? this.x : this.y) & 15;
      return { mt, page, col, row, lowNybble };
    }
    isSolidMetatile(mt) {
      const group = (mt & 192) >> 6;
      return mt >= SolidMTileUpperExt[group];
    }
    isClimbMetatile(mt) {
      const group = (mt & 192) >> 6;
      return mt >= ClimbMTileUpperExt[group];
    }
    isCoinMetatile(mt) {
      return mt === 194 || mt === 195;
    }
    isInvisibleMetatile(mt) {
      return mt === 95 || mt === 96;
    }
    impedePlayerMove(dirFlag) {
      const sy = toS8(this.xSpeed);
      let xBit;
      let nudge = 0;
      if (dirFlag === 1) {
        xBit = Right_Dir;
        if (sy >= 0) {
          nudge = -1;
        }
      } else {
        xBit = Left_Dir;
        if (sy <= 0) {
          nudge = 1;
        }
      }
      if (nudge !== 0) {
        this.sideCollisionTimer = 16;
        this.xSpeed = 0;
        const nextX = this.x + nudge;
        if (nextX < 0) {
          this.x = 255;
          this.pageLoc = this.pageLoc - 1 & 255;
        } else if (nextX >= 256) {
          this.x = 0;
          this.pageLoc = this.pageLoc + 1 & 255;
        } else {
          this.x = nextX;
        }
      }
      this.collisionBits &= ~xBit;
    }
    playerBGCollision(parser, callbacks) {
      if (this.gameEngineSubroutine === 11 || this.gameEngineSubroutine < 4) return;
      if (this.swimmingFlag !== 0) {
        this.playerState = 1;
      } else if (this.playerState === 3) {
        const cx = this.worldX + 8;
        const cy = this.y + 20;
        const row = (cy & 240) - 32 >> 4;
        const mt = row >= 0 && row < 13 ? parser.getBlockBufferByte(cx >> 8 & 255, (cx & 255) >> 4, row) : 0;
        if (mt === 38) return;
        this.playerState = 2;
      } else if (this.playerState === 0) {
        this.playerState = 2;
      }
      if (this.yHighPos !== 1) return;
      this.collisionBits = 255;
      if (this.y >= 207) return;
      let sizeIdx = 2;
      if (this.crouchingFlag === 0 && this.playerSize === 0) {
        sizeIdx = this.swimmingFlag !== 0 ? 1 : 0;
      }
      const adderBase = BlockBufferAdderData[sizeIdx];
      const extentIdx = this.playerSize + (this.crouchingFlag !== 0 ? 1 : 0);
      if (this.y >= PlayerBGUpperExtent[Math.min(1, extentIdx)]) {
        const head = this.blockBufferCollision(parser, adderBase, false);
        if (head.mt !== 0) {
          if (this.isCoinMetatile(head.mt)) {
            callbacks.onCoinTouched?.(head);
            return;
          }
          if (toS8(this.ySpeed) < 0 && head.lowNybble >= 4) {
            if (this.isSolidMetatile(head.mt)) {
              this.ySpeed = 1;
              if (head.mt !== 38) callbacks.onSolidHeadBump?.();
            } else {
              if (this.areaType !== 0 && this.blockBounceTimer === 0) {
                this.blockBounceTimer = 16;
                this.ySpeed = 0;
                callbacks.onHeadBump?.(head);
              } else {
                this.ySpeed = 1;
              }
            }
          }
        }
      }
      if (this.y < 207) {
        const leftFoot = this.blockBufferCollision(parser, adderBase + 1, false);
        if (leftFoot.mt !== 0 && this.isCoinMetatile(leftFoot.mt)) {
          callbacks.onCoinTouched?.(leftFoot);
          return;
        }
        const rightFoot = this.blockBufferCollision(parser, adderBase + 2, false);
        const foot = leftFoot.mt !== 0 ? leftFoot : rightFoot;
        if (foot.mt !== 0) {
          if (leftFoot.mt === 0 && this.isCoinMetatile(rightFoot.mt)) {
            callbacks.onCoinTouched?.(rightFoot);
            return;
          }
          if (!this.isClimbMetatile(foot.mt) && toS8(this.ySpeed) >= 0 && !this.isInvisibleMetatile(foot.mt)) {
            if (foot.mt === 197) {
              callbacks.onAxeTouched?.(foot);
              return;
            }
            if (foot.lowNybble < 5) {
              if (foot.mt === 103 || foot.mt === 104) {
                this.y &= 240;
                const holdingA = (this.aBButtons & A_Button) !== 0;
                this.ySpeed = holdingA ? 246 : 249;
                this.yMoveForce = 0;
                this.verticalForce = 32;
                this.verticalForceDown = 112;
                this.playerState = 1;
                this.stompChainCounter = 0;
                callbacks.onJump?.(true);
                return;
              }
              this.y &= 240;
              this.ySpeed = 0;
              this.yMoveForce = 0;
              this.stompChainCounter = 0;
              this.playerState = 0;
              if ((this.upDownButtons & Down_Dir) !== 0 && leftFoot.mt === 16 && rightFoot.mt === 17) {
                callbacks.onVerticalPipeEnter?.(leftFoot);
                return;
              }
            } else {
              this.impedePlayerMove(this.movingDir);
            }
          }
        }
      }
      let probeIdx = adderBase + 2;
      for (let sideCounter = 2; sideCounter >= 1; sideCounter--) {
        probeIdx++;
        let hit = null;
        if (this.y >= 32 && this.y < 228) {
          const upper = this.blockBufferCollision(parser, probeIdx, true);
          if (upper.mt !== 0 && upper.mt !== 28 && upper.mt !== 107) {
            hit = upper;
          }
        }
        probeIdx++;
        if (!hit && this.y >= 8 && this.y < 208) {
          const lower = this.blockBufferCollision(parser, probeIdx, true);
          if (lower.mt !== 0) {
            hit = lower;
          }
        }
        if (hit) {
          if (this.isInvisibleMetatile(hit.mt)) return;
          if (this.isClimbMetatile(hit.mt)) {
            if (hit.mt === 36 || hit.mt === 37) {
              callbacks.onFlagpoleTouched?.(hit);
            } else if (hit.mt === 38 && (this.playerState !== 0 || (this.upDownButtons & Up_Dir) !== 0)) {
              this.playerState = 3;
              const vineX = hit.page * 256 + hit.col * 16 - 4;
              this.pageLoc = vineX >> 8 & 255;
              this.x = vineX & 255;
              this.xSpeed = 0;
              this.xSpeedAbsolute = 0;
              this.ySpeed = 0;
            }
            return;
          }
          if (this.isCoinMetatile(hit.mt)) {
            callbacks.onCoinTouched?.(hit);
            return;
          }
          if (hit.mt === 197) {
            callbacks.onAxeTouched?.(hit);
            return;
          }
          if (this.playerState === 0 && this.facingDir === Right_Dir && (hit.mt === 31 || hit.mt === 108)) {
            callbacks.onSidePipeEnter?.(hit);
            return;
          }
          this.impedePlayerMove(sideCounter);
          return;
        }
      }
    }
    // ---------------------------------------------------------------------------
    // ProcessPlayerAction / AnimationControl (SMBDIS_ASM.txt 14990-15095)
    // ---------------------------------------------------------------------------
    getGfxOffsetAdder(baseIdx) {
      return this.playerSize === 0 ? baseIdx : baseIdx + 8;
    }
    processPlayerAction() {
      if (this.playerState === 3) {
        const idx2 = this.getGfxOffsetAdder(5);
        if (this.ySpeed === 0) {
          this.playerAnimCtrl = 0;
          return PlayerGfxTblOffsets[idx2];
        }
        return this.animationControl(idx2, 2);
      }
      if (this.playerState === 2) {
        const idx2 = this.getGfxOffsetAdder(4);
        return PlayerGfxTblOffsets[idx2] + (this.playerAnimCtrl << 3);
      }
      if (this.playerState === 1) {
        if (this.swimmingFlag !== 0) {
          const idx3 = this.getGfxOffsetAdder(1);
          if (this.jumpSwimTimer !== 0 || this.playerAnimCtrl !== 0) {
            return this.animationControl(idx3, 3);
          }
          return PlayerGfxTblOffsets[idx3];
        }
        const base = this.crouchingFlag !== 0 ? 6 : 0;
        const idx2 = this.getGfxOffsetAdder(base);
        this.playerAnimCtrl = 0;
        return PlayerGfxTblOffsets[idx2];
      }
      if (this.crouchingFlag !== 0) {
        const idx2 = this.getGfxOffsetAdder(6);
        this.playerAnimCtrl = 0;
        return PlayerGfxTblOffsets[idx2];
      }
      if (this.xSpeed === 0 && this.leftRightButtons === 0) {
        const idx2 = this.getGfxOffsetAdder(2);
        this.playerAnimCtrl = 0;
        return PlayerGfxTblOffsets[idx2];
      }
      if (this.xSpeedAbsolute >= 9 && (this.movingDir & this.facingDir) === 0) {
        const idx2 = this.getGfxOffsetAdder(3);
        this.playerAnimCtrl = 0;
        return PlayerGfxTblOffsets[idx2];
      }
      const idx = this.getGfxOffsetAdder(4);
      return this.animationControl(idx, 3);
    }
    animationControl(tblIdx, upperExtent) {
      const offset = PlayerGfxTblOffsets[tblIdx] + (this.playerAnimCtrl << 3);
      if (this.playerAnimTimer === 0) {
        this.playerAnimTimer = this.playerAnimTimerSet;
        this.playerAnimCtrl++;
        if (this.playerAnimCtrl >= upperExtent) {
          this.playerAnimCtrl = 0;
        }
      }
      return offset;
    }
  };

  // src/enemies.ts
  var VertPlatform = 37;
  var LargeLiftUp = 38;
  var LargeLiftDown = 39;
  var HoriPlatform = 40;
  var HoriPlatformAlt = 42;
  var MAX_ENEMY_SLOTS = 8;
  function isPlatformId(id) {
    return id === VertPlatform || id === LargeLiftUp || id === LargeLiftDown || id === HoriPlatform || id === HoriPlatformAlt;
  }
  function isFirebarId(id) {
    return id >= 27 && id <= 31;
  }
  function isBulletBillId(id) {
    return id === BulletBill_FrenzyVar || id === BulletBill_CannonVar;
  }
  var STOMP_SCORES = [100, 200, 400, 500, 800, 1e3, 2e3, 4e3, 5e3, 8e3];
  function makeEmptySlot() {
    return {
      active: false,
      id: 0,
      state: 0,
      pageLoc: 0,
      x: 0,
      xMoveForce: 0,
      yHighPos: 1,
      y: 0,
      yMoveForce: 0,
      yMfDummy: 0,
      xSpeed: 0,
      ySpeed: 0,
      movingDir: Left_Dir,
      timer: 0,
      collisionBit: false,
      shellCombo: 0,
      piranhaUpY: 0,
      piranhaDownY: 0,
      piranhaMoveFlag: false,
      originWorldX: 0,
      originY: 0,
      oscPhase: 0,
      bowserHp: 5
    };
  }
  var EnemyManager = class {
    constructor(enemyData, worldNumber2 = 0) {
      this.slots = Array.from({ length: MAX_ENEMY_SLOTS }, makeEmptySlot);
      this.hammers = [];
      this.cannons = [];
      this.enemyDataOffset = 0;
      this.enemyObjectPageSel = 0;
      this.enemyObjectPageLoc = 0;
      this.worldNumber = 0;
      /** Destination AreaPointer & EntrancePage parsed from row $0E records (ParseRow0e). */
      this.warpAreaPointer = null;
      this.warpEntrancePage = 0;
      this.enemyData = enemyData;
      this.worldNumber = worldNumber2;
    }
    reset(enemyData, worldNumber2) {
      if (enemyData) this.enemyData = enemyData;
      if (worldNumber2 !== void 0) this.worldNumber = worldNumber2;
      this.enemyDataOffset = 0;
      this.enemyObjectPageSel = 0;
      this.enemyObjectPageLoc = 0;
      this.warpAreaPointer = null;
      this.warpEntrancePage = 0;
      this.hammers.length = 0;
      this.cannons.length = 0;
      for (let i = 0; i < MAX_ENEMY_SLOTS; i++) {
        this.slots[i].active = false;
      }
    }
    /** Removes active Piranha Plants (used when entering a Warp Zone, ScrollLockObjectWarp). */
    clearPiranhaPlants() {
      for (let i = 0; i < MAX_ENEMY_SLOTS; i++) {
        if (this.slots[i].active && this.slots[i].id === PiranhaPlant) {
          this.slots[i].active = false;
        }
      }
    }
    parseRow0e(b1, b2) {
      if ((b2 >> 5 & 7) === this.worldNumber) {
        this.warpAreaPointer = b1 & 127;
        this.warpEntrancePage = b2 & 31;
      }
    }
    findEmptySlot() {
      for (let i = 0; i < MAX_ENEMY_SLOTS; i++) {
        if (!this.slots[i].active) return i;
      }
      return -1;
    }
    /**
     * ProcessEnemyData + HandleGroupEnemies (SMBDIS_ASM.txt 8080-8245, 8951-9015).
     * Spawns enemies when their stream position falls within [ScreenRight, ScreenRight + 48].
     */
    processEnemyData(scroll2) {
      const extRightWorldX = scroll2.worldLeftX + 255 + 48 & ~15;
      const screenRightWorldX = scroll2.worldLeftX + 255;
      for (let guard = 0; guard < 8; guard++) {
        if (this.enemyDataOffset >= this.enemyData.length) return;
        const b0 = this.enemyData[this.enemyDataOffset];
        if (b0 === 255) return;
        const rowNibble = b0 & 15;
        const slotIdx = this.findEmptySlot();
        if (rowNibble !== 14 && rowNibble !== 15 && slotIdx < 0) return;
        const b1 = this.enemyData[this.enemyDataOffset + 1] ?? 0;
        if ((b1 & 128) !== 0 && this.enemyObjectPageSel === 0) {
          this.enemyObjectPageSel = 1;
          this.enemyObjectPageLoc++;
        }
        if (rowNibble === 15 && this.enemyObjectPageSel === 0) {
          this.enemyObjectPageLoc = b1 & 63;
          this.enemyDataOffset += 2;
          this.enemyObjectPageSel = 1;
          continue;
        }
        const colX = b0 & 240;
        const enemyWorldX = this.enemyObjectPageLoc * 256 + colX;
        if (enemyWorldX < screenRightWorldX) {
          if (rowNibble === 14) {
            this.parseRow0e(b1, this.enemyData[this.enemyDataOffset + 2] ?? 0);
            this.enemyDataOffset += 3;
          } else {
            this.enemyDataOffset += 2;
          }
          this.enemyObjectPageSel = 0;
          continue;
        }
        if (enemyWorldX > extRightWorldX) {
          return;
        }
        if (rowNibble === 14) {
          this.parseRow0e(b1, this.enemyData[this.enemyDataOffset + 2] ?? 0);
          this.enemyDataOffset += 3;
          this.enemyObjectPageSel = 0;
          continue;
        }
        if ((b1 & 64) !== 0) {
          this.enemyDataOffset += 2;
          this.enemyObjectPageSel = 0;
          continue;
        }
        const rawId = b1 & 63;
        if (rawId >= 55 && rawId < 63) {
          const rel = rawId - 55;
          const enemyId = rel < 4 ? Goomba : GreenKoopa;
          const groupY = (rel & 2) !== 0 ? 112 : 176;
          const count = (rel & 1) !== 0 ? 3 : 2;
          let spawnWorldX = screenRightWorldX;
          for (let n = 0; n < count; n++) {
            const sIdx = this.findEmptySlot();
            if (sIdx < 0) break;
            this.initEnemyInSlot(
              sIdx,
              enemyId,
              spawnWorldX >> 8 & 255,
              spawnWorldX & 255,
              groupY
            );
            spawnWorldX += 24;
          }
        } else {
          const yPos = rowNibble << 4 & 255;
          this.initEnemyInSlot(slotIdx, rawId, this.enemyObjectPageLoc, colX, yPos);
        }
        this.enemyDataOffset += 2;
        this.enemyObjectPageSel = 0;
      }
    }
    initEnemyInSlot(slotIdx, id, pageLoc, x, yPos) {
      const e = this.slots[slotIdx];
      e.active = true;
      e.id = id;
      e.state = 0;
      e.pageLoc = pageLoc & 255;
      e.x = x & 255;
      e.xMoveForce = 0;
      e.yHighPos = 1;
      e.y = (id < 21 ? yPos + 8 : yPos) & 255;
      e.yMoveForce = 0;
      e.yMfDummy = 0;
      e.xSpeed = 248;
      e.ySpeed = 0;
      e.movingDir = Left_Dir;
      e.timer = 0;
      e.collisionBit = false;
      e.shellCombo = 0;
      e.piranhaUpY = 0;
      e.piranhaDownY = 0;
      e.piranhaMoveFlag = false;
      e.originWorldX = (pageLoc & 255) * 256 + (x & 255);
      e.originY = yPos & 255;
      e.oscPhase = 0;
      e.bowserHp = 5;
      if (id === LargeLiftUp) {
        e.xSpeed = 0;
        e.ySpeed = 255;
        e.yMoveForce = 16;
        e.y = yPos & 255;
      } else if (id === LargeLiftDown) {
        e.xSpeed = 0;
        e.ySpeed = 0;
        e.yMoveForce = 240;
        e.y = yPos & 255;
      } else if (id === VertPlatform || id === HoriPlatform || id === HoriPlatformAlt) {
        e.xSpeed = 0;
        e.ySpeed = 0;
        e.y = yPos & 255;
      } else if (isFirebarId(id)) {
        e.xSpeed = 0;
        e.ySpeed = 0;
        e.y = yPos + 4 & 255;
        e.x = x + 4 & 255;
        e.oscPhase = 0;
      } else if (id === Bowser) {
        e.xSpeed = 252;
        e.ySpeed = 0;
        e.y = 128;
        e.originWorldX = (pageLoc & 255) * 256 + (x & 255);
        e.timer = 90;
        e.bowserHp = 5;
      } else if (id === BowserFlame) {
        e.xSpeed = 232;
        e.ySpeed = 0;
        e.y = yPos + 8 & 255;
      } else if (id === RetainerObject) {
        e.xSpeed = 0;
        e.ySpeed = 0;
        e.y = 184;
      } else if (id === RedParatroopa) {
        e.xSpeed = 0;
        e.ySpeed = 0;
        e.originY = e.y;
      } else if (id === GreenParatroopaJump) {
        e.xSpeed = 248;
        e.ySpeed = 253;
      } else if (id === Bloober) {
        e.xSpeed = 0;
        e.ySpeed = 0;
        e.timer = 30;
      } else if (id === GreyCheepCheep || id === RedCheepCheep) {
        e.xSpeed = id === RedCheepCheep ? 246 : 249;
        e.ySpeed = 0;
        e.originY = e.y;
      } else if (id === Podoboo) {
        e.xSpeed = 0;
        e.ySpeed = 249;
        e.y = 232;
        e.timer = 45;
      } else if (isBulletBillId(id)) {
        e.xSpeed = 224;
        e.ySpeed = 0;
        e.y = yPos & 255;
      } else if (id === HammerBro) {
        e.xSpeed = 252;
        e.ySpeed = 0;
        e.timer = 65;
      } else if (id === Lakitu) {
        e.xSpeed = 0;
        e.ySpeed = 0;
        e.y = 48;
        e.timer = 90;
      } else if (id === Spiny) {
        e.state = 5;
        e.xSpeed = 0;
        e.ySpeed = 253;
      } else if (id === PiranhaPlant) {
        e.xSpeed = 0;
        e.ySpeed = 1;
        e.y = yPos & 255;
        e.piranhaDownY = yPos & 255;
        e.piranhaUpY = Math.max(32, (yPos & 255) - 24);
        e.piranhaMoveFlag = false;
        e.timer = 32;
      }
    }
    /** Drops Bowser into the lava after the castle bridge collapses (Axe touch). */
    dropBowserIntoLava() {
      for (let i = 0; i < MAX_ENEMY_SLOTS; i++) {
        const e = this.slots[i];
        if (e.active && e.id === Bowser) {
          e.state = 32;
          e.xSpeed = 0;
          e.ySpeed = 2;
        } else if (e.active && e.id === BowserFlame) {
          e.active = false;
        }
      }
    }
    /** Spawns any Piranha Plants and Bullet Bill Cannons queued during area parsing. */
    drainPipePiranhaSpawns(parser) {
      const queue = parser.state.pendingPiranhaSpawns;
      while (queue.length > 0) {
        const p = queue.shift();
        const slotIdx = this.findEmptySlot();
        if (slotIdx < 0) continue;
        this.initEnemyInSlot(slotIdx, PiranhaPlant, p.page, p.x, p.y);
      }
      const cQueue = parser.state.pendingCannonSpawns;
      while (cQueue.length > 0) {
        const c = cQueue.shift();
        this.cannons.push({ worldX: c.page * 256 + c.x, y: c.y, timer: 50 });
      }
    }
    /** Updates all active enemies, spawns new ones from the stream, and resolves collisions. */
    update(frameCounter2, player2, scroll2, parser, callbacks = {}) {
      this.drainPipePiranhaSpawns(parser);
      this.processEnemyData(scroll2);
      for (let i = this.cannons.length - 1; i >= 0; i--) {
        const c = this.cannons[i];
        if (c.worldX < scroll2.worldLeftX - 32) {
          this.cannons.splice(i, 1);
          continue;
        }
        const relX = c.worldX - scroll2.worldLeftX;
        if (relX < 0 || relX > 240) continue;
        c.timer--;
        if (c.timer <= 0) {
          c.timer = 140;
          if (Math.abs(player2.worldX - c.worldX) > 24) {
            const sIdx = this.findEmptySlot();
            if (sIdx >= 0) {
              this.initEnemyInSlot(sIdx, BulletBill_CannonVar, c.worldX >> 8 & 255, c.worldX & 255, c.y);
              const fired = this.slots[sIdx];
              const goRight = player2.worldX > c.worldX;
              fired.movingDir = goRight ? Right_Dir : Left_Dir;
              fired.xSpeed = goRight ? 32 : 224;
            }
          }
        }
      }
      for (let i = this.hammers.length - 1; i >= 0; i--) {
        const h = this.hammers[i];
        h.worldX += h.vx;
        h.y += h.vy;
        h.vy = Math.min(4, h.vy + 0.22);
        if (h.y > 244 || h.worldX < scroll2.worldLeftX - 16 || h.worldX > scroll2.worldLeftX + 272) {
          this.hammers.splice(i, 1);
          continue;
        }
        if (player2.gameEngineSubroutine === 8 && !player2.dead && player2.yHighPos === 1) {
          const px = player2.worldX;
          const pTop = player2.playerSize === 0 && player2.crouchingFlag === 0 ? player2.y + 4 : player2.y + 16;
          if (px + 13 > h.worldX + 1 && px + 3 < h.worldX + 7 && player2.y + 30 > h.y + 1 && pTop < h.y + 13) {
            if (player2.injuryTimer === 0 && player2.starInvincibleTimer === 0) {
              callbacks.onPlayerInjured?.();
            }
          }
        }
      }
      for (let i = 0; i < MAX_ENEMY_SLOTS; i++) {
        const e = this.slots[i];
        if (!e.active) continue;
        const worldX = e.pageLoc * 256 + e.x;
        const isLift = isPlatformId(e.id);
        if (!isLift && e.yHighPos >= 2 || worldX < scroll2.worldLeftX - 56 || worldX > scroll2.worldLeftX + 448) {
          e.active = false;
          continue;
        }
        if (isLift) {
          const prevWorldX = worldX;
          const prevY = e.y;
          if (e.id === LargeLiftUp || e.id === LargeLiftDown) {
            const sumDummy = e.yMfDummy + e.yMoveForce;
            e.yMfDummy = sumDummy & 255;
            const carry = sumDummy >> 8;
            e.y = e.y + e.ySpeed + carry & 255;
          } else if (e.id === VertPlatform) {
            e.oscPhase += 0.028;
            e.y = Math.round(e.originY + Math.sin(e.oscPhase) * 40) & 255;
          } else {
            e.oscPhase += 0.024;
            const nextWX = Math.round(e.originWorldX + (1 - Math.cos(e.oscPhase)) * 32);
            e.pageLoc = nextWX >> 8 & 255;
            e.x = nextWX & 255;
          }
          const curWorldX = e.pageLoc * 256 + e.x;
          const dxPlat = curWorldX - prevWorldX;
          const dyPlat = e.y - prevY;
          const wrapped = Math.abs(dyPlat) > 16;
          if (player2.gameEngineSubroutine === 8 && !player2.dead && player2.yHighPos === 1) {
            const px = player2.worldX;
            const pFeet = player2.y + 32;
            const onX = px + 13 >= prevWorldX && px + 3 <= prevWorldX + 48;
            if (!wrapped && onX && toS8(player2.ySpeed) >= 0 && pFeet >= prevY - 4 && pFeet <= prevY + 10) {
              player2.y = e.y - 32 & 255;
              if (dxPlat !== 0) {
                const nextPX = px + dxPlat;
                player2.pageLoc = nextPX >> 8 & 255;
                player2.x = nextPX & 255;
              }
              player2.ySpeed = 0;
              player2.yMoveForce = 0;
              player2.playerState = 0;
              player2.stompChainCounter = 0;
              player2.updateRelativePosition(scroll2);
            }
          }
          continue;
        }
        if (e.id === RedParatroopa && (e.state & 32) === 0) {
          e.oscPhase += 0.032;
          e.y = Math.max(40, Math.min(192, Math.round(e.originY + Math.sin(e.oscPhase) * 44)));
          continue;
        }
        if (e.id === Bloober) {
          e.timer--;
          if (e.timer <= 0) {
            if (e.y > player2.y + 8 || e.y > 184) {
              e.ySpeed = 254;
              e.xSpeed = player2.worldX < worldX ? 240 : 16;
              e.timer = 20;
            } else {
              e.ySpeed = 1;
              e.xSpeed = 0;
              e.timer = 28;
            }
          }
          this.moveEnemyHorizontally(e);
          e.y = Math.max(40, Math.min(196, e.y + toS8(e.ySpeed)));
          continue;
        }
        if (e.id === GreyCheepCheep || e.id === RedCheepCheep) {
          this.moveEnemyHorizontally(e);
          e.oscPhase += 0.05;
          e.y = Math.max(40, Math.min(200, Math.round(e.originY + Math.sin(e.oscPhase) * 8)));
          continue;
        }
        if (e.id === GreenParatroopaJump && (e.state & 32) === 0) {
          this.moveEnemyHorizontally(e);
          this.imposeEnemyGravity(e, 36);
          this.resolveEnemyFloor(e, parser);
          this.resolveEnemyWalls(e, parser);
          if (e.ySpeed === 0 && e.yHighPos === 1) {
            e.ySpeed = 253;
            e.yMoveForce = 0;
          }
          continue;
        }
        if (e.id === Podoboo) {
          if (e.timer > 0) {
            e.timer--;
            continue;
          }
          this.imposeEnemyGravity(e, 36);
          if (e.yHighPos >= 2 || e.y >= 240) {
            e.yHighPos = 1;
            e.y = 232;
            e.ySpeed = 249;
            e.yMoveForce = 0;
            e.timer = 70;
          }
          continue;
        }
        if (isBulletBillId(e.id)) {
          if ((e.state & 32) !== 0) {
            this.imposeEnemyGravity(e, 61);
            continue;
          }
          this.moveEnemyHorizontally(e);
          continue;
        }
        if (e.id === HammerBro && (e.state & 32) === 0) {
          e.oscPhase += 0.03;
          const targetX = Math.round(e.originWorldX + Math.sin(e.oscPhase) * 16);
          e.pageLoc = targetX >> 8 & 255;
          e.x = targetX & 255;
          e.movingDir = player2.worldX > targetX ? Right_Dir : Left_Dir;
          this.imposeEnemyGravity(e, 61);
          this.resolveEnemyFloor(e, parser);
          e.timer--;
          if (e.timer <= 0) {
            e.timer = 65;
            if (this.hammers.length < 4) {
              this.hammers.push({
                worldX: targetX + (e.movingDir === Right_Dir ? 8 : 0),
                y: e.y - 4,
                vx: e.movingDir === Right_Dir ? 1.4 : -1.4,
                vy: -3.6
              });
            }
            if (e.ySpeed === 0 && (frameCounter2 & 1) === 0) {
              e.ySpeed = 252;
              e.yMoveForce = 0;
            }
          }
          continue;
        }
        if (e.id === Lakitu && (e.state & 32) === 0) {
          const desiredX = player2.worldX + 36;
          const dx = desiredX - worldX;
          const step = Math.max(-2, Math.min(2, Math.sign(dx) * Math.min(2, Math.abs(dx) * 0.08)));
          const nextWX = Math.round(worldX + step);
          e.pageLoc = nextWX >> 8 & 255;
          e.x = nextWX & 255;
          e.movingDir = player2.worldX > nextWX ? Right_Dir : Left_Dir;
          e.y = 48;
          e.timer--;
          if (e.timer <= 0) {
            e.timer = 130;
            const sIdx = this.findEmptySlot();
            if (sIdx >= 0) {
              this.initEnemyInSlot(sIdx, Spiny, nextWX >> 8 & 255, nextWX & 255, e.y + 8);
            }
          }
          continue;
        }
        if (e.id === Spiny && (e.state & 32) === 0) {
          if (e.state === 5) {
            this.imposeEnemyGravity(e, 61);
            this.resolveEnemyFloor(e, parser);
            if (e.ySpeed === 0 && e.yHighPos === 1) {
              e.state = 0;
              e.movingDir = player2.worldX >= worldX ? Right_Dir : Left_Dir;
              e.xSpeed = e.movingDir === Right_Dir ? 8 : 248;
            }
            continue;
          }
        }
        if (isFirebarId(e.id)) {
          const fast = e.id === 28 || e.id === 30;
          const ccw = e.id === 29 || e.id === 30;
          const speed = fast ? 0.048 : 0.028;
          e.oscPhase += ccw ? -speed : speed;
          continue;
        }
        if (e.id === BowserFlame) {
          this.moveEnemyHorizontally(e);
          continue;
        }
        if (e.id === RetainerObject) {
          continue;
        }
        if (e.id === Bowser) {
          if ((e.state & 32) !== 0) {
            this.imposeEnemyGravity(e, 61);
            continue;
          }
          e.oscPhase += 0.02;
          const paceX = Math.round(e.originWorldX - 24 + Math.sin(e.oscPhase) * 28);
          e.pageLoc = paceX >> 8 & 255;
          e.x = paceX & 255;
          e.timer--;
          if (e.timer <= 0) {
            e.timer = 95;
            if (e.ySpeed === 0) {
              e.ySpeed = 253;
              e.yMoveForce = 0;
            }
            const fSlot = this.findEmptySlot();
            if (fSlot >= 0) {
              const fw = paceX - 8;
              this.initEnemyInSlot(fSlot, BowserFlame, fw >> 8 & 255, fw & 255, e.y + 4);
            }
          }
          this.imposeEnemyGravity(e, 24);
          if (toS8(e.ySpeed) >= 0 && e.y >= 128 && this.sampleBlock(parser, paceX + 16, 162) !== 0) {
            e.y = 128;
            e.ySpeed = 0;
            e.yMoveForce = 0;
          }
          continue;
        }
        if (e.id === PiranhaPlant) {
          if ((e.state & 32) !== 0) {
            e.active = false;
            continue;
          }
          if (e.timer > 0) {
            e.timer--;
            continue;
          }
          if (!e.piranhaMoveFlag) {
            if (toS8(e.ySpeed) > 0 && Math.abs(player2.worldX - worldX) < 33) {
              continue;
            }
            e.ySpeed = toU8(-toS8(e.ySpeed));
            e.piranhaMoveFlag = true;
          }
          if ((frameCounter2 & 1) !== 0) {
            const targetY = toS8(e.ySpeed) < 0 ? e.piranhaUpY : e.piranhaDownY;
            e.y = e.y + toS8(e.ySpeed) & 255;
            if (e.y === targetY) {
              e.piranhaMoveFlag = false;
              e.timer = 64;
            }
          }
          continue;
        }
        if ((e.state & 32) !== 0) {
          this.moveEnemyHorizontally(e);
          this.imposeEnemyGravity(e, 61);
          continue;
        }
        if (e.id === Goomba && e.state === 4) {
          e.timer--;
          if (e.timer <= 0) {
            e.active = false;
          }
          continue;
        }
        if ((e.id === GreenKoopa || e.id === RedKoopa || e.id === BuzzyBeetle) && e.state === 4) {
          this.imposeEnemyGravity(e, 61);
          this.resolveEnemyFloor(e, parser);
          if (e.timer > 0) {
            e.timer--;
            if (e.timer === 0) {
              e.state = 0;
              e.xSpeed = e.movingDir === Right_Dir ? 8 : 248;
            }
          }
        } else {
          this.moveEnemyHorizontally(e);
          this.imposeEnemyGravity(e, 61);
          this.resolveEnemyFloor(e, parser);
          this.resolveEnemyWalls(e, parser);
          if (e.id === RedKoopa && e.state === 0 && e.ySpeed === 0 && e.yHighPos === 1) {
            const aheadX = e.pageLoc * 256 + e.x + (e.movingDir === Right_Dir ? 14 : 2);
            if (this.sampleBlock(parser, aheadX, e.y + 26) === 0) {
              this.reverseEnemy(e);
            }
          }
        }
      }
      this.resolveEnemyEnemyCollisions(callbacks);
      if (player2.gameEngineSubroutine === 8 && !player2.dead) {
        this.resolvePlayerEnemyCollisions(frameCounter2, player2, scroll2, callbacks);
      }
    }
    /** Defeat any enemy hit by a fireball (FireballEnemyCollision). Returns true if an enemy was hit. */
    hitEnemyByFireball(fireballWorldX, fireballY, callbacks = {}) {
      for (let i = 0; i < MAX_ENEMY_SLOTS; i++) {
        const e = this.slots[i];
        if (!e.active || (e.state & 32) !== 0 || e.yHighPos !== 1) continue;
        if (isPlatformId(e.id) || isFirebarId(e.id) || e.id === BowserFlame || e.id === RetainerObject || e.id === Podoboo) continue;
        if (e.id === Goomba && e.state === 4) continue;
        if (e.id === PiranhaPlant && e.y >= e.piranhaDownY - 4) continue;
        const ex = e.pageLoc * 256 + e.x;
        const width = e.id === Bowser ? 30 : 14;
        const eTop = e.id === Bowser ? e.y : (e.id === GreenKoopa || e.id === RedKoopa || e.id === RedParatroopa || e.id === HammerBro || e.id === Lakitu) && e.state === 0 ? e.y + 4 : e.y + 10;
        const eBot = e.id === Bowser ? e.y + 32 : e.y + 24;
        if (fireballWorldX + 8 > ex + 2 && fireballWorldX < ex + width && fireballY + 8 > eTop && fireballY < eBot) {
          if (e.id === BuzzyBeetle || isBulletBillId(e.id)) {
            return true;
          }
          if (e.id === Bowser) {
            e.bowserHp--;
            if (e.bowserHp <= 0) {
              this.knockoffEnemy(e, Right_Dir, 5e3, callbacks);
            }
            return true;
          }
          const dir = fireballWorldX < ex + 8 ? Right_Dir : Left_Dir;
          const pts = e.id === HammerBro ? 1e3 : e.id === Lakitu ? 800 : 200;
          this.knockoffEnemy(e, dir, pts, callbacks);
          return true;
        }
      }
      return false;
    }
    /** Defeat any enemy standing directly on top of a bumped block (BumpBlock -> EnemyBump). */
    bumpEnemiesAboveBlock(blockPage, blockCol, blockRow, callbacks = {}) {
      const blockWorldX = blockPage * 256 + blockCol * 16;
      const blockTopY = (blockRow + 2) * 16;
      for (let i = 0; i < MAX_ENEMY_SLOTS; i++) {
        const e = this.slots[i];
        if (!e.active || (e.state & 32) !== 0) continue;
        const ex = e.pageLoc * 256 + e.x;
        const enemyFeetY = e.y + 24;
        if (ex + 14 >= blockWorldX && ex + 2 <= blockWorldX + 16 && enemyFeetY >= blockTopY - 8 && enemyFeetY <= blockTopY + 8) {
          this.knockoffEnemy(e, ex >= blockWorldX ? Right_Dir : Left_Dir, 100, callbacks);
        }
      }
    }
    knockoffEnemy(e, dir, points, callbacks) {
      e.state = 32;
      e.ySpeed = 252;
      e.yMoveForce = 0;
      e.yMfDummy = 0;
      e.xSpeed = dir === Right_Dir ? 16 : 240;
      e.movingDir = dir;
      callbacks.onAddScore?.(points, e.pageLoc * 256 + e.x, e.y);
      callbacks.onEnemySmack?.();
    }
    moveEnemyHorizontally(e) {
      const lowNyb = e.xSpeed << 4 & 255;
      let hiNyb = e.xSpeed >> 4 & 15;
      if (hiNyb >= 8) hiNyb |= 240;
      const pageAdder = hiNyb >= 128 ? 255 : 0;
      const sumForce = e.xMoveForce + lowNyb;
      e.xMoveForce = sumForce & 255;
      const carry1 = sumForce >> 8;
      const sumX = e.x + hiNyb + carry1;
      e.x = sumX & 255;
      const carry2 = sumX >> 8;
      e.pageLoc = e.pageLoc + pageAdder + carry2 & 255;
    }
    imposeEnemyGravity(e, downForce) {
      const maxSpeed = 4;
      const sumDummy = e.yMfDummy + e.yMoveForce;
      e.yMfDummy = sumDummy & 255;
      const carry1 = sumDummy >> 8;
      const hiAdder = (e.ySpeed & 128) !== 0 ? 255 : 0;
      const sumY = e.y + e.ySpeed + carry1;
      e.y = sumY & 255;
      const carry2 = sumY >> 8;
      e.yHighPos = e.yHighPos + hiAdder + carry2 & 255;
      const sumForce = e.yMoveForce + downForce;
      e.yMoveForce = sumForce & 255;
      const carry3 = sumForce >> 8;
      e.ySpeed = e.ySpeed + carry3 & 255;
      if (toS8(e.ySpeed) >= maxSpeed && e.yMoveForce >= 128) {
        e.ySpeed = maxSpeed;
        e.yMoveForce = 0;
      }
    }
    sampleBlock(parser, worldX, y) {
      if (y < 32 || y >= 240) return 0;
      const page = worldX >> 8 & 255;
      const col = (worldX & 255) >> 4;
      const row = (y & 240) - 32 >> 4;
      const mt = parser.getBlockBufferByte(page, col, row);
      if (mt === 194 || mt === 195 || mt === 95 || mt === 96) return 0;
      return mt;
    }
    resolveEnemyFloor(e, parser) {
      if (e.yHighPos !== 1 || toS8(e.ySpeed) < 0) return;
      const worldX = e.pageLoc * 256 + e.x;
      const footY = e.y + 24;
      const mt = this.sampleBlock(parser, worldX + 8, footY);
      if (mt !== 0) {
        const rowTop = footY & 240;
        if (footY - rowTop <= 8) {
          e.y = rowTop - 24 & 255;
          e.ySpeed = 0;
          e.yMoveForce = 0;
        }
      }
    }
    resolveEnemyWalls(e, parser) {
      if (e.yHighPos !== 1) return;
      const worldX = e.pageLoc * 256 + e.x;
      const probeOffsetX = e.movingDir === Right_Dir ? 14 : 2;
      const mt = this.sampleBlock(parser, worldX + probeOffsetX, e.y + 16);
      if (mt !== 0) {
        this.reverseEnemy(e);
        const nudge = e.movingDir === Right_Dir ? 1 : -1;
        const nextWorldX = worldX + nudge;
        e.x = nextWorldX & 255;
        e.pageLoc = nextWorldX >> 8 & 255;
      }
    }
    reverseEnemy(e) {
      e.movingDir = e.movingDir === Right_Dir ? Left_Dir : Right_Dir;
      e.xSpeed = toU8(-toS8(e.xSpeed));
    }
    resolveEnemyEnemyCollisions(callbacks) {
      for (let i = 0; i < MAX_ENEMY_SLOTS; i++) {
        const a = this.slots[i];
        if (!a.active || (a.state & 32) !== 0 || isPlatformId(a.id) || isFirebarId(a.id) || a.id === PiranhaPlant || a.id === RedParatroopa || a.id === Bowser || a.id === BowserFlame || a.id === RetainerObject || a.id === Goomba && a.state === 4)
          continue;
        const ax = a.pageLoc * 256 + a.x;
        for (let j = i + 1; j < MAX_ENEMY_SLOTS; j++) {
          const b = this.slots[j];
          if (!b.active || (b.state & 32) !== 0 || isPlatformId(b.id) || isFirebarId(b.id) || b.id === PiranhaPlant || b.id === RedParatroopa || b.id === Bowser || b.id === BowserFlame || b.id === RetainerObject || b.id === Goomba && b.state === 4)
            continue;
          const bx = b.pageLoc * 256 + b.x;
          if (Math.abs(ax - bx) >= 14 || Math.abs(a.y - b.y) >= 16) continue;
          const aIsMovingShell = (a.state & 128) !== 0;
          const bIsMovingShell = (b.state & 128) !== 0;
          if (aIsMovingShell && !bIsMovingShell) {
            const pts = STOMP_SCORES[Math.min(STOMP_SCORES.length - 1, a.shellCombo + 2)];
            a.shellCombo++;
            this.knockoffEnemy(b, a.movingDir, pts, callbacks);
          } else if (bIsMovingShell && !aIsMovingShell) {
            const pts = STOMP_SCORES[Math.min(STOMP_SCORES.length - 1, b.shellCombo + 2)];
            b.shellCombo++;
            this.knockoffEnemy(a, b.movingDir, pts, callbacks);
          } else if (aIsMovingShell && bIsMovingShell) {
            this.knockoffEnemy(a, Left_Dir, 500, callbacks);
            this.knockoffEnemy(b, Right_Dir, 500, callbacks);
          } else if (a.state === 0 && b.state === 0) {
            if (ax < bx) {
              if (a.movingDir === Right_Dir) this.reverseEnemy(a);
              if (b.movingDir === Left_Dir) this.reverseEnemy(b);
            } else {
              if (b.movingDir === Right_Dir) this.reverseEnemy(b);
              if (a.movingDir === Left_Dir) this.reverseEnemy(a);
            }
          }
        }
      }
    }
    resolvePlayerEnemyCollisions(frameCounter2, player2, scroll2, callbacks) {
      void frameCounter2;
      if (player2.yHighPos !== 1) return;
      const px = player2.worldX;
      const pTop = player2.playerSize === 0 && player2.crouchingFlag === 0 ? player2.y + 4 : player2.y + 16;
      const pBot = player2.y + 32;
      const pLeft = px + 2;
      const pRight = px + 14;
      for (let i = 0; i < MAX_ENEMY_SLOTS; i++) {
        const e = this.slots[i];
        if (!e.active || (e.state & 32) !== 0 || e.yHighPos !== 1) continue;
        if (isPlatformId(e.id) || e.id === RetainerObject) continue;
        if (e.id === Goomba && e.state === 4) continue;
        if (e.id === PiranhaPlant && e.y >= e.piranhaDownY - 6) continue;
        const ex = e.pageLoc * 256 + e.x;
        if (isFirebarId(e.id)) {
          const segCount = e.id === 31 ? 12 : 6;
          for (let seg = 0; seg < segCount; seg++) {
            const fx = ex + Math.cos(e.oscPhase) * seg * 8;
            const fy = e.y + Math.sin(e.oscPhase) * seg * 8;
            if (pLeft < fx + 7 && pRight > fx + 1 && pTop < fy + 7 && pBot > fy + 1) {
              if (player2.injuryTimer === 0 && player2.starInvincibleTimer === 0) {
                callbacks.onPlayerInjured?.();
              }
              break;
            }
          }
          continue;
        }
        const relX = ex - scroll2.worldLeftX;
        if (relX < -32 || relX > 256) continue;
        const eLeft = ex + 2;
        const eRight = e.id === Bowser ? ex + 30 : e.id === BowserFlame ? ex + 22 : ex + 14;
        const eTop = e.id === Bowser ? e.y + 4 : e.id === BowserFlame ? e.y + 2 : (e.id === GreenKoopa || e.id === RedKoopa || e.id === RedParatroopa) && e.state === 0 ? e.y + 4 : e.y + 10;
        const eBot = e.id === Bowser ? e.y + 32 : e.id === BowserFlame ? e.y + 10 : e.y + 24;
        const overlaps = pLeft < eRight && pRight > eLeft && pTop < eBot && pBot > eTop;
        if (!overlaps) {
          e.collisionBit = false;
          continue;
        }
        if (e.collisionBit) continue;
        e.collisionBit = true;
        if (e.id === Bowser || e.id === BowserFlame) {
          if (player2.injuryTimer === 0 && player2.starInvincibleTimer === 0) {
            callbacks.onPlayerInjured?.();
          }
          continue;
        }
        if (player2.starInvincibleTimer > 0) {
          const dir = px < ex ? Right_Dir : Left_Dir;
          this.knockoffEnemy(e, dir, 200, callbacks);
          continue;
        }
        if ((e.id === GreenKoopa || e.id === RedKoopa || e.id === BuzzyBeetle) && e.state === 4) {
          e.state = 132;
          e.shellCombo = 0;
          if (px < ex) {
            e.movingDir = Right_Dir;
            e.xSpeed = 48;
          } else {
            e.movingDir = Left_Dir;
            e.xSpeed = 208;
          }
          callbacks.onAddScore?.(400, ex, e.y);
          callbacks.onEnemySmack?.();
          continue;
        }
        if (e.id === PiranhaPlant || e.id === Spiny || e.id === Podoboo || player2.areaType === 0) {
          if (player2.injuryTimer === 0) callbacks.onPlayerInjured?.();
          continue;
        }
        const pSpeedY = toS8(player2.ySpeed);
        const isStomp = pSpeedY > 0 || pBot <= eTop + 8;
        if (isStomp) {
          const pts = STOMP_SCORES[Math.min(STOMP_SCORES.length - 1, player2.stompChainCounter)];
          player2.stompChainCounter++;
          player2.ySpeed = 252;
          player2.yMoveForce = 0;
          player2.playerState = 1;
          if (e.id === Goomba) {
            e.state = 4;
            e.xSpeed = 0;
            e.timer = 32;
          } else if (e.id === RedParatroopa || e.id === GreenParatroopaJump) {
            e.id = e.id === RedParatroopa ? RedKoopa : GreenKoopa;
            e.state = 0;
            e.xSpeed = e.movingDir === Right_Dir ? 8 : 248;
            e.ySpeed = 0;
            callbacks.onAddScore?.(400, ex, e.y);
            callbacks.onEnemyStomp?.();
            continue;
          } else if (isBulletBillId(e.id) || e.id === HammerBro || e.id === Lakitu) {
            e.state = 32;
            e.xSpeed = 0;
            e.ySpeed = 1;
            const bonus = e.id === HammerBro ? 1e3 : e.id === Lakitu ? 800 : 200;
            callbacks.onAddScore?.(bonus, ex, e.y);
            callbacks.onEnemyStomp?.();
            continue;
          } else if (e.id === GreenKoopa || e.id === RedKoopa || e.id === BuzzyBeetle) {
            e.state = 4;
            e.xSpeed = 0;
            e.timer = 240;
          }
          callbacks.onAddScore?.(pts, ex, e.y);
          callbacks.onEnemyStomp?.();
        } else if (player2.injuryTimer === 0) {
          callbacks.onPlayerInjured?.();
        }
      }
    }
    /** Renders all visible enemies using authentic EnemyGraphicsTable tiles & palettes. */
    render(ctx2, frameCounter2, scroll2, palettes) {
      for (let i = 0; i < MAX_ENEMY_SLOTS; i++) {
        const e = this.slots[i];
        if (!e.active || e.yHighPos !== 1) continue;
        const screenX = e.pageLoc * 256 + e.x - scroll2.worldLeftX;
        if (screenX < -48 || screenX >= 256) continue;
        const isFlippedVert = (e.state & 32) !== 0;
        const animBit = (frameCounter2 & 8) !== 0;
        if (isPlatformId(e.id)) {
          const pal = palettes.sprite[2];
          for (let seg = 0; seg < 6; seg++) {
            const sx = screenX + seg * 8;
            if (sx >= -8 && sx < 256 && e.y >= 32 && e.y < 240) {
              drawEnemyTile(ctx2, 91, sx, e.y, pal, false, false);
            }
          }
          continue;
        }
        if (isFirebarId(e.id)) {
          const segCount = e.id === 31 ? 12 : 6;
          const pal = palettes.sprite[2];
          const tile = 100 ^ frameCounter2 >> 2 & 1;
          const flipBoth = (frameCounter2 >> 3 & 1) !== 0;
          for (let seg = 0; seg < segCount; seg++) {
            const sx = Math.round(screenX + Math.cos(e.oscPhase) * seg * 8);
            const sy = Math.round(e.y + Math.sin(e.oscPhase) * seg * 8);
            if (sx >= -8 && sx < 256 && sy >= 32 && sy < 240) {
              drawEnemyTile(ctx2, tile, sx, sy, pal, flipBoth, flipBoth);
            }
          }
          continue;
        }
        if (e.id === BowserFlame) {
          const pal = palettes.sprite[2];
          const flipV = (frameCounter2 & 4) !== 0;
          drawEnemyTile(ctx2, 83, screenX, e.y, pal, true, flipV);
          drawEnemyTile(ctx2, 82, screenX + 8, e.y, pal, true, flipV);
          drawEnemyTile(ctx2, 81, screenX + 16, e.y, pal, true, flipV);
          continue;
        }
        if (e.id === Bowser) {
          const pal = palettes.sprite[1];
          const step = (frameCounter2 & 16) !== 0;
          const front = step ? [191, 190, 202, 201, 194, 252] : [191, 190, 193, 192, 194, 252];
          const rear = step ? [196, 195, 198, 197, 204, 203] : [196, 195, 198, 197, 200, 199];
          for (let r = 0; r < 3; r++) {
            const sy = e.y + 8 + r * 8;
            const fL = front[r * 2 + 1];
            const fR = front[r * 2];
            const rL = rear[r * 2 + 1];
            const rR = rear[r * 2];
            if (fL !== 252) drawEnemyTile(ctx2, fL, screenX, sy, pal, true, isFlippedVert);
            if (fR !== 252) drawEnemyTile(ctx2, fR, screenX + 8, sy, pal, true, isFlippedVert);
            drawEnemyTile(ctx2, rL, screenX + 16, sy, pal, true, isFlippedVert);
            drawEnemyTile(ctx2, rR, screenX + 24, sy, pal, true, isFlippedVert);
          }
          continue;
        }
        if (e.id === RetainerObject) {
          const pal = palettes.sprite[2];
          if (this.worldNumber === 7) {
            drawEnemyTile(ctx2, 122, screenX, e.y, pal, false, false);
            drawEnemyTile(ctx2, 123, screenX + 8, e.y, pal, false, false);
            drawEnemyTile(ctx2, 218, screenX, e.y + 8, pal, false, false);
            drawEnemyTile(ctx2, 219, screenX + 8, e.y + 8, pal, false, false);
            drawEnemyTile(ctx2, 216, screenX, e.y + 16, pal, false, false);
            drawEnemyTile(ctx2, 216, screenX + 8, e.y + 16, pal, true, false);
          } else {
            const rows = [205, 206, 207];
            for (let r = 0; r < 3; r++) {
              drawEnemyTile(ctx2, rows[r], screenX, e.y + r * 8, pal, false, false);
              drawEnemyTile(ctx2, rows[r], screenX + 8, e.y + r * 8, pal, true, false);
            }
          }
          continue;
        }
        if (e.id === RedParatroopa || e.id === GreenParatroopaJump) {
          const pal = palettes.sprite[e.id === RedParatroopa ? 2 : 1];
          const tiles = animBit ? [107, 160, 108, 162, 163, 164] : [105, 165, 106, 167, 168, 169];
          const flipH = e.movingDir === Right_Dir;
          for (let row = 0; row < 3; row++) {
            const rawL = tiles[row * 2];
            const rawR = tiles[row * 2 + 1];
            const sy = e.y + row * 8;
            drawEnemyTile(ctx2, flipH ? rawR : rawL, screenX, sy, pal, flipH, isFlippedVert);
            drawEnemyTile(ctx2, flipH ? rawL : rawR, screenX + 8, sy, pal, flipH, isFlippedVert);
          }
          continue;
        }
        if (e.id === BuzzyBeetle) {
          const pal = palettes.sprite[3];
          if ((e.state & 7) === 4 || isFlippedVert) {
            const topT = isFlippedVert ? 245 : 244;
            const botT = isFlippedVert ? 244 : 245;
            drawEnemyTile(ctx2, topT, screenX, e.y + 8, pal, false, isFlippedVert);
            drawEnemyTile(ctx2, topT, screenX + 8, e.y + 8, pal, true, isFlippedVert);
            drawEnemyTile(ctx2, botT, screenX, e.y + 16, pal, false, isFlippedVert);
            drawEnemyTile(ctx2, botT, screenX + 8, e.y + 16, pal, true, isFlippedVert);
          } else {
            const flipH = e.movingDir === Right_Dir;
            const [tl, tr, bl, br] = animBit ? [174, 175, 176, 177] : [170, 171, 172, 173];
            drawEnemy2x2(ctx2, tl, tr, bl, br, screenX, e.y + 8, pal, flipH, false);
          }
          continue;
        }
        if (e.id === Bloober) {
          const pal = palettes.sprite[3];
          const rows = toS8(e.ySpeed) < 0 ? [220, 221, 222] : [252, 220, 223];
          for (let r = 0; r < 3; r++) {
            if (rows[r] === 252) continue;
            drawEnemyTile(ctx2, rows[r], screenX, e.y + r * 8, pal, false, isFlippedVert);
            drawEnemyTile(ctx2, rows[r], screenX + 8, e.y + r * 8, pal, true, isFlippedVert);
          }
          continue;
        }
        if (e.id === GreyCheepCheep || e.id === RedCheepCheep) {
          const pal = palettes.sprite[e.id === RedCheepCheep ? 2 : 1];
          const [tl, tr, bl, br] = animBit ? [182, 179, 183, 181] : [178, 179, 180, 181];
          drawEnemy2x2(ctx2, tl, tr, bl, br, screenX, e.y + 8, pal, false, isFlippedVert);
          continue;
        }
        if (e.id === Podoboo) {
          const pal = palettes.sprite[2];
          const falling = toS8(e.ySpeed) > 0;
          const topT = falling ? 215 : 208;
          const botT = falling ? 208 : 215;
          drawEnemyTile(ctx2, topT, screenX, e.y + 8, pal, false, falling);
          drawEnemyTile(ctx2, topT, screenX + 8, e.y + 8, pal, true, falling);
          drawEnemyTile(ctx2, botT, screenX, e.y + 16, pal, false, falling);
          drawEnemyTile(ctx2, botT, screenX + 8, e.y + 16, pal, true, falling);
          continue;
        }
        if (isBulletBillId(e.id)) {
          const pal = palettes.sprite[3];
          const flipH = e.movingDir === Right_Dir;
          drawEnemy2x2(ctx2, 232, 231, 234, 233, screenX, e.y + 8, pal, flipH, isFlippedVert);
          continue;
        }
        if (e.id === HammerBro) {
          const pal = palettes.sprite[1];
          const flipH = e.movingDir === Right_Dir;
          const tiles = animBit ? [125, 124, 137, 136, 139, 138] : [125, 124, 209, 140, 211, 210];
          for (let r = 0; r < 3; r++) {
            const lT = flipH ? tiles[r * 2 + 1] : tiles[r * 2];
            const rT = flipH ? tiles[r * 2] : tiles[r * 2 + 1];
            drawEnemyTile(ctx2, lT, screenX, e.y + r * 8, pal, flipH, isFlippedVert);
            drawEnemyTile(ctx2, rT, screenX + 8, e.y + r * 8, pal, flipH, isFlippedVert);
          }
          continue;
        }
        if (e.id === Lakitu) {
          const pal = palettes.sprite[1];
          const flipH = e.movingDir === Right_Dir;
          drawEnemyTile(ctx2, flipH ? 184 : 185, screenX, e.y, pal, flipH, isFlippedVert);
          drawEnemyTile(ctx2, flipH ? 185 : 184, screenX + 8, e.y, pal, flipH, isFlippedVert);
          drawEnemyTile(ctx2, flipH ? 186 : 187, screenX, e.y + 8, pal, flipH, isFlippedVert);
          drawEnemyTile(ctx2, flipH ? 187 : 186, screenX + 8, e.y + 8, pal, flipH, isFlippedVert);
          drawEnemyTile(ctx2, 188, screenX, e.y + 16, pal, false, isFlippedVert);
          drawEnemyTile(ctx2, 188, screenX + 8, e.y + 16, pal, true, isFlippedVert);
          continue;
        }
        if (e.id === Spiny) {
          const pal = palettes.sprite[2];
          if (e.state === 5) {
            const [a, b] = animBit ? [149, 148] : [143, 142];
            drawEnemyTile(ctx2, a, screenX, e.y + 8, pal, false, false);
            drawEnemyTile(ctx2, b, screenX + 8, e.y + 8, pal, false, false);
            drawEnemyTile(ctx2, b, screenX, e.y + 16, pal, true, true);
            drawEnemyTile(ctx2, a, screenX + 8, e.y + 16, pal, true, true);
          } else {
            const flipH = e.movingDir === Right_Dir;
            const [tl, tr, bl, br] = animBit ? [154, 155, 156, 157] : [150, 151, 152, 153];
            drawEnemy2x2(ctx2, tl, tr, bl, br, screenX, e.y + 8, pal, flipH, isFlippedVert);
          }
          continue;
        }
        if (e.id === PiranhaPlant) {
          const pal = palettes.sprite[1];
          const rows = animBit ? [236, 237, 238] : [229, 230, 235];
          ctx2.save();
          ctx2.beginPath();
          ctx2.rect(0, 32, 256, Math.max(0, e.piranhaDownY - 32));
          ctx2.clip();
          for (let r = 0; r < 3; r++) {
            drawEnemyTile(ctx2, rows[r], screenX, e.y + r * 8, pal, false, false);
            drawEnemyTile(ctx2, rows[r], screenX + 8, e.y + r * 8, pal, true, false);
          }
          ctx2.restore();
          continue;
        }
        if (e.id === Goomba) {
          const pal = palettes.sprite[3];
          if (e.state === 4) {
            drawEnemyTile(ctx2, 239, screenX, e.y + 16, pal, false, false);
            drawEnemyTile(ctx2, 239, screenX + 8, e.y + 16, pal, true, false);
          } else {
            const flipH = !isFlippedVert && animBit;
            drawEnemy2x2(ctx2, 112, 113, 114, 115, screenX, e.y + 8, pal, flipH, isFlippedVert);
          }
        } else if (e.id === GreenKoopa || e.id === RedKoopa) {
          const pal = palettes.sprite[e.id === RedKoopa ? 2 : 1];
          if ((e.state & 7) === 4 || isFlippedVert) {
            const topT = isFlippedVert ? 110 : 111;
            const botT = isFlippedVert ? 111 : 110;
            drawEnemyTile(ctx2, topT, screenX, e.y + 8, pal, false, isFlippedVert);
            drawEnemyTile(ctx2, topT, screenX + 8, e.y + 8, pal, true, isFlippedVert);
            drawEnemyTile(ctx2, botT, screenX, e.y + 16, pal, false, isFlippedVert);
            drawEnemyTile(ctx2, botT, screenX + 8, e.y + 16, pal, true, isFlippedVert);
          } else {
            const tiles = animBit ? [252, 160, 161, 162, 163, 164] : [252, 165, 166, 167, 168, 169];
            const flipH = e.movingDir === Right_Dir;
            for (let row = 0; row < 3; row++) {
              const rawL = tiles[row * 2];
              const rawR = tiles[row * 2 + 1];
              const leftT = flipH ? rawR : rawL;
              const rightT = flipH ? rawL : rawR;
              const sy = e.y + row * 8;
              if (leftT !== 252) drawEnemyTile(ctx2, leftT, screenX, sy, pal, flipH, false);
              if (rightT !== 252) drawEnemyTile(ctx2, rightT, screenX + 8, sy, pal, flipH, false);
            }
          }
        }
      }
      const hammerPal = palettes.sprite[3];
      const hFrame = frameCounter2 >> 2 & 3;
      const hTop = [128, 130, 129, 131][hFrame];
      const hBot = [129, 131, 128, 130][hFrame];
      const hFlip = hFrame >= 2;
      for (const h of this.hammers) {
        const sx = Math.round(h.worldX - scroll2.worldLeftX);
        const sy = Math.round(h.y);
        if (sx < -8 || sx >= 256 || sy < 32 || sy >= 240) continue;
        drawEnemyTile(ctx2, hTop, sx, sy, hammerPal, hFlip, hFlip);
        drawEnemyTile(ctx2, hBot, sx, sy + 8, hammerPal, hFlip, hFlip);
      }
    }
  };
  function drawEnemy2x2(ctx2, tl, tr, bl, br, x, y, pal, flipH, flipV) {
    const topL = flipH ? tr : tl;
    const topR = flipH ? tl : tr;
    const botL = flipH ? br : bl;
    const botR = flipH ? bl : br;
    const r0L = flipV ? botL : topL;
    const r0R = flipV ? botR : topR;
    const r1L = flipV ? topL : botL;
    const r1R = flipV ? topR : botR;
    drawEnemyTile(ctx2, r0L, x, y, pal, flipH, flipV);
    drawEnemyTile(ctx2, r0R, x + 8, y, pal, flipH, flipV);
    drawEnemyTile(ctx2, r1L, x, y + 8, pal, flipH, flipV);
    drawEnemyTile(ctx2, r1R, x + 8, y + 8, pal, flipH, flipV);
  }
  function drawEnemyTile(ctx2, tileIndex, screenX, screenY, palette, flipH, flipV) {
    const pixels = decodeTile(tileIndex);
    for (let py = 0; py < 8; py++) {
      const srcPy = flipV ? 7 - py : py;
      for (let px = 0; px < 8; px++) {
        const srcPx = flipH ? 7 - px : px;
        const colorIndex = pixels[srcPy * 8 + srcPx];
        if (colorIndex === 0) continue;
        const [r, g, b] = paletteColorToRGB(palette[colorIndex]);
        ctx2.fillStyle = `rgb(${r},${g},${b})`;
        ctx2.fillRect(screenX + px, screenY + py, 1, 1);
      }
    }
  }

  // src/input.ts
  var KEY_TO_BUTTON = {
    ArrowRight: Right_Dir,
    KeyD: Right_Dir,
    ArrowLeft: Left_Dir,
    KeyA: Left_Dir,
    ArrowDown: Down_Dir,
    KeyS: Down_Dir,
    ArrowUp: Up_Dir,
    KeyW: Up_Dir,
    Space: A_Button,
    KeyZ: A_Button,
    KeyK: A_Button,
    ShiftLeft: B_Button,
    ShiftRight: B_Button,
    KeyX: B_Button,
    KeyJ: B_Button,
    Enter: Start_Button,
    Tab: Select_Button
  };
  var JoypadInput = class {
    constructor(target = typeof window !== "undefined" ? window : null) {
      this.keyboardMask = 0;
      this.overrideMask = 0;
      if (!target) return;
      target.addEventListener("keydown", (ev) => {
        const e = ev;
        const bit = KEY_TO_BUTTON[e.code];
        if (bit !== void 0) {
          this.keyboardMask |= bit;
          if (e.code === "Space" || e.code === "ArrowUp" || e.code === "ArrowDown" || e.code === "ArrowLeft" || e.code === "ArrowRight") {
            e.preventDefault();
          }
        }
      });
      target.addEventListener("keyup", (ev) => {
        const e = ev;
        const bit = KEY_TO_BUTTON[e.code];
        if (bit !== void 0) {
          this.keyboardMask &= ~bit;
        }
      });
      target.addEventListener("blur", () => {
        this.keyboardMask = 0;
      });
    }
    /** Programmatic button mask (OR'd with live keyboard state) for automated tests. */
    setOverride(mask) {
      this.overrideMask = mask & 255;
    }
    /** Returns the current NES Joypad 1 byte, preventing simultaneous Left+Right or Up+Down. */
    readJoypadBits() {
      let bits = (this.keyboardMask | this.overrideMask) & 255;
      if ((bits & (Left_Dir | Right_Dir)) === (Left_Dir | Right_Dir)) {
        bits &= ~(Left_Dir | Right_Dir);
      }
      if ((bits & (Up_Dir | Down_Dir)) === (Up_Dir | Down_Dir)) {
        bits &= ~(Up_Dir | Down_Dir);
      }
      return bits;
    }
  };

  // src/ppu.ts
  var PPU_SCREEN_WIDTH = 256;
  var PPU_SCREEN_HEIGHT = 240;
  var NAMETABLE_TILE_COLS = 32;
  var NAMETABLE_TILE_ROWS = 30;
  var NAMETABLE_BYTES = 1024;
  var ATTR_OFFSET = 960;
  var NesPpu = class {
    constructor() {
      /** Two 1 KB nametables (vertical mirroring: NT 0 = $2000-$23FF, NT 1 = $2400-$27FF). */
      this.nametables = [
        new Uint8Array(NAMETABLE_BYTES),
        new Uint8Array(NAMETABLE_BYTES)
      ];
      /** 32-byte internal palette RAM ($3F00-$3F1F). */
      this.paletteRam = new Uint8Array(32);
      /** Reusable framebuffer ImageData for 256x240 rendering. */
      this.imageData = null;
      this.clearNametable(0, 36);
      this.clearNametable(1, 36);
    }
    /** Clears one nametable's 960 tile bytes to `fillTile` and 64 attribute bytes to 0. */
    clearNametable(nt, fillTile = 36) {
      const buf = this.nametables[nt & 1];
      buf.fill(fillTile & 255, 0, ATTR_OFFSET);
      buf.fill(0, ATTR_OFFSET, NAMETABLE_BYTES);
    }
    /** Writes a single byte into PPU VRAM ($2000-$3FFF) with hardware mirroring. */
    writeByte(addr, value) {
      const a = addr & 16383;
      const v = value & 255;
      if (a >= 16128) {
        let idx = a & 31;
        if ((idx & 19) === 16) {
          idx &= ~16;
        }
        this.paletteRam[idx] = v & 63;
        return;
      }
      if (a >= 8192) {
        const nt = a >> 10 & 1;
        const offset = a & 1023;
        this.nametables[nt][offset] = v;
      }
    }
    /** Reads a single byte from PPU VRAM ($2000-$3FFF). */
    readByte(addr) {
      const a = addr & 16383;
      if (a >= 16128) {
        let idx = a & 31;
        if ((idx & 19) === 16) {
          idx &= ~16;
        }
        return this.paletteRam[idx];
      }
      if (a >= 8192) {
        const nt = a >> 10 & 1;
        return this.nametables[nt][a & 1023];
      }
      return 0;
    }
    /**
     * Faithful port of WriteBufferToScreen / UpdateScreen (SMBDIS_ASM.txt 2525-2566).
     *
     * Processes null-terminated VRAM update records:
     *   [addrHigh, addrLow, ctrl, data...]
     *   - addrHigh == 0x00 terminates the list.
     *   - ctrl bit 7: 1 = increment PPU address by 32 (column), 0 = increment by 1 (row).
     *   - ctrl bit 6: 1 = repeat single data byte `count` times, 0 = stream `count` distinct bytes.
     *   - ctrl bits 5-0: 6-bit write count (0 wraps to 256 per 6502 DEX/BNE).
     */
    writeBufferToScreen(buffer, startOffset = 0) {
      let ptr = startOffset;
      while (ptr < buffer.length) {
        const hi = buffer[ptr];
        if (hi === 0) break;
        const lo = buffer[ptr + 1];
        const ctrl = buffer[ptr + 2];
        let addr = (hi << 8 | lo) & 16383;
        const inc = (ctrl & 128) !== 0 ? 32 : 1;
        const repeat = (ctrl & 64) !== 0;
        const rawCount = ctrl & 63;
        const count = rawCount === 0 ? 256 : rawCount;
        if (repeat) {
          const val = buffer[ptr + 3];
          for (let i = 0; i < count; i++) {
            this.writeByte(addr, val);
            addr = addr + inc & 16383;
          }
          ptr += 4;
        } else {
          let dataPtr = ptr + 3;
          for (let i = 0; i < count; i++) {
            this.writeByte(addr, buffer[dataPtr + i]);
            addr = addr + inc & 16383;
          }
          ptr += 3 + count;
        }
      }
    }
    /** Returns the raw bank-1 tile ID (0..255) at (nt, tx, ty). */
    getRawTile(nt, tx, ty) {
      return this.nametables[nt & 1][ty * NAMETABLE_TILE_COLS + tx];
    }
    /** Returns the flat CHR tile index (256..511) at (nt, tx, ty). */
    getBgTile(nt, tx, ty) {
      return BG_TILE_BANK_OFFSET + this.getRawTile(nt, tx, ty);
    }
    /** Reads the 2-bit palette index (0..3) from the nametable's attribute table for tile (tx, ty). */
    getPaletteIndex(nt, tx, ty) {
      const attrByte = this.nametables[nt & 1][ATTR_OFFSET + (ty >> 2) * 8 + (tx >> 2)];
      const quadCol = tx >> 1 & 1;
      const quadRow = ty >> 1 & 1;
      const shift = (quadRow * 2 + quadCol) * 2;
      return attrByte >> shift & 3;
    }
    /** Resolves current PPU palette RAM ($3F00-$3F1F) into BG and sprite palettes. */
    getResolvedPalettes(backdropOverride) {
      const backdrop = (backdropOverride ?? this.paletteRam[0]) & 63;
      const bg = [];
      const sprite = [];
      for (let p = 0; p < 4; p++) {
        const off = p * 4;
        bg.push([backdrop, this.paletteRam[off + 1], this.paletteRam[off + 2], this.paletteRam[off + 3]]);
      }
      for (let p = 0; p < 4; p++) {
        const off = 16 + p * 4;
        sprite.push([backdrop, this.paletteRam[off + 1], this.paletteRam[off + 2], this.paletteRam[off + 3]]);
      }
      return { bg, sprite };
    }
    /**
     * Renders the 256x240 PPU background directly from the two vertically-mirrored nametables.
     *
     * - Scanlines `0 .. statusBarSplitY - 1` (default 32 = top 4 tile rows) render from
     *   Nametable 0 with scrollX = 0 (modeling SMB's Sprite-0 hit horizontal scroll split).
     * - Scanlines `statusBarSplitY .. 239` render with horizontal scroll
     *   `((nameTableSelect & 1) * 256 + (scrollX & 0xff)) % 512` seamlessly across NT 0 and NT 1.
     */
    renderBackground(ctx2, scrollX = 0, nameTableSelect = 0, statusBarSplitY = 32, palettesOverride) {
      if (!this.imageData) {
        this.imageData = ctx2.createImageData(PPU_SCREEN_WIDTH, PPU_SCREEN_HEIGHT);
      }
      const data = this.imageData.data;
      const palettes = palettesOverride ?? this.getResolvedPalettes();
      const bgRgb = palettes.bg.map(
        (pal) => pal.map((c) => paletteColorToRGB(c))
      );
      const splitRow = statusBarSplitY >> 3;
      const playfieldScroll = ((nameTableSelect & 1) << 8) + (scrollX & 255) & 511;
      for (let ty = 0; ty < splitRow; ty++) {
        for (let tx = 0; tx < NAMETABLE_TILE_COLS; tx++) {
          const pixels = decodeTile(this.getBgTile(0, tx, ty));
          const pal = bgRgb[this.getPaletteIndex(0, tx, ty)];
          for (let py = 0; py < 8; py++) {
            const sy = ty * 8 + py;
            let dst = (sy * PPU_SCREEN_WIDTH + tx * 8) * 4;
            const srcRow = py * 8;
            for (let px = 0; px < 8; px++) {
              const [r, g, b] = pal[pixels[srcRow + px]];
              data[dst] = r;
              data[dst + 1] = g;
              data[dst + 2] = b;
              data[dst + 3] = 255;
              dst += 4;
            }
          }
        }
      }
      const tileBase = playfieldScroll >> 3;
      const fineX = playfieldScroll & 7;
      const stripCount = fineX === 0 ? NAMETABLE_TILE_COLS : NAMETABLE_TILE_COLS + 1;
      for (let ty = splitRow; ty < NAMETABLE_TILE_ROWS; ty++) {
        for (let strip = 0; strip < stripCount; strip++) {
          const worldTileX = tileBase + strip & 63;
          const nt = worldTileX >> 5 & 1;
          const tx = worldTileX & 31;
          const pixels = decodeTile(this.getBgTile(nt, tx, ty));
          const pal = bgRgb[this.getPaletteIndex(nt, tx, ty)];
          const baseScreenX = strip * 8 - fineX;
          const pxStart = baseScreenX < 0 ? -baseScreenX : 0;
          const pxEnd = baseScreenX + 8 > PPU_SCREEN_WIDTH ? PPU_SCREEN_WIDTH - baseScreenX : 8;
          for (let py = 0; py < 8; py++) {
            const sy = ty * 8 + py;
            let dst = (sy * PPU_SCREEN_WIDTH + baseScreenX + pxStart) * 4;
            const srcRow = py * 8;
            for (let px = pxStart; px < pxEnd; px++) {
              const [r, g, b] = pal[pixels[srcRow + px]];
              data[dst] = r;
              data[dst + 1] = g;
              data[dst + 2] = b;
              data[dst + 3] = 255;
              dst += 4;
            }
          }
        }
      }
      ctx2.putImageData(this.imageData, 0, 0);
    }
  };

  // src/statusBarRenderer.ts
  var SPACE_TILE = 36;
  var DASH_TILE = 40;
  var TopStatusBarLineVram = new Uint8Array([
    32,
    67,
    5,
    22,
    10,
    27,
    18,
    24,
    // "MARIO"
    32,
    82,
    11,
    32,
    24,
    27,
    21,
    13,
    // "WORLD  TIME"
    36,
    36,
    29,
    18,
    22,
    14,
    32,
    104,
    5,
    0,
    36,
    36,
    46,
    41,
    // trailing '0', spaces, coin icon ($2e), cross ($29)
    35,
    192,
    127,
    170,
    // repeat $aa x63 across NT 0 attribute table (palette 2)
    35,
    194,
    1,
    234,
    // bottom-right quadrant of $23c2 -> palette 3 for coin icon at $206b
    0
  ]);
  function encodeDigits(value, count) {
    const s = Math.max(0, Math.floor(value)).toString().padStart(count, "0").slice(-count);
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push(s.charCodeAt(i) - 48);
    }
    return out;
  }
  function writeTopStatusBarToPpu(ppu2, values) {
    ppu2.writeBufferToScreen(TopStatusBarLineVram);
    updateStatusBarNumbersInPpu(ppu2, values);
  }
  function updateStatusBarNumbersInPpu(ppu2, values) {
    const scoreDiv10 = Math.floor(Math.max(0, values.score) / 10);
    const scoreDigits = encodeDigits(scoreDiv10, 6);
    if (scoreDigits[0] === 0) {
      scoreDigits[0] = SPACE_TILE;
    }
    const coinDigits = encodeDigits(values.coins, 2);
    const timeDigits = encodeDigits(values.time, 3);
    const vramBuf = new Uint8Array([
      32,
      98,
      6,
      ...scoreDigits,
      32,
      109,
      2,
      ...coinDigits,
      32,
      115,
      3,
      values.worldNumber + 1 & 15,
      DASH_TILE,
      values.levelNumber + 1 & 15,
      32,
      122,
      3,
      ...timeDigits,
      0
    ]);
    ppu2.writeBufferToScreen(vramBuf);
  }

  // src/screens.ts
  var SPACE_TILE2 = 36;
  var TITLE_SCREEN_CHR_OFFSET = 7872;
  var TITLE_SCREEN_CHR_END = 8186;
  var MushroomIconVram = new Uint8Array([34, 73, 131, 206, 36, 36, 0]);
  var OnePlayerTimeUpVram = new Uint8Array([
    34,
    12,
    7,
    29,
    18,
    22,
    14,
    36,
    30,
    25,
    // "TIME UP"
    0
  ]);
  var OnePlayerGameOverVram = new Uint8Array([
    34,
    11,
    9,
    16,
    10,
    22,
    14,
    36,
    24,
    31,
    14,
    27,
    // "GAME OVER"
    0
  ]);
  var HalfwayPageNybbles = [
    86,
    64,
    101,
    112,
    102,
    64,
    102,
    64,
    102,
    64,
    102,
    96,
    101,
    112,
    0,
    0
  ];
  function getHalfwayPage(worldNumber2, levelNumber2) {
    const idx = (worldNumber2 << 1) + ((levelNumber2 & 2) !== 0 ? 1 : 0);
    const packed = HalfwayPageNybbles[idx] ?? 0;
    return (levelNumber2 & 1) !== 0 ? packed & 15 : packed >> 4 & 15;
  }
  function encodeScoreDiv10(score2) {
    const div10 = Math.floor(Math.max(0, score2) / 10);
    const s = div10.toString().padStart(6, "0").slice(-6);
    const digits = Array.from(s, (ch) => ch.charCodeAt(0) - 48);
    if (digits[0] === 0) digits[0] = SPACE_TILE2;
    return digits;
  }
  function drawTitleScreenOverlayToPpu(ppu2, topScore2) {
    ppu2.writeBufferToScreen(new Uint8Array([32, 122, 67, SPACE_TILE2, 0]));
    ppu2.writeBufferToScreen(chrBytes.subarray(TITLE_SCREEN_CHR_OFFSET, TITLE_SCREEN_CHR_END));
    ppu2.writeBufferToScreen(MushroomIconVram);
    const topDigits = encodeScoreDiv10(topScore2);
    ppu2.writeBufferToScreen(new Uint8Array([34, 240, 6, ...topDigits, 0]));
  }
  function drawWorldLivesScreenToPpu(ppu2, worldNumber2, levelNumber2, score2, coins2, numberOfLives2) {
    ppu2.clearNametable(0, SPACE_TILE2);
    ppu2.clearNametable(1, SPACE_TILE2);
    ppu2.writeBufferToScreen(GroundPaletteData);
    ppu2.writeByte(16128, 15);
    ppu2.writeBufferToScreen(TopStatusBarLineVram);
    updateStatusBarNumbersInPpu(ppu2, {
      worldNumber: worldNumber2,
      levelNumber: levelNumber2,
      score: score2,
      coins: coins2,
      time: 0
    });
    ppu2.writeBufferToScreen(new Uint8Array([32, 122, 67, SPACE_TILE2, 0]));
    const dispLives = Math.max(1, numberOfLives2 + 1);
    const crownTile = dispLives >= 10 ? 159 : SPACE_TILE2;
    const lifeDigit = dispLives >= 10 ? (dispLives - 10) % 10 : dispLives;
    const vramBuf = new Uint8Array([
      33,
      205,
      7,
      SPACE_TILE2,
      SPACE_TILE2,
      41,
      SPACE_TILE2,
      crownTile,
      lifeDigit,
      SPACE_TILE2,
      33,
      75,
      9,
      32,
      24,
      27,
      21,
      13,
      SPACE_TILE2,
      worldNumber2 + 1 & 15,
      40,
      levelNumber2 + 1 & 15,
      35,
      220,
      1,
      186,
      0
    ]);
    ppu2.writeBufferToScreen(vramBuf);
  }
  function drawTimeUpScreenToPpu(ppu2, worldNumber2, levelNumber2, score2, coins2) {
    ppu2.clearNametable(0, SPACE_TILE2);
    ppu2.clearNametable(1, SPACE_TILE2);
    ppu2.writeBufferToScreen(GroundPaletteData);
    ppu2.writeByte(16128, 15);
    ppu2.writeBufferToScreen(TopStatusBarLineVram);
    updateStatusBarNumbersInPpu(ppu2, { worldNumber: worldNumber2, levelNumber: levelNumber2, score: score2, coins: coins2, time: 0 });
    ppu2.writeBufferToScreen(new Uint8Array([32, 122, 67, SPACE_TILE2, 0]));
    ppu2.writeBufferToScreen(OnePlayerTimeUpVram);
  }
  function drawGameOverScreenToPpu(ppu2, worldNumber2, levelNumber2, score2, coins2) {
    ppu2.clearNametable(0, SPACE_TILE2);
    ppu2.clearNametable(1, SPACE_TILE2);
    ppu2.writeBufferToScreen(GroundPaletteData);
    ppu2.writeByte(16128, 15);
    ppu2.writeBufferToScreen(TopStatusBarLineVram);
    updateStatusBarNumbersInPpu(ppu2, { worldNumber: worldNumber2, levelNumber: levelNumber2, score: score2, coins: coins2, time: 0 });
    ppu2.writeBufferToScreen(new Uint8Array([32, 122, 67, SPACE_TILE2, 0]));
    ppu2.writeBufferToScreen(OnePlayerGameOverVram);
  }
  var MarioThanksMessageVram = new Uint8Array([
    37,
    72,
    16,
    29,
    17,
    10,
    23,
    20,
    36,
    34,
    24,
    30,
    36,
    22,
    10,
    27,
    18,
    24,
    43,
    0
  ]);
  var MushroomRetainerSavedVram = new Uint8Array([
    37,
    197,
    22,
    11,
    30,
    29,
    36,
    24,
    30,
    27,
    36,
    25,
    27,
    18,
    23,
    12,
    14,
    28,
    28,
    36,
    18,
    28,
    36,
    18,
    23,
    38,
    5,
    15,
    10,
    23,
    24,
    29,
    17,
    14,
    27,
    36,
    12,
    10,
    28,
    29,
    21,
    14,
    43,
    0
  ]);
  function writeCastleVictoryMessagesToPpu(ppu2, ntSelect) {
    const highBase = (ntSelect & 1) !== 0 ? 36 : 32;
    const msg1 = MarioThanksMessageVram.slice();
    msg1[0] = highBase | msg1[0] & 3;
    const msg2 = MushroomRetainerSavedVram.slice();
    msg2[0] = highBase | msg2[0] & 3;
    msg2[25] = highBase | msg2[25] & 3;
    ppu2.writeBufferToScreen(msg1);
    ppu2.writeBufferToScreen(msg2);
  }
  var PrincessSaved1Vram = new Uint8Array([
    37,
    167,
    19,
    34,
    24,
    30,
    27,
    36,
    26,
    30,
    14,
    28,
    29,
    36,
    18,
    28,
    36,
    24,
    31,
    14,
    27,
    175,
    0
  ]);
  var PrincessSaved2Vram = new Uint8Array([
    37,
    227,
    27,
    32,
    14,
    36,
    25,
    27,
    14,
    28,
    14,
    23,
    29,
    36,
    34,
    24,
    30,
    36,
    10,
    36,
    23,
    14,
    32,
    36,
    26,
    30,
    14,
    28,
    29,
    175,
    0
  ]);
  function writePrincessVictoryMessagesToPpu(ppu2, ntSelect) {
    const highBase = (ntSelect & 1) !== 0 ? 36 : 32;
    const m1 = MarioThanksMessageVram.slice();
    m1[0] = highBase | m1[0] & 3;
    const p1 = PrincessSaved1Vram.slice();
    p1[0] = highBase | p1[0] & 3;
    const p2 = PrincessSaved2Vram.slice();
    p2[0] = highBase | p2[0] & 3;
    ppu2.writeBufferToScreen(m1);
    ppu2.writeBufferToScreen(p1);
    ppu2.writeBufferToScreen(p2);
  }
  function writeWarpZoneWelcomeToPpu(ppu2, ntSelect, pipeWorlds) {
    const ntHi = (ntSelect & 1) !== 0 ? 36 : 32;
    const attrHi = (ntSelect & 1) !== 0 ? 39 : 35;
    const buf = new Uint8Array([
      ntHi | 1,
      132,
      21,
      32,
      14,
      21,
      12,
      24,
      22,
      14,
      36,
      29,
      24,
      36,
      32,
      10,
      27,
      25,
      36,
      35,
      24,
      23,
      14,
      43,
      // "WELCOME TO WARP ZONE!"
      ntHi | 2,
      37,
      1,
      pipeWorlds[0] > 0 ? pipeWorlds[0] & 15 : SPACE_TILE2,
      ntHi | 2,
      45,
      1,
      pipeWorlds[1] > 0 ? pipeWorlds[1] & 15 : SPACE_TILE2,
      ntHi | 2,
      53,
      1,
      pipeWorlds[2] > 0 ? pipeWorlds[2] & 15 : SPACE_TILE2,
      attrHi,
      217,
      70,
      170,
      attrHi,
      225,
      69,
      170,
      0
    ]);
    ppu2.writeBufferToScreen(buf);
  }

  // src/scroll.ts
  var ColorRotatePalette = [39, 39, 39, 23, 7, 23];
  var Palette3Data = [
    [15, 7, 18, 15],
    // water
    [15, 7, 23, 15],
    // ground
    [15, 7, 23, 28],
    // underground
    [15, 7, 23, 0]
    // castle
  ];
  var ScrollState = class {
    constructor(startPage = 0) {
      this.screenLeftXPos = 0;
      this.screenLeftPageLoc = 0;
      this.screenRightXPos = 255;
      this.screenRightPageLoc = 0;
      this.horizontalScroll = 0;
      this.nameTableSelect = 0;
      this.scrollAmount = 0;
      this.scrollThirtyTwo = 0;
      this.scrollLock = false;
      this.colorRotateOffset = 0;
      this.reset(startPage);
    }
    reset(startPage = 0) {
      this.screenLeftXPos = 0;
      this.screenLeftPageLoc = startPage;
      this.horizontalScroll = 0;
      this.nameTableSelect = startPage & 1;
      this.scrollAmount = 0;
      this.scrollThirtyTwo = 0;
      this.scrollLock = false;
      this.colorRotateOffset = 0;
      this.updateScreenRightEdge();
    }
    /** GetScreenPosition: computes ScreenRight_X_Pos / ScreenRight_PageLoc = ScreenLeft + 255. */
    updateScreenRightEdge() {
      const rightWorldX = this.screenLeftPageLoc * 256 + this.screenLeftXPos + 255;
      this.screenRightPageLoc = rightWorldX >> 8 & 255;
      this.screenRightXPos = rightWorldX & 255;
    }
    /** World X coordinate of the left edge of the viewport in pixels. */
    get worldLeftX() {
      return this.screenLeftPageLoc * 256 + this.screenLeftXPos;
    }
    /**
     * ScrollHandler + ScrollScreen + ChkPOffscr (SMBDIS_ASM.txt 5506-5585).
     * Scrolls forward only, with the authentic 0x50..0x6f catch-up band and >=0x70 1:1 tracking,
     * and clamps the player between the left and right edges of the screen.
     */
    scrollHandler(player2, platformXScroll = 0) {
      const combinedDelta = player2.playerXScroll + platformXScroll << 24 >> 24;
      player2.playerXScroll = combinedDelta;
      let scrollAmt = 0;
      if (!this.scrollLock && player2.playerPosForScroll >= 80 && player2.sideCollisionTimer === 0 && combinedDelta > 0) {
        let y = combinedDelta;
        if (player2.playerPosForScroll < 112 && y >= 2) {
          y -= 1;
        }
        scrollAmt = y;
      }
      if (scrollAmt > 0) {
        this.scrollAmount = scrollAmt;
        this.scrollThirtyTwo += scrollAmt;
        const nextLeft = this.screenLeftXPos + scrollAmt;
        this.screenLeftXPos = nextLeft & 255;
        this.horizontalScroll = this.screenLeftXPos;
        if (nextLeft >= 256) {
          this.screenLeftPageLoc = this.screenLeftPageLoc + 1 & 255;
        }
        this.nameTableSelect = this.screenLeftPageLoc & 1;
        this.updateScreenRightEdge();
      } else {
        this.scrollAmount = 0;
      }
      const playerWorldX = player2.pageLoc * 256 + player2.x;
      const minWorldX = this.worldLeftX;
      const maxWorldX = minWorldX + 239;
      if (playerWorldX < minWorldX) {
        player2.x = this.screenLeftXPos;
        player2.pageLoc = this.screenLeftPageLoc;
        if (player2.leftRightButtons !== Right_Dir) {
          player2.xSpeed = 0;
        }
      } else if (playerWorldX > maxWorldX) {
        player2.x = maxWorldX & 255;
        player2.pageLoc = maxWorldX >> 8 & 255;
        if (player2.leftRightButtons !== Left_Dir) {
          player2.xSpeed = 0;
        }
      }
    }
    /**
     * UpdScrollVar (SMBDIS_ASM.txt 5488-5501).
     * Called once per frame after NMI has flushed any pending VRAM_Buffer2 writes.
     * Advances AreaParserTaskHandler one task per frame whenever ScrollThirtyTwo >= 32
     * or a column-set cycle is already in progress.
     */
    updateAreaParserStreaming(parser) {
      if (parser.scrollLock) {
        this.scrollLock = true;
      }
      if (parser.vramBufferAddrCtrl === 6) {
        return;
      }
      if (parser.areaParserTaskNum !== 0) {
        parser.areaParserTaskHandler();
        return;
      }
      if (this.scrollThirtyTwo >= 32) {
        this.scrollThirtyTwo -= 32;
        parser.state.vramBuffer2Offset = 0;
        parser.state.vramBuffer2[0] = 0;
        parser.areaParserTaskHandler();
      }
    }
    /**
     * ColorRotation (SMBDIS_ASM.txt 2010-2045).
     * Every 8th frame, cycles BG palette 3 color 1 ($3F0D) through ColorRotatePalette
     * so ? blocks and the HUD coin icon shimmer identically to the NES hardware.
     */
    updateColorRotation(frameCounter2, areaType, ppu2) {
      if ((frameCounter2 & 7) !== 0) return;
      const p3 = Palette3Data[areaType & 3];
      const color1 = ColorRotatePalette[this.colorRotateOffset];
      const vramBuf = new Uint8Array([
        63,
        12,
        4,
        ppu2.readByte(16128),
        color1,
        p3[2],
        p3[3],
        0
      ]);
      ppu2.writeBufferToScreen(vramBuf);
      this.colorRotateOffset = (this.colorRotateOffset + 1) % ColorRotatePalette.length;
    }
  };

  // src/constants/musicData.ts
  var MusicRomData = new Uint8Array([
    132,
    44,
    44,
    44,
    130,
    4,
    44,
    4,
    133,
    44,
    132,
    44,
    44,
    42,
    42,
    42,
    130,
    4,
    42,
    4,
    133,
    42,
    132,
    42,
    42,
    0,
    31,
    31,
    31,
    152,
    31,
    31,
    152,
    158,
    152,
    31,
    29,
    29,
    29,
    148,
    29,
    29,
    148,
    156,
    148,
    29,
    134,
    24,
    133,
    38,
    48,
    132,
    4,
    38,
    48,
    134,
    20,
    133,
    34,
    44,
    132,
    4,
    34,
    44,
    33,
    208,
    196,
    208,
    49,
    208,
    196,
    208,
    0,
    133,
    44,
    34,
    28,
    132,
    38,
    42,
    130,
    40,
    38,
    4,
    135,
    34,
    52,
    58,
    130,
    64,
    4,
    54,
    132,
    58,
    52,
    130,
    44,
    48,
    133,
    42,
    0,
    93,
    85,
    77,
    21,
    25,
    150,
    21,
    213,
    227,
    235,
    45,
    166,
    43,
    39,
    156,
    158,
    89,
    133,
    34,
    28,
    20,
    132,
    30,
    34,
    130,
    32,
    30,
    4,
    135,
    28,
    44,
    52,
    130,
    54,
    4,
    48,
    52,
    4,
    44,
    4,
    38,
    42,
    133,
    34,
    132,
    4,
    130,
    58,
    56,
    54,
    50,
    4,
    52,
    4,
    36,
    38,
    44,
    4,
    38,
    44,
    48,
    0,
    5,
    180,
    178,
    176,
    43,
    172,
    132,
    156,
    158,
    162,
    132,
    148,
    156,
    158,
    133,
    20,
    34,
    132,
    44,
    133,
    30,
    130,
    44,
    132,
    44,
    30,
    132,
    4,
    130,
    58,
    56,
    54,
    50,
    4,
    52,
    4,
    100,
    4,
    100,
    134,
    100,
    0,
    5,
    180,
    178,
    176,
    43,
    172,
    132,
    55,
    182,
    182,
    69,
    133,
    20,
    28,
    130,
    34,
    132,
    44,
    78,
    130,
    78,
    132,
    78,
    34,
    132,
    4,
    133,
    50,
    133,
    48,
    134,
    44,
    4,
    0,
    5,
    164,
    5,
    158,
    5,
    157,
    133,
    132,
    20,
    133,
    36,
    40,
    44,
    130,
    34,
    132,
    34,
    20,
    33,
    208,
    196,
    208,
    49,
    208,
    196,
    208,
    0,
    130,
    44,
    132,
    44,
    44,
    130,
    44,
    48,
    4,
    52,
    44,
    4,
    38,
    134,
    34,
    0,
    164,
    37,
    37,
    164,
    41,
    162,
    29,
    156,
    149,
    130,
    44,
    44,
    4,
    44,
    4,
    44,
    48,
    133,
    52,
    4,
    4,
    0,
    164,
    37,
    37,
    164,
    168,
    99,
    4,
    133,
    14,
    26,
    132,
    36,
    133,
    34,
    20,
    132,
    12,
    130,
    52,
    132,
    52,
    52,
    130,
    44,
    132,
    52,
    134,
    58,
    4,
    0,
    160,
    33,
    33,
    160,
    33,
    43,
    5,
    163,
    130,
    24,
    132,
    24,
    24,
    130,
    24,
    24,
    4,
    134,
    58,
    34,
    49,
    144,
    49,
    144,
    49,
    113,
    49,
    144,
    144,
    144,
    0,
    130,
    52,
    132,
    44,
    133,
    34,
    132,
    36,
    130,
    38,
    54,
    4,
    54,
    134,
    38,
    0,
    172,
    39,
    93,
    29,
    158,
    45,
    172,
    159,
    133,
    20,
    130,
    32,
    132,
    34,
    44,
    30,
    30,
    130,
    44,
    44,
    30,
    4,
    135,
    42,
    64,
    64,
    64,
    58,
    54,
    130,
    52,
    44,
    4,
    38,
    134,
    34,
    0,
    227,
    247,
    247,
    247,
    245,
    241,
    172,
    39,
    158,
    157,
    133,
    24,
    130,
    30,
    132,
    34,
    42,
    34,
    34,
    130,
    44,
    44,
    34,
    4,
    134,
    4,
    130,
    42,
    54,
    4,
    54,
    135,
    54,
    52,
    48,
    134,
    44,
    4,
    0,
    0,
    104,
    106,
    108,
    69,
    162,
    49,
    176,
    241,
    237,
    235,
    162,
    29,
    156,
    149,
    134,
    4,
    133,
    34,
    130,
    34,
    135,
    34,
    38,
    42,
    132,
    44,
    34,
    134,
    20,
    81,
    144,
    49,
    17,
    0,
    128,
    34,
    40,
    34,
    38,
    34,
    36,
    34,
    38,
    34,
    40,
    34,
    42,
    34,
    40,
    34,
    38,
    34,
    40,
    34,
    38,
    34,
    36,
    34,
    38,
    34,
    40,
    34,
    42,
    34,
    40,
    34,
    38,
    32,
    38,
    32,
    36,
    32,
    38,
    32,
    40,
    32,
    38,
    32,
    40,
    32,
    38,
    32,
    36,
    32,
    38,
    32,
    36,
    32,
    38,
    32,
    40,
    32,
    38,
    32,
    40,
    32,
    38,
    32,
    36,
    40,
    48,
    40,
    50,
    40,
    48,
    40,
    46,
    40,
    48,
    40,
    46,
    40,
    44,
    40,
    46,
    40,
    48,
    40,
    50,
    40,
    48,
    40,
    46,
    40,
    48,
    40,
    46,
    40,
    44,
    40,
    46,
    0,
    4,
    112,
    110,
    108,
    110,
    112,
    114,
    112,
    110,
    112,
    110,
    108,
    110,
    112,
    114,
    112,
    110,
    110,
    108,
    110,
    112,
    110,
    112,
    110,
    108,
    110,
    108,
    110,
    112,
    110,
    112,
    110,
    108,
    118,
    120,
    118,
    116,
    118,
    116,
    114,
    116,
    118,
    120,
    118,
    116,
    118,
    116,
    114,
    116,
    132,
    26,
    131,
    24,
    32,
    132,
    30,
    131,
    28,
    40,
    38,
    28,
    26,
    28,
    130,
    44,
    4,
    4,
    34,
    4,
    4,
    132,
    28,
    135,
    38,
    42,
    38,
    132,
    36,
    40,
    36,
    128,
    34,
    0,
    156,
    5,
    148,
    5,
    13,
    159,
    30,
    156,
    152,
    157,
    130,
    34,
    4,
    4,
    28,
    4,
    4,
    132,
    20,
    134,
    30,
    128,
    22,
    128,
    20,
    129,
    28,
    48,
    4,
    48,
    48,
    4,
    30,
    50,
    4,
    50,
    50,
    4,
    32,
    52,
    4,
    52,
    52,
    4,
    54,
    4,
    132,
    54,
    0,
    70,
    164,
    100,
    164,
    72,
    166,
    102,
    166,
    74,
    168,
    104,
    168,
    106,
    68,
    43,
    129,
    42,
    66,
    4,
    66,
    66,
    4,
    44,
    100,
    4,
    100,
    100,
    4,
    46,
    70,
    4,
    70,
    70,
    4,
    34,
    4,
    132,
    34,
    135,
    4,
    6,
    12,
    20,
    28,
    34,
    134,
    44,
    34,
    135,
    4,
    96,
    14,
    20,
    26,
    36,
    134,
    44,
    36,
    135,
    4,
    8,
    16,
    24,
    30,
    40,
    134,
    48,
    48,
    128,
    100,
    0,
    205,
    213,
    221,
    227,
    237,
    245,
    187,
    181,
    207,
    213,
    219,
    229,
    237,
    243,
    189,
    179,
    209,
    217,
    223,
    233,
    241,
    247,
    191,
    255,
    255,
    255,
    52,
    0,
    134,
    4,
    135,
    20,
    28,
    34,
    134,
    52,
    132,
    44,
    4,
    4,
    4,
    135,
    20,
    26,
    36,
    134,
    50,
    132,
    44,
    4,
    134,
    4,
    135,
    24,
    30,
    40,
    134,
    54,
    135,
    48,
    48,
    48,
    128,
    44,
    130,
    20,
    44,
    98,
    38,
    16,
    40,
    128,
    4,
    130,
    20,
    44,
    98,
    38,
    16,
    40,
    128,
    4,
    130,
    8,
    30,
    94,
    24,
    96,
    26,
    128,
    4,
    130,
    8,
    30,
    94,
    24,
    96,
    26,
    134,
    4,
    131,
    26,
    24,
    22,
    132,
    20,
    26,
    24,
    14,
    12,
    22,
    131,
    20,
    32,
    30,
    28,
    40,
    38,
    135,
    36,
    26,
    18,
    16,
    98,
    14,
    128,
    4,
    4,
    0,
    130,
    24,
    28,
    32,
    34,
    38,
    40,
    129,
    42,
    42,
    42,
    4,
    42,
    4,
    131,
    42,
    130,
    34,
    134,
    52,
    50,
    52,
    129,
    4,
    34,
    38,
    42,
    44,
    48,
    134,
    52,
    131,
    50,
    130,
    54,
    132,
    52,
    133,
    4,
    129,
    34,
    134,
    48,
    46,
    48,
    129,
    4,
    34,
    38,
    42,
    44,
    46,
    134,
    48,
    131,
    34,
    130,
    54,
    132,
    52,
    133,
    4,
    129,
    34,
    134,
    58,
    58,
    58,
    130,
    58,
    129,
    64,
    130,
    4,
    129,
    58,
    134,
    54,
    54,
    54,
    130,
    54,
    129,
    58,
    130,
    4,
    129,
    54,
    134,
    52,
    130,
    38,
    42,
    54,
    129,
    52,
    52,
    133,
    52,
    129,
    42,
    134,
    44,
    0,
    132,
    144,
    176,
    132,
    80,
    80,
    176,
    0,
    152,
    150,
    148,
    146,
    148,
    150,
    88,
    88,
    88,
    68,
    92,
    68,
    159,
    163,
    161,
    163,
    133,
    163,
    224,
    166,
    35,
    196,
    159,
    157,
    159,
    133,
    159,
    210,
    166,
    35,
    196,
    181,
    177,
    175,
    133,
    177,
    175,
    173,
    133,
    149,
    158,
    162,
    170,
    106,
    106,
    107,
    94,
    157,
    132,
    4,
    4,
    130,
    34,
    134,
    34,
    130,
    20,
    34,
    44,
    18,
    34,
    42,
    20,
    34,
    44,
    28,
    34,
    44,
    20,
    34,
    44,
    18,
    34,
    42,
    20,
    34,
    44,
    28,
    34,
    44,
    24,
    34,
    42,
    22,
    32,
    40,
    24,
    34,
    42,
    18,
    34,
    42,
    24,
    34,
    42,
    18,
    34,
    42,
    20,
    34,
    44,
    12,
    34,
    44,
    20,
    34,
    52,
    18,
    34,
    48,
    16,
    34,
    46,
    22,
    34,
    52,
    24,
    38,
    54,
    22,
    38,
    54,
    20,
    38,
    54,
    18,
    34,
    54,
    92,
    34,
    52,
    12,
    34,
    34,
    129,
    30,
    30,
    133,
    30,
    129,
    18,
    134,
    20,
    129,
    44,
    34,
    28,
    44,
    34,
    28,
    133,
    44,
    4,
    129,
    46,
    36,
    30,
    46,
    36,
    30,
    133,
    46,
    4,
    129,
    50,
    40,
    34,
    50,
    40,
    34,
    133,
    50,
    135,
    54,
    54,
    54,
    132,
    58,
    0,
    92,
    84,
    76,
    92,
    84,
    76,
    92,
    28,
    28,
    92,
    92,
    92,
    92,
    94,
    86,
    78,
    94,
    86,
    78,
    94,
    30,
    30,
    94,
    94,
    94,
    94,
    98,
    90,
    80,
    98,
    90,
    80,
    98,
    34,
    34,
    98,
    231,
    231,
    231,
    43,
    134,
    20,
    129,
    20,
    128,
    20,
    20,
    129,
    20,
    20,
    20,
    20,
    134,
    22,
    129,
    22,
    128,
    22,
    22,
    129,
    22,
    22,
    22,
    22,
    129,
    40,
    34,
    26,
    40,
    34,
    26,
    40,
    128,
    40,
    40,
    129,
    40,
    135,
    44,
    44,
    44,
    132,
    48,
    131,
    4,
    132,
    12,
    131,
    98,
    16,
    132,
    18,
    131,
    28,
    34,
    30,
    34,
    38,
    24,
    30,
    4,
    28,
    0,
    227,
    225,
    227,
    29,
    222,
    224,
    35,
    236,
    117,
    116,
    240,
    244,
    246,
    234,
    49,
    45,
    131,
    18,
    20,
    4,
    24,
    26,
    28,
    20,
    38,
    34,
    30,
    28,
    24,
    30,
    34,
    12,
    20,
    255,
    255,
    255
  ]);
  var FreqRegLookupTbl = new Uint8Array([
    0,
    136,
    0,
    47,
    0,
    0,
    2,
    166,
    2,
    128,
    2,
    92,
    2,
    58,
    2,
    26,
    1,
    223,
    1,
    196,
    1,
    171,
    1,
    147,
    1,
    124,
    1,
    103,
    1,
    83,
    1,
    64,
    1,
    46,
    1,
    29,
    1,
    13,
    0,
    254,
    0,
    239,
    0,
    226,
    0,
    213,
    0,
    201,
    0,
    190,
    0,
    179,
    0,
    169,
    0,
    160,
    0,
    151,
    0,
    142,
    0,
    134,
    0,
    119,
    0,
    126,
    0,
    113,
    0,
    84,
    0,
    100,
    0,
    95,
    0,
    89,
    0,
    80,
    0,
    71,
    0,
    67,
    0,
    59,
    0,
    53,
    0,
    42,
    0,
    35,
    4,
    117,
    3,
    87,
    2,
    249,
    2,
    207,
    1,
    252,
    0,
    106
  ]);
  var MusicLengthLookupTbl = new Uint8Array([
    5,
    10,
    20,
    40,
    80,
    30,
    60,
    2,
    4,
    8,
    16,
    32,
    64,
    24,
    48,
    12,
    3,
    6,
    12,
    24,
    48,
    18,
    36,
    8,
    54,
    3,
    9,
    6,
    18,
    27,
    36,
    12,
    36,
    2,
    6,
    4,
    12,
    18,
    24,
    8,
    18,
    1,
    3,
    2,
    6,
    9,
    12,
    4
  ]);
  var MusicTrackOffsets = {
    "Star_CloudMData": 0,
    "GroundM_P1Data": 73,
    "SilenceData": 100,
    "GroundM_P2AData": 145,
    "GroundM_P2BData": 189,
    "GroundM_P2CData": 229,
    "GroundM_P3AData": 266,
    "GroundM_P3BData": 291,
    "GroundMLdInData": 321,
    "GroundM_P4AData": 365,
    "GroundM_P4BData": 403,
    "DeathMusData": 442,
    "GroundM_P4CData": 444,
    "CastleMusData": 492,
    "GameOverMusData": 653,
    "TimeRunOutMusData": 698,
    "WinLevelMusData": 760,
    "UndergroundMusData": 857,
    "WaterMusData": 922,
    "EndOfCastleMusData": 1177,
    "VictoryMusData": 1296
  };

  // src/soundEngine.ts
  var NES_CPU_HZ = 1789773;
  var H = {
    leadIn: { lenTblOfs: 24, base: MusicTrackOffsets.GroundMLdInData, triOfs: 21, sq1Ofs: 13, noiseOfs: 33 },
    p1: { lenTblOfs: 24, base: MusicTrackOffsets.GroundM_P1Data, triOfs: 45, sq1Ofs: 28, noiseOfs: 184 },
    p2a: { lenTblOfs: 24, base: MusicTrackOffsets.GroundM_P2AData, triOfs: 32, sq1Ofs: 18, noiseOfs: 112 },
    p2b: { lenTblOfs: 24, base: MusicTrackOffsets.GroundM_P2BData, triOfs: 27, sq1Ofs: 16, noiseOfs: 68 },
    p2c: { lenTblOfs: 24, base: MusicTrackOffsets.GroundM_P2CData, triOfs: 17, sq1Ofs: 10, noiseOfs: 28 },
    p3a: { lenTblOfs: 24, base: MusicTrackOffsets.GroundM_P3AData, triOfs: 45, sq1Ofs: 16, noiseOfs: 88 },
    p3b: { lenTblOfs: 24, base: MusicTrackOffsets.GroundM_P3BData, triOfs: 20, sq1Ofs: 13, noiseOfs: 63 },
    p4a: { lenTblOfs: 24, base: MusicTrackOffsets.GroundM_P4AData, triOfs: 24, sq1Ofs: 16, noiseOfs: 122 },
    p4b: { lenTblOfs: 24, base: MusicTrackOffsets.GroundM_P4BData, triOfs: 25, sq1Ofs: 15, noiseOfs: 84 },
    p4c: { lenTblOfs: 24, base: MusicTrackOffsets.GroundM_P4CData, triOfs: 30, sq1Ofs: 18, noiseOfs: 43 },
    underground: { lenTblOfs: 24, base: MusicTrackOffsets.UndergroundMusData, triOfs: 0, sq1Ofs: 0, noiseOfs: 0 },
    castle: { lenTblOfs: 0, base: MusicTrackOffsets.CastleMusData, triOfs: 147, sq1Ofs: 98, noiseOfs: 0 },
    water: { lenTblOfs: 8, base: MusicTrackOffsets.WaterMusData, triOfs: 160, sq1Ofs: 112, noiseOfs: 104 },
    star: { lenTblOfs: 32, base: MusicTrackOffsets.Star_CloudMData, triOfs: 46, sq1Ofs: 26, noiseOfs: 64 },
    death: { lenTblOfs: 24, base: MusicTrackOffsets.DeathMusData, triOfs: 30, sq1Ofs: 15, noiseOfs: 45 },
    gameOver: { lenTblOfs: 24, base: MusicTrackOffsets.GameOverMusData, triOfs: 30, sq1Ofs: 20, noiseOfs: 0 },
    winLevel: { lenTblOfs: 32, base: MusicTrackOffsets.WinLevelMusData, triOfs: 61, sq1Ofs: 33, noiseOfs: 0 },
    winCastle: { lenTblOfs: 8, base: MusicTrackOffsets.EndOfCastleMusData, triOfs: 76, sq1Ofs: 36, noiseOfs: 0 },
    victory: { lenTblOfs: 16, base: MusicTrackOffsets.VictoryMusData, triOfs: 36, sq1Ofs: 20, noiseOfs: 0 }
  };
  var GROUND_SEQUENCE = [
    H.leadIn,
    H.p1,
    H.p1,
    H.p2a,
    H.p2b,
    H.p2a,
    H.p2c,
    H.p2a,
    H.p2b,
    H.p2a,
    H.p2c,
    H.p3a,
    H.p3b,
    H.p3a,
    H.leadIn,
    H.p1,
    H.p1,
    H.p4a,
    H.p4b,
    H.p4a,
    H.p4c,
    H.p4a,
    H.p4b,
    H.p4a,
    H.p4c,
    H.p3a,
    H.p3b,
    H.p3a,
    H.leadIn,
    H.p4a,
    H.p4b,
    H.p4a,
    H.p4c
  ];
  function lookupFreqHz(noteByte, isTriangle) {
    const idx = noteByte & 254;
    if (idx === 0 || idx === 4 || idx + 1 >= FreqRegLookupTbl.length) return 0;
    const period = (FreqRegLookupTbl[idx] & 7) << 8 | FreqRegLookupTbl[idx + 1];
    if (period <= 0) return 0;
    return NES_CPU_HZ / ((isTriangle ? 32 : 16) * (period + 1));
  }
  var SoundEngine = class {
    constructor() {
      this.square1SoundQueue = 0;
      this.square2SoundQueue = 0;
      this.noiseSoundQueue = 0;
      this.areaMusicQueue = 0;
      this.eventMusicQueue = 0;
      this.areaMusicBuffer = 0;
      this.eventMusicBuffer = 0;
      this.groundSeqIdx = 0;
      this.curHeader = null;
      this.sq2Ofs = 0;
      this.sq1Ofs = 0;
      this.triOfs = 0;
      this.noiseOfs = 0;
      this.sq2Len = 1;
      this.sq1Len = 1;
      this.triLen = 1;
      this.noiseLen = 1;
      this.sq2CurDur = 1;
      this.triCurDur = 1;
      this.muted = false;
      this.ctx = null;
      this.noiseBuffer = null;
      this.sq2Osc = null;
      this.sq2Gain = null;
      this.sq1Osc = null;
      this.sq1Gain = null;
      this.triOsc = null;
      this.triGain = null;
      this.unlocked = false;
      if (typeof window !== "undefined") {
        const unlock = () => {
          this.unlocked = true;
          this.ensureContext();
        };
        window.addEventListener("keydown", unlock, { once: true });
        window.addEventListener("pointerdown", unlock, { once: true });
      }
    }
    /** Silences all continuous BGM voices (e.g. during Pause). */
    setPaused(paused) {
      this.muted = paused;
      if (paused) this.silenceVoices();
    }
    ensureContext() {
      if (!this.unlocked || typeof window === "undefined") return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        try {
          this.ctx = new AudioCtx();
        } catch {
          return null;
        }
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
      if (!this.sq2Osc) {
        this.initMusicVoices(this.ctx);
      }
      return this.ctx;
    }
    initMusicVoices(ctx2) {
      const mk = (type) => {
        const osc = ctx2.createOscillator();
        const gain = ctx2.createGain();
        osc.type = type;
        gain.gain.value = 0;
        osc.connect(gain);
        gain.connect(ctx2.destination);
        osc.start();
        return [osc, gain];
      };
      [this.sq2Osc, this.sq2Gain] = mk("square");
      [this.sq1Osc, this.sq1Gain] = mk("square");
      [this.triOsc, this.triGain] = mk("triangle");
    }
    silenceVoices() {
      const t = this.ctx?.currentTime ?? 0;
      if (this.sq2Gain) this.sq2Gain.gain.setValueAtTime(0, t);
      if (this.sq1Gain) this.sq1Gain.gain.setValueAtTime(0, t);
      if (this.triGain) this.triGain.gain.setValueAtTime(0, t);
    }
    loadMusicHeader(hdr) {
      this.curHeader = hdr;
      this.sq2Ofs = 0;
      this.sq1Ofs = hdr.sq1Ofs;
      this.triOfs = hdr.triOfs;
      this.noiseOfs = hdr.noiseOfs;
      this.sq2Len = 1;
      this.sq1Len = 1;
      this.triLen = 1;
      this.noiseLen = 1;
      this.sq2CurDur = 1;
      this.triCurDur = 1;
    }
    startAreaMusic(mask) {
      this.eventMusicBuffer = 0;
      if (mask === Silence) {
        this.areaMusicBuffer = 0;
        this.curHeader = null;
        this.silenceVoices();
        return;
      }
      this.areaMusicBuffer = mask;
      if (mask & GroundMusic) {
        this.groundSeqIdx = 0;
        this.loadMusicHeader(GROUND_SEQUENCE[0]);
      } else if (mask & UndergroundMusic) {
        this.loadMusicHeader(H.underground);
      } else if (mask & CastleMusic) {
        this.loadMusicHeader(H.castle);
      } else if (mask & StarPowerMusic) {
        this.loadMusicHeader(H.star);
      } else if (mask & WaterMusic) {
        this.loadMusicHeader(H.water);
      }
    }
    startEventMusic(mask) {
      this.areaMusicBuffer = 0;
      if (mask === Silence) {
        this.eventMusicBuffer = 0;
        this.curHeader = null;
        this.silenceVoices();
        return;
      }
      this.eventMusicBuffer = mask;
      if (mask & DeathMusic) {
        this.loadMusicHeader(H.death);
      } else if (mask & GameOverMusic) {
        this.loadMusicHeader(H.gameOver);
      } else if (mask & EndOfLevelMusic) {
        this.loadMusicHeader(H.winLevel);
      } else if (mask & EndOfCastleMusic) {
        this.loadMusicHeader(H.winCastle);
      } else if (mask & VictoryMusic) {
        this.loadMusicHeader(H.victory);
      }
    }
    /** Consumes queued SFX & music bitmasks and advances the ROM sequencer by 1 NES frame (60 Hz). */
    step() {
      const sq1 = this.square1SoundQueue;
      const sq2 = this.square2SoundQueue;
      const nz = this.noiseSoundQueue;
      const ev = this.eventMusicQueue;
      const ar = this.areaMusicQueue;
      this.square1SoundQueue = 0;
      this.square2SoundQueue = 0;
      this.noiseSoundQueue = 0;
      this.eventMusicQueue = 0;
      this.areaMusicQueue = 0;
      if (ev !== 0) {
        this.startEventMusic(ev);
      } else if (ar !== 0) {
        this.startAreaMusic(ar);
      }
      if (!this.muted && this.curHeader) {
        this.stepMusicSequencer();
      }
      if ((sq1 | sq2 | nz) === 0) return;
      const ctx2 = this.ensureContext();
      if (!ctx2) return;
      this.triggerSfx(ctx2, sq1, sq2, nz);
    }
    /** Faithful frame step of MusicHandler (SMBDIS_ASM.txt 16090-16350). */
    stepMusicSequencer() {
      const hdr = this.curHeader;
      if (!hdr) return;
      const ctx2 = this.ensureContext();
      const now = ctx2?.currentTime ?? 0;
      this.sq2Len--;
      if (this.sq2Len <= 0) {
        let b = MusicRomData[hdr.base + this.sq2Ofs++] ?? 0;
        if (b === 0) {
          if (this.eventMusicBuffer !== 0) {
            this.eventMusicBuffer = 0;
            this.curHeader = null;
            this.silenceVoices();
            return;
          }
          if (this.areaMusicBuffer & GroundMusic) {
            this.groundSeqIdx++;
            if (this.groundSeqIdx >= GROUND_SEQUENCE.length) this.groundSeqIdx = 1;
            this.loadMusicHeader(GROUND_SEQUENCE[this.groundSeqIdx]);
          } else {
            this.loadMusicHeader(hdr);
          }
          return;
        }
        if ((b & 128) !== 0) {
          this.sq2CurDur = MusicLengthLookupTbl[hdr.lenTblOfs + (b & 7)] ?? 8;
          b = MusicRomData[hdr.base + this.sq2Ofs++] ?? 0;
          if (b === 0) {
            this.sq2Len = 1;
            return;
          }
        }
        this.sq2Len = this.sq2CurDur;
        const freq = lookupFreqHz(b, false);
        if (ctx2 && this.sq2Osc && this.sq2Gain) {
          if (freq > 0) {
            this.sq2Osc.frequency.setValueAtTime(freq, now);
            this.sq2Gain.gain.setValueAtTime(0.065, now);
            this.sq2Gain.gain.exponentialRampToValueAtTime(
              0.012,
              now + Math.max(0.04, this.sq2Len / 60 * 0.9)
            );
          } else {
            this.sq2Gain.gain.setValueAtTime(0, now);
          }
        }
      }
      if (hdr.sq1Ofs > 0) {
        this.sq1Len--;
        if (this.sq1Len <= 0) {
          let b = MusicRomData[hdr.base + this.sq1Ofs++] ?? 0;
          if (b === 0) {
            b = MusicRomData[hdr.base + this.sq1Ofs++] ?? 0;
          }
          const lenIdx = (b & 1) << 2 | b >> 6 & 3;
          this.sq1Len = MusicLengthLookupTbl[hdr.lenTblOfs + lenIdx] ?? 8;
          const freq = lookupFreqHz(b & 62, false);
          if (ctx2 && this.sq1Osc && this.sq1Gain) {
            if (freq > 0) {
              this.sq1Osc.frequency.setValueAtTime(freq, now);
              this.sq1Gain.gain.setValueAtTime(0.045, now);
              this.sq1Gain.gain.exponentialRampToValueAtTime(
                8e-3,
                now + Math.max(0.04, this.sq1Len / 60 * 0.85)
              );
            } else {
              this.sq1Gain.gain.setValueAtTime(0, now);
            }
          }
        }
      } else if (this.sq1Gain) {
        this.sq1Gain.gain.setValueAtTime(0, now);
      }
      this.triLen--;
      if (this.triLen <= 0) {
        let b = MusicRomData[hdr.base + this.triOfs++] ?? 0;
        if ((b & 128) !== 0) {
          this.triCurDur = MusicLengthLookupTbl[hdr.lenTblOfs + (b & 7)] ?? 8;
          b = MusicRomData[hdr.base + this.triOfs++] ?? 0;
        }
        this.triLen = this.triCurDur;
        const freq = b === 0 ? 0 : lookupFreqHz(b, true);
        if (ctx2 && this.triOsc && this.triGain) {
          if (freq > 0) {
            this.triOsc.frequency.setValueAtTime(freq, now);
            this.triGain.gain.setValueAtTime(0.09, now);
          } else {
            this.triGain.gain.setValueAtTime(0, now);
          }
        }
      }
      if (hdr.noiseOfs > 0) {
        this.noiseLen--;
        if (this.noiseLen <= 0) {
          let b = MusicRomData[hdr.base + this.noiseOfs++] ?? 0;
          if (b === 0) {
            this.noiseOfs = hdr.noiseOfs;
            b = MusicRomData[hdr.base + this.noiseOfs++] ?? 0;
          }
          const lenIdx = (b & 1) << 2 | b >> 6 & 3;
          this.noiseLen = MusicLengthLookupTbl[hdr.lenTblOfs + lenIdx] ?? 8;
          const beat = b >> 4 & 3;
          if (ctx2 && beat > 0) {
            const dur = beat === 1 ? 0.025 : beat === 2 ? 0.05 : 0.075;
            this.playNoiseBurst(ctx2, now, dur, beat === 1 ? 0.025 : 0.04);
          }
        }
      }
    }
    triggerSfx(ctx2, sq1, sq2, nz) {
      const now = ctx2.currentTime;
      if (sq1 & Sfx_SmallJump) {
        this.sweepSquare(ctx2, now, 330, 660, 0.16, 0.12);
      } else if (sq1 & Sfx_BigJump) {
        this.sweepSquare(ctx2, now, 220, 480, 0.19, 0.12);
      } else if (sq1 & Sfx_Fireball) {
        this.sweepSquare(ctx2, now, 900, 320, 0.07, 0.1);
      } else if (sq1 & Sfx_EnemyStomp) {
        this.sweepSquare(ctx2, now, 280, 560, 0.09, 0.12);
      } else if (sq1 & Sfx_EnemySmack) {
        this.sweepSquare(ctx2, now, 440, 140, 0.11, 0.12);
      } else if (sq1 & Sfx_Bump) {
        this.sweepSquare(ctx2, now, 180, 90, 0.07, 0.12);
      } else if (sq1 & Sfx_PipeDown_Injury) {
        this.playNotes(ctx2, now, [
          [330, 0.05],
          [247, 0.05],
          [196, 0.05],
          [330, 0.05],
          [247, 0.05],
          [196, 0.05]
        ], 0.11);
      } else if (sq1 & Sfx_Flagpole) {
        this.sweepSquare(ctx2, now, 784, 392, 0.45, 0.1);
      }
      if (sq2 & Sfx_CoinGrab) {
        this.playNotes(ctx2, now, [[988, 0.07], [1319, 0.24]], 0.12);
      } else if (sq2 & Sfx_PowerUpGrab) {
        this.playNotes(ctx2, now, [
          [523, 0.05],
          [659, 0.05],
          [784, 0.05],
          [1047, 0.05],
          [784, 0.05],
          [1047, 0.05],
          [1319, 0.12]
        ], 0.11);
      } else if (sq2 & Sfx_GrowPowerUp) {
        this.playNotes(ctx2, now, [
          [330, 0.05],
          [392, 0.05],
          [494, 0.05],
          [587, 0.05],
          [659, 0.08]
        ], 0.1);
      } else if (sq2 & Sfx_GrowVine) {
        this.playNotes(ctx2, now, [
          [262, 0.05],
          [330, 0.05],
          [392, 0.05],
          [523, 0.05],
          [659, 0.05],
          [784, 0.08]
        ], 0.1);
      } else if (sq2 & Sfx_ExtraLife) {
        this.playNotes(ctx2, now, [
          [659, 0.08],
          [784, 0.08],
          [1319, 0.08],
          [1047, 0.08],
          [1175, 0.08],
          [1568, 0.16]
        ], 0.11);
      } else if (sq2 & Sfx_TimerTick) {
        this.playNotes(ctx2, now, [[1047, 0.025]], 0.07);
      }
      if (nz & Sfx_BrickShatter) {
        this.playNoiseBurst(ctx2, now, 0.14, 0.14);
      }
    }
    sweepSquare(ctx2, startTime, f0, f1, dur, volume) {
      const osc = ctx2.createOscillator();
      const gain = ctx2.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(f0, startTime);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), startTime + dur);
      gain.gain.setValueAtTime(volume, startTime);
      gain.gain.exponentialRampToValueAtTime(1e-3, startTime + dur);
      osc.connect(gain);
      gain.connect(ctx2.destination);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.01);
    }
    playNotes(ctx2, startTime, notes, volume) {
      let t = startTime;
      for (const [freq, dur] of notes) {
        const osc = ctx2.createOscillator();
        const gain = ctx2.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(volume, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + dur);
        osc.connect(gain);
        gain.connect(ctx2.destination);
        osc.start(t);
        osc.stop(t + dur + 5e-3);
        t += dur;
      }
    }
    playNoiseBurst(ctx2, startTime, dur, volume) {
      if (!this.noiseBuffer) {
        const len = Math.floor(ctx2.sampleRate * 0.25);
        const buf = ctx2.createBuffer(1, len, ctx2.sampleRate);
        const ch = buf.getChannelData(0);
        let lfsr = 1;
        for (let i = 0; i < len; i++) {
          const bit = (lfsr ^ lfsr >> 1) & 1;
          lfsr = lfsr >> 1 | bit << 14;
          ch[i] = (lfsr & 1) !== 0 ? 1 : -1;
        }
        this.noiseBuffer = buf;
      }
      const src = ctx2.createBufferSource();
      src.buffer = this.noiseBuffer;
      const gain = ctx2.createGain();
      gain.gain.setValueAtTime(volume, startTime);
      gain.gain.exponentialRampToValueAtTime(1e-3, startTime + dur);
      src.connect(gain);
      gain.connect(ctx2.destination);
      src.start(startTime);
      src.stop(startTime + dur + 0.01);
    }
  };

  // src/spriteRenderer.ts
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
  var PlayerGraphicsTable = new Uint8Array([
    // Big-player poses (offsets $00..$58)
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    // $00 walking frame 1
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    // $08 walking frame 2
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    // $10 walking frame 3
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    // $18 skidding
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    // $20 jumping
    8,
    9,
    40,
    41,
    42,
    43,
    44,
    45,
    // $28 swimming frame 1
    8,
    9,
    10,
    11,
    12,
    48,
    44,
    45,
    // $30 swimming frame 2
    8,
    9,
    10,
    11,
    46,
    47,
    44,
    45,
    // $38 swimming frame 3
    8,
    9,
    40,
    41,
    42,
    43,
    92,
    93,
    // $40 climbing frame 1
    8,
    9,
    10,
    11,
    12,
    13,
    94,
    95,
    // $48 climbing frame 2
    252,
    252,
    8,
    9,
    88,
    89,
    90,
    90,
    // $50 crouching
    8,
    9,
    40,
    41,
    42,
    43,
    14,
    15,
    // $58 fireball throwing
    // Small-player poses (offsets $60..$b0)
    252,
    252,
    252,
    252,
    50,
    51,
    52,
    53,
    // $60 walking frame 1
    252,
    252,
    252,
    252,
    54,
    55,
    56,
    57,
    // $68 walking frame 2
    252,
    252,
    252,
    252,
    58,
    55,
    59,
    60,
    // $70 walking frame 3
    252,
    252,
    252,
    252,
    61,
    62,
    63,
    64,
    // $78 skidding
    252,
    252,
    252,
    252,
    50,
    65,
    66,
    67,
    // $80 jumping
    252,
    252,
    252,
    252,
    50,
    51,
    68,
    69,
    // $88 swimming frame 1
    252,
    252,
    252,
    252,
    50,
    51,
    68,
    71,
    // $90 swimming frame 2
    252,
    252,
    252,
    252,
    50,
    51,
    72,
    73,
    // $98 swimming frame 3
    252,
    252,
    252,
    252,
    50,
    51,
    144,
    145,
    // $a0 climbing frame 1
    252,
    252,
    252,
    252,
    58,
    55,
    146,
    147,
    // $a8 climbing frame 2
    252,
    252,
    252,
    252,
    158,
    158,
    159,
    159,
    // $b0 killed
    // Shared / standing / grow poses (offsets $b8..$c8)
    252,
    252,
    252,
    252,
    58,
    55,
    79,
    79,
    // $b8 small standing
    252,
    252,
    0,
    1,
    76,
    77,
    78,
    78,
    // $c0 intermediate grow
    0,
    1,
    76,
    77,
    74,
    74,
    75,
    75
    // $c8 big standing
  ]);
  function renderPlayerFromGfxTable(ctx2, screenX, screenY, palettes, gfxOffset, facingDir, paletteIndex = 0, isKilled = false) {
    const palette = palettes.sprite[paletteIndex & 3];
    const flipH = facingDir === 2;
    const isStandingOrSpecial = gfxOffset === 80 || gfxOffset === 184 || gfxOffset === 192 || gfxOffset === 200;
    for (let row = 0; row < 4; row++) {
      const rawL = PlayerGraphicsTable[gfxOffset + row * 2];
      const rawR = PlayerGraphicsTable[gfxOffset + row * 2 + 1];
      const leftTile = flipH ? rawR : rawL;
      const rightTile = flipH ? rawL : rawR;
      let flipL = flipH;
      let flipR = flipH;
      if (isKilled && (row === 2 || row === 3)) {
        flipL = false;
        flipR = true;
      } else if (isStandingOrSpecial && row === 3) {
        flipL = false;
        flipR = true;
      }
      const sy = screenY + row * 8;
      if (leftTile !== 252) {
        drawTile(ctx2, leftTile, screenX, sy, palette, flipL);
      }
      if (rightTile !== 252) {
        drawTile(ctx2, rightTile, screenX + 8, sy, palette, flipR);
      }
    }
  }

  // src/worldObjects.ts
  var PALETTE_TABLES2 = [Palette0_MTiles, Palette1_MTiles, Palette2_MTiles, Palette3_MTiles];
  function writeMetatileToPpu(ppu2, page, col, row, metatileByte) {
    if (row < 0 || row >= 13) return;
    const nt = page & 1;
    const ntBase = nt === 0 ? 8192 : 9216;
    const tx = (col & 15) * 2;
    const ty = (row + 2) * 2;
    const paletteGroup = (metatileByte & 192) >> 6;
    const mtId = metatileByte & 63;
    const table = PALETTE_TABLES2[paletteGroup];
    const off = mtId << 2;
    const tl = table[off] ?? 36;
    const bl = table[off + 1] ?? 36;
    const tr = table[off + 2] ?? 36;
    const br = table[off + 3] ?? 36;
    const leftAddr = ntBase + ty * 32 + tx;
    const rightAddr = leftAddr + 1;
    const attrBase = nt === 0 ? 9152 : 10176;
    const attrAddr = attrBase + (ty >> 2) * 8 + (tx >> 2);
    const quadCol = tx >> 1 & 1;
    const quadRow = ty >> 1 & 1;
    const shift = (quadRow * 2 + quadCol) * 2;
    const curAttr = ppu2.readByte(attrAddr);
    const newAttr = curAttr & ~(3 << shift) | paletteGroup << shift;
    const vramBuf = new Uint8Array([
      leftAddr >> 8 & 255,
      leftAddr & 255,
      130,
      // +32 vertical mode, 2 tiles
      tl,
      bl,
      rightAddr >> 8 & 255,
      rightAddr & 255,
      130,
      // +32 vertical mode, 2 tiles
      tr,
      br,
      attrAddr >> 8 & 255,
      attrAddr & 255,
      1,
      newAttr,
      0
    ]);
    ppu2.writeBufferToScreen(vramBuf);
  }
  var PowerUpGfxTable = [
    [118, 119, 120, 121],
    // 0: Super Mushroom
    [214, 214, 217, 217],
    // 1: Fire Flower
    [141, 141, 228, 228],
    // 2: Star
    [118, 119, 120, 121]
    // 3: 1-Up Mushroom
  ];
  var PowerUpBasePalette = [2, 1, 2, 1];
  var CoinSpinTiles = [96, 97, 98, 99];
  var ExplosionTiles = [104, 103, 102];
  var SCORE_TO_FLOATEY_TILES = {
    100: [246, 251],
    200: [247, 251],
    400: [248, 251],
    500: [249, 251],
    800: [250, 251],
    1e3: [246, 80],
    2e3: [247, 80],
    4e3: [248, 80],
    5e3: [249, 80],
    8e3: [250, 80]
  };
  var ONE_UP_TILES = [253, 254];
  function makeFireballSlot() {
    return {
      state: 0,
      pageLoc: 0,
      x: 0,
      xMoveForce: 0,
      yHighPos: 1,
      y: 0,
      yMoveForce: 0,
      yMfDummy: 0,
      xSpeed: 0,
      ySpeed: 0,
      bouncingFlag: false
    };
  }
  var WorldObjects = class {
    constructor() {
      this.bumpingBlocks = [];
      this.debris = [];
      this.jumpingCoins = [];
      this.fireballs = [makeFireballSlot(), makeFireballSlot()];
      this.floateyNumbers = [];
      this.fireballCounter = 0;
      this.powerUp = null;
      this.vine = null;
      this.multiCoinRemaining = /* @__PURE__ */ new Map();
      // Flagpole & End-of-Level state
      this.flagpoleTriggered = false;
      this.flagpolePhase = "none";
      this.flagpoleWorldX = 0;
      this.flagY = 48;
      this.castleFlagY = 144;
      this.levelComplete = false;
    }
    reset() {
      this.bumpingBlocks.length = 0;
      this.debris.length = 0;
      this.jumpingCoins.length = 0;
      this.floateyNumbers.length = 0;
      this.fireballs[0].state = 0;
      this.fireballs[1].state = 0;
      this.fireballCounter = 0;
      this.powerUp = null;
      this.vine = null;
      this.multiCoinRemaining.clear();
      this.flagpoleTriggered = false;
      this.flagpolePhase = "none";
      this.flagpoleWorldX = 0;
      this.flagY = 48;
      this.castleFlagY = 144;
      this.levelComplete = false;
    }
    /** Spawns an authentic 2-tile rising floatey score popup (FloateyNumbersRoutine). */
    spawnFloateyNumber(pointsOr1Up, worldX, y) {
      const tiles = pointsOr1Up === "1UP" ? ONE_UP_TILES : SCORE_TO_FLOATEY_TILES[pointsOr1Up];
      if (!tiles) return;
      this.floateyNumbers.push({ tiles, worldX, y, timer: 44 });
    }
    /** ProcFireball_Bubble (SMBDIS_ASM.txt 6434-6465): spawn a fireball if Fiery Mario has a free slot. */
    tryThrowFireball(player2) {
      if (player2.playerStatus < 2 || player2.yHighPos !== 1 || player2.crouchingFlag !== 0 || player2.playerState === 3 || player2.gameEngineSubroutine !== 8) {
        return false;
      }
      const idx = this.fireballCounter & 1;
      const fb = this.fireballs[idx];
      if (fb.state !== 0) return false;
      const startWorldX = player2.worldX + 4;
      fb.state = 1;
      fb.pageLoc = startWorldX >> 8 & 255;
      fb.x = startWorldX & 255;
      fb.xMoveForce = 0;
      fb.yHighPos = 1;
      fb.y = player2.y & 255;
      fb.yMoveForce = 0;
      fb.yMfDummy = 0;
      fb.xSpeed = player2.facingDir === Right_Dir ? 64 : 192;
      fb.ySpeed = 4;
      fb.bouncingFlag = false;
      this.fireballCounter++;
      return true;
    }
    /** Collect a floating coin metatile ($C2/$C3) touched by Mario. */
    collectFloatingCoin(probe, parser, ppu2, cb) {
      parser.setBlockBufferByte(probe.page, probe.col, probe.row, 0);
      writeMetatileToPpu(ppu2, probe.page, probe.col, probe.row, 0);
      cb.onAddCoin();
      cb.onAddScore(200);
    }
    /**
     * PlayerHeadCollision + BlockBumpedChk + BumpBlock / BrickShatter
     * (SMBDIS_ASM.txt lines 7375-7575).
     */
    handleHeadBump(probe, player2, parser, ppu2, cb) {
      const { mt, page, col, row } = probe;
      const worldX = page * 256 + col * 16;
      const blockY = (row + 2) * 16;
      cb.onEnemyBumpAbove(page, col, row);
      if (row > 0 && parser.getBlockBufferByte(page, col, row - 1) === 194) {
        parser.setBlockBufferByte(page, col, row - 1, 0);
        writeMetatileToPpu(ppu2, page, col, row - 1, 0);
        this.spawnJumpingCoin(worldX, blockY - 16);
        cb.onAddCoin();
        cb.onAddScore(200);
      }
      const isCoinBlock = mt === 192 || mt === 95;
      const isMushFlowerBlock = mt === 193 || mt === 85 || mt === 90;
      const isVineBlock = mt === 86 || mt === 91;
      const isStarBlock = mt === 87 || mt === 92;
      const isMultiCoinBrick = mt === 88 || mt === 93;
      const is1UpBlock = mt === 89 || mt === 94 || mt === 96;
      if (isVineBlock) {
        this.startBlockBump(page, col, row, 196, 196, parser, ppu2);
        this.vine = { page, col, worldX, startY: blockY, topY: blockY };
        cb.onVineSpawn?.();
        return;
      }
      if (isCoinBlock) {
        this.startBlockBump(page, col, row, 196, 196, parser, ppu2);
        this.spawnJumpingCoin(worldX, blockY - 16);
        cb.onAddCoin();
        cb.onAddScore(200);
        return;
      }
      if (isMushFlowerBlock) {
        this.startBlockBump(page, col, row, 196, 196, parser, ppu2);
        const pType = player2.playerStatus === 0 ? 0 : 1;
        this.spawnPowerUp(pType, worldX, blockY);
        cb.onPowerUpSpawn?.();
        return;
      }
      if (isStarBlock) {
        this.startBlockBump(page, col, row, 196, 196, parser, ppu2);
        this.spawnPowerUp(2, worldX, blockY);
        cb.onPowerUpSpawn?.();
        return;
      }
      if (is1UpBlock) {
        this.startBlockBump(page, col, row, 196, 196, parser, ppu2);
        this.spawnPowerUp(3, worldX, blockY);
        cb.onPowerUpSpawn?.();
        return;
      }
      if (isMultiCoinBrick) {
        const key = `${page}:${col}:${row}`;
        const left = (this.multiCoinRemaining.get(key) ?? 10) - 1;
        this.multiCoinRemaining.set(key, left);
        const finalMt = left <= 0 ? 196 : mt;
        this.startBlockBump(page, col, row, finalMt, finalMt, parser, ppu2);
        this.spawnJumpingCoin(worldX, blockY - 16);
        cb.onAddCoin();
        cb.onAddScore(200);
        return;
      }
      if (mt === 81 || mt === 82) {
        if (player2.playerSize === 0) {
          parser.setBlockBufferByte(page, col, row, 0);
          writeMetatileToPpu(ppu2, page, col, row, 0);
          player2.ySpeed = 254;
          cb.onAddScore(50);
          cb.onBrickShatter?.();
          this.debris.push(
            { worldX, y: blockY, vx: -1.2, vy: -5 },
            { worldX: worldX + 8, y: blockY, vx: 1.2, vy: -5 },
            { worldX, y: blockY + 8, vx: -1, vy: -3.2 },
            { worldX: worldX + 8, y: blockY + 8, vx: 1, vy: -3.2 }
          );
        } else {
          this.startBlockBump(page, col, row, mt, mt, parser, ppu2);
          cb.onBlockBump?.();
        }
        return;
      }
    }
    startBlockBump(page, col, row, finalMetatile, displayMetatile, parser, ppu2) {
      parser.setBlockBufferByte(page, col, row, 35);
      writeMetatileToPpu(ppu2, page, col, row, 0);
      const origY = (row + 2) * 16;
      this.bumpingBlocks.push({
        page,
        col,
        row,
        worldX: page * 256 + col * 16,
        origY,
        y: origY,
        vy: -2,
        finalMetatile,
        displayMetatile
      });
    }
    spawnJumpingCoin(worldX, y) {
      this.jumpingCoins.push({ worldX, y, vy: -4.2, frames: 0 });
    }
    spawnPowerUp(type, worldX, blockY) {
      this.powerUp = {
        type,
        worldX,
        y: blockY,
        riseTargetY: blockY - 16,
        emerging: true,
        vx: type === 1 ? 0 : 1,
        // Fire Flower stays stationary; Mushroom/Star/1-Up move right
        vy: 0,
        yFrac: 0
      };
    }
    /** Trigger FlagpoleSlide when Mario touches flagpole ball ($24) or shaft ($25). */
    triggerFlagpole(probe, player2, scroll2, cb) {
      if (this.flagpoleTriggered) return;
      this.flagpoleTriggered = true;
      this.flagpolePhase = "slide";
      this.flagpoleWorldX = probe.page * 256 + probe.col * 16;
      this.flagY = 48;
      const poleMarioX = this.flagpoleWorldX - 8;
      player2.x = poleMarioX & 255;
      player2.pageLoc = poleMarioX >> 8 & 255;
      player2.xSpeed = 0;
      player2.xSpeedAbsolute = 0;
      player2.ySpeed = 0;
      player2.playerState = 3;
      player2.facingDir = Right_Dir;
      player2.gameEngineSubroutine = 4;
      scroll2.scrollLock = true;
      const py = player2.y;
      const bonus = py < 56 ? 5e3 : py < 88 ? 2e3 : py < 120 ? 800 : py < 144 ? 400 : 100;
      cb.onAddScore(bonus);
      cb.onFlagpoleStart?.();
      this.spawnFloateyNumber(bonus, this.flagpoleWorldX + 8, py);
    }
    /**
     * Advances bumping blocks, debris, jumping coins, fireballs, floatey numbers,
     * power-up physics/pickup, and the flagpole/castle end-of-level state machine.
     */
    update(frameCounter2, player2, scroll2, parser, ppu2, cb, tickTimerForTally, enemies2) {
      for (let i = 0; i < 2; i++) {
        const fb = this.fireballs[i];
        if (fb.state === 0) continue;
        if (fb.state >= 128) {
          fb.state++;
          const expIdx = fb.state >> 1 & 7;
          if (expIdx >= 3) {
            fb.state = 0;
          }
          continue;
        }
        const sumDummy = fb.yMfDummy + fb.yMoveForce;
        fb.yMfDummy = sumDummy & 255;
        const c1 = sumDummy >> 8;
        const yHiAdd = (fb.ySpeed & 128) !== 0 ? 255 : 0;
        const sumY = fb.y + fb.ySpeed + c1;
        fb.y = sumY & 255;
        fb.yHighPos = fb.yHighPos + yHiAdd + (sumY >> 8) & 255;
        const sumF = fb.yMoveForce + 80;
        fb.yMoveForce = sumF & 255;
        fb.ySpeed = fb.ySpeed + (sumF >> 8) & 255;
        if (toS8(fb.ySpeed) >= 3 && fb.yMoveForce >= 128) {
          fb.ySpeed = 3;
          fb.yMoveForce = 0;
        }
        const lowNyb = fb.xSpeed << 4 & 255;
        let hiNyb = fb.xSpeed >> 4 & 15;
        if (hiNyb >= 8) hiNyb |= 240;
        const pageAdd = hiNyb >= 128 ? 255 : 0;
        const sumXF = fb.xMoveForce + lowNyb;
        fb.xMoveForce = sumXF & 255;
        const sumX = fb.x + hiNyb + (sumXF >> 8);
        fb.x = sumX & 255;
        fb.pageLoc = fb.pageLoc + pageAdd + (sumX >> 8) & 255;
        const fbWorldX = fb.pageLoc * 256 + fb.x;
        const relX = fbWorldX - scroll2.worldLeftX;
        if (fb.yHighPos !== 1 || fb.y >= 224 || relX < -8 || relX >= 256) {
          fb.state = 0;
          continue;
        }
        if (fb.y >= 24 && this.isSolidAt(parser, fbWorldX + 4, fb.y + 8)) {
          if (toS8(fb.ySpeed) < 0 || fb.bouncingFlag) {
            fb.state = 128;
            continue;
          }
          fb.ySpeed = 253;
          fb.yMoveForce = 0;
          fb.bouncingFlag = true;
          fb.y &= 248;
        } else {
          fb.bouncingFlag = false;
        }
        if (enemies2 && enemies2.hitEnemyByFireball(fbWorldX, fb.y, {
          onAddScore: (pts, ex, ey) => {
            cb.onAddScore(pts);
            this.spawnFloateyNumber(pts, ex, ey);
          }
        })) {
          fb.state = 128;
        }
      }
      for (let i = this.floateyNumbers.length - 1; i >= 0; i--) {
        const fn = this.floateyNumbers[i];
        fn.timer--;
        if (fn.y >= 24) fn.y -= 1;
        if (fn.timer <= 0) {
          this.floateyNumbers.splice(i, 1);
        }
      }
      for (let i = this.bumpingBlocks.length - 1; i >= 0; i--) {
        const b = this.bumpingBlocks[i];
        b.y += b.vy;
        b.vy += 0.35;
        if (b.y >= b.origY) {
          parser.setBlockBufferByte(b.page, b.col, b.row, b.finalMetatile);
          writeMetatileToPpu(ppu2, b.page, b.col, b.row, b.finalMetatile);
          this.bumpingBlocks.splice(i, 1);
        }
      }
      for (let i = this.debris.length - 1; i >= 0; i--) {
        const d = this.debris[i];
        d.worldX += d.vx;
        d.y += d.vy;
        d.vy += 0.35;
        if (d.y > 256) this.debris.splice(i, 1);
      }
      for (let i = this.jumpingCoins.length - 1; i >= 0; i--) {
        const c = this.jumpingCoins[i];
        c.y += c.vy;
        c.vy += 0.28;
        c.frames++;
        if (c.frames > 28) this.jumpingCoins.splice(i, 1);
      }
      if (this.vine && this.vine.topY > 32) {
        this.vine.topY = Math.max(32, this.vine.topY - 1);
        const vineRow = Math.floor((this.vine.topY - 32) / 16);
        if (vineRow >= 0 && vineRow < 13) {
          parser.setBlockBufferByte(this.vine.page, this.vine.col, vineRow, 38);
        }
      }
      if (this.powerUp) {
        const p = this.powerUp;
        if (p.emerging) {
          if ((frameCounter2 & 3) === 0) {
            p.y -= 1;
            if (p.y <= p.riseTargetY) {
              p.y = p.riseTargetY;
              p.emerging = false;
            }
          }
        } else {
          if (p.type !== 1) {
            p.worldX += p.vx;
            const wallProbeX = p.vx > 0 ? p.worldX + 14 : p.worldX + 2;
            if (this.isSolidAt(parser, wallProbeX, p.y + 8)) {
              p.vx = -p.vx;
              p.worldX += p.vx;
            }
            p.vy = Math.min(4, p.vy + 0.25);
            p.y += p.vy;
            if (p.vy >= 0 && this.isSolidAt(parser, p.worldX + 8, p.y + 16)) {
              const rowTop = Math.floor((p.y + 16) / 16) * 16;
              p.y = rowTop - 16;
              p.vy = p.type === 2 ? -3.5 : 0;
            }
          }
          if (p.y > 240 || p.worldX < scroll2.worldLeftX - 32) {
            this.powerUp = null;
          }
        }
        if (this.powerUp && player2.yHighPos === 1 && player2.gameEngineSubroutine === 8) {
          const px = player2.worldX;
          const pTop = player2.playerSize === 0 && player2.crouchingFlag === 0 ? player2.y + 4 : player2.y + 16;
          const pBot = player2.y + 32;
          const overlaps = px + 14 > p.worldX + 2 && px + 2 < p.worldX + 14 && pBot > p.y + 2 && pTop < p.y + 14;
          if (overlaps) {
            const collectedType = p.type;
            this.powerUp = null;
            if (collectedType === 0) {
              if (player2.playerStatus === 0) {
                player2.playerStatus = 1;
                player2.playerSize = 0;
              }
              cb.onAddScore(1e3);
              this.spawnFloateyNumber(1e3, p.worldX, p.y);
            } else if (collectedType === 1) {
              player2.playerStatus = 2;
              player2.playerSize = 0;
              cb.onAddScore(1e3);
              this.spawnFloateyNumber(1e3, p.worldX, p.y);
            } else if (collectedType === 2) {
              player2.starInvincibleTimer = 255;
              cb.onAddScore(1e3);
              this.spawnFloateyNumber(1e3, p.worldX, p.y);
            } else if (collectedType === 3) {
              this.spawnFloateyNumber("1UP", p.worldX, p.y);
            }
            cb.onPowerUpCollected?.(collectedType);
          }
        }
      }
      if (this.flagpolePhase === "slide") {
        if (this.flagY < 152) {
          this.flagY += 2;
        }
        if (player2.y < 158) {
          player2.y += 2;
          player2.playerGfxOffset = player2.playerSize === 0 ? 64 + ((frameCounter2 & 4) << 1) : 160 + ((frameCounter2 & 4) << 1);
        }
        player2.updateRelativePosition(scroll2);
        if (this.flagY >= 152 && player2.y >= 158) {
          const offPoleX = this.flagpoleWorldX + 8;
          player2.x = offPoleX & 255;
          player2.pageLoc = offPoleX >> 8 & 255;
          player2.y = 176;
          player2.playerState = 0;
          player2.gameEngineSubroutine = 5;
          scroll2.scrollLock = false;
          this.flagpolePhase = "walkToCastle";
          cb.onEndOfLevelMusic?.();
        }
      } else if (this.flagpolePhase === "walkToCastle") {
        player2.update(Right_Dir, scroll2, parser);
        const castleDoorWorldX = this.flagpoleWorldX + 96;
        if (player2.worldX >= castleDoorWorldX || (player2.collisionBits & Right_Dir) === 0) {
          player2.xSpeed = 0;
          player2.xSpeedAbsolute = 0;
          this.flagpolePhase = "tallyTimer";
        }
      } else if (this.flagpolePhase === "tallyTimer") {
        const moreTime = tickTimerForTally ? tickTimerForTally() : false;
        if (moreTime) {
          cb.onAddScore(50);
        } else {
          if (this.castleFlagY > 96) {
            this.castleFlagY -= 1;
          } else {
            this.flagpolePhase = "complete";
            this.levelComplete = true;
          }
        }
      }
    }
    isSolidAt(parser, worldX, y) {
      if (y < 32 || y >= 240) return false;
      const page = worldX >> 8 & 255;
      const col = (worldX & 255) >> 4;
      const row = (y & 240) - 32 >> 4;
      const mt = parser.getBlockBufferByte(page, col, row);
      return mt !== 0 && mt !== 194 && mt !== 195 && mt !== 95 && mt !== 96;
    }
    /** Renders bumping blocks, debris, jumping coins, power-ups, and the flagpole flag. */
    render(ctx2, frameCounter2, scroll2, palettes) {
      for (const b of this.bumpingBlocks) {
        const sx = Math.round(b.worldX - scroll2.worldLeftX);
        const sy = Math.round(b.y);
        if (sx < -16 || sx >= 256) continue;
        const palIdx = (b.displayMetatile & 192) >> 6;
        const mtId = b.displayMetatile & 63;
        const tbl = PALETTE_TABLES2[palIdx];
        const off = mtId << 2;
        const pal = palettes.bg[palIdx];
        drawBankTile(ctx2, 256 + (tbl[off] ?? 0), sx, sy, pal, false);
        drawBankTile(ctx2, 256 + (tbl[off + 1] ?? 0), sx, sy + 8, pal, false);
        drawBankTile(ctx2, 256 + (tbl[off + 2] ?? 0), sx + 8, sy, pal, false);
        drawBankTile(ctx2, 256 + (tbl[off + 3] ?? 0), sx + 8, sy + 8, pal, false);
      }
      const debrisPal = palettes.sprite[3];
      for (const d of this.debris) {
        const sx = Math.round(d.worldX - scroll2.worldLeftX);
        const sy = Math.round(d.y);
        if (sx < -8 || sx >= 256) continue;
        drawBankTile(ctx2, 132, sx, sy, debrisPal, (frameCounter2 & 4) !== 0);
      }
      const coinPal = palettes.sprite[2];
      for (const c of this.jumpingCoins) {
        const sx = Math.round(c.worldX - scroll2.worldLeftX) + 4;
        const sy = Math.round(c.y);
        if (sx < -8 || sx >= 256) continue;
        const tile = CoinSpinTiles[c.frames >> 1 & 3];
        drawBankTile(ctx2, tile, sx, sy, coinPal, false);
        drawBankTile(ctx2, tile, sx, sy + 8, coinPal, false);
      }
      if (this.powerUp) {
        const p = this.powerUp;
        const sx = Math.round(p.worldX - scroll2.worldLeftX);
        const sy = Math.round(p.y);
        if (sx >= -16 && sx < 256) {
          const tiles = PowerUpGfxTable[p.type];
          const cyclePal = frameCounter2 >> 1 & 3;
          const topPalIdx = p.type === 1 || p.type === 2 ? cyclePal : PowerUpBasePalette[p.type];
          const botPalIdx = p.type === 2 ? cyclePal : PowerUpBasePalette[p.type];
          const flipRight = p.type === 1 || p.type === 2;
          drawBankTile(ctx2, tiles[0], sx, sy, palettes.sprite[topPalIdx], false);
          drawBankTile(ctx2, tiles[1], sx + 8, sy, palettes.sprite[topPalIdx], flipRight);
          drawBankTile(ctx2, tiles[2], sx, sy + 8, palettes.sprite[botPalIdx], false);
          drawBankTile(ctx2, tiles[3], sx + 8, sy + 8, palettes.sprite[botPalIdx], flipRight);
        }
      }
      if (this.vine) {
        const sx = Math.round(this.vine.worldX - scroll2.worldLeftX) + 2;
        if (sx >= -16 && sx < 256) {
          const vinePal = palettes.sprite[1];
          let idx = 0;
          for (let vy = this.vine.topY; vy < this.vine.startY; vy += 8) {
            const tile = idx === 0 ? 224 : 225;
            const odd = (idx & 1) !== 0;
            drawBankTile(ctx2, tile, odd ? sx + 6 : sx, vy, vinePal, odd);
            idx++;
          }
        }
      }
      const poleWorldX = this.flagpoleTriggered ? this.flagpoleWorldX : 198 * 16;
      const poleSx = poleWorldX - scroll2.worldLeftX - 8;
      if (poleSx >= -16 && poleSx < 256) {
        const flagPal = palettes.sprite[1];
        drawBankTile(ctx2, 126, poleSx, this.flagY, flagPal, false);
        drawBankTile(ctx2, 127, poleSx + 8, this.flagY, flagPal, false);
        drawBankTile(ctx2, 126, poleSx + 8, this.flagY + 8, flagPal, false);
      }
      const fbPal = palettes.sprite[2];
      for (let i = 0; i < 2; i++) {
        const fb = this.fireballs[i];
        if (fb.state === 0) continue;
        const sx = fb.pageLoc * 256 + fb.x - scroll2.worldLeftX;
        const sy = fb.y;
        if (sx < -16 || sx >= 256) continue;
        if (fb.state >= 128) {
          const expIdx = fb.state >> 1 & 7;
          if (expIdx < 3) {
            const tile = ExplosionTiles[expIdx];
            drawBankTileV(ctx2, tile, sx - 4, sy - 4, fbPal, false, false);
            drawBankTileV(ctx2, tile, sx - 4, sy + 4, fbPal, false, true);
            drawBankTileV(ctx2, tile, sx + 4, sy - 4, fbPal, true, false);
            drawBankTileV(ctx2, tile, sx + 4, sy + 4, fbPal, true, true);
          }
        } else {
          const tile = 100 ^ frameCounter2 >> 2 & 1;
          const flipBoth = (frameCounter2 >> 3 & 1) !== 0;
          drawBankTileV(ctx2, tile, sx, sy, fbPal, flipBoth, flipBoth);
        }
      }
      const scorePal = palettes.sprite[2];
      for (const fn of this.floateyNumbers) {
        const sx = Math.round(fn.worldX - scroll2.worldLeftX);
        const sy = Math.round(fn.y) - 8;
        if (sx < -16 || sx >= 256 || sy < 0) continue;
        drawBankTile(ctx2, fn.tiles[0], sx, sy, scorePal, false);
        drawBankTile(ctx2, fn.tiles[1], sx + 8, sy, scorePal, false);
      }
    }
  };
  function drawBankTile(ctx2, flatTileIndex, screenX, screenY, palette, flipH) {
    drawBankTileV(ctx2, flatTileIndex, screenX, screenY, palette, flipH, false);
  }
  function drawBankTileV(ctx2, flatTileIndex, screenX, screenY, palette, flipH, flipV) {
    const pixels = decodeTile(flatTileIndex);
    for (let py = 0; py < 8; py++) {
      const srcPy = flipV ? 7 - py : py;
      for (let px = 0; px < 8; px++) {
        const srcPx = flipH ? 7 - px : px;
        const colorIndex = pixels[srcPy * 8 + srcPx];
        if (colorIndex === 0) continue;
        const [r, g, b] = paletteColorToRGB(palette[colorIndex]);
        ctx2.fillStyle = `rgb(${r},${g},${b})`;
        ctx2.fillRect(screenX + px, screenY + py, 1, 1);
      }
    }
  }

  // src/index.ts
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  var BackgroundColors = [34, 34, 15, 15, 15, 34, 15, 15];
  var AREA_PALETTES = [WaterPaletteData, GroundPaletteData, UndergroundPaletteData, CastlePaletteData];
  var FRAME_MS = 1e3 / 60;
  var worldNumber = 0;
  var levelNumber = 0;
  var areaNumber = 0;
  var world1_1Area = resolveAreaData(0, 0);
  var currentArea = world1_1Area;
  var ppu = new NesPpu();
  var input = new JoypadInput();
  var scroll = new ScrollState(0);
  var player = new Player();
  var enemies = new EnemyManager(world1_1Area.enemyData, worldNumber);
  var worldObjects = new WorldObjects();
  var soundEngine = new SoundEngine();
  var areaParser = new AreaParser(
    world1_1Area.objectData,
    world1_1Area.header,
    world1_1Area.areaType,
    worldNumber,
    0
  );
  var frameCounter = 0;
  var score = 0;
  var topScore = 0;
  var coins = 0;
  var numberOfLives = 2;
  var halfwayPage = 0;
  var gameTime = GameTimerData[world1_1Area.header.gameTimerSetting] * 100;
  var timerSubFrames = 24;
  var gameTimerExpiredFlag = false;
  var operMode = TitleScreenModeValue;
  var screenPhase = "title";
  var screenTimer = 0;
  var gamePaused = false;
  var prevStartPressed = false;
  var prevSelectPressed = false;
  var titleStartWorld = 0;
  var pipePhase = "none";
  var pipeTimer = 0;
  var pipeClipY = 240;
  var pipeTargetPointer = 0;
  var pipeTargetPage = 0;
  var pipeWarpWorld = null;
  var warpZoneActive = false;
  var warpZoneWorlds = [4, 3, 2];
  var axePhase = "none";
  var axeBridgeCol = 0;
  var axeBridgePage = 0;
  var axeRemainingCols = 0;
  var axeTimer = 0;
  function loadArea(area, startPage, resetTimerAndPower, entryMode = "ground") {
    currentArea = area;
    const { header } = area;
    ppu.clearNametable(0, 36);
    ppu.clearNametable(1, 36);
    ppu.writeBufferToScreen(AREA_PALETTES[area.areaType] ?? GroundPaletteData);
    if (area.areaType === 3) {
      ppu.writeBufferToScreen(BowserPaletteData);
    } else if (area.areaType === 1) {
      if (header.areaStyle === 1) {
        ppu.writeBufferToScreen(MushroomPaletteData);
      } else if (header.backgroundColorCtrl === 5) {
        ppu.writeBufferToScreen(DaySnowPaletteData);
      } else if (header.backgroundColorCtrl === 6) {
        ppu.writeBufferToScreen(NightSnowPaletteData);
      }
    }
    const backdropColor = BackgroundColors[header.backgroundColorCtrl || area.areaType];
    ppu.writeByte(16128, backdropColor);
    scroll.reset(startPage);
    const spawnPiranhas = (worldNumber | levelNumber) !== 0;
    areaParser = new AreaParser(
      area.objectData,
      header,
      area.areaType,
      worldNumber,
      startPage,
      spawnPiranhas
    );
    if (resetTimerAndPower) {
      gameTime = GameTimerData[header.gameTimerSetting] * 100;
      timerSubFrames = 24;
      player.playerSize = 1;
      player.playerStatus = 0;
    }
    writeTopStatusBarToPpu(ppu, {
      worldNumber,
      levelNumber,
      score,
      coins,
      time: gameTime
    });
    areaParser.runInitialScreenSetup(ppu);
    if (areaParser.scrollLock) {
      scroll.scrollLock = true;
    }
    enemies.reset(area.enemyData, worldNumber);
    worldObjects.reset();
    pipePhase = "none";
    pipeTimer = 0;
    pipeClipY = 240;
    pipeWarpWorld = null;
    warpZoneActive = false;
    axePhase = "none";
    axeRemainingCols = 0;
    axeTimer = 0;
    multiLoopPassCntr = 0;
    multiLoopCorrectCntr = 0;
    if (entryMode === "drop") {
      player.reset(40, 32, startPage, area.areaType);
      player.playerState = 2;
    } else if (entryMode === "castle") {
      player.reset(40, 128, startPage, area.areaType);
    } else if (entryMode === "pipeUp") {
      player.reset(56, 176, startPage, area.areaType);
      player.updateRelativePosition(scroll);
      pipePhase = "upExit";
      pipeTimer = 32;
      pipeClipY = 176;
    } else {
      player.reset(40, 176, startPage, area.areaType);
    }
    frameCounter = 0;
  }
  function getCurrentMainArea() {
    const resolved = resolveWorldLevel(worldNumber & 7, levelNumber & 3);
    areaNumber = resolved.areaNumber;
    return resolved.area;
  }
  var AREA_MUSIC = [WaterMusic, GroundMusic, UndergroundMusic, CastleMusic];
  var LoopCmdWorldNumber = [3, 3, 6, 6, 6, 6, 6, 6, 7, 7, 7];
  var LoopCmdPageNumber = [5, 9, 4, 5, 6, 8, 9, 10, 6, 11, 16];
  var LoopCmdYPosition = [64, 176, 176, 128, 64, 64, 128, 64, 240, 240, 240];
  var AreaDataOfsLoopback = [18, 54, 14, 14, 14, 50, 50, 50, 10, 38, 64];
  var multiLoopPassCntr = 0;
  var multiLoopCorrectCntr = 0;
  function queueAreaMusicForCurrentArea() {
    soundEngine.areaMusicQueue = AREA_MUSIC[currentArea.areaType] ?? GroundMusic;
  }
  function initLevel(startPage = 0) {
    operMode = GameModeValue;
    screenPhase = "playing";
    gamePaused = false;
    soundEngine.setPaused(false);
    gameTimerExpiredFlag = false;
    const area = getCurrentMainArea();
    const entry = area.header.playerEntranceCtrl === 1 ? "drop" : area.areaType === 3 ? "castle" : "ground";
    loadArea(area, startPage, true, entry);
    queueAreaMusicForCurrentArea();
  }
  function enterTitleScreen() {
    if (score > topScore) topScore = score;
    worldNumber = 0;
    levelNumber = 0;
    areaNumber = 0;
    operMode = TitleScreenModeValue;
    screenPhase = "title";
    gamePaused = false;
    soundEngine.setPaused(false);
    soundEngine.areaMusicQueue = Silence;
    halfwayPage = 0;
    loadArea(world1_1Area, 0, true, "ground");
    drawTitleScreenOverlayToPpu(ppu, topScore);
  }
  function enterLivesScreen() {
    operMode = GameModeValue;
    screenPhase = "lives";
    screenTimer = 120;
    gamePaused = false;
    soundEngine.setPaused(false);
    soundEngine.areaMusicQueue = Silence;
    scroll.reset(0);
    drawWorldLivesScreenToPpu(ppu, worldNumber, levelNumber, score, coins, numberOfLives);
  }
  function enterTimeUpScreen() {
    operMode = GameModeValue;
    screenPhase = "timeUp";
    screenTimer = 120;
    soundEngine.areaMusicQueue = Silence;
    scroll.reset(0);
    drawTimeUpScreenToPpu(ppu, worldNumber, levelNumber, score, coins);
  }
  function enterGameOverScreen() {
    if (score > topScore) topScore = score;
    operMode = GameOverModeValue;
    screenPhase = "gameOver";
    screenTimer = 180;
    soundEngine.eventMusicQueue = GameOverMusic;
    scroll.reset(0);
    drawGameOverScreenToPpu(ppu, worldNumber, levelNumber, score, coins);
  }
  function playerLoseLife() {
    numberOfLives--;
    if (numberOfLives < 0) {
      if (gameTimerExpiredFlag) {
        gameTimerExpiredFlag = false;
        enterTimeUpScreen();
      } else {
        enterGameOverScreen();
      }
      return;
    }
    const hw = getHalfwayPage(worldNumber, levelNumber);
    halfwayPage = scroll.screenLeftPageLoc >= hw && hw > 0 ? hw : 0;
    if (gameTimerExpiredFlag) {
      gameTimerExpiredFlag = false;
      enterTimeUpScreen();
    } else {
      enterLivesScreen();
    }
  }
  function startNewGame() {
    worldNumber = titleStartWorld & 7;
    levelNumber = 0;
    areaNumber = 0;
    score = 0;
    coins = 0;
    numberOfLives = 2;
    halfwayPage = 0;
    gameTimerExpiredFlag = false;
    enterLivesScreen();
  }
  function addScore(points) {
    score += points;
    if (score > topScore) topScore = score;
    updateStatusBarNumbersInPpu(ppu, {
      worldNumber,
      levelNumber,
      score,
      coins,
      time: gameTime
    });
  }
  function addCoin() {
    coins++;
    soundEngine.square2SoundQueue |= Sfx_CoinGrab;
    if (coins >= 100) {
      coins = 0;
      numberOfLives++;
      soundEngine.square2SoundQueue |= Sfx_ExtraLife;
    }
    updateStatusBarNumbersInPpu(ppu, {
      worldNumber,
      levelNumber,
      score,
      coins,
      time: gameTime
    });
  }
  function handlePlayerInjury() {
    if (player.injuryTimer > 0 || player.gameEngineSubroutine === 11) return;
    if (player.playerStatus === 0) {
      soundEngine.eventMusicQueue |= DeathMusic;
      player.startDeath();
    } else {
      soundEngine.square1SoundQueue |= Sfx_PipeDown_Injury;
      player.playerStatus = 0;
      player.playerSize = 1;
      player.injuryTimer = 112;
    }
  }
  function stepFrame() {
    const joypadBits = input.readJoypadBits();
    const startPressed = (joypadBits & Start_Button) !== 0;
    const startEdge = startPressed && !prevStartPressed;
    prevStartPressed = startPressed;
    const selectPressed = (joypadBits & Select_Button) !== 0;
    const selectEdge = selectPressed && !prevSelectPressed;
    prevSelectPressed = selectPressed;
    if (screenPhase === "title") {
      frameCounter = frameCounter + 1 & 255;
      scroll.updateColorRotation(frameCounter, currentArea.areaType, ppu);
      soundEngine.step();
      if (selectEdge) {
        titleStartWorld = titleStartWorld + 1 & 7;
        updateStatusBarNumbersInPpu(ppu, {
          worldNumber: titleStartWorld,
          levelNumber: 0,
          score,
          coins,
          time: 0
        });
        ppu.writeBufferToScreen(new Uint8Array([32, 122, 67, 36, 0]));
      }
      if (startEdge || (joypadBits & A_Button) !== 0) {
        startNewGame();
      }
      return;
    }
    if (screenPhase === "lives") {
      frameCounter = frameCounter + 1 & 255;
      soundEngine.step();
      screenTimer--;
      if (screenTimer <= 0 || startEdge) {
        initLevel(halfwayPage);
      }
      return;
    }
    if (screenPhase === "timeUp") {
      frameCounter = frameCounter + 1 & 255;
      soundEngine.step();
      screenTimer--;
      if (screenTimer <= 0 || startEdge) {
        if (numberOfLives < 0) {
          enterGameOverScreen();
        } else {
          enterLivesScreen();
        }
      }
      return;
    }
    if (screenPhase === "gameOver") {
      frameCounter = frameCounter + 1 & 255;
      soundEngine.step();
      screenTimer--;
      if (screenTimer <= 0 || startEdge) {
        enterTitleScreen();
      }
      return;
    }
    if (startEdge) {
      gamePaused = !gamePaused;
      soundEngine.setPaused(gamePaused);
      soundEngine.square2SoundQueue |= Sfx_CoinGrab;
    }
    if (gamePaused) {
      soundEngine.step();
      return;
    }
    if (areaParser.vramBufferAddrCtrl === 6) {
      areaParser.flushVramBuffer2(ppu);
    }
    frameCounter = frameCounter + 1 & 255;
    scroll.updateColorRotation(frameCounter, currentArea.areaType, ppu);
    soundEngine.step();
    player.tickTimers();
    if (axePhase !== "none") {
      if (axePhase === "collapse") {
        axeTimer--;
        if (axeTimer <= 0) {
          axeTimer = 4;
          if (axeRemainingCols > 0) {
            areaParser.setBlockBufferByte(axeBridgePage, axeBridgeCol, 8, 0);
            writeMetatileToPpu(ppu, axeBridgePage, axeBridgeCol, 8, 0);
            soundEngine.noiseSoundQueue |= Sfx_BrickShatter;
            axeBridgeCol--;
            if (axeBridgeCol < 0) {
              axeBridgeCol = 15;
              axeBridgePage--;
            }
            axeRemainingCols--;
          } else {
            enemies.dropBowserIntoLava();
            addScore(5e3);
            worldObjects.spawnFloateyNumber(5e3, player.worldX - 48, 128);
            soundEngine.eventMusicQueue |= worldNumber === 7 ? VictoryMusic : EndOfCastleMusic;
            scroll.scrollLock = false;
            axePhase = "walkToToad";
            axeTimer = worldNumber === 7 ? 300 : 210;
          }
        }
        enemies.update(frameCounter, player, scroll, areaParser);
        return;
      }
      if (axePhase === "walkToToad") {
        const msgThreshold = worldNumber === 7 ? 200 : 130;
        if (axeTimer > msgThreshold) {
          player.update(1, scroll, areaParser);
        } else if (axeTimer === msgThreshold) {
          player.xSpeed = 0;
          player.xSpeedAbsolute = 0;
          player.playerGfxOffset = player.playerSize === 0 ? 200 : 184;
          if (worldNumber === 7) {
            writePrincessVictoryMessagesToPpu(ppu, scroll.nameTableSelect);
          } else {
            writeCastleVictoryMessagesToPpu(ppu, scroll.nameTableSelect);
          }
        }
        enemies.update(frameCounter, player, scroll, areaParser);
        scroll.updateAreaParserStreaming(areaParser);
        axeTimer--;
        if (axeTimer <= 0) {
          axePhase = "done";
          halfwayPage = 0;
          levelNumber = 0;
          worldNumber = worldNumber + 1 & 7;
          enterLivesScreen();
        }
        return;
      }
    }
    if (pipePhase !== "none") {
      if (pipePhase === "down") {
        player.y = player.y + 1 & 255;
        player.playerGfxOffset = player.playerSize === 0 ? 200 : 184;
        player.updateRelativePosition(scroll);
        pipeTimer--;
        if (pipeTimer <= 0) {
          if (pipeWarpWorld !== null) {
            worldNumber = pipeWarpWorld;
            levelNumber = 0;
            halfwayPage = 0;
            pipeWarpWorld = null;
            pipePhase = "none";
            enterLivesScreen();
            return;
          }
          const dest = getAreaDataAddrs(pipeTargetPointer);
          loadArea(dest, pipeTargetPage, false, "drop");
          queueAreaMusicForCurrentArea();
        }
        return;
      }
      if (pipePhase === "side") {
        if ((frameCounter & 1) === 0) {
          player.x = player.x + 1 & 255;
        }
        const walkBase = player.playerSize === 0 ? 0 : 96;
        player.playerGfxOffset = walkBase + ((frameCounter >> 2) % 3 << 3);
        player.updateRelativePosition(scroll);
        pipeTimer--;
        if (pipeTimer <= 0) {
          const dest = getAreaDataAddrs(pipeTargetPointer);
          loadArea(dest, pipeTargetPage, false, "pipeUp");
          queueAreaMusicForCurrentArea();
        }
        return;
      }
      if (pipePhase === "upExit") {
        player.y = player.y - 1 & 255;
        player.playerGfxOffset = player.playerSize === 0 ? 200 : 184;
        player.updateRelativePosition(scroll);
        pipeTimer--;
        if (pipeTimer <= 0) {
          pipePhase = "none";
          pipeClipY = 240;
        }
        return;
      }
    }
    if (!player.dead && !worldObjects.flagpoleTriggered && gameTime > 0) {
      timerSubFrames--;
      if (timerSubFrames <= 0) {
        timerSubFrames = 24;
        gameTime--;
        updateStatusBarNumbersInPpu(ppu, {
          worldNumber,
          levelNumber,
          score,
          coins,
          time: gameTime
        });
        if (gameTime === 0) {
          gameTimerExpiredFlag = true;
          soundEngine.eventMusicQueue |= DeathMusic;
          player.startDeath();
        }
      }
    }
    const worldCb = {
      onAddScore: (pts) => addScore(pts),
      onAddCoin: () => addCoin(),
      onEnemyBumpAbove: (page, col, row) => enemies.bumpEnemiesAboveBlock(page, col, row, {
        onAddScore: (pts) => addScore(pts),
        onEnemySmack: () => {
          soundEngine.square1SoundQueue |= Sfx_EnemySmack;
        }
      }),
      onPowerUpCollected: (type) => {
        if (type === 3) numberOfLives++;
        if (type === 2) soundEngine.areaMusicQueue = StarPowerMusic;
        soundEngine.square2SoundQueue |= type === 3 ? Sfx_ExtraLife : Sfx_PowerUpGrab;
      },
      onBlockBump: () => {
        soundEngine.square1SoundQueue |= Sfx_Bump;
      },
      onBrickShatter: () => {
        soundEngine.noiseSoundQueue |= Sfx_BrickShatter;
      },
      onPowerUpSpawn: () => {
        soundEngine.square2SoundQueue |= Sfx_GrowPowerUp;
      },
      onVineSpawn: () => {
        soundEngine.square2SoundQueue |= Sfx_GrowVine;
      },
      onFlagpoleStart: () => {
        soundEngine.square1SoundQueue |= Sfx_Flagpole;
      },
      onEndOfLevelMusic: () => {
        soundEngine.eventMusicQueue |= EndOfLevelMusic;
      }
    };
    if (player.injuryTimer > 0) player.injuryTimer--;
    if (player.starInvincibleTimer > 0 && (frameCounter & 21) === 0) {
      player.starInvincibleTimer--;
      if (player.starInvincibleTimer === 0) {
        queueAreaMusicForCurrentArea();
      }
    }
    if (!worldObjects.flagpoleTriggered) {
      const bPressed = (joypadBits & B_Button) !== 0;
      const bWasPressed = (player.previousABButtons & B_Button) !== 0;
      if (bPressed && !bWasPressed && worldObjects.tryThrowFireball(player)) {
        soundEngine.square1SoundQueue |= Sfx_Fireball;
      }
      player.update(joypadBits, scroll, areaParser, {
        onJump: (isBig) => {
          soundEngine.square1SoundQueue |= isBig ? Sfx_BigJump : Sfx_SmallJump;
        },
        onSolidHeadBump: () => {
          soundEngine.square1SoundQueue |= Sfx_Bump;
        },
        onHeadBump: (probe) => worldObjects.handleHeadBump(probe, player, areaParser, ppu, worldCb),
        onCoinTouched: (probe) => worldObjects.collectFloatingCoin(probe, areaParser, ppu, worldCb),
        onFlagpoleTouched: (probe) => worldObjects.triggerFlagpole(probe, player, scroll, worldCb),
        onClimbTop: () => {
          if (enemies.warpAreaPointer === null) return;
          const dest = getAreaDataAddrs(enemies.warpAreaPointer);
          loadArea(dest, enemies.warpEntrancePage, false, "drop");
          queueAreaMusicForCurrentArea();
        },
        onAxeTouched: (probe) => {
          if (axePhase !== "none") return;
          areaParser.setBlockBufferByte(probe.page, probe.col, 6, 0);
          writeMetatileToPpu(ppu, probe.page, probe.col, 6, 0);
          const chainCol = probe.col > 0 ? probe.col - 1 : 15;
          const chainPage = probe.col > 0 ? probe.page : probe.page - 1;
          areaParser.setBlockBufferByte(chainPage, chainCol, 7, 0);
          writeMetatileToPpu(ppu, chainPage, chainCol, 7, 0);
          axeBridgeCol = chainCol;
          axeBridgePage = chainPage;
          axeRemainingCols = 13;
          axeTimer = 4;
          axePhase = "collapse";
          player.xSpeed = 0;
          player.xSpeedAbsolute = 0;
        },
        onVerticalPipeEnter: (probe) => {
          if (warpZoneActive) {
            const idx = player.relXPos < 96 ? 0 : player.relXPos < 160 ? 1 : 2;
            const targetW = warpZoneWorlds[idx];
            if (targetW > 0) {
              soundEngine.square1SoundQueue |= Sfx_PipeDown_Injury;
              pipeWarpWorld = targetW - 1;
              pipePhase = "down";
              pipeTimer = 32;
              pipeClipY = (probe.row + 2) * 16;
              player.xSpeed = 0;
              player.xSpeedAbsolute = 0;
              return;
            }
          }
          if (enemies.warpAreaPointer === null) return;
          soundEngine.square1SoundQueue |= Sfx_PipeDown_Injury;
          pipeWarpWorld = null;
          pipeTargetPointer = enemies.warpAreaPointer;
          pipeTargetPage = enemies.warpEntrancePage;
          pipePhase = "down";
          pipeTimer = 32;
          pipeClipY = (probe.row + 2) * 16;
          player.xSpeed = 0;
          player.xSpeedAbsolute = 0;
        },
        onSidePipeEnter: () => {
          if (enemies.warpAreaPointer === null) return;
          soundEngine.square1SoundQueue |= Sfx_PipeDown_Injury;
          pipeTargetPointer = enemies.warpAreaPointer;
          pipeTargetPage = enemies.warpEntrancePage;
          pipePhase = "side";
          pipeTimer = 32;
          player.xSpeed = 0;
          player.xSpeedAbsolute = 0;
        },
        onPitDeath: () => {
          soundEngine.eventMusicQueue |= DeathMusic;
          playerLoseLife();
        }
      });
    }
    worldObjects.update(
      frameCounter,
      player,
      scroll,
      areaParser,
      ppu,
      worldCb,
      () => {
        if (gameTime > 0) {
          gameTime--;
          if ((gameTime & 3) === 0) soundEngine.square2SoundQueue |= Sfx_TimerTick;
          updateStatusBarNumbersInPpu(ppu, {
            worldNumber,
            levelNumber,
            score,
            coins,
            time: gameTime
          });
          return true;
        }
        return false;
      },
      enemies
    );
    if (!worldObjects.flagpoleTriggered) {
      enemies.update(frameCounter, player, scroll, areaParser, {
        onAddScore: (pts, wx, wy) => {
          addScore(pts);
          worldObjects.spawnFloateyNumber(pts, wx, wy);
        },
        onEnemyStomp: () => {
          soundEngine.square1SoundQueue |= Sfx_EnemyStomp;
        },
        onEnemySmack: () => {
          soundEngine.square1SoundQueue |= Sfx_EnemySmack;
        },
        onPlayerInjured: () => handlePlayerInjury()
      });
    }
    if (player.dead) {
      playerLoseLife();
      return;
    }
    if (worldObjects.levelComplete) {
      halfwayPage = 0;
      levelNumber++;
      if (levelNumber >= 4) {
        levelNumber = 0;
        worldNumber = worldNumber + 1 & 7;
      }
      enterLivesScreen();
      return;
    }
    scroll.updateAreaParserStreaming(areaParser);
    if (areaParser.state.warpZoneTriggered && !warpZoneActive) {
      warpZoneActive = true;
      enemies.clearPiranhaPlants();
      warpZoneWorlds = worldNumber === 0 ? [4, 3, 2] : [8, 7, 6];
      writeWarpZoneWelcomeToPpu(ppu, scroll.nameTableSelect, warpZoneWorlds);
    }
    if (areaParser.state.loopCommand !== 0 && areaParser.currentColumnPos === 0) {
      const pPage = areaParser.currentPageLoc;
      let matchIdx = -1;
      for (let i = LoopCmdWorldNumber.length - 1; i >= 0; i--) {
        if (LoopCmdWorldNumber[i] === worldNumber && LoopCmdPageNumber[i] === pPage) {
          matchIdx = i;
          break;
        }
      }
      if (matchIdx >= 0) {
        const correct = player.y === LoopCmdYPosition[matchIdx] && player.playerState === 0;
        let doLoop = false;
        if (worldNumber === 6) {
          if (correct) multiLoopCorrectCntr++;
          multiLoopPassCntr++;
          if (multiLoopPassCntr >= 3) {
            doLoop = multiLoopCorrectCntr < 3;
            multiLoopPassCntr = 0;
            multiLoopCorrectCntr = 0;
          }
        } else {
          doLoop = !correct;
        }
        if (doLoop) {
          player.pageLoc = Math.max(0, player.pageLoc - 4);
          scroll.screenLeftPageLoc = Math.max(0, scroll.screenLeftPageLoc - 4);
          scroll.nameTableSelect = scroll.screenLeftPageLoc & 1;
          scroll.updateScreenRightEdge();
          areaParser.execLoopback(AreaDataOfsLoopback[matchIdx]);
          enemies.reset(currentArea.enemyData, worldNumber);
        }
        areaParser.state.loopCommand = 0;
      }
    }
  }
  function render() {
    const palettes = ppu.getResolvedPalettes();
    ppu.renderBackground(ctx, scroll.horizontalScroll, scroll.nameTableSelect, 32, palettes);
    if (screenPhase === "title") {
      renderPlayerFromGfxTable(ctx, 40, 176, palettes, 184, 1, 0, false);
      return;
    }
    if (screenPhase === "lives") {
      renderPlayerFromGfxTable(ctx, 88, 96, palettes, 184, 1, 0, false);
      return;
    }
    if (screenPhase === "timeUp" || screenPhase === "gameOver") {
      return;
    }
    worldObjects.render(ctx, frameCounter, scroll, palettes);
    enemies.render(ctx, frameCounter, scroll, palettes);
    const hideInCastle = worldObjects.flagpolePhase === "tallyTimer" || worldObjects.flagpolePhase === "complete";
    const blinkSkip = player.injuryTimer > 0 && (frameCounter & 1) !== 0;
    if (!blinkSkip && !hideInCastle) {
      let marioPal = player.playerStatus === 2 ? 2 : 0;
      if (player.starInvincibleTimer > 0) {
        const shift = player.starInvincibleTimer >= 8 ? 1 : 2;
        marioPal = frameCounter >> shift & 3;
      }
      if (pipePhase === "down" || pipePhase === "upExit") {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, 256, pipeClipY);
        ctx.clip();
        renderPlayerFromGfxTable(
          ctx,
          player.relXPos,
          player.relYPos,
          palettes,
          player.playerGfxOffset,
          player.facingDir,
          marioPal,
          player.gameEngineSubroutine === 11
        );
        ctx.restore();
      } else if (pipePhase === "side") {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, 208, 240);
        ctx.clip();
        renderPlayerFromGfxTable(
          ctx,
          player.relXPos,
          player.relYPos,
          palettes,
          player.playerGfxOffset,
          player.facingDir,
          marioPal,
          player.gameEngineSubroutine === 11
        );
        ctx.restore();
      } else {
        renderPlayerFromGfxTable(
          ctx,
          player.relXPos,
          player.relYPos,
          palettes,
          player.playerGfxOffset,
          player.facingDir,
          marioPal,
          player.gameEngineSubroutine === 11
        );
      }
    }
  }
  enterTitleScreen();
  render();
  var lastTime = performance.now();
  var accumulator = 0;
  var pausedForTest = false;
  function loop(now) {
    if (window.__mariobenchPaused) { if (__mariobenchChrDirty) { __mariobenchChrDirty = false; render(); } requestAnimationFrame(loop); return; }
    if (!pausedForTest) {
      const dt = Math.min(100, now - lastTime);
      lastTime = now;
      accumulator += dt;
      while (accumulator >= FRAME_MS) {
        stepFrame();
        accumulator -= FRAME_MS;
      }
      render();
    } else {
      lastTime = now;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  window.__mario = {
    setInput: (mask) => input.setOverride(mask),
    stepFrames: (n) => {
      pausedForTest = true;
      for (let i = 0; i < n; i++) stepFrame();
      render();
    },
    resume: () => {
      pausedForTest = false;
      lastTime = performance.now();
    },
    reset: () => {
      worldNumber = 0;
      levelNumber = 0;
      areaNumber = 0;
      score = 0;
      coins = 0;
      numberOfLives = 2;
      halfwayPage = 0;
      initLevel(0);
      render();
    },
    loadWorldLevel: (world, level, startPage = 0) => {
      worldNumber = world;
      levelNumber = level;
      halfwayPage = 0;
      initLevel(startPage);
      render();
    },
    showTitleScreen: () => {
      enterTitleScreen();
      render();
    },
    showLivesScreen: () => {
      enterLivesScreen();
      render();
    },
    showGameOverScreen: () => {
      enterGameOverScreen();
      render();
    },
    setPlayerStatus: (status) => {
      player.playerStatus = status;
      player.playerSize = status === 0 ? 1 : 0;
    },
    enterSubareaForTest: (areaPtr, page = 0) => {
      const dest = getAreaDataAddrs(areaPtr);
      loadArea(dest, page, false, "drop");
      render();
    },
    getState: () => ({
      frameCounter,
      operMode,
      screenPhase,
      gamePaused,
      numberOfLives,
      topScore,
      halfwayPage,
      areaType: currentArea.areaType,
      areaPointer: currentArea.areaPointer,
      pipePhase,
      warpAreaPointer: enemies.warpAreaPointer,
      warpEntrancePage: enemies.warpEntrancePage,
      worldX: player.worldX,
      x: player.x,
      pageLoc: player.pageLoc,
      y: player.y,
      yHighPos: player.yHighPos,
      relX: player.relXPos,
      relY: player.relYPos,
      xSpeed: player.xSpeed,
      ySpeed: player.ySpeed,
      playerState: player.playerState,
      playerSize: player.playerSize,
      playerStatus: player.playerStatus,
      facingDir: player.facingDir,
      gfxOffset: player.playerGfxOffset,
      scrollX: scroll.worldLeftX,
      horizontalScroll: scroll.horizontalScroll,
      nameTableSelect: scroll.nameTableSelect,
      parserPage: areaParser.currentPageLoc,
      parserCol: areaParser.currentColumnPos,
      score,
      coins,
      gameTime,
      powerUp: worldObjects.powerUp ? { type: worldObjects.powerUp.type, worldX: worldObjects.powerUp.worldX, y: worldObjects.powerUp.y, emerging: worldObjects.powerUp.emerging } : null,
      fireballs: worldObjects.fireballs.filter((fb) => fb.state !== 0).map((fb) => ({ state: fb.state, worldX: fb.pageLoc * 256 + fb.x, y: fb.y })),
      floateyCount: worldObjects.floateyNumbers.length,
      flagpolePhase: worldObjects.flagpolePhase,
      levelComplete: worldObjects.levelComplete,
      enemies: enemies.slots.filter((e) => e.active).map((e) => ({ id: e.id, state: e.state, worldX: e.pageLoc * 256 + e.x, y: e.y }))
    })
  };
})();
