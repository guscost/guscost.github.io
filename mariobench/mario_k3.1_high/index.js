"use strict";
(() => {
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
    const { len } = s.getLrgObjAttrib(x);
    const height = len & 7;
    const pipeDataIdx = remaining;
    const topTile = VerticalPipeData[pipeDataIdx];
    const shaftTile = VerticalPipeData[pipeDataIdx + 2];
    const topRow = Math.max(0, 12 - height);
    s.metatileBuffer[topRow] = topTile;
    if (topRow + 1 < 13) {
      s.renderUnderPart(topRow + 1, 12 - topRow - 1, shaftTile);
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
  var AreaParser = class {
    constructor(objectData, header2, areaType, worldNumber2) {
      this.state = new AreaParserState(objectData, header2, areaType, worldNumber2);
    }
    get currentColumnPos() {
      return this.state.currentColumnPos;
    }
    get currentPageLoc() {
      return this.state.currentPageLoc;
    }
    areaParserCore() {
      renderSceneryTerrain(this.state);
      processAreaData(this.state);
      return this.state.metatileBuffer.slice();
    }
    incrementColumnPos() {
      const s = this.state;
      s.currentColumnPos++;
      if ((s.currentColumnPos & 15) === 0) {
        s.currentPageLoc++;
      }
      s.currentColumnPos &= 15;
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
  var SolidMTileUpperExt = [16, 97, 136, 196];
  function isSolidHeadMetatileByte(byte) {
    const paletteGroup = (byte & 192) >> 6;
    return byte >= SolidMTileUpperExt[paletteGroup];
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
    /** Writes a complete PPU attribute-table byte at attribute-grid coordinates. */
    setAttributeByte(attributeX, attributeY, value) {
      const attrCols = this.widthTiles >> 2;
      if (attributeX < 0 || attributeX >= attrCols || attributeY < 0 || attributeY >= this.heightTiles >> 2) return;
      this.attribute[attributeY * attrCols + attributeX] = value;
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

  // src/areaRenderer.ts
  var METATILE_ROWS = 13;
  var ATTRIBUTE_ROWS = 7;
  var INITIAL_COLUMN_SETS = 12;
  var BrickQBlockMetatiles2 = [193, 192, 95, 96, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94];
  var AreaRenderer = class {
    constructor(objectData, header2, areaType, worldNumber2) {
      this.nametable = new Nametable(64);
      this.bouncingBlocks = [];
      this.jumpingCoins = [];
      this.coinTally = 0;
      this.coinTallyFor1Ups = 0;
      this.score = 0;
      this.numberOfLives = 2;
      this.frameCounter = 0;
      this.metatileBuffer = new Uint8Array(METATILE_ROWS);
      this.attributeBuffer = new Uint8Array(ATTRIBUTE_ROWS);
      this.blockBuffer = new Uint8Array(32 * METATILE_ROWS);
      this.buffer = [0];
      this.areaParserTaskNum = 0;
      this.currentNTAddrHigh = 32;
      this.currentNTAddrLow = 128;
      this.parser = new AreaParser(objectData, header2, areaType, worldNumber2);
    }
    get vramBuffer2() {
      return Uint8Array.from(this.buffer);
    }
    get currentColumnPos() {
      return this.parser.currentColumnPos;
    }
    get currentPageLoc() {
      return this.parser.currentPageLoc;
    }
    getMetatile(column, row) {
      if (row < 0 || row >= METATILE_ROWS) return 0;
      return this.blockBuffer[(column & 31) * METATILE_ROWS + row];
    }
    setMetatile(column, row, blockValue, graphicValue = blockValue) {
      if (row < 0 || row >= METATILE_ROWS) return;
      const bufferColumn = column & 31;
      this.blockBuffer[bufferColumn * METATILE_ROWS + row] = blockValue;
      const metatile = resolveMetatileByte(graphicValue);
      this.nametable.setMetatile(bufferColumn, row + 2, metatile.tiles, metatile.paletteIndex);
    }
    /** PlayerHeadCollision / BumpBlock, excluding power-ups and brick shattering. */
    bumpMetatile(column, row) {
      const original = this.getMetatile(column, row);
      if (original === 192 || original === 95 || original === 88 || original === 92) {
        this.setupJumpCoin(column, row);
      }
      const finalMetatile = BrickQBlockMetatiles2.includes(original) ? 196 : original;
      let block = this.bouncingBlocks.find((candidate) => !candidate.active);
      if (!block) {
        if (this.bouncingBlocks.length < 2) {
          block = { column, row, yPosition: 0, ySpeed: 0, yMoveForce: 0, yMFDummy: 0, finalMetatile, active: false };
          this.bouncingBlocks.push(block);
        } else {
          block = this.bouncingBlocks[0];
        }
      }
      Object.assign(block, {
        column,
        row,
        yPosition: row * 16 + 32,
        ySpeed: 254,
        yMoveForce: 0,
        yMFDummy: 0,
        finalMetatile,
        active: true
      });
      this.setMetatile(column, row, 35, 0);
    }
    /** CoinBlock / SetupJumpCoin and GiveOneCoin. */
    setupJumpCoin(column, row) {
      let coin = this.jumpingCoins.find((candidate) => candidate.state === 0);
      if (!coin) {
        coin = { worldX: 0, yPosition: 0, ySpeed: 0, yMoveForce: 0, yMFDummy: 0, state: 0 };
        if (this.jumpingCoins.length < 3) this.jumpingCoins.push(coin);
        else coin = this.jumpingCoins[2];
      }
      Object.assign(coin, {
        worldX: column * 16 + 5,
        yPosition: row * 16 + 32 - 16 & 255,
        ySpeed: 251,
        yMoveForce: 0,
        yMFDummy: 0,
        state: 1
      });
      this.giveOneCoin();
    }
    giveOneCoin() {
      this.coinTallyFor1Ups = this.coinTallyFor1Ups + 1 & 255;
      this.coinTally++;
      if (this.coinTally === 100) {
        this.coinTally = 0;
        this.numberOfLives = this.numberOfLives + 1 & 255;
      }
      this.score += 200;
    }
    /** ProcJumpCoin for jumping-coin and floatey-score states. */
    updateMiscObjects(scrollAmount) {
      this.frameCounter = this.frameCounter + 1 & 255;
      for (const coin of this.jumpingCoins) {
        if (coin.state === 0) continue;
        if (coin.state === 1) {
          const dummy = coin.yMFDummy + coin.yMoveForce;
          coin.yMFDummy = dummy & 255;
          coin.yPosition = coin.yPosition + (coin.ySpeed << 24 >> 24) + (dummy >> 8) & 255;
          const force = coin.yMoveForce + 80;
          coin.yMoveForce = force & 255;
          coin.ySpeed = coin.ySpeed + (force >> 8) & 255;
          if (coin.ySpeed << 24 >> 24 >= 6 && coin.yMoveForce >= 128) {
            coin.ySpeed = 6;
            coin.yMoveForce = 0;
          }
          if (coin.ySpeed === 5) coin.state = 2;
        } else {
          coin.state++;
          coin.worldX += scrollAmount;
          if (coin.state === 48) coin.state = 0;
        }
      }
    }
    /** BlockObjectsCore / BlockObjMT_Updater for unbreakable bouncing blocks. */
    updateBlockObjects() {
      for (const block of this.bouncingBlocks) {
        if (!block.active) continue;
        const dummy = block.yMFDummy + block.yMoveForce;
        block.yMFDummy = dummy & 255;
        block.yPosition = block.yPosition + (block.ySpeed << 24 >> 24) + (dummy >> 8) & 255;
        const force = block.yMoveForce + 80;
        block.yMoveForce = force & 255;
        block.ySpeed = block.ySpeed + (force >> 8) & 255;
        if (block.ySpeed << 24 >> 24 >= 6 && block.yMoveForce >= 128) {
          block.ySpeed = 6;
          block.yMoveForce = 0;
        }
        if ((block.yPosition & 15) < 5) {
          block.active = false;
          this.setMetatile(block.column, block.row, block.finalMetatile);
        }
      }
    }
    initialize(columnSets = INITIAL_COLUMN_SETS) {
      for (let task = 0; task < columnSets * 8; task++) {
        this.areaParserTaskHandler();
        this.updateScreen();
      }
    }
    /** UpdScrollVar / RunParser: schedule at most one task when no upload is pending. */
    areaParserTaskControl(scroll2) {
      if (this.buffer[0] !== 0) return false;
      if (this.areaParserTaskNum === 0) {
        if (scroll2.scrollThirtyTwo < 32) return false;
        scroll2.consumeColumnSetScroll();
        this.buffer = [0];
      }
      this.areaParserTaskHandler();
      return true;
    }
    areaParserTaskHandler() {
      if (this.areaParserTaskNum === 0) this.areaParserTaskNum = 8;
      const taskIndex = this.areaParserTaskNum - 1;
      switch (taskIndex) {
        case 7:
        case 3: {
          this.metatileBuffer = this.parser.areaParserCore();
          const bufferColumn = this.parser.currentPageLoc * 16 + this.parser.currentColumnPos & 31;
          this.blockBuffer.set(this.metatileBuffer, bufferColumn * METATILE_ROWS);
          break;
        }
        case 6:
        case 5:
        case 2:
        case 1:
          this.renderAreaGraphics(this.areaParserTaskNum);
          break;
        case 4:
        case 0:
          this.parser.incrementColumnPos();
          break;
      }
      this.areaParserTaskNum--;
      if (this.areaParserTaskNum === 0) this.renderAttributeTables();
    }
    renderAreaGraphics(taskNum) {
      const offset = this.buffer.length - 1;
      this.buffer[offset] = this.currentNTAddrHigh;
      this.buffer[offset + 1] = this.currentNTAddrLow;
      this.buffer[offset + 2] = 154;
      const pairOffset = (taskNum & 1 ^ 1) << 1;
      const attributeColumn = this.parser.currentColumnPos & 1;
      for (let row = 0; row < METATILE_ROWS; row++) {
        const metatile = resolveMetatileByte(this.metatileBuffer[row]);
        this.buffer[offset + 3 + row * 2] = metatile.tiles[pairOffset] - BG_TILE_BANK_OFFSET;
        this.buffer[offset + 4 + row * 2] = metatile.tiles[pairOffset + 1] - BG_TILE_BANK_OFFSET;
        const shift = (row & 1) * 4 + attributeColumn * 2;
        this.attributeBuffer[row >> 1] |= metatile.paletteIndex << shift;
      }
      this.buffer[offset + 29] = 0;
      this.currentNTAddrLow = this.currentNTAddrLow + 1 & 255;
      if ((this.currentNTAddrLow & 31) === 0) {
        this.currentNTAddrLow = 128;
        this.currentNTAddrHigh ^= 4;
      }
    }
    renderAttributeTables() {
      const coarseX = this.currentNTAddrLow & 31;
      const crossedNametable = coarseX < 4;
      const previousCoarseX = coarseX - 4 & 31;
      const high = (this.currentNTAddrHigh ^ (crossedNametable ? 4 : 0)) & 4 | 35;
      let low = (previousCoarseX >> 2) + 192;
      for (let row = 0; row < ATTRIBUTE_ROWS; row++) {
        const offset = this.buffer.length - 1;
        this.buffer[offset] = high;
        this.buffer[offset + 1] = low + 8 & 255;
        this.buffer[offset + 2] = 1;
        this.buffer[offset + 3] = this.attributeBuffer[row];
        this.buffer[offset + 4] = 0;
        this.attributeBuffer[row] = 0;
        low = low + 8 & 255;
      }
    }
    /** NMI-side VRAM buffer upload, including PPU address and repeat modes. */
    updateScreen() {
      let offset = 0;
      while (this.buffer[offset] !== 0) {
        let address = this.buffer[offset] << 8 | this.buffer[offset + 1];
        const control = this.buffer[offset + 2];
        const increment = (control & 128) !== 0 ? 32 : 1;
        const repeat = (control & 64) !== 0;
        const count = control & 63;
        const dataOffset = offset + 3;
        for (let index = 0; index < count; index++) {
          const value = this.buffer[dataOffset + (repeat ? 0 : index)];
          this.writeVRAM(address, value);
          address = address + increment & 65535;
        }
        offset = dataOffset + (repeat ? 1 : count);
      }
      this.buffer = [0];
    }
    writeVRAM(address, value) {
      if (address < 8192 || address >= 10240) return;
      const nametableIndex = address >> 10 & 1;
      const relative = address & 1023;
      if (relative < 960) {
        const tileX = nametableIndex * 32 + (relative & 31);
        this.nametable.setTile(tileX, relative >> 5, BG_TILE_BANK_OFFSET + value);
        return;
      }
      const attribute = relative - 960;
      const attributeX = nametableIndex * 8 + (attribute & 7);
      this.nametable.setAttributeByte(attributeX, attribute >> 3, value);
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
    const drawTileGridFixed = (source, tileRowStart, tileRowEnd, tileOffsetX) => {
      for (let ty = tileRowStart; ty < tileRowEnd; ty++) {
        for (let screenTx = 0; screenTx < VISIBLE_WIDTH_TILES; screenTx++) {
          const tx = (screenTx + tileOffsetX) % source.widthTiles;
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
          const tx = (tileBase + strip) % source.widthTiles;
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

  // src/blockRenderer.ts
  function renderBlockObjects(ctx2, blocks, scrollPixelX, palettes2) {
    for (const block of blocks) {
      if (!block.active) continue;
      const metatile = resolveMetatileByte(block.finalMetatile);
      renderMetatileSprite(
        ctx2,
        block.column * 16 - scrollPixelX,
        block.yPosition,
        metatile.tiles,
        palettes2,
        metatile.paletteIndex
      );
    }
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
  function drawTile(ctx2, tileIndex, screenX, screenY, palette, flipH, flipV = false) {
    const pixels = decodeTile(tileIndex);
    for (let py = 0; py < 8; py++) {
      for (let px = 0; px < 8; px++) {
        const srcPx = flipH ? 7 - px : px;
        const srcPy = flipV ? 7 - py : py;
        const colorIndex = pixels[srcPy * 8 + srcPx];
        if (colorIndex === 0) continue;
        const [r, g, b] = paletteColorToRGB(palette[colorIndex]);
        ctx2.fillStyle = `rgb(${r},${g},${b})`;
        ctx2.fillRect(screenX + px, screenY + py, 1, 1);
      }
    }
  }
  function renderSpriteTile(ctx2, tileIndex, x, y, palettes2, paletteIndex, flipH = false, flipV = false) {
    drawTile(ctx2, tileIndex, x, y, palettes2.sprite[paletteIndex], flipH, flipV);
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
  function renderMarioStanding(ctx2, x, y, palettes2, paletteIndex = 0, flipH = false) {
    const palette = palettes2.sprite[paletteIndex];
    const [tl, tr, bl, br] = MarioPoses.standing;
    drawTile(ctx2, flipH ? tr : tl, x, y, palette, flipH);
    drawTile(ctx2, flipH ? tl : tr, x + 8, y, palette, flipH);
    drawTile(ctx2, bl, x, y + 8, palette, false);
    drawTile(ctx2, br, x + 8, y + 8, palette, true);
  }

  // src/coinRenderer.ts
  var JumpingCoinTiles = [96, 97, 98, 99];
  function renderMiscObjects(ctx2, coins, scrollPixelX, frameCounter, palettes2) {
    for (const coin of coins) {
      if (coin.state === 0) continue;
      const screenX = coin.worldX - scrollPixelX;
      if (coin.state === 1) {
        const tile = JumpingCoinTiles[frameCounter >> 1 & 3];
        renderSpriteTile(ctx2, tile, screenX, coin.yPosition, palettes2, 2);
        renderSpriteTile(ctx2, tile, screenX, coin.yPosition + 8, palettes2, 2, false, true);
      } else {
        renderSpriteTile(ctx2, 2, screenX, coin.yPosition, palettes2, 2);
        renderSpriteTile(ctx2, 0, screenX + 8, coin.yPosition, palettes2, 2);
        renderSpriteTile(ctx2, 0, screenX + 16, coin.yPosition, palettes2, 2);
      }
    }
  }

  // src/constants/gameConstants.ts
  var WarmBootOffset = 2006 & 255;
  var ColdBootOffset = 2046 & 255;
  var A_Button = 128;
  var B_Button = 64;
  var Left_Dir = 2;
  var Right_Dir = 1;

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
  function signedByte(value) {
    return (value & 128) !== 0 ? value - 256 : value;
  }
  var FlatGround = {
    getMetatile: (_column, row) => row === 11 ? 81 : 0
  };
  var Player = class {
    constructor() {
      this.xPosition = 40;
      this.pageLoc = 0;
      this.relativeX = 40;
      this.playerPosForScroll = 40;
      this.yPosition = 176;
      this.yHighPos = 1;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.yMFDummy = 0;
      this.state = 0;
      this.previousABButtons = 0;
      this.jumpSwimTimer = 0;
      this.jumpOriginYPosition = 0;
      this.jumpOriginYHighPos = 0;
      this.diffToHaltJump = 0;
      this.verticalForce = 40;
      this.verticalForceDown = 40;
      this.xSpeed = 0;
      this.xMoveForce = 0;
      this.xSpeedAbsolute = 0;
      this.xScroll = 0;
      this.facingDir = 1;
      this.movingDir = 0;
      this.runningTimer = 0;
      this.runningSpeed = 0;
      this.sideCollisionTimer = 0;
      this.blockBounceTimer = 0;
      this.collisionBits = 255;
      this.maximumLeftSpeed = 0;
      this.maximumRightSpeed = 0;
      this.frictionAdderLow = 0;
      this.frictionAdderHigh = 0;
    }
    playerCtrlRoutine(leftRightButtons, aBButtons, scroll2, areaType, collisionWorld = FlatGround) {
      if (this.runningTimer !== 0) this.runningTimer--;
      if (this.jumpSwimTimer !== 0) this.jumpSwimTimer--;
      if (this.sideCollisionTimer !== 0) this.sideCollisionTimer--;
      if (this.blockBounceTimer !== 0) this.blockBounceTimer--;
      this.playerPhysicsSub(leftRightButtons, aBButtons, areaType);
      if (this.state === 0) {
        if (leftRightButtons !== 0) this.facingDir = leftRightButtons;
        this.imposeFriction(leftRightButtons);
        this.xScroll = this.movePlayerHorizontally();
      } else {
        if (this.state === 1) this.jumpSwimControl(aBButtons);
        else this.verticalForce = this.verticalForceDown;
        if (leftRightButtons !== 0) {
          this.facingDir = leftRightButtons;
          this.imposeFriction(leftRightButtons);
        }
        this.xScroll = this.movePlayerHorizontally();
        this.movePlayerVertically();
      }
      if (this.xSpeed !== 0) this.movingDir = signedByte(this.xSpeed) < 0 ? 2 : 1;
      scroll2.playerXScroll = this.xScroll;
      scroll2.playerPosForScroll = this.playerPosForScroll;
      scroll2.sideCollisionTimer = this.sideCollisionTimer;
      scroll2.scrollHandler();
      this.keepOnscreen(leftRightButtons, scroll2);
      this.relativeX = this.xPosition - scroll2.screenLeftXPos & 255;
      this.playerPosForScroll = this.relativeX;
      this.playerBGCollision(collisionWorld);
      this.previousABButtons = aBButtons;
    }
    /** Jump initiation and X_Physics for ground, jumping, and falling states. */
    playerPhysicsSub(leftRightButtons, aBButtons, areaType) {
      if (this.state === 0 && (aBButtons & A_Button) !== 0 && (this.previousABButtons & A_Button) === 0) {
        this.initializeJump();
      }
      let speedIndex = 1;
      let frictionIndex = 0;
      let useRunningPhysics = false;
      if (this.state !== 0) {
        speedIndex = 0;
        useRunningPhysics = this.xSpeedAbsolute >= 25;
      } else if (areaType !== 0) {
        speedIndex = 0;
        if (leftRightButtons === this.movingDir) {
          if ((aBButtons & B_Button) !== 0) {
            this.runningTimer = 10;
            useRunningPhysics = true;
          } else if (this.runningTimer !== 0) {
            useRunningPhysics = true;
          }
        }
      }
      if (!useRunningPhysics) {
        speedIndex++;
        frictionIndex = 1;
        if (this.runningSpeed !== 0 || this.xSpeedAbsolute >= 33) frictionIndex = 2;
      }
      this.maximumLeftSpeed = MaxLeftXSpdData[speedIndex];
      this.maximumRightSpeed = MaxRightXSpdData[speedIndex];
      this.frictionAdderLow = FrictionData[frictionIndex];
      this.frictionAdderHigh = 0;
      if (this.facingDir !== this.movingDir) {
        const doubled = this.frictionAdderLow << 1;
        this.frictionAdderLow = doubled & 255;
        this.frictionAdderHigh = doubled >> 8;
      }
    }
    initializeJump() {
      let tableIndex = 0;
      if (this.xSpeedAbsolute >= 9) tableIndex++;
      if (this.xSpeedAbsolute >= 16) tableIndex++;
      if (this.xSpeedAbsolute >= 25) tableIndex++;
      if (this.xSpeedAbsolute >= 28) tableIndex++;
      this.jumpSwimTimer = 32;
      this.yMFDummy = 0;
      this.jumpOriginYPosition = this.yPosition;
      this.jumpOriginYHighPos = this.yHighPos;
      this.state = 1;
      this.diffToHaltJump = 1;
      this.verticalForce = JumpMForceData[tableIndex];
      this.verticalForceDown = FallMForceData[tableIndex];
      this.yMoveForce = InitMForceData[tableIndex];
      this.ySpeed = PlayerYSpdData[tableIndex];
    }
    jumpSwimControl(aBButtons) {
      if (signedByte(this.ySpeed) >= 0) {
        this.verticalForce = this.verticalForceDown;
        return;
      }
      if ((aBButtons & this.previousABButtons & A_Button) !== 0) return;
      const distance = this.jumpOriginYPosition - this.yPosition & 255;
      if (distance >= this.diffToHaltJump) this.verticalForce = this.verticalForceDown;
    }
    imposeFriction(leftRightButtons) {
      const controls = leftRightButtons & this.collisionBits;
      if (controls === 0 && this.xSpeed === 0) {
        this.xSpeedAbsolute = 0;
        return;
      }
      if (controls !== 0 && (controls & 1) !== 0 || controls === 0 && signedByte(this.xSpeed) < 0) {
        const force = this.xMoveForce + this.frictionAdderLow;
        this.xMoveForce = force & 255;
        this.xSpeed = this.xSpeed + this.frictionAdderHigh + (force >> 8) & 255;
        if (signedByte(this.xSpeed) >= signedByte(this.maximumRightSpeed)) this.xSpeed = this.maximumRightSpeed;
      } else {
        const force = this.xMoveForce - this.frictionAdderLow;
        this.xMoveForce = force & 255;
        this.xSpeed = this.xSpeed - this.frictionAdderHigh - (force < 0 ? 1 : 0) & 255;
        if (signedByte(this.xSpeed) < signedByte(this.maximumLeftSpeed)) this.xSpeed = this.maximumLeftSpeed;
      }
      this.xSpeedAbsolute = signedByte(this.xSpeed) < 0 ? ~this.xSpeed + 1 & 255 : this.xSpeed;
    }
    /** MoveObjectHorizontally with the player's signed 4.4 speed and shared force byte. */
    movePlayerHorizontally() {
      const fractionalAdder = this.xSpeed << 4 & 255;
      let wholeAdder = this.xSpeed >> 4;
      if (wholeAdder >= 8) wholeAdder |= 240;
      const pageAdder = signedByte(wholeAdder) < 0 ? 255 : 0;
      const force = this.xMoveForce + fractionalAdder;
      this.xMoveForce = force & 255;
      const fractionalCarry = force >> 8;
      const position = this.xPosition + wholeAdder + fractionalCarry;
      this.xPosition = position & 255;
      this.pageLoc = this.pageLoc + pageAdder + (position >> 8) & 255;
      return fractionalCarry + wholeAdder & 255;
    }
    /** MovePlayerVertically / ImposeGravity with maximum downward speed 4. */
    movePlayerVertically() {
      const dummy = this.yMFDummy + this.yMoveForce;
      this.yMFDummy = dummy & 255;
      const highAdder = signedByte(this.ySpeed) < 0 ? 255 : 0;
      const position = this.yPosition + this.ySpeed + (dummy >> 8);
      this.yPosition = position & 255;
      this.yHighPos = this.yHighPos + highAdder + (position >> 8) & 255;
      const force = this.yMoveForce + this.verticalForce;
      this.yMoveForce = force & 255;
      this.ySpeed = this.ySpeed + (force >> 8) & 255;
      if (signedByte(this.ySpeed) >= 4 && this.yMoveForce >= 128) {
        this.ySpeed = 4;
        this.yMoveForce = 0;
      }
    }
    /** Small-player head/foot/side probes from PlayerBGCollision. */
    playerBGCollision(world2) {
      if (this.state === 0) this.state = 2;
      this.collisionBits = 255;
      if (this.yHighPos !== 1 || this.yPosition >= 207) return;
      const worldX = this.pageLoc * 256 + this.xPosition;
      if (this.yPosition >= 16 && signedByte(this.ySpeed) < 0 && (this.yPosition & 15) >= 4) {
        const headRow = (this.yPosition + 18 & 240) - 32 >> 4;
        const headColumn = worldX + 8 >> 4;
        const headMetatile = world2.getMetatile(headColumn, headRow);
        if (isSolidHeadMetatileByte(headMetatile)) {
          this.ySpeed = 1;
        } else if (this.blockBounceTimer === 0 && headMetatile !== 194 && headMetatile !== 195 && isSolidMetatileByte(headMetatile)) {
          world2.bumpMetatile?.(headColumn, headRow);
          this.ySpeed = 0;
          this.blockBounceTimer = 16;
        }
      }
      if (signedByte(this.ySpeed) >= 0) {
        const row = (this.yPosition + 32 & 240) - 32 >> 4;
        const leftFoot = world2.getMetatile(worldX + 3 >> 4, row);
        const rightFoot = world2.getMetatile(worldX + 12 >> 4, row);
        if (isSolidMetatileByte(leftFoot) || isSolidMetatileByte(rightFoot)) {
          if ((this.yPosition & 15) >= 5) {
            this.impedePlayerMove(this.movingDir);
            return;
          }
          this.yPosition &= 240;
          this.ySpeed = 0;
          this.yMoveForce = 0;
          this.state = 0;
        }
      }
      this.playerSideCollision(world2);
    }
    playerSideCollision(world2) {
      if (this.yPosition < 8 || this.yPosition >= 208) return;
      const worldX = this.pageLoc * 256 + this.xPosition;
      const row = (this.yPosition + 24 & 240) - 32 >> 4;
      const probes = [
        { adder: 2, direction: 2 },
        { adder: 13, direction: 1 }
      ];
      for (const probe of probes) {
        const metatile = world2.getMetatile(worldX + probe.adder >> 4, row);
        if (metatile === 95 || metatile === 96 || metatile === 194 || metatile === 195) continue;
        if (isSolidMetatileByte(metatile)) {
          this.impedePlayerMove(probe.direction);
          return;
        }
      }
    }
    /** ImpedePlayerMove: direction is the controller bit associated with the blocked side. */
    impedePlayerMove(direction) {
      const side = direction === 1 ? 1 : 2;
      const speed = signedByte(this.xSpeed);
      const alreadyMovingAway = side === 1 ? speed < 0 : speed >= 1;
      if (!alreadyMovingAway) {
        const correction = side === 1 ? -1 : 1;
        const position = this.xPosition + correction;
        this.xPosition = position & 255;
        this.pageLoc = this.pageLoc + (position >> 8) & 255;
        this.sideCollisionTimer = 16;
        this.xSpeed = 0;
      }
      this.collisionBits &= ~side & 255;
    }
    /** ScrollHandler's left-edge KeepOnscr case (right-edge handling remains later work). */
    keepOnscreen(leftRightButtons, scroll2) {
      const pageDelta = this.pageLoc - scroll2.screenLeftPageLoc & 255;
      const signedPageDelta = signedByte(pageDelta);
      const relativeWorldX = signedPageDelta * 256 + this.xPosition - scroll2.screenLeftXPos;
      if (relativeWorldX >= 0) return;
      this.xPosition = scroll2.screenLeftXPos;
      this.pageLoc = scroll2.screenLeftPageLoc;
      if (leftRightButtons !== Right_Dir) this.xSpeed = 0;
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

  // src/scrollHandler.ts
  var ScrollHandler = class {
    constructor() {
      this.playerXScroll = 0;
      this.platformXScroll = 0;
      this.playerPosForScroll = 40;
      this.sideCollisionTimer = 0;
      this.scrollLock = 0;
      this.scrollAmount = 0;
      this.scrollThirtyTwo = 0;
      this.screenLeftXPos = 0;
      this.screenLeftPageLoc = 0;
      this.horizontalScroll = 0;
      this.scrollIntervalTimer = 0;
    }
    get scrollPixelX() {
      return this.screenLeftPageLoc * 256 + this.screenLeftXPos;
    }
    scrollHandler() {
      this.playerXScroll = this.playerXScroll + this.platformXScroll & 255;
      this.scrollAmount = 0;
      if (this.scrollLock !== 0 || this.playerPosForScroll < 80 || this.sideCollisionTimer !== 0) {
        this.platformXScroll = 0;
        return;
      }
      let amount = this.playerXScroll - 1 & 255;
      if ((amount & 128) !== 0) {
        this.platformXScroll = 0;
        return;
      }
      amount = amount + 1 & 255;
      if (amount >= 2) amount = amount - 1 & 255;
      if (this.playerPosForScroll >= 112) amount = this.playerXScroll;
      this.scrollAmount = amount;
      this.scrollThirtyTwo = this.scrollThirtyTwo + amount & 255;
      const nextX = this.screenLeftXPos + amount;
      this.screenLeftXPos = nextX & 255;
      this.horizontalScroll = this.screenLeftXPos;
      this.screenLeftPageLoc = this.screenLeftPageLoc + (nextX >> 8) & 255;
      this.scrollIntervalTimer = 8;
      this.platformXScroll = 0;
    }
    /** UpdScrollVar's 32-pixel debit when a new two-metatile column set starts. */
    consumeColumnSetScroll() {
      this.scrollThirtyTwo = this.scrollThirtyTwo - 32 & 255;
    }
  };

  // src/index.ts
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  var BackgroundColors = [34, 34, 15, 15, 15, 34, 15, 15];
  var worldNumber = 0;
  var areaNumber = 0;
  var selectedArea = resolveAreaData(worldNumber, areaNumber);
  var { header } = selectedArea;
  var areaRenderer = new AreaRenderer(selectedArea.objectData, header, selectedArea.areaType, worldNumber);
  areaRenderer.initialize();
  var world = areaRenderer.nametable;
  var scroll = new ScrollHandler();
  var player = new Player();
  var scrollTestTarget = Number(new URLSearchParams(location.search).get("scrollTest")) || 0;
  var savedJoypadBits = 0;
  function buttonForKey(code) {
    switch (code) {
      case "ArrowRight":
        return Right_Dir;
      case "ArrowLeft":
        return Left_Dir;
      case "KeyX":
        return B_Button;
      case "KeyZ":
        return A_Button;
      default:
        return 0;
    }
  }
  window.addEventListener("keydown", (event) => {
    const button = buttonForKey(event.code);
    if (button !== 0) {
      savedJoypadBits |= button;
      event.preventDefault();
    }
  });
  window.addEventListener("keyup", (event) => {
    const button = buttonForKey(event.code);
    if (button !== 0) {
      savedJoypadBits &= ~button;
      event.preventDefault();
    }
  });
  window.addEventListener("blur", () => {
    savedJoypadBits = 0;
  });
  var statusBar = new Nametable();
  for (let tileY = 0; tileY < 4; tileY++) {
    for (let tileX = 0; tileX < 32; tileX++) {
      statusBar.setTile(tileX, tileY, BG_TILE_BANK_OFFSET + 36);
    }
  }
  renderStatusBar(statusBar, {
    worldNumber: 0,
    levelNumber: 0,
    score: 0,
    coins: 0,
    time: GameTimerData[header.gameTimerSetting] * 100
  });
  var backdropColor = BackgroundColors[header.backgroundColorCtrl || selectedArea.areaType];
  var palettes = resolvePalettes(GroundPaletteData, backdropColor);
  function loop() {
    if (window.__mariobenchPaused) { if (__mariobenchChrDirty) { __mariobenchChrDirty = false; renderBackground(ctx, world, palettes, scroll.scrollPixelX, { nametable: statusBar, tileRows: 4 }); } requestAnimationFrame(loop); return; }
    areaRenderer.updateScreen();
    areaRenderer.updateBlockObjects();
    areaRenderer.updateMiscObjects(scroll.scrollAmount);
    const drivingScrollTest = scrollTestTarget > 0 && scroll.scrollPixelX < scrollTestTarget;
    const leftRightButtons = drivingScrollTest ? Right_Dir : savedJoypadBits & 3;
    player.playerCtrlRoutine(leftRightButtons, savedJoypadBits & 192, scroll, selectedArea.areaType, areaRenderer);
    areaRenderer.areaParserTaskControl(scroll);
    renderStatusBar(statusBar, {
      worldNumber: 0,
      levelNumber: 0,
      score: areaRenderer.score,
      coins: areaRenderer.coinTally,
      time: GameTimerData[header.gameTimerSetting] * 100
    });
    renderBackground(ctx, world, palettes, scroll.scrollPixelX, { nametable: statusBar, tileRows: 4 });
    renderBlockObjects(ctx, areaRenderer.bouncingBlocks, scroll.scrollPixelX, palettes);
    renderMiscObjects(ctx, areaRenderer.jumpingCoins, scroll.scrollPixelX, areaRenderer.frameCounter, palettes);
    const playerPose = player.state === 0 ? MarioPoses.standing : MarioPoses.jump;
    if (player.state === 0) renderMarioStanding(ctx, player.relativeX, player.yPosition + 16, palettes, 0, player.facingDir === Left_Dir);
    else renderMarioSprite(ctx, player.relativeX, player.yPosition + 16, palettes, playerPose, player.facingDir === Left_Dir);
    requestAnimationFrame(loop);
  }
  loop();
})();
