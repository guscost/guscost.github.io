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
    constructor(areaData2, header2, areaType, worldNumber2) {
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
      // AreaParserTaskHandler / RenderAreaGraphics / RenderAttributeTables state
      this.areaParserTaskNum = 0;
      this.blockBufferColumnPos = 0;
      this.blockBuffer = new Uint8Array(32 * 13);
      this.currentNTAddrHigh = 32;
      this.currentNTAddrLow = 128;
      // row 4 col 0 (directly beneath the 4-row status bar)
      this.attributeBuffer = new Uint8Array(7);
      this.areaData = areaData2;
      this.areaType = areaType;
      this.worldNumber = worldNumber2;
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
    const { len: remaining } = s.chkLrgObjFixedLength(x, 1);
    const { row, len } = s.getLrgObjAttrib(x);
    const height = len & 7;
    const pipeDataIdx = remaining + ((len & 8) === 0 ? 4 : 0);
    const topTile = VerticalPipeData[pipeDataIdx];
    const shaftTile = VerticalPipeData[pipeDataIdx + 2];
    s.metatileBuffer[row] = topTile;
    if (row + 1 < 13 && height > 0) {
      s.renderUnderPart(row + 1, height - 1, shaftTile);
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
  function incrementColumnPos(s) {
    s.currentColumnPos++;
    if ((s.currentColumnPos & 15) === 0) {
      s.currentColumnPos = 0;
      s.currentPageLoc++;
    }
    s.blockBufferColumnPos = s.blockBufferColumnPos + 1 & 31;
  }
  function renderAreaGraphics(s, vramBuffer2) {
    const isRightCol = (s.currentColumnPos & 1) !== 0;
    const pairOffset = (s.areaParserTaskNum & 1 ^ 1) << 1;
    let bufIdx = vramBuffer2.offset;
    vramBuffer2.bytes[bufIdx] = s.currentNTAddrHigh;
    vramBuffer2.bytes[bufIdx + 1] = s.currentNTAddrLow;
    vramBuffer2.bytes[bufIdx + 2] = 154;
    let attrRow = 0;
    for (let row = 0; row < 13; row++) {
      const metatileByte = s.metatileBuffer[row];
      const paletteGroup = (metatileByte & 192) >> 6;
      const metatileId = metatileByte & 63;
      const table = PALETTE_TABLES[paletteGroup];
      const tileOffset = (metatileId << 2) + pairOffset;
      vramBuffer2.bytes[bufIdx + 3] = table[tileOffset] ?? 0;
      vramBuffer2.bytes[bufIdx + 4] = table[tileOffset + 1] ?? 0;
      let shiftedAttr = 0;
      const isBottomRow = (row & 1) !== 0;
      if (!isRightCol) {
        if (!isBottomRow) {
          shiftedAttr = paletteGroup;
        } else {
          shiftedAttr = paletteGroup << 4;
          attrRow++;
        }
      } else {
        if (!isBottomRow) {
          shiftedAttr = paletteGroup << 2;
        } else {
          shiftedAttr = paletteGroup << 6;
          attrRow++;
        }
      }
      const targetAttrRow = !isBottomRow ? attrRow : attrRow - 1;
      s.attributeBuffer[targetAttrRow] |= shiftedAttr;
      bufIdx += 2;
    }
    bufIdx += 3;
    vramBuffer2.bytes[bufIdx] = 0;
    vramBuffer2.offset = bufIdx;
    s.currentNTAddrLow = s.currentNTAddrLow + 1 & 255;
    if ((s.currentNTAddrLow & 31) === 0) {
      s.currentNTAddrLow = 128;
      s.currentNTAddrHigh ^= 4;
    }
    vramBuffer2.addrCtrl = 6;
  }
  function renderAttributeTables(s, vramBuffer2) {
    const coarseX = s.currentNTAddrLow & 31;
    const borrowed = coarseX < 4;
    const backX = coarseX - 4 & 31;
    const attrHighBase = borrowed ? s.currentNTAddrHigh ^ 4 : s.currentNTAddrHigh;
    const attrHigh = attrHighBase & 4 | 35;
    let attrLow = (backX >> 2) + 192;
    let bufIdx = vramBuffer2.offset;
    for (let x = 0; x < 7; x++) {
      attrLow = attrLow + 8 & 255;
      vramBuffer2.bytes[bufIdx] = attrHigh;
      vramBuffer2.bytes[bufIdx + 1] = attrLow;
      vramBuffer2.bytes[bufIdx + 2] = 1;
      vramBuffer2.bytes[bufIdx + 3] = s.attributeBuffer[x];
      s.attributeBuffer[x] = 0;
      bufIdx += 4;
    }
    vramBuffer2.bytes[bufIdx] = 0;
    vramBuffer2.offset = bufIdx;
    vramBuffer2.addrCtrl = 6;
  }
  var AreaParser = class {
    constructor(objectData, header2, areaType, worldNumber2) {
      this.state = new AreaParserState(objectData, header2, areaType, worldNumber2);
    }
    get taskNum() {
      return this.state.areaParserTaskNum;
    }
    get currentColumnPos() {
      return this.state.currentColumnPos;
    }
    get currentPageLoc() {
      return this.state.currentPageLoc;
    }
    get currentNTAddr() {
      return this.state.currentNTAddrHigh << 8 | this.state.currentNTAddrLow;
    }
    get metatileBuffer() {
      return this.state.metatileBuffer;
    }
    /** Samples the circular 32-column block buffer (Block_Buffer_1/2) at a world metatile position. */
    getMetatile(worldMetatileCol, row) {
      if (row < 0 || row >= 13) return 0;
      const col = (worldMetatileCol % 32 + 32) % 32;
      return this.state.blockBuffer[col * 13 + row];
    }
    /** Writes a metatile byte into the circular 32-column block buffer (e.g. converting '?' to empty $c4). */
    setMetatile(worldMetatileCol, row, metatileByte) {
      if (row < 0 || row >= 13) return;
      const col = (worldMetatileCol % 32 + 32) % 32;
      this.state.blockBuffer[col * 13 + row] = metatileByte & 255;
    }
    /** Runs a single step of AreaParserTaskHandler, queuing VRAM updates into `vramBuffer`. */
    stepTask(vramBuffer2) {
      const s = this.state;
      if (s.areaParserTaskNum === 0) {
        s.areaParserTaskNum = 8;
      }
      const taskIdx = s.areaParserTaskNum - 1;
      switch (taskIdx) {
        case 7:
        case 3:
          renderSceneryTerrain(s);
          processAreaData(s);
          {
            const base = (s.blockBufferColumnPos & 31) * 13;
            s.blockBuffer.set(s.metatileBuffer, base);
          }
          break;
        case 6:
        case 5:
        case 2:
        case 1:
          renderAreaGraphics(s, vramBuffer2);
          break;
        case 4:
        case 0:
          incrementColumnPos(s);
          break;
      }
      s.areaParserTaskNum--;
      if (s.areaParserTaskNum === 0) {
        renderAttributeTables(s, vramBuffer2);
      }
      return taskIdx;
    }
  };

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

  // src/nametableModel.ts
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
  function resolvePalettes(data, backdropColor2) {
    const bg = [];
    const sprite = [];
    for (let p = 0; p < PALETTES_PER_GROUP; p++) {
      const off = HEADER_LEN + p * COLORS_PER_PALETTE;
      bg.push([backdropColor2, data[off + 1], data[off + 2], data[off + 3]]);
    }
    for (let p = 0; p < PALETTES_PER_GROUP; p++) {
      const off = HEADER_LEN + PALETTES_PER_GROUP * COLORS_PER_PALETTE + p * COLORS_PER_PALETTE;
      sprite.push([backdropColor2, data[off + 1], data[off + 2], data[off + 3]]);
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
  function renderBackground(ctx2, nametable, palettes2, scrollPixelX = 0, overlay) {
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
    const wrapTileX = (source, tx) => {
      const w = source.widthTiles;
      return (tx % w + w) % w;
    };
    const drawTileGridFixed = (source, tileRowStart, tileRowEnd, tileOffsetX) => {
      for (let ty = tileRowStart; ty < tileRowEnd; ty++) {
        for (let screenTx = 0; screenTx < VISIBLE_WIDTH_TILES; screenTx++) {
          const tx = wrapTileX(source, screenTx + tileOffsetX);
          const tileIndex = source.getTile(tx, ty);
          const paletteIndex = source.getPalette(tx, ty);
          const pixels = decodeTile(tileIndex);
          const palette = palettes2.bg[paletteIndex];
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
          const tx = wrapTileX(source, tileBase + strip);
          const tileIndex = source.getTile(tx, ty);
          const paletteIndex = source.getPalette(tx, ty);
          const pixels = decodeTile(tileIndex);
          const palette = palettes2.bg[paletteIndex];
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

  // src/constants/enemyIds.ts
  var Goomba = 6;

  // src/metatileResolver.ts
  var PALETTE_TABLES2 = [Palette0_MTiles, Palette1_MTiles, Palette2_MTiles, Palette3_MTiles];
  function resolveMetatileByte(byte) {
    const paletteIndex = (byte & 192) >> 6;
    const id = byte & 63;
    const table = PALETTE_TABLES2[paletteIndex];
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
  function toSigned8(v) {
    const b = v & 255;
    return b >= 128 ? b - 256 : b;
  }
  function createPlayer(startX = 40, startY = 192) {
    return {
      xPos: startX & 255,
      pageLoc: startX >> 8,
      xMoveForce: 0,
      xSpeed: 0,
      xSpeedForce: 0,
      yPos: startY,
      yMoveForce: 0,
      ySpeed: 0,
      verticalForce: JumpMForceData[0],
      verticalForceDown: FallMForceData[0],
      jumpSwimTimer: 0,
      runningTimer: 0,
      inAir: false,
      facingDir: 1,
      movingDir: 0,
      prevJump: false,
      maxLeftSpeed: toSigned8(MaxLeftXSpdData[1]),
      maxRightSpeed: toSigned8(MaxRightXSpdData[1]),
      frictionAdderLow: FrictionData[1],
      frictionAdderHigh: 0,
      walkAnimTimer: 0,
      walkFrame: 0,
      skidding: false
    };
  }
  function getPlayerWorldX(p) {
    return (p.pageLoc << 8) + p.xPos;
  }
  function setPlayerWorldX(p, worldX) {
    const clamped = Math.max(0, worldX);
    p.pageLoc = clamped >> 8;
    p.xPos = clamped & 255;
  }
  function getPlayerPose(p) {
    if (p.inAir) return "jump";
    if (p.skidding) return "skid";
    if (Math.abs(p.xSpeed) === 0 && p.xSpeedForce === 0) return "standing";
    if (p.walkFrame === 0) return "walk1";
    if (p.walkFrame === 1) return "walk2";
    return "walk3";
  }
  function isSolidAtPixel(sample, worldX, y) {
    if (y < 32) return false;
    const col = Math.floor(worldX / 16);
    const row = Math.floor((y - 32) / 16);
    if (row < 0 || row >= 13) return false;
    return isSolidMetatileByte(sample(col, row));
  }
  function updatePlayer(p, input2, sample, screenLeftWorldX, onHeadHit) {
    const prevWorldX = getPlayerWorldX(p);
    const lrDir = input2.right && !input2.left ? 1 : input2.left && !input2.right ? 2 : 0;
    const xSpeedAbs = Math.abs(p.xSpeed);
    if (input2.jump && !p.prevJump && !p.inAir) {
      let idx = 0;
      if (xSpeedAbs >= 9) idx++;
      if (xSpeedAbs >= 16) idx++;
      if (xSpeedAbs >= 25) idx++;
      if (xSpeedAbs >= 28) idx++;
      p.jumpSwimTimer = 32;
      p.verticalForce = JumpMForceData[idx];
      p.verticalForceDown = FallMForceData[idx];
      p.yMoveForce = InitMForceData[idx];
      p.ySpeed = toSigned8(PlayerYSpdData[idx]);
      p.inAir = true;
    }
    p.prevJump = input2.jump;
    if (p.runningTimer > 0) p.runningTimer--;
    let speedTableIdx = 0;
    let frictionIdx = 0;
    if (p.inAir) {
      if (xSpeedAbs < 25) {
        speedTableIdx = 1;
        frictionIdx = 1;
      }
    } else {
      if (lrDir !== 0 && lrDir === p.movingDir && input2.run) {
        p.runningTimer = 10;
      } else if (p.runningTimer === 0) {
        speedTableIdx = 1;
        frictionIdx = 1;
      }
    }
    if (frictionIdx === 1 && xSpeedAbs >= 33) {
      frictionIdx = 2;
    }
    p.maxLeftSpeed = toSigned8(MaxLeftXSpdData[speedTableIdx]);
    p.maxRightSpeed = toSigned8(MaxRightXSpdData[speedTableIdx]);
    p.frictionAdderLow = FrictionData[frictionIdx];
    p.frictionAdderHigh = 0;
    p.skidding = false;
    if (lrDir !== 0) {
      if (!p.inAir) p.facingDir = lrDir;
      const isSkid = !p.inAir && (lrDir === 1 && p.xSpeed < 0 || lrDir === 2 && p.xSpeed > 0);
      if (isSkid) {
        const doubled = p.frictionAdderLow << 1;
        p.frictionAdderLow = doubled & 255;
        p.frictionAdderHigh = doubled >> 8 & 255;
        p.skidding = true;
      }
      const accel16 = p.frictionAdderHigh << 8 | p.frictionAdderLow;
      if (lrDir === 1) {
        const next = p.xSpeedForce + accel16;
        p.xSpeed += next >> 8;
        p.xSpeedForce = next & 255;
        if (p.xSpeed > p.maxRightSpeed) {
          p.xSpeed = p.maxRightSpeed;
          p.xSpeedForce = 0;
        }
        if (p.xSpeed > 0) p.movingDir = 1;
      } else {
        const next = p.xSpeedForce - accel16;
        const borrow = next < 0 ? -Math.ceil(-next / 256) : next >> 8;
        p.xSpeed += borrow;
        p.xSpeedForce = (next % 256 + 256) % 256;
        if (p.xSpeed < p.maxLeftSpeed) {
          p.xSpeed = p.maxLeftSpeed;
          p.xSpeedForce = 0;
        }
        if (p.xSpeed < 0) p.movingDir = 2;
      }
    } else if (!p.inAir) {
      const decel = p.frictionAdderLow;
      if (p.xSpeed > 0) {
        const next = p.xSpeedForce - decel;
        const borrow = next < 0 ? -Math.ceil(-next / 256) : 0;
        p.xSpeed += borrow;
        p.xSpeedForce = (next % 256 + 256) % 256;
        if (p.xSpeed < 0) {
          p.xSpeed = 0;
          p.xSpeedForce = 0;
          p.movingDir = 0;
        }
      } else if (p.xSpeed < 0) {
        const next = p.xSpeedForce + decel;
        p.xSpeed += next >> 8;
        p.xSpeedForce = next & 255;
        if (p.xSpeed > 0) {
          p.xSpeed = 0;
          p.xSpeedForce = 0;
          p.movingDir = 0;
        }
      } else {
        p.xSpeedForce = 0;
        p.movingDir = 0;
      }
    }
    const subX = p.xMoveForce + ((p.xSpeed & 15) << 4);
    const carryX = subX >> 8;
    p.xMoveForce = subX & 255;
    const dx = (p.xSpeed >> 4) + carryX;
    let worldX = prevWorldX + dx;
    if (worldX < screenLeftWorldX) {
      worldX = screenLeftWorldX;
      if (p.xSpeed < 0) {
        p.xSpeed = 0;
        p.xSpeedForce = 0;
        p.xMoveForce = 0;
      }
    }
    if (dx > 0) {
      if (isSolidAtPixel(sample, worldX + 13, p.yPos + 4) || isSolidAtPixel(sample, worldX + 13, p.yPos + 14)) {
        worldX = Math.floor((worldX + 13) / 16) * 16 - 14;
        p.xSpeed = 0;
        p.xSpeedForce = 0;
        p.xMoveForce = 0;
      }
    } else if (dx < 0) {
      if (isSolidAtPixel(sample, worldX + 2, p.yPos + 4) || isSolidAtPixel(sample, worldX + 2, p.yPos + 14)) {
        worldX = (Math.floor((worldX + 2) / 16) + 1) * 16 - 2;
        p.xSpeed = 0;
        p.xSpeedForce = 0;
        p.xMoveForce = 0;
      }
    }
    setPlayerWorldX(p, worldX);
    if (p.jumpSwimTimer > 0) p.jumpSwimTimer--;
    if (p.inAir) {
      const gravity = p.ySpeed < 0 && input2.jump ? p.verticalForce : p.verticalForceDown;
      const nextForce = p.yMoveForce + gravity;
      p.ySpeed += nextForce >> 8;
      p.yMoveForce = nextForce & 255;
      if (p.ySpeed > 4) {
        p.ySpeed = 4;
        p.yMoveForce = 0;
      }
    }
    p.yPos += p.ySpeed;
    if (p.ySpeed < 0) {
      const headLeftSolid = isSolidAtPixel(sample, worldX + 4, p.yPos);
      const headRightSolid = isSolidAtPixel(sample, worldX + 11, p.yPos);
      if (headLeftSolid || headRightSolid) {
        const hitX = headLeftSolid && headRightSolid ? worldX + 8 : headLeftSolid ? worldX + 4 : worldX + 11;
        const hitCol = Math.floor(hitX / 16);
        const hitRow = Math.floor((p.yPos - 32) / 16);
        const hitByte = sample(hitCol, hitRow);
        p.yPos = (Math.floor(p.yPos / 16) + 1) * 16;
        p.ySpeed = 0;
        p.yMoveForce = 0;
        onHeadHit?.(hitCol, hitRow, hitByte);
      }
    }
    const standingOnGround = isSolidAtPixel(sample, worldX + 4, p.yPos + 16) || isSolidAtPixel(sample, worldX + 11, p.yPos + 16);
    if (p.ySpeed >= 0 && standingOnGround) {
      p.yPos = Math.floor((p.yPos + 16) / 16) * 16 - 16;
      p.ySpeed = 0;
      p.yMoveForce = 0;
      p.inAir = false;
    } else if (!standingOnGround && !p.inAir) {
      p.inAir = true;
      p.verticalForce = JumpMForceData[0];
      p.verticalForceDown = FallMForceData[0];
    }
    if (p.yPos > 240) {
      p.yPos = 192;
      p.ySpeed = 0;
      p.yMoveForce = 0;
      p.inAir = false;
    }
    if (!p.inAir && Math.abs(p.xSpeed) > 0) {
      const interval = Math.max(2, 7 - Math.floor(Math.abs(p.xSpeed) / 8));
      p.walkAnimTimer++;
      if (p.walkAnimTimer >= interval) {
        p.walkAnimTimer = 0;
        p.walkFrame = (p.walkFrame + 1) % 3;
      }
    } else {
      p.walkAnimTimer = 0;
      p.walkFrame = 0;
    }
    const playerXScroll = worldX - prevWorldX;
    if (playerXScroll <= 0) return 0;
    const screenX = worldX - screenLeftWorldX;
    if (screenX < 80) return 0;
    if (screenX < 112) {
      return playerXScroll < 2 ? playerXScroll : playerXScroll - 1;
    }
    return playerXScroll;
  }

  // src/spriteRenderer.ts
  var MarioPoses = {
    standing: [58, 55, 79, 79],
    walk1: [50, 51, 52, 53],
    walk2: [54, 55, 56, 57],
    walk3: [58, 55, 59, 60],
    skid: [61, 62, 63, 64],
    jump: [50, 65, 66, 67]
  };
  var GoombaPose = [112, 113, 114, 115];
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
  function renderMarioStanding(ctx2, x, y, palettes2, paletteIndex = 0) {
    const palette = palettes2.sprite[paletteIndex];
    const [tl, tr, bl, br] = MarioPoses.standing;
    drawTile(ctx2, tl, x, y, palette, false);
    drawTile(ctx2, tr, x + 8, y, palette, false);
    drawTile(ctx2, bl, x, y + 8, palette, false);
    drawTile(ctx2, br, x + 8, y + 8, palette, true);
  }

  // src/enemies.ts
  var MAX_ACTIVE_ENEMIES = 5;
  var GOOMBA_SPEED_SUB = -8;
  var GOOMBA_PAIR_ID = 55;
  function decodeEnemyStream(enemyData2) {
    const spawns = [];
    let page = 0;
    let i = 0;
    while (i < enemyData2.length) {
      const b0 = enemyData2[i];
      if (b0 === 255) break;
      const b1 = enemyData2[i + 1];
      if ((b1 & 128) !== 0) page++;
      const row = b0 & 15;
      const col = b0 >> 4 & 15;
      if (row === 15) {
        page = b1 & 63;
        i += 2;
        continue;
      }
      if (row === 14) {
        i += 3;
        continue;
      }
      const id = b1 & 63;
      const worldX = page << 8 | col << 4;
      const y = (row + 1) * 16;
      if (id === Goomba) {
        spawns.push({ worldX, y, id: Goomba, spawned: false });
      } else if (id === GOOMBA_PAIR_ID) {
        spawns.push({ worldX, y, id: Goomba, spawned: false });
        spawns.push({ worldX: worldX + 24, y, id: Goomba, spawned: false });
      }
      i += 2;
    }
    return spawns;
  }
  function isSolidAtPixel2(sample, worldX, y) {
    if (y < 32) return false;
    const col = Math.floor(worldX / 16);
    const row = Math.floor((y - 32) / 16);
    if (row < 0 || row >= 13) return false;
    return isSolidMetatileByte(sample(col, row));
  }
  var EnemyManager = class {
    constructor(enemyData2) {
      this.active = [];
      this.spawns = decodeEnemyStream(enemyData2);
    }
    update(player2, sample, screenLeftWorldX) {
      const result = { stomped: false, playerHit: false };
      const screenRightWorldX = screenLeftWorldX + 256;
      for (const sp of this.spawns) {
        if (sp.spawned) continue;
        if (this.active.length >= MAX_ACTIVE_ENEMIES) break;
        if (sp.worldX <= screenRightWorldX + 48) {
          if (sp.worldX + 16 < screenLeftWorldX) {
            sp.spawned = true;
            continue;
          }
          sp.spawned = true;
          this.active.push({
            id: sp.id,
            worldX: sp.worldX,
            xMoveForce: 0,
            y: sp.y,
            ySpeed: 0,
            yMoveForce: 0,
            dir: -1,
            inAir: false,
            animTimer: 0,
            flipH: false,
            defeated: false,
            squashTimer: 0
          });
        }
      }
      const px = getPlayerWorldX(player2);
      const py = player2.yPos;
      for (let i = this.active.length - 1; i >= 0; i--) {
        const e = this.active[i];
        if (e.defeated) {
          e.squashTimer--;
          if (e.squashTimer <= 0) {
            this.active.splice(i, 1);
          }
          continue;
        }
        const speed = e.dir * Math.abs(GOOMBA_SPEED_SUB);
        const subX = e.xMoveForce + ((speed & 15) << 4);
        const carryX = subX >> 8;
        e.xMoveForce = subX & 255;
        const dx = (speed >> 4) + carryX;
        e.worldX += dx;
        if (dx < 0) {
          if (isSolidAtPixel2(sample, e.worldX + 1, e.y + 8)) {
            e.worldX = (Math.floor((e.worldX + 1) / 16) + 1) * 16 - 1;
            e.dir = 1;
          }
        } else if (dx > 0) {
          if (isSolidAtPixel2(sample, e.worldX + 14, e.y + 8)) {
            e.worldX = Math.floor((e.worldX + 14) / 16) * 16 - 15;
            e.dir = -1;
          }
        }
        const onGround = isSolidAtPixel2(sample, e.worldX + 3, e.y + 16) || isSolidAtPixel2(sample, e.worldX + 12, e.y + 16);
        if (!onGround) {
          e.inAir = true;
          const nextF = e.yMoveForce + 80;
          e.ySpeed += nextF >> 8;
          e.yMoveForce = nextF & 255;
          if (e.ySpeed > 4) {
            e.ySpeed = 4;
            e.yMoveForce = 0;
          }
          e.y += e.ySpeed;
          if (e.ySpeed >= 0 && (isSolidAtPixel2(sample, e.worldX + 3, e.y + 16) || isSolidAtPixel2(sample, e.worldX + 12, e.y + 16))) {
            e.y = Math.floor((e.y + 16) / 16) * 16 - 16;
            e.ySpeed = 0;
            e.yMoveForce = 0;
            e.inAir = false;
          }
        } else {
          e.ySpeed = 0;
          e.yMoveForce = 0;
          e.inAir = false;
        }
        e.animTimer++;
        if (e.animTimer >= 8) {
          e.animTimer = 0;
          e.flipH = !e.flipH;
        }
        if (e.worldX + 16 < screenLeftWorldX - 32 || e.y > 256) {
          this.active.splice(i, 1);
          continue;
        }
        const overlapX = px + 13 > e.worldX + 2 && px + 3 < e.worldX + 14;
        const overlapY = py + 15 > e.y + 2 && py + 2 < e.y + 15;
        if (overlapX && overlapY) {
          if (player2.ySpeed > 0 && py + 12 < e.y + 10) {
            e.defeated = true;
            e.squashTimer = 30;
            player2.ySpeed = -3;
            player2.yMoveForce = 0;
            player2.inAir = true;
            result.stomped = true;
          } else {
            result.playerHit = true;
          }
        }
      }
      return result;
    }
    render(ctx2, palettes2, screenLeftWorldX) {
      for (const e of this.active) {
        const screenX = Math.round(e.worldX - screenLeftWorldX);
        if (screenX + 16 < 0 || screenX >= 256) continue;
        const drawY = e.defeated ? e.y + 8 : e.y;
        renderMarioSprite(ctx2, screenX, drawY, palettes2, GoombaPose, e.flipH, 3);
      }
    }
  };

  // src/statusBarRenderer.ts
  var SPACE_TILE = 36;
  var DASH_TILE = 40;
  var COIN_ICON_TILE = 46;
  var COIN_X_TILE = 41;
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
    writeDigits(nametable, 122, values.time, 3, colOffset);
  }

  // src/vramBuffer.ts
  var VRAM_BUFFER_SIZE = 256;
  var VRAMBuffer = class {
    constructor() {
      this.bytes = new Uint8Array(VRAM_BUFFER_SIZE);
      this.offset = 0;
      this.addrCtrl = 0;
    }
    reset() {
      this.offset = 0;
      this.bytes[0] = 0;
    }
  };
  function writeBufferToScreen(buffer, nametable) {
    const data = buffer.bytes;
    const attrCols = nametable.widthTiles >> 2;
    let pos = 0;
    while (pos < data.length && data[pos] !== 0) {
      const hi = data[pos++];
      const lo = data[pos++];
      const lenByte = data[pos++];
      let addr = hi << 8 | lo;
      const inc = (lenByte & 128) !== 0 ? 32 : 1;
      const repeat = (lenByte & 64) !== 0;
      const count = lenByte & 63;
      for (let i = 0; i < count; i++) {
        const val = repeat ? data[pos] : data[pos++];
        const ntSelect = addr >> 10 & 1;
        const ntOffset = addr & 1023;
        if (ntOffset < 960) {
          const localRow = ntOffset >> 5;
          const localCol = ntOffset & 31;
          const tileX = (ntSelect * 32 + localCol) % nametable.widthTiles;
          if (localRow < nametable.heightTiles) {
            nametable.setTile(tileX, localRow, BG_TILE_BANK_OFFSET + val);
          }
        } else {
          const attrLocal = ntOffset - 960;
          const attrRow = attrLocal >> 3;
          const attrLocalCol = attrLocal & 7;
          const attrCol = (ntSelect * 8 + attrLocalCol) % attrCols;
          const attrIdx = attrRow * attrCols + attrCol;
          if (attrIdx < nametable.attribute.length) {
            nametable.attribute[attrIdx] = val;
          }
        }
        addr = addr + inc & 65535;
      }
      if (repeat) pos++;
    }
    buffer.reset();
  }

  // src/index.ts
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  var BackgroundColors = [34, 34, 15, 15, 15, 34, 15, 15];
  var worldNumber = 0;
  var areaNumber = 0;
  var selectedArea = resolveAreaData(worldNumber, areaNumber);
  var { header } = selectedArea;
  var parser = new AreaParser(selectedArea.objectData, header, selectedArea.areaType, worldNumber);
  var vramBuffer = new VRAMBuffer();
  var world = new Nametable(64, 30);
  var INITIAL_COLUMN_SETS = 12;
  for (let step = 0; step < INITIAL_COLUMN_SETS * 8; step++) {
    parser.stepTask(vramBuffer);
    if (vramBuffer.offset > 0) {
      writeBufferToScreen(vramBuffer, world);
    }
  }
  var scrollThirtyTwo = 0;
  var screenLeftXPos = 0;
  var screenLeftPageLoc = 0;
  function updateScrollStreaming(scrollAmount) {
    if (scrollAmount > 0) {
      scrollThirtyTwo += scrollAmount;
      const nextX = screenLeftXPos + scrollAmount;
      screenLeftPageLoc += nextX >> 8;
      screenLeftXPos = nextX & 255;
    }
    if (parser.taskNum !== 0) {
      parser.stepTask(vramBuffer);
      if (vramBuffer.offset > 0) {
        writeBufferToScreen(vramBuffer, world);
      }
      return;
    }
    if (scrollThirtyTwo >= 32) {
      scrollThirtyTwo -= 32;
      vramBuffer.reset();
      parser.stepTask(vramBuffer);
      if (vramBuffer.offset > 0) {
        writeBufferToScreen(vramBuffer, world);
      }
    }
  }
  var statusBar = new Nametable();
  var score = 0;
  var coins = 0;
  var time = GameTimerData[header.gameTimerSetting] * 100;
  var gameTimerCtrlTimer = 24;
  var bounces = [];
  var coinPops = [];
  var EMPTY_BLOCK_BYTE = 196;
  var BLANK_METATILE = resolveMetatileByte(0);
  var COIN_METATILE = resolveMetatileByte(194);
  function handleHeadHit(worldCol, row, metatileByte) {
    if (metatileByte === 192 || metatileByte === 193) {
      parser.setMetatile(worldCol, row, EMPTY_BLOCK_BYTE);
      const empty = resolveMetatileByte(EMPTY_BLOCK_BYTE);
      world.setMetatile(worldCol & 31, row + 2, empty.tiles, empty.paletteIndex);
      bounces.push({ worldCol, row, metatileByte: EMPTY_BLOCK_BYTE, frame: 0 });
      coinPops.push({ worldX: worldCol * 16, y: (row + 1) * 16, vy: -5, life: 24 });
      coins++;
      score += 200;
      redrawStatusBar();
    } else if (metatileByte === 81 || metatileByte === 82) {
      bounces.push({ worldCol, row, metatileByte, frame: 0 });
    }
  }
  function redrawStatusBar() {
    for (let tileY = 0; tileY < 4; tileY++) {
      for (let tileX = 0; tileX < 32; tileX++) {
        statusBar.setTile(tileX, tileY, BG_TILE_BANK_OFFSET + 36);
      }
    }
    renderStatusBar(statusBar, {
      worldNumber: 0,
      levelNumber: 0,
      score,
      coins,
      time
    });
  }
  redrawStatusBar();
  var backdropColor = BackgroundColors[header.backgroundColorCtrl || selectedArea.areaType];
  var palettes = resolvePalettes(GroundPaletteData, backdropColor);
  var player = createPlayer(40, 192);
  var enemies = new EnemyManager(selectedArea.enemyData);
  var input = { left: false, right: false, jump: false, run: false };
  function setKey(code, down) {
    if (code === "ArrowLeft" || code === "KeyA") input.left = down;
    else if (code === "ArrowRight" || code === "KeyD") input.right = down;
    else if (code === "Space" || code === "ArrowUp" || code === "KeyW" || code === "KeyZ") input.jump = down;
    else if (code === "ShiftLeft" || code === "ShiftRight" || code === "KeyX") input.run = down;
  }
  window.addEventListener("keydown", (e) => {
    setKey(e.code, true);
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space"].includes(e.code)) {
      e.preventDefault();
    }
  });
  window.addEventListener("keyup", (e) => setKey(e.code, false));
  function renderFrame() {
    const scrollPixelX = (screenLeftPageLoc & 1) << 8 | screenLeftXPos;
    renderBackground(ctx, world, palettes, scrollPixelX, { nametable: statusBar, tileRows: 4 });
    const screenLeftWorldX = screenLeftPageLoc << 8 | screenLeftXPos;
    for (const b of bounces) {
      const sx = b.worldCol * 16 - screenLeftWorldX;
      const baseY = (b.row + 2) * 16;
      const offset = b.frame < 6 ? -(b.frame + 1) : -(12 - b.frame);
      const mt = resolveMetatileByte(b.metatileByte);
      renderMetatileSprite(ctx, sx, baseY, BLANK_METATILE.tiles, palettes, BLANK_METATILE.paletteIndex);
      renderMetatileSprite(ctx, sx, baseY + offset, mt.tiles, palettes, mt.paletteIndex);
    }
    for (const c of coinPops) {
      const sx = c.worldX - screenLeftWorldX;
      renderMetatileSprite(ctx, sx, Math.round(c.y), COIN_METATILE.tiles, palettes, COIN_METATILE.paletteIndex);
    }
    enemies.render(ctx, palettes, screenLeftWorldX);
    const playerScreenX = getPlayerWorldX(player) - screenLeftWorldX;
    const poseName = getPlayerPose(player);
    if (poseName === "standing" && player.facingDir === 1) {
      renderMarioStanding(ctx, playerScreenX, player.yPos, palettes);
    } else {
      renderMarioSprite(ctx, playerScreenX, player.yPos, palettes, MarioPoses[poseName], player.facingDir === 2);
    }
  }
  function loop() {
    if (window.__mariobenchPaused) { if (__mariobenchChrDirty) { __mariobenchChrDirty = false; renderFrame(); } requestAnimationFrame(loop); return; }
    const screenLeftWorldX = screenLeftPageLoc << 8 | screenLeftXPos;
    const sample = (col, row) => parser.getMetatile(col, row);
    const scrollAmount = updatePlayer(player, input, sample, screenLeftWorldX, handleHeadHit);
    updateScrollStreaming(scrollAmount);
    const updatedLeftWorldX = screenLeftPageLoc << 8 | screenLeftXPos;
    const enemyResult = enemies.update(player, sample, updatedLeftWorldX);
    if (enemyResult.stomped) {
      score += 100;
      redrawStatusBar();
    }
    for (let i = bounces.length - 1; i >= 0; i--) {
      bounces[i].frame++;
      if (bounces[i].frame >= 12) bounces.splice(i, 1);
    }
    for (let i = coinPops.length - 1; i >= 0; i--) {
      const c = coinPops[i];
      c.y += c.vy;
      c.vy += 0.45;
      c.life--;
      if (c.life <= 0) coinPops.splice(i, 1);
    }
    gameTimerCtrlTimer--;
    if (gameTimerCtrlTimer <= 0) {
      gameTimerCtrlTimer = 24;
      if (time > 0) {
        time--;
        redrawStatusBar();
      }
    }
    renderFrame();
    requestAnimationFrame(loop);
  }
  loop();
})();
