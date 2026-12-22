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
  function parseArea(objectData, header2, areaType, worldNumber2, columnCount) {
    const s = new AreaParserState(objectData, header2, areaType, worldNumber2);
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
    /**
     * Writes a raw attribute byte at a PPU attribute-table address
     * ($23c0-$23ff / $27c0-$27ff), as RenderAttributeTables' VRAM_Buffer2
     * records do. Each PPU nametable has its own 64-byte attribute table
     * (8 bytes per attribute row of 4x4-tile blocks); the model's single
     * array spans both nametables side by side, so the $27c0 table maps to
     * tile columns 32-63. The offset within a table is row*8 + col, which
     * converts to the model's (tileY >> 2) * attrCols + (tileX >> 2).
     */
    setAttributeByte(ppuAddress, byte, nametableCycle = 0) {
      const offset = ppuAddress & 63;
      const attrRow = offset >> 3;
      const attrCol = offset & 7;
      const tileX = attrCol * 4 + ((ppuAddress & 1024) !== 0 ? 32 : 0) + nametableCycle * 64;
      const tileY = attrRow * 4;
      const attrCols = this.widthTiles >> 2;
      const attrIndex = (tileY >> 2) * attrCols + (tileX >> 2);
      if (attrIndex < this.attribute.length) this.attribute[attrIndex] = byte;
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
    const drawTileGridFixed = (source, tileRowStart, tileRowEnd, tileOffsetX) => {
      for (let ty = tileRowStart; ty < tileRowEnd; ty++) {
        for (let screenTx = 0; screenTx < VISIBLE_WIDTH_TILES; screenTx++) {
          const tx = screenTx + tileOffsetX;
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
          const tx = tileBase + strip;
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

  // src/constants/playerGraphics.ts
  var PlayerGraphicsTable = new Uint8Array([
    // Big-player poses.
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    // walking frame 1
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    // walking frame 2
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    // walking frame 3
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    // skidding
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    // jumping
    8,
    9,
    40,
    41,
    42,
    43,
    44,
    45,
    // swimming frame 1
    8,
    9,
    10,
    11,
    12,
    48,
    44,
    45,
    // swimming frame 2
    8,
    9,
    10,
    11,
    46,
    47,
    44,
    45,
    // swimming frame 3
    8,
    9,
    40,
    41,
    42,
    43,
    92,
    93,
    // climbing frame 1
    8,
    9,
    10,
    11,
    12,
    13,
    94,
    95,
    // climbing frame 2
    252,
    252,
    8,
    9,
    88,
    89,
    90,
    90,
    // crouching
    8,
    9,
    40,
    41,
    42,
    43,
    14,
    15,
    // fireball throwing
    // Small-player poses (top two rows hidden via $fc).
    252,
    252,
    252,
    252,
    50,
    51,
    52,
    53,
    // walking frame 1
    252,
    252,
    252,
    252,
    54,
    55,
    56,
    57,
    // walking frame 2
    252,
    252,
    252,
    252,
    58,
    55,
    59,
    60,
    // walking frame 3
    252,
    252,
    252,
    252,
    61,
    62,
    63,
    64,
    // skidding
    252,
    252,
    252,
    252,
    50,
    65,
    66,
    67,
    // jumping
    252,
    252,
    252,
    252,
    50,
    51,
    68,
    69,
    // swimming frame 1
    252,
    252,
    252,
    252,
    50,
    51,
    68,
    71,
    // swimming frame 2
    252,
    252,
    252,
    252,
    50,
    51,
    72,
    73,
    // swimming frame 3
    252,
    252,
    252,
    252,
    50,
    51,
    144,
    145,
    // climbing frame 1
    252,
    252,
    252,
    252,
    58,
    55,
    146,
    147,
    // climbing frame 2
    252,
    252,
    252,
    252,
    158,
    158,
    159,
    159,
    // killed
    // Shared poses.
    252,
    252,
    252,
    252,
    58,
    55,
    79,
    79,
    // small player standing
    252,
    252,
    0,
    1,
    76,
    77,
    78,
    78,
    // intermediate grow frame
    0,
    1,
    76,
    77,
    74,
    74,
    75,
    75
    // big player standing
  ]);
  var PlayerGfxTblOffsets = new Uint8Array([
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
  ]);
  var PlayerAnimTmrData = new Uint8Array([2, 4, 7]);
  var BoundBoxCtrlData = new Uint8Array([
    2,
    8,
    14,
    32,
    // big, standing
    3,
    20,
    13,
    32,
    // small
    2,
    20,
    14,
    32,
    // crouching
    2,
    9,
    14,
    21,
    0,
    0,
    24,
    6,
    0,
    0,
    32,
    13,
    0,
    0,
    48,
    13,
    0,
    0,
    8,
    8,
    6,
    4,
    10,
    8,
    3,
    14,
    13,
    20,
    0,
    2,
    16,
    21,
    4,
    4,
    12,
    28
  ]);
  var BlockBufferAdderData = new Uint8Array([0, 7, 14]);
  var BlockBuffer_X_Adder = new Uint8Array([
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
    13,
    8,
    0,
    16,
    4,
    20,
    4,
    4
  ]);
  var BlockBuffer_Y_Adder = new Uint8Array([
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
    24,
    24,
    20,
    20,
    6,
    6,
    8,
    16
  ]);
  var PlayerBGUpperExtent = new Uint8Array([32, 16]);
  var SolidMTileUpperExt = new Uint8Array([16, 97, 136, 196]);
  var ClimbMTileUpperExt = new Uint8Array([36, 109, 138, 198]);
  var PlayerStarting_X_Pos = new Uint8Array([40, 24, 56, 40]);
  var PlayerStarting_Y_Pos = new Uint8Array([
    0,
    32,
    176,
    80,
    0,
    0,
    176,
    176,
    240
  ]);
  var ClimbAdderLow = new Uint8Array([14, 4, 252, 242]);
  var ClimbAdderHigh = new Uint8Array([0, 0, 255, 255]);

  // src/blockBuffer.ts
  function readBlockBuffer(buffer, page, column, row) {
    return buffer.pages[page][row * 16 + column];
  }
  function writeBlockBuffer(buffer, page, column, row, value) {
    buffer.pages[page][row * 16 + column] = value;
  }
  function blockBufferCollision(buffer, playerX, playerPageLoc, playerY, adderOffset, returnX) {
    const x = playerX + BlockBuffer_X_Adder[adderOffset] & 255;
    const pageCarry = x < playerX ? 1 : 0;
    const absoluteColumn = (playerPageLoc + pageCarry) * 16 + (x >> 4);
    const column = absoluteColumn & 15;
    const page = absoluteColumn >> 4;
    const y = playerY + BlockBuffer_Y_Adder[adderOffset] & 255;
    const row = (y & 240) - 32 >> 4;
    const metatile = readBlockBuffer(buffer, page, column & 15, row);
    return {
      metatile,
      lowNybble: (returnX ? playerX : playerY) & 15,
      column: column & 15,
      row,
      page
    };
  }

  // src/blockObjects.ts
  var BrickQBlockMetatiles2 = new Uint8Array([
    193,
    192,
    95,
    96,
    85,
    86,
    87,
    88,
    89,
    90,
    91,
    92,
    93,
    94
  ]);
  var BlockGfxData = new Uint8Array([
    69,
    69,
    71,
    71,
    // brick with line
    71,
    71,
    71,
    71,
    // brick without line
    87,
    88,
    89,
    90,
    // empty block
    36,
    36,
    36,
    36,
    // blank
    38,
    38,
    38,
    38
    // water blank
  ]);
  var BlockYPosAdderData = new Uint8Array([4, 18]);
  var BlockState = {
    Inactive: 0,
    BrickChunks: 16,
    Unbreakable: 17,
    Breakable: 18
  };
  function createBlockObject() {
    return {
      state: 0,
      x: 0,
      pageLoc: 0,
      y: 0,
      yHigh: 0,
      xSpeed: 0,
      xMoveForce: 0,
      ySpeed: 0,
      yMoveForce: 0,
      yMfDummy: 0,
      metatile: 0,
      repFlag: false,
      bBufLow: 0,
      origYPos: 0,
      origXPos: 0
    };
  }
  function createBlockSystem() {
    return { slots: [createBlockObject(), createBlockObject()], ctrl: 0, bounceTimer: 0 };
  }
  function blockBumpedChk(metatile) {
    for (let i = BrickQBlockMetatiles2.length - 1; i >= 0; i--) {
      if (BrickQBlockMetatiles2[i] === metatile) return i;
    }
    return -1;
  }
  function blockGfxOffset(metatile) {
    if (metatile === 0) return 3;
    if (metatile === 88 || metatile === 81) return 0;
    if (metatile === 93 || metatile === 82) return 1;
    return 2;
  }
  function putBlockMetatile(world2, bBufLow, rowOffset, gfxOffset, areaType) {
    const high = bBufLow >= 208 ? 36 : 32;
    const col = (bBufLow & 15) * 2;
    const row = (rowOffset + 32 >> 4) + (rowOffset + 32 >> 8) * 32;
    const tileX = col + (high === 36 ? 32 : 0);
    const tileY = row;
    const base = gfxOffset * 4;
    world2.setTile(tileX, tileY, BG_TILE_BANK_OFFSET + BlockGfxData[base]);
    world2.setTile(tileX + 1, tileY, BG_TILE_BANK_OFFSET + BlockGfxData[base + 1]);
    world2.setTile(tileX, tileY + 1, BG_TILE_BANK_OFFSET + BlockGfxData[base + 2]);
    world2.setTile(tileX + 1, tileY + 1, BG_TILE_BANK_OFFSET + BlockGfxData[base + 3]);
  }
  function blockObjMtUpdater(system, buffer, world2, areaType) {
    for (let x = 1; x >= 0; x--) {
      const slot = system.slots[x];
      if (!slot.repFlag) continue;
      const page = slot.bBufLow >= 208 ? 1 : 0;
      const column = slot.bBufLow & 15;
      const row = slot.origYPos >> 4;
      writeBlockBuffer(buffer, page, column, row, slot.metatile);
      putBlockMetatile(world2, slot.bBufLow, slot.origYPos, blockGfxOffset(slot.metatile), areaType);
      slot.repFlag = false;
    }
  }
  function checkTopOfBlock(buffer, bBufLow, rowOffset) {
    if (rowOffset === 0) return false;
    const page = bBufLow >= 208 ? 1 : 0;
    const column = bBufLow & 15;
    const row = rowOffset - 16 >> 4;
    if (buffer.pages[page][row * 16 + column] !== 194) return false;
    buffer.pages[page][row * 16 + column] = 0;
    return true;
  }
  function playerHeadCollision(system, buffer, world2, player2, probe, areaType) {
    const slot = system.slots[system.ctrl];
    slot.state = player2.size === 1 ? BlockState.Unbreakable : BlockState.Breakable;
    putBlockMetatile(world2, probe.bBufLow, probe.rowOffset, 3, areaType);
    slot.origYPos = probe.rowOffset;
    slot.bBufLow = probe.bBufLow;
    const bumpIdx = blockBumpedChk(probe.metatile);
    let replacement = 196;
    if (bumpIdx >= 0) {
      slot.state = BlockState.Unbreakable;
      if (probe.metatile === 88 || probe.metatile === 93) {
        replacement = probe.metatile;
      }
    }
    slot.metatile = replacement;
    let [newX, carry] = addByte(player2.x, 8);
    slot.x = newX & 240;
    slot.pageLoc = player2.pageLoc + carry & 255;
    slot.yHigh = player2.yHigh;
    const yOffset = player2.crouching || player2.size === 1 ? 1 : 0;
    slot.y = player2.y + BlockYPosAdderData[yOffset] & 240;
    buffer.pages[probe.page][probe.row * 16 + probe.column] = 35;
    system.bounceTimer = 16;
    checkTopOfBlock(buffer, probe.bBufLow, probe.rowOffset);
    if (slot.state === BlockState.Breakable) {
      slot.xSpeed = 240;
      slot.ySpeed = 250;
      slot.yMoveForce = 0;
      slot.yMfDummy = 0;
      slot.repFlag = true;
      system.ctrl ^= 1;
      return true;
    }
    slot.xSpeed = 0;
    slot.yMoveForce = 0;
    slot.yMfDummy = 0;
    slot.ySpeed = 254;
    system.ctrl ^= 1;
    return true;
  }
  function addByte(a, m) {
    const sum = a + m;
    return [sum & 255, sum > 255 ? 1 : 0];
  }
  function imposeGravityBlock(slot, maxSpeed) {
    let [dummy, carry] = addByte(slot.yMfDummy, slot.yMoveForce);
    slot.yMfDummy = dummy;
    const yAdder = slot.ySpeed & 128 ? 255 : 0;
    let [newY, carry2] = addByte(slot.y, slot.ySpeed);
    slot.y = newY;
    slot.yHigh = slot.yHigh + yAdder + carry2 & 255;
    let [force, carry3] = addByte(slot.yMoveForce, 80);
    slot.yMoveForce = force;
    slot.ySpeed = slot.ySpeed + carry3 & 255;
    if ((slot.ySpeed & 128 ? slot.ySpeed - 256 : slot.ySpeed) >= maxSpeed && slot.yMoveForce >= 128) {
      slot.ySpeed = maxSpeed;
      slot.yMoveForce = 0;
    }
  }
  function moveBlockHorizontally(slot) {
    const highPart = slot.xSpeed << 4 & 255;
    let lowPart = slot.xSpeed >> 4;
    if (lowPart >= 8) lowPart |= 240;
    const pageAdder = lowPart & 128 ? 255 : 0;
    let [force, carry] = addByte(slot.xMoveForce, highPart);
    slot.xMoveForce = force;
    let [newX, carry2] = addByte(slot.x, lowPart);
    slot.x = newX;
    slot.pageLoc = slot.pageLoc + pageAdder + carry2 & 255;
  }
  function updateBlockObjects(system) {
    for (const slot of system.slots) {
      if (slot.state === 0) continue;
      if ((slot.state & 15) === 1) {
        imposeGravityBlock(slot, 6);
        if ((slot.y & 15) < 5) {
          slot.repFlag = true;
          slot.state = 0;
        }
      } else {
        imposeGravityBlock(slot, 8);
        moveBlockHorizontally(slot);
        if (slot.yHigh === 0 || slot.y >= 240) slot.state = 0;
      }
    }
  }

  // src/constants/enemyIds.ts
  var GreenKoopa = 0;
  var Goomba = 6;

  // src/enemies.ts
  function createEnemy() {
    return {
      id: 0,
      flag: 0,
      state: 0,
      x: 0,
      pageLoc: 0,
      y: 0,
      yHigh: 0,
      xSpeed: 0,
      xMoveForce: 0,
      ySpeed: 0,
      yMoveForce: 0,
      yMfDummy: 0,
      movingDir: 2,
      boundBoxCtrl: 9,
      intervalTimer: 0,
      collisionBits: 0
    };
  }
  function createEnemySystem(data) {
    return {
      slots: Array.from({ length: 6 }, () => createEnemy()),
      data,
      dataOffset: 0,
      pageSel: 0,
      pageLoc: 0,
      frenzyQueue: 0
    };
  }
  function signed(v) {
    return v & 128 ? v - 256 : v;
  }
  function adc(a, m, carry) {
    const sum = a + m + carry;
    return [sum & 255, sum > 255 ? 1 : 0];
  }
  function moveEnemyVertically(e) {
    let [dummy, carry] = adc(e.yMfDummy, e.yMoveForce, 0);
    e.yMfDummy = dummy;
    const yAdder = signed(e.ySpeed) < 0 ? 255 : 0;
    let [newY, carry2] = adc(e.y, e.ySpeed, carry);
    e.y = newY;
    e.yHigh = e.yHigh + yAdder + carry2 & 255;
    let [force, carry3] = adc(e.yMoveForce, 61, 0);
    e.yMoveForce = force;
    e.ySpeed = e.ySpeed + carry3 & 255;
    if (signed(e.ySpeed) >= 3 && e.yMoveForce >= 128) {
      e.ySpeed = 3;
      e.yMoveForce = 0;
    }
  }
  function moveEnemyHorizontally(e) {
    const highPart = e.xSpeed << 4 & 255;
    let lowPart = e.xSpeed >> 4;
    if (lowPart >= 8) lowPart |= 240;
    const pageAdder = lowPart & 128 ? 255 : 0;
    let [force, carry] = adc(e.xMoveForce, highPart, 0);
    e.xMoveForce = force;
    let [newX, carry2] = adc(e.x, lowPart, carry);
    e.x = newX;
    e.pageLoc = e.pageLoc + pageAdder + carry2 & 255;
  }
  function initGoomba(e) {
    e.xSpeed = 248;
    e.boundBoxCtrl = 9;
    e.movingDir = 2;
    e.ySpeed = 0;
    e.yMoveForce = 0;
    e.yMfDummy = 0;
    e.state = 0;
  }
  function initKoopa(e) {
    e.xSpeed = 248;
    e.boundBoxCtrl = 3;
    e.movingDir = 2;
    e.ySpeed = 0;
    e.yMoveForce = 0;
    e.yMfDummy = 0;
    e.state = 0;
  }
  function processEnemyData(system, slotIndex, screenRightX, screenRightPage) {
    const data = system.data;
    if (system.dataOffset >= data.length) return false;
    const b0 = data[system.dataOffset];
    if (b0 === 255) return false;
    if ((b0 & 15) === 15 && system.pageSel === 0) {
      const b12 = data[system.dataOffset + 1];
      system.pageLoc = b12 & 63;
      system.dataOffset += 2;
      system.pageSel = 1;
      return false;
    }
    const b1 = data[system.dataOffset + 1];
    if ((b1 & 128) !== 0 && system.pageSel === 0) {
      system.pageSel = 1;
      system.pageLoc++;
    }
    const enemy = system.slots[slotIndex];
    enemy.pageLoc = system.pageLoc;
    enemy.x = b0 & 240;
    const beyond = enemy.pageLoc > screenRightPage || enemy.pageLoc === screenRightPage && enemy.x >= screenRightX;
    if (!beyond) {
      system.dataOffset += 2;
      system.pageSel = 0;
      return false;
    }
    const extX = screenRightX + 48 & 240;
    const extPage = screenRightPage + (screenRightX + 48 > 255 ? 1 : 0) & 255;
    const beyondExt = enemy.pageLoc > extPage || enemy.pageLoc === extPage && enemy.x >= extX;
    if (beyondExt) return false;
    enemy.yHigh = 1;
    enemy.y = b0 << 4 & 255;
    if (enemy.y === 224) {
      system.dataOffset += 3;
      system.pageSel = 0;
      return false;
    }
    if ((b1 & 64) !== 0) {
      system.dataOffset += 2;
      system.pageSel = 0;
      return false;
    }
    const id = b1 & 63;
    if (id >= 55 && id < 63) {
      system.dataOffset += 2;
      system.pageSel = 0;
      return false;
    }
    if (id !== Goomba && id !== GreenKoopa) {
      system.dataOffset += 2;
      system.pageSel = 0;
      return false;
    }
    enemy.id = id;
    enemy.flag = 1;
    enemy.y += 8;
    if (id === Goomba) initGoomba(enemy);
    else initKoopa(enemy);
    system.dataOffset += 2;
    system.pageSel = 0;
    return true;
  }
  function enemyLanding(e) {
    e.ySpeed = 0;
    e.yMoveForce = 0;
    e.y = e.y & 240 | 8;
  }
  function enemyToBGCollision(e, buffer) {
    if ((e.state & 32) !== 0) return;
    if ((e.y + 62 & 255) < 68) return;
    const probe = blockBufferCollision(buffer, e.x, e.pageLoc, e.y, 21, false);
    if (probe.metatile === 0) return;
    if (probe.metatile === 38 || probe.metatile === 194 || probe.metatile === 195 || probe.metatile === 95 || probe.metatile === 96) return;
    if (probe.metatile === 35) {
      buffer.pages[probe.page][probe.row * 16 + probe.column] = 0;
      e.state = e.state & 240 | 2;
      e.y -= 2;
      e.ySpeed = 253;
      e.movingDir = 1;
      e.xSpeed = 16;
      return;
    }
    enemyLanding(e);
    if ((e.state & 128) !== 0) {
      e.state &= 191;
    } else if ((e.state & 7) === 2) {
      e.intervalTimer = 16;
      e.state = 3;
    } else {
      e.state = 0;
    }
    const sideAdder = e.movingDir === 1 ? 23 : 22;
    const side = blockBufferCollision(buffer, e.x, e.pageLoc, e.y, sideAdder, true);
    if (side.metatile !== 0 && side.metatile !== 38 && side.metatile !== 194 && side.metatile !== 195 && side.metatile !== 95 && side.metatile !== 96) {
      e.movingDir = e.movingDir === 1 ? 2 : 1;
      e.xSpeed = e.movingDir === 1 ? 8 : 248;
    }
  }
  function moveNormalEnemy(e) {
    if ((e.state & 64) !== 0) {
      moveEnemyVertically(e);
      if ((e.state & 7) === 2) moveEnemyHorizontally(e);
      return;
    }
    if ((e.state & 128) !== 0) {
      moveEnemyHorizontally(e);
      return;
    }
    if ((e.state & 32) !== 0) {
      moveEnemyVertically(e);
      moveEnemyHorizontally(e);
      return;
    }
    if ((e.state & 7) === 0) {
      const adder = signed(e.xSpeed) < 0 ? 2 : 0;
      const saved = e.xSpeed;
      e.xSpeed = e.xSpeed + [0, 232, 0, 24][adder] & 255;
      moveEnemyHorizontally(e);
      e.xSpeed = saved;
    } else if ((e.state & 7) === 2) {
    } else if ((e.state & 7) === 3) {
    }
  }
  function playerEnemyCollision(player2, enemy, frameCounter2) {
    if ((frameCounter2 & 1) !== 0) return "none";
    if (enemy.flag === 0 || (enemy.state & 32) !== 0) return "none";
    const base = enemy.boundBoxCtrl * 4;
    const eUlX = enemy.x + BoundBoxCtrlData[base] & 255;
    const eUlY = enemy.y + BoundBoxCtrlData[base + 1] & 255;
    const eLrX = enemy.x + BoundBoxCtrlData[base + 2] & 255;
    const eLrY = enemy.y + BoundBoxCtrlData[base + 3] & 255;
    const pUlX = player2.x + 3 & 255;
    const pUlY = player2.y + 20 & 255;
    const pLrX = player2.x + 13 & 255;
    const pLrY = player2.y + 32 & 255;
    const overlapX = eUlX <= pLrX && pUlX <= eLrX;
    const overlapY = eUlY <= pLrY && pUlY <= eLrY;
    if (!overlapX || !overlapY) return "none";
    if ((enemy.state & 128) !== 0) return "injure";
    if (player2.ySpeed !== 0 && signed(player2.ySpeed) >= 0) return "stomp";
    if (signed(player2.ySpeed) < 0 && (player2.y + 12 & 255) < enemy.y) return "stomp";
    return "injure";
  }
  function stompGoomba(player2, enemy) {
    enemy.state = 4;
    enemy.intervalTimer = 16;
    enemy.ySpeed = 0;
    enemy.yMoveForce = 0;
    enemy.xSpeed = 0;
    player2.ySpeed = 252;
  }
  function stompKoopa(player2, enemy) {
    enemy.state = 2;
    enemy.ySpeed = 0;
    enemy.yMoveForce = 0;
    enemy.xSpeed = 0;
    player2.ySpeed = 252;
  }
  function kickShell(player2, enemy) {
    enemy.state = 128;
    enemy.movingDir = enemy.x > player2.x ? 1 : 2;
    enemy.xSpeed = enemy.movingDir === 1 ? 48 : 208;
    enemy.ySpeed = 0;
    enemy.yMoveForce = 0;
    player2.ySpeed = 252;
  }
  function updateEnemy(enemy, buffer, player2, frameCounter2) {
    if (enemy.flag === 0) return "none";
    enemyToBGCollision(enemy, buffer);
    const result = playerEnemyCollision(player2, enemy, frameCounter2);
    if (result === "stomp") {
      if (enemy.id === Goomba) stompGoomba(player2, enemy);
      else if ((enemy.state & 7) === 2 || (enemy.state & 7) === 3) kickShell(player2, enemy);
      else stompKoopa(player2, enemy);
      return "stomp";
    }
    if (result === "injure") return "injure";
    if ((enemy.state & 7) === 3 && enemy.intervalTimer === 0) {
      enemy.state = 0;
      enemy.movingDir = (frameCounter2 & 1) + 1;
      enemy.xSpeed = enemy.movingDir === 1 ? 8 : 248;
    }
    moveNormalEnemy(enemy);
    if (enemy.intervalTimer > 0) enemy.intervalTimer--;
    return "none";
  }

  // src/gameEngine.ts
  var GameEngineSubroutine = {
    PlayerCtrlRoutine: 8,
    PlayerInjuryBlink: 10,
    PlayerDeath: 11,
    PlayerLoseLife: 6,
    FlagpoleSlide: 4,
    PlayerEndLevel: 5
  };
  function createGameEngine(lives = 3) {
    return {
      subroutine: GameEngineSubroutine.PlayerCtrlRoutine,
      timerControl: 0,
      injuryTimer: 0,
      lives,
      restartRequested: false,
      holeDeath: false,
      levelComplete: false
    };
  }
  function injurePlayer(engine2, player2) {
    if (engine2.injuryTimer !== 0) return false;
    player2.xSpeed = 0;
    player2.ySpeed = 252;
    player2.state = 1;
    engine2.subroutine = GameEngineSubroutine.PlayerDeath;
    engine2.timerControl = 255;
    return true;
  }
  function updateGameEngine(engine2, player2) {
    if (player2.engineSubroutine === GameEngineSubroutine.FlagpoleSlide || player2.engineSubroutine === GameEngineSubroutine.PlayerEndLevel) {
      engine2.subroutine = player2.engineSubroutine;
    }
    if (engine2.injuryTimer > 0) engine2.injuryTimer--;
    if (engine2.timerControl > 0) engine2.timerControl--;
    switch (engine2.subroutine) {
      case GameEngineSubroutine.PlayerDeath:
        if (engine2.timerControl >= 240) return "control";
        engine2.subroutine = GameEngineSubroutine.PlayerLoseLife;
        return "loseLife";
      case GameEngineSubroutine.PlayerInjuryBlink:
        if (engine2.timerControl >= 200) return "control";
        engine2.timerControl = 0;
        engine2.subroutine = GameEngineSubroutine.PlayerCtrlRoutine;
        return "control";
      case GameEngineSubroutine.PlayerCtrlRoutine:
        return "control";
      case GameEngineSubroutine.FlagpoleSlide:
        if (player2.y >= 158) {
          engine2.subroutine = GameEngineSubroutine.PlayerEndLevel;
          player2.engineSubroutine = GameEngineSubroutine.PlayerEndLevel;
          player2.scrollLock = 0;
        }
        return "control";
      case GameEngineSubroutine.PlayerEndLevel:
        if (player2.y >= 174 && (player2.collisionBits & 1) !== 0) {
          engine2.levelComplete = true;
        }
        return "control";
      default:
        return "idle";
    }
  }
  function playerLoseLife(engine2) {
    engine2.lives--;
    engine2.restartRequested = true;
    engine2.subroutine = GameEngineSubroutine.PlayerCtrlRoutine;
    engine2.timerControl = 0;
  }
  function checkHoleDeath(engine2, player2) {
    if (player2.yHigh >= 2 && engine2.subroutine === GameEngineSubroutine.PlayerCtrlRoutine) {
      engine2.holeDeath = true;
      engine2.subroutine = GameEngineSubroutine.PlayerLoseLife;
    }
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
  var PlayerState = {
    Ground: 0,
    JumpSwim: 1,
    Falling: 2,
    Climbing: 3
  };
  function createPlayer(entranceCtrl, areaType) {
    return {
      x: PlayerStarting_X_Pos[0],
      pageLoc: 0,
      y: PlayerStarting_Y_Pos[entranceCtrl],
      yHigh: 1,
      xSpeed: 0,
      xMoveForce: 0,
      xSpeedAbsolute: 0,
      ySpeed: 0,
      yMoveForce: 0,
      yMfDummy: 0,
      verticalForce: 0,
      verticalForceDown: 40,
      state: PlayerState.Ground,
      size: 1,
      facingDir: 1,
      movingDir: 1,
      crouching: false,
      swimming: areaType === 0,
      collisionBits: 255,
      boundBoxCtrl: 1,
      animTimer: 0,
      animTimerSet: 0,
      animCtrl: 0,
      gfxOffset: 0,
      jumpSwimTimer: 0,
      runningTimer: 0,
      runningSpeed: 0,
      climbSideTimer: 0,
      sideCollisionTimer: 0,
      blockBounceTimer: 0,
      diffToHaltJump: 0,
      jumpOriginY: 0,
      jumpOriginYHigh: 0,
      maximumLeftSpeed: MaxLeftXSpdData[0],
      maximumRightSpeed: MaxRightXSpdData[0],
      frictionAdderLow: FrictionData[0],
      frictionAdderHigh: 0,
      xScroll: 0,
      posForScroll: 0,
      screenLeftX: 0,
      screenLeftPage: 0,
      scrollThirtyTwo: 0,
      scrollLock: 0,
      engineSubroutine: 8,
      flagpoleScore: 0,
      previousAB: 0,
      aBButtons: 0,
      leftRightButtons: 0,
      upDownButtons: 0
    };
  }
  function signed2(v) {
    return v & 128 ? v - 256 : v;
  }
  function adc2(a, m, carry) {
    const sum = a + m + carry;
    return [sum & 255, sum > 255 ? 1 : 0];
  }
  function sbc(a, m, carry) {
    const diff = a - m - (1 - carry);
    return [diff & 255, diff >= 0 ? 1 : 0];
  }
  function imposeGravity(p, downForce, upForce, maxSpeed) {
    let [dummy, carry] = adc2(p.yMfDummy, p.yMoveForce, 0);
    p.yMfDummy = dummy;
    const yAdder = signed2(p.ySpeed) < 0 ? 255 : 0;
    let [newY, carry2] = adc2(p.y, p.ySpeed, carry);
    p.y = newY;
    p.yHigh = p.yHigh + yAdder + carry2 & 255;
    let [force, carry3] = adc2(p.yMoveForce, downForce, 0);
    p.yMoveForce = force;
    p.ySpeed = p.ySpeed + carry3 & 255;
    if (signed2(p.ySpeed) >= maxSpeed) {
      if (p.yMoveForce >= 128) {
        p.ySpeed = maxSpeed;
        p.yMoveForce = 0;
      }
    }
    if (upForce !== 0) {
      const negMax = -maxSpeed & 255;
      let [f2, carry4] = sbc(p.yMoveForce, upForce, 1);
      p.yMoveForce = f2;
      p.ySpeed = p.ySpeed - (1 - carry4) & 255;
      if (signed2(p.ySpeed) < signed2(negMax)) {
        if (p.yMoveForce < 128) {
          p.ySpeed = negMax;
          p.yMoveForce = 255;
        }
      }
    }
  }
  function movePlayerVertically(p) {
    imposeGravity(p, p.verticalForce, 0, 4);
  }
  function movePlayerHorizontally(p) {
    const highPart = p.xSpeed << 4 & 255;
    let lowPart = p.xSpeed >> 4;
    if (lowPart >= 8) lowPart |= 240;
    const pageAdder = signed2(lowPart) < 0 ? 255 : 0;
    let [force, carry] = adc2(p.xMoveForce, highPart, 0);
    p.xMoveForce = force;
    let [newX, carry2] = adc2(p.x, lowPart, carry);
    p.x = newX;
    p.pageLoc = p.pageLoc + pageAdder + carry2 & 255;
    return carry + lowPart & 255;
  }
  function imposeFriction(p) {
    const dirBits = p.leftRightButtons & p.collisionBits;
    if (dirBits !== 0) {
      if ((dirBits & 1) !== 0) {
        let [force, carry] = adc2(p.xMoveForce, p.frictionAdderLow, 0);
        p.xMoveForce = force;
        let [speed, carry2] = adc2(p.xSpeed, p.frictionAdderHigh, carry);
        p.xSpeed = speed;
        if (signed2(speed) > signed2(p.maximumRightSpeed)) {
          p.xSpeed = p.maximumRightSpeed;
        }
      } else {
        let [force, carry] = sbc(p.xMoveForce, p.frictionAdderLow, 1);
        p.xMoveForce = force;
        let [speed, carry2] = sbc(p.xSpeed, p.frictionAdderHigh, carry);
        p.xSpeed = speed;
        if (signed2(speed) < signed2(p.maximumLeftSpeed)) {
          p.xSpeed = p.maximumLeftSpeed;
        }
      }
    } else if (p.xSpeed !== 0) {
      if (signed2(p.xSpeed) >= 0) {
        let [force, carry] = sbc(p.xMoveForce, p.frictionAdderLow, 1);
        p.xMoveForce = force;
        let [speed, carry2] = sbc(p.xSpeed, p.frictionAdderHigh, carry);
        p.xSpeed = speed;
        if (signed2(speed) < signed2(p.maximumLeftSpeed)) {
          p.xSpeed = p.maximumLeftSpeed;
        }
      } else {
        let [force, carry] = adc2(p.xMoveForce, p.frictionAdderLow, 0);
        p.xMoveForce = force;
        let [speed, carry2] = adc2(p.xSpeed, p.frictionAdderHigh, carry);
        p.xSpeed = speed;
        if (signed2(speed) > signed2(p.maximumRightSpeed)) {
          p.xSpeed = p.maximumRightSpeed;
        }
      }
    }
    if (signed2(p.xSpeed) < 0) {
      p.xSpeedAbsolute = -signed2(p.xSpeed) & 255;
    } else {
      p.xSpeedAbsolute = p.xSpeed;
    }
  }
  function getPlayerAnimSpeed(p) {
    let y = 0;
    if (p.xSpeedAbsolute >= 28) {
      p.runningSpeed = 1;
    } else {
      y++;
      if (p.xSpeedAbsolute < 14) y++;
      const other = p.previousAB & 127;
      if (other !== 0 && (p.leftRightButtons & 3) !== p.movingDir && p.xSpeedAbsolute >= 11) {
      } else if (other !== 0 && (p.leftRightButtons & 3) !== p.movingDir) {
        p.movingDir = p.facingDir;
        p.xSpeed = 0;
        p.xMoveForce = 0;
      } else {
        p.runningSpeed = 0;
      }
    }
    p.animTimerSet = PlayerAnimTmrData[y];
  }
  function playerPhysicsSub(p, areaType) {
    if (p.state === PlayerState.Climbing) {
      let y2 = 0;
      const upDown = p.upDownButtons & p.collisionBits;
      if (upDown !== 0) {
        y2++;
        if ((upDown & 8) === 0) y2++;
      }
      p.yMoveForce = Climb_Y_MForceData[y2];
      p.animTimerSet = 8;
      p.ySpeed = Climb_Y_SpeedData[y2];
      if (signed2(p.ySpeed) < 0) p.animTimerSet = 8;
      else p.animTimerSet = 8 >> 1;
      return;
    }
    const aPressed = (p.aBButtons & 128) !== 0;
    const aWasPressed = (p.previousAB & 128) !== 0;
    if (aPressed && !aWasPressed) {
      const canJump = p.state === PlayerState.Ground || p.swimming && p.jumpSwimTimer === 0 && signed2(p.ySpeed) >= 0;
      if (canJump) {
        p.jumpSwimTimer = 32;
        p.yMfDummy = 0;
        p.yMoveForce = 0;
        p.jumpOriginYHigh = p.yHigh;
        p.jumpOriginY = p.y;
        p.state = PlayerState.JumpSwim;
        let y2 = 0;
        if (p.xSpeedAbsolute >= 9) y2++;
        if (p.xSpeedAbsolute >= 16) y2++;
        if (p.xSpeedAbsolute >= 25) y2++;
        if (p.xSpeedAbsolute >= 28) y2++;
        p.diffToHaltJump = 1;
        if (p.swimming) {
          y2 = 5;
        }
        p.verticalForce = JumpMForceData[y2];
        p.verticalForceDown = FallMForceData[y2];
        p.yMoveForce = InitMForceData[y2];
        p.ySpeed = PlayerYSpdData[y2];
      }
    }
    let y = 0;
    let temp = 0;
    if (p.state !== PlayerState.Ground) {
      if (p.xSpeedAbsolute >= 25) {
      } else {
        y++;
        temp++;
        if (p.runningSpeed !== 0 || p.xSpeedAbsolute >= 33) temp++;
      }
    } else {
      y++;
      if (areaType !== 0) {
        y--;
        if (p.leftRightButtons === p.movingDir && (p.aBButtons & 64) !== 0) {
          p.runningTimer = 10;
        } else if (p.runningTimer !== 0) {
        } else {
          y++;
          temp++;
          if (p.runningSpeed !== 0 || p.xSpeedAbsolute >= 33) temp++;
        }
      } else {
        y++;
        temp++;
        if (p.runningSpeed !== 0 || p.xSpeedAbsolute >= 33) temp++;
      }
    }
    p.maximumLeftSpeed = MaxLeftXSpdData[y];
    p.maximumRightSpeed = MaxRightXSpdData[y];
    p.frictionAdderLow = FrictionData[temp];
    p.frictionAdderHigh = 0;
    if (p.facingDir !== p.movingDir) {
      const carry = p.frictionAdderLow >> 7 & 1;
      p.frictionAdderLow = p.frictionAdderLow << 1 & 255;
      p.frictionAdderHigh = p.frictionAdderHigh << 1 | carry;
    }
  }
  function movementSub(p) {
    switch (p.state) {
      case PlayerState.Ground: {
        getPlayerAnimSpeed(p);
        if (p.leftRightButtons !== 0) p.facingDir = p.leftRightButtons;
        imposeFriction(p);
        p.xScroll = movePlayerHorizontally(p);
        break;
      }
      case PlayerState.JumpSwim: {
        const aHeld = (p.aBButtons & 128) !== 0 && (p.previousAB & 128) !== 0;
        if (signed2(p.ySpeed) >= 0 || !aHeld) {
          const height = p.jumpOriginY - p.y & 255;
          if (signed2(p.ySpeed) >= 0 || height < p.diffToHaltJump) {
            p.verticalForce = p.verticalForceDown;
          }
        }
        if (p.leftRightButtons !== 0) {
          imposeFriction(p);
          if (p.leftRightButtons !== 0) p.facingDir = p.leftRightButtons;
        }
        p.xScroll = movePlayerHorizontally(p);
        movePlayerVertically(p);
        break;
      }
      case PlayerState.Falling: {
        p.verticalForce = p.verticalForceDown;
        if (p.leftRightButtons !== 0) imposeFriction(p);
        p.xScroll = movePlayerHorizontally(p);
        movePlayerVertically(p);
        break;
      }
      case PlayerState.Climbing: {
        let [dummy, carry] = adc2(p.yMfDummy, p.yMoveForce, 0);
        p.yMfDummy = dummy;
        const yAdder = signed2(p.ySpeed) < 0 ? 255 : 0;
        let [newY, carry2] = adc2(p.y, p.ySpeed, carry);
        p.y = newY;
        p.yHigh = p.yHigh + yAdder + carry2 & 255;
        if ((p.leftRightButtons & p.collisionBits) !== 0 && p.climbSideTimer === 0) {
          p.climbSideTimer = 24;
          let offset = 0;
          if ((p.leftRightButtons & 1) === 0) offset += 2;
          if (p.facingDir !== 1) offset += 1;
          let [newX, carry3] = adc2(p.x, ClimbAdderLow[offset], 0);
          p.x = newX;
          p.pageLoc = p.pageLoc + ClimbAdderHigh[offset] + carry3 & 255;
          p.facingDir = p.leftRightButtons ^ 3;
        }
        break;
      }
    }
  }
  function scrollHandler(p) {
    if (p.scrollLock !== 0) {
      p.xScroll = 0;
    } else if (p.posForScroll >= 80 && p.sideCollisionTimer === 0 && signed2(p.xScroll) > 0) {
      let amount = p.xScroll;
      if (amount >= 2) amount--;
      if (p.posForScroll < 112) {
        p.screenLeftX = p.screenLeftX + amount & 255;
        p.screenLeftPage = p.screenLeftPage + (p.screenLeftX < amount ? 1 : 0) & 255;
        p.scrollThirtyTwo = p.scrollThirtyTwo + amount & 255;
      } else {
        p.screenLeftX = p.screenLeftX + p.xScroll & 255;
        p.screenLeftPage = p.screenLeftPage + (p.screenLeftX < p.xScroll ? 1 : 0) & 255;
        p.scrollThirtyTwo = p.scrollThirtyTwo + p.xScroll & 255;
      }
    } else {
      p.xScroll = 0;
    }
    const screenRightX = p.screenLeftX + 255 & 255;
    const screenRightPage = p.screenLeftPage + (p.screenLeftX + 255 > 255 ? 1 : 0) & 255;
    if (p.pageLoc < p.screenLeftPage || p.pageLoc === p.screenLeftPage && p.x < p.screenLeftX) {
      p.x = p.screenLeftX;
      p.pageLoc = p.screenLeftPage;
      if (p.leftRightButtons === 2) p.xSpeed = 0;
    } else if (p.pageLoc > screenRightPage || p.pageLoc === screenRightPage && p.x > screenRightX) {
      p.x = screenRightX;
      p.pageLoc = screenRightPage;
      if (p.leftRightButtons === 1) p.xSpeed = 0;
    }
  }
  function handleClimbing(p, probe, blocks2, world2, areaType) {
    void blocks2;
    void world2;
    void areaType;
    if (probe.lowNybble < 6 || probe.lowNybble >= 10) return;
    if (probe.metatile === 36 || probe.metatile === 37) {
      p.facingDir = 1;
      p.scrollLock = 1;
      const tiers = [24, 34, 80, 104, 144];
      let tier = 0;
      for (let i = 4; i >= 0; i--) {
        if (p.y >= tiers[i]) {
          tier = i;
          break;
        }
      }
      p.flagpoleScore = tier;
      p.engineSubroutine = 4;
    }
    p.state = PlayerState.Climbing;
    p.xSpeed = 0;
    p.xMoveForce = 0;
    const relX = p.x - p.screenLeftX & 255;
    if (relX < 16) p.facingDir = 2;
    const adder = p.facingDir === 1 ? 7 : 249;
    const pageAdder = p.facingDir === 1 ? 0 : 255;
    const columnPixel = probe.column * 16;
    p.x = columnPixel + adder & 255;
    p.pageLoc = p.pageLoc + pageAdder + (columnPixel + adder > 255 ? 1 : 0) & 255;
  }
  function playerBGCollision(p, buffer, blocks2, world2, areaType) {
    if (p.yHigh !== 1 || p.y >= 207) return;
    if (p.state === PlayerState.Ground || p.state === PlayerState.Climbing) {
      p.state = PlayerState.Falling;
    }
    p.collisionBits = 255;
    let y = 2;
    if (!p.crouching && p.size !== 1) {
      y--;
      if (!p.swimming) y--;
    }
    const base = BlockBufferAdderData[y];
    const headOffset = p.size + (p.crouching ? 1 : 0);
    if (p.y >= PlayerBGUpperExtent[headOffset]) {
      const head = blockBufferCollision(buffer, p.x, p.pageLoc, p.y, base, false);
      if (head.metatile !== 0 && signed2(p.ySpeed) < 0 && head.lowNybble >= 4) {
        const isSolid = head.metatile >= [16, 97, 136, 196][(head.metatile & 192) >> 6];
        if (isSolid) {
          p.ySpeed = 1;
        } else if (blocks2.bounceTimer === 0) {
          const bBufLow = (head.page ? 208 : 0) + head.column;
          playerHeadCollision(
            blocks2,
            buffer,
            world2,
            { x: p.x, pageLoc: p.pageLoc, y: p.y, yHigh: p.yHigh, size: p.size, crouching: p.crouching },
            { metatile: head.metatile, column: head.column, row: head.row, page: head.page, bBufLow, rowOffset: head.row * 16 },
            areaType
          );
          p.ySpeed = 1;
        } else {
          p.ySpeed = 1;
        }
      }
    }
    if (p.y < 207) {
      const left = blockBufferCollision(buffer, p.x, p.pageLoc, p.y, base + 1, false);
      const right = blockBufferCollision(buffer, p.x, p.pageLoc, p.y, base + 2, false);
      if (left.metatile !== 0 || right.metatile !== 0) {
        if (signed2(p.ySpeed) >= 0 && left.lowNybble < 5) {
          p.y = p.y & 240;
          p.ySpeed = 0;
          p.yMoveForce = 0;
          p.state = PlayerState.Ground;
        }
      }
    }
    const isClimbable = (metatile) => metatile >= [36, 109, 138, 198][(metatile & 192) >> 6];
    const impede = () => {
      if (p.movingDir === 1) {
        p.x = p.x - 1 & 255;
        if (p.x === 255) p.pageLoc = p.pageLoc - 1 & 255;
      } else {
        p.x = p.x + 1 & 255;
        if (p.x === 0) p.pageLoc = p.pageLoc + 1 & 255;
      }
      p.xSpeed = 0;
      p.sideCollisionTimer = 16;
      p.collisionBits &= ~(p.movingDir === 1 ? 1 : 2);
    };
    let adder = base + 2;
    for (let pass = 0; pass < 2; pass++) {
      adder++;
      let firstHit = false;
      if (p.y >= 32 && p.y < 228) {
        const side = blockBufferCollision(buffer, p.x, p.pageLoc, p.y, adder, true);
        if (side.metatile !== 0 && side.metatile !== 28 && side.metatile !== 107) {
          if (!isClimbable(side.metatile)) {
            impede();
            return;
          }
          firstHit = true;
        }
      }
      adder++;
      if (p.y >= 8 && p.y < 208) {
        const side2 = blockBufferCollision(buffer, p.x, p.pageLoc, p.y, adder, true);
        if (side2.metatile !== 0) {
          if (isClimbable(side2.metatile)) {
            handleClimbing(p, side2, blocks2, world2, areaType);
            return;
          }
          impede();
          return;
        }
      }
      void firstHit;
    }
  }
  function processPlayerAction(p) {
    let offsetIndex;
    let animated = false;
    let extent = 0;
    if (p.state === PlayerState.Climbing) {
      offsetIndex = 5;
      if (p.ySpeed !== 0) {
        animated = true;
        extent = 2;
      }
    } else if (p.state === PlayerState.Falling) {
      offsetIndex = 4;
      animated = true;
      extent = 3;
    } else if (p.state === PlayerState.JumpSwim) {
      offsetIndex = 0;
    } else if (p.crouching) {
      offsetIndex = 6;
    } else if (p.xSpeed === 0 && p.leftRightButtons === 0) {
      offsetIndex = 2;
    } else if (p.xSpeedAbsolute < 9 || (p.movingDir & p.facingDir) !== 0) {
      offsetIndex = 4;
      animated = true;
      extent = 3;
    } else {
      offsetIndex = 3;
    }
    const base = PlayerGfxTblOffsets[offsetIndex + 8];
    if (!animated) {
      p.gfxOffset = base;
      p.animCtrl = 0;
      return;
    }
    if (p.animTimer === 0) {
      p.animTimer = p.animTimerSet;
      p.animCtrl = p.animCtrl + 1 > extent ? 0 : p.animCtrl + 1;
    }
    p.gfxOffset = base + p.animCtrl * 8;
  }
  function updatePlayer(p, input, areaType, buffer, blocks2, world2) {
    p.previousAB = p.aBButtons;
    p.aBButtons = input.raw & 192;
    p.leftRightButtons = input.raw & 3;
    p.upDownButtons = input.raw & 12;
    p.crouching = p.size === 0 && p.state === PlayerState.Ground && (p.upDownButtons & 4) !== 0;
    if (p.crouching) {
      p.leftRightButtons = 0;
      p.upDownButtons = 0;
    }
    playerPhysicsSub(p, areaType);
    if (p.state !== PlayerState.Climbing) p.climbSideTimer = 24;
    movementSub(p);
    p.boundBoxCtrl = p.size === 1 ? 1 : p.crouching ? 2 : 0;
    if (p.xSpeed !== 0) {
      p.movingDir = signed2(p.xSpeed) >= 0 ? 1 : 2;
    }
    scrollHandler(p);
    p.posForScroll = p.x - p.screenLeftX & 255;
    playerBGCollision(p, buffer, blocks2, world2, areaType);
    processPlayerAction(p);
    if (p.animTimer > 0) p.animTimer--;
    if (p.jumpSwimTimer > 0) p.jumpSwimTimer--;
    if (p.runningTimer > 0) p.runningTimer--;
    if (p.sideCollisionTimer > 0) p.sideCollisionTimer--;
    if (p.blockBounceTimer > 0) p.blockBounceTimer--;
    if (p.climbSideTimer > 0) p.climbSideTimer--;
    if (blocks2.bounceTimer > 0) blocks2.bounceTimer--;
  }
  function currentPoseTiles(p) {
    const off = p.gfxOffset;
    return [
      PlayerGraphicsTable[off + 4],
      PlayerGraphicsTable[off + 5],
      PlayerGraphicsTable[off + 6],
      PlayerGraphicsTable[off + 7]
    ];
  }

  // src/spriteRenderer.ts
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
  var KoopaPose1 = [165, 166, 167, 168];
  var KoopaPose2 = [160, 161, 162, 163];
  var ShellPoseDown = [110, 110, 111, 111];
  var ShellPoseUp = [111, 111, 110, 110];
  function renderEnemySprite(ctx2, x, y, palettes2, pose, paletteIndex) {
    renderMarioSprite(ctx2, x, y, palettes2, pose, false, paletteIndex);
  }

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

  // src/vramBuffer.ts
  var PALETTE_TABLES = [Palette0_MTiles, Palette1_MTiles, Palette2_MTiles, Palette3_MTiles];
  var BlockBuffLowBounds = [16, 81, 136, 192];
  var VramBuffer2 = class {
    constructor() {
      /** Raw VRAM_Buffer2 byte stream, starting at $0341. */
      this.bytes = [];
      /** Decoded records, in queue order. */
      this.records = [];
    }
    reset() {
      this.bytes = [];
      this.records = [];
    }
    /** Queues one record: [high, low, lengthByte, ...data]. */
    queue(address, lengthByte, data) {
      this.bytes.push(address >> 8 & 255, address & 255, lengthByte, ...data);
      this.records.push({
        address,
        lengthByte,
        stride32: (lengthByte & 128) !== 0,
        repeatLast: (lengthByte & 64) !== 0,
        length: lengthByte & 63,
        data: [...data]
      });
    }
    /**
     * Applies queued records to a nametable, as the NMI flush would.
     * `nametableCycle` counts how many times the NT address has wrapped
     * through both nametables ($2080 -> $2480 -> $2080); each wrap pair
     * maps to the next 64 tile columns of a wide world nametable. The
     * nametable bit (d2) selects the second 32-tile screen within a cycle.
     */
    flush(nametable, nametableCycle = 0) {
      for (const record of this.records) {
        let addr = record.address;
        let dataIndex = 0;
        for (let i = 0; i < record.length; i++) {
          if (!record.repeatLast || dataIndex < record.data.length) {
            dataIndex++;
          }
          const byte = record.data[Math.min(dataIndex - 1, record.data.length - 1)];
          if (((addr & 3840) === 768 || (addr & 3840) === 1792) && (addr & 192) === 192) {
            nametable.setAttributeByte(addr, byte, nametableCycle);
          } else {
            const tileX = (addr & 31) + ((addr & 1024) !== 0 ? 32 : 0) + nametableCycle * 64;
            const tileY = addr >> 5 & 31;
            nametable.setTile(tileX, tileY, byte);
          }
          addr += record.stride32 ? 32 : 1;
        }
      }
      this.reset();
    }
  };
  function rol8(v, carryIn = 0) {
    return v << 1 & 255 | carryIn;
  }
  function lsr8(v) {
    return v >> 1 & 255;
  }
  function initialNtAddr(pageLoc) {
    return { low: 128, high: (pageLoc & 1) === 0 ? 32 : 36 };
  }
  function renderColumnsThroughVram(world2, blockBuffer2, columns, columnCount) {
    const ntAddr = initialNtAddr(0);
    const state = {
      ntAddrLow: ntAddr.low,
      ntAddrHigh: ntAddr.high,
      currentColumnPos: 0,
      blockBufferColumnPos: 0,
      taskNum: 7,
      attributeBuffer: new Uint8Array(7),
      vram: new VramBuffer2()
    };
    let columnIndex = 0;
    let nametableCycle = 0;
    const renderPass = (taskNum, metatileBuffer) => {
      const highBefore = state.ntAddrHigh;
      state.taskNum = taskNum;
      renderAreaGraphics(state, metatileBuffer);
      state.vram.flush(world2, nametableCycle);
      if (highBefore === 36 && state.ntAddrHigh === 32) nametableCycle++;
    };
    for (let cycle = 0; cycle < Math.ceil(columnCount / 2); cycle++) {
      const cycleForAttributes = nametableCycle;
      for (let col = 0; col < 2 && columnIndex < columnCount; col++) {
        const metatileBuffer = columns[columnIndex++];
        fillBlockBufferColumnPaged(blockBuffer2.pages, state.blockBufferColumnPos, metatileBuffer);
        renderPass(7, metatileBuffer);
        renderPass(6, metatileBuffer);
        state.currentColumnPos = state.currentColumnPos + 1 & 15;
        state.blockBufferColumnPos++;
      }
      state.taskNum = 0;
      renderAttributeTables(state);
      state.vram.flush(world2, cycleForAttributes);
    }
  }
  function renderAreaGraphics(state, metatileBuffer) {
    const columnParity = state.currentColumnPos & 1;
    const pairOffset = (state.taskNum & 1 ^ 1) << 1;
    let attrRow = 0;
    const address = state.ntAddrHigh << 8 | state.ntAddrLow;
    const data = [];
    for (let row = 0; row < 13; row++) {
      const metatile = metatileBuffer[row];
      const paletteBits = metatile & 192;
      const table = PALETTE_TABLES[(metatile & 192) >> 6];
      const tileOffset = (metatile & 63) * 4 + pairOffset;
      data.push(BG_TILE_BANK_OFFSET + (table[tileOffset] ?? 0));
      data.push(BG_TILE_BANK_OFFSET + (table[tileOffset + 1] ?? 0));
      if (columnParity === 0) {
        if ((row & 1) === 0) {
          let bits = paletteBits;
          let carry = 0;
          for (let i = 0; i < 3; i++) {
            const nextCarry = bits >> 7 & 1;
            bits = rol8(bits, carry);
            carry = nextCarry;
          }
          state.attributeBuffer[attrRow] |= bits;
        } else {
          state.attributeBuffer[attrRow] |= lsr8(lsr8(paletteBits));
        }
      } else if ((row & 1) === 0) {
        state.attributeBuffer[attrRow] |= lsr8(lsr8(lsr8(lsr8(paletteBits))));
      } else {
        state.attributeBuffer[attrRow] |= paletteBits;
      }
      if ((row & 1) === 1) attrRow++;
    }
    state.vram.queue(address, 154, data);
    state.ntAddrLow++;
    if ((state.ntAddrLow & 31) === 0) {
      state.ntAddrLow = 128;
      state.ntAddrHigh ^= 4;
    }
  }
  function renderAttributeTables(state) {
    const low5 = state.ntAddrLow & 31;
    const borrowed = low5 < 4;
    const low = low5 - 4 & 31;
    let high = state.ntAddrHigh;
    if (borrowed) high ^= 4;
    high = high & 4 | 35;
    let attrLow = (low >> 2) + 192;
    for (let x = 0; x < 7; x++) {
      const address = high << 8 | attrLow + 8 & 255;
      state.vram.queue(address, 1, [state.attributeBuffer[x]]);
      state.attributeBuffer[x] = 0;
      attrLow = attrLow + 8 & 255;
    }
  }
  function fillBlockBufferColumnPaged(pages, columnPos, metatileBuffer) {
    const { page, offset } = getBlockBufferAddr(columnPos);
    const stored = [];
    for (let row = 0; row < 13; row++) {
      const metatile = metatileBuffer[row];
      const bound = BlockBuffLowBounds[(metatile & 192) >> 6];
      const value = metatile >= bound ? metatile : 0;
      pages[page][row * 16 + offset] = value;
      stored.push(value);
    }
    return stored;
  }
  function getBlockBufferAddr(blockBufferColumnPos) {
    return { page: blockBufferColumnPos >> 4, offset: blockBufferColumnPos & 15 };
  }

  // src/index.ts
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  var BackgroundColors = [34, 34, 15, 15, 15, 34, 15, 15];
  var worldNumber = 0;
  var areaNumber = 0;
  var selectedArea = resolveAreaData(worldNumber, areaNumber);
  var { header } = selectedArea;
  var LEVEL_COLUMNS = 212;
  var area = parseArea(selectedArea.objectData, header, selectedArea.areaType, worldNumber, LEVEL_COLUMNS);
  var world = new Nametable(LEVEL_COLUMNS * 2, 30);
  var blockBuffer = {
    pages: Array.from({ length: Math.ceil(LEVEL_COLUMNS / 16) }, () => new Uint8Array(208))
  };
  renderColumnsThroughVram(world, blockBuffer, area.columns, LEVEL_COLUMNS);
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
  var player = createPlayer(header.playerEntranceCtrl, selectedArea.areaType);
  var blocks = createBlockSystem();
  var enemies = createEnemySystem(selectedArea.enemyData);
  var engine = createGameEngine();
  var frameCounter = 0;
  var keys = /* @__PURE__ */ new Set();
  window.addEventListener("keydown", (e) => keys.add(e.key.toLowerCase()));
  window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
  function readInput() {
    let raw = 0;
    if (keys.has("z") || keys.has("x")) raw |= 128;
    if (keys.has("x") || keys.has("k")) raw |= 64;
    if (keys.has("arrowup") || keys.has("w")) raw |= 8;
    if (keys.has("arrowdown") || keys.has("s")) raw |= 4;
    if (keys.has("arrowleft") || keys.has("a")) raw |= 2;
    if (keys.has("arrowright") || keys.has("d")) raw |= 1;
    return raw;
  }
  var lastFrame = 0;
  function loop(timestamp) {
    if (window.__mariobenchPaused) { if (__mariobenchChrDirty) { __mariobenchChrDirty = false; renderBackground(ctx, world, palettes, player.screenLeftX + player.screenLeftPage * 256, { nametable: statusBar, tileRows: 4 }); } requestAnimationFrame(loop); return; }
    if (timestamp - lastFrame >= 1e3 / 60) {
      lastFrame = timestamp;
      frameCounter++;
      const engineAction = updateGameEngine(engine, player);
      if (engineAction === "loseLife") {
        playerLoseLife(engine);
        if (engine.restartRequested) {
          engine.restartRequested = false;
          location.reload();
        }
      } else if (engineAction === "control") {
        let raw = readInput();
        if (engine.subroutine === 4) raw = 4;
        else if (engine.subroutine === 5) raw = 1;
        updatePlayer(player, { raw }, selectedArea.areaType, blockBuffer, blocks, world);
        if (engine.levelComplete) {
          engine.levelComplete = false;
          location.reload();
        }
        updateBlockObjects(blocks);
        blockObjMtUpdater(blocks, blockBuffer, world, selectedArea.areaType);
        checkHoleDeath(engine, player);
        const screenRightX = player.screenLeftX + 255 & 255;
        const screenRightPage = player.screenLeftPage + (player.screenLeftX + 255 > 255 ? 1 : 0) & 255;
        for (let slot = 0; slot < enemies.slots.length; slot++) {
          if (enemies.slots[slot].flag === 0) {
            processEnemyData(enemies, slot, screenRightX, screenRightPage);
          }
          const result = updateEnemy(enemies.slots[slot], blockBuffer, player, frameCounter);
          if (result === "injure") injurePlayer(engine, player);
        }
      }
    }
    const scrollX = player.screenLeftX + player.screenLeftPage * 256;
    renderBackground(ctx, world, palettes, scrollX, { nametable: statusBar, tileRows: 4 });
    for (const enemy of enemies.slots) {
      if (enemy.flag === 0) continue;
      const relX2 = enemy.x - player.screenLeftX & 255;
      if (relX2 >= 256) continue;
      if (enemy.id === 6) {
        renderEnemySprite(ctx, relX2, enemy.y, palettes, GoombaPose, 1);
      } else if ((enemy.state & 7) === 2 || (enemy.state & 7) === 3) {
        renderEnemySprite(ctx, relX2, enemy.y, palettes, (enemy.state & 7) === 2 ? ShellPoseDown : ShellPoseUp, 1);
      } else {
        renderEnemySprite(ctx, relX2, enemy.y, palettes, (frameCounter & 8) !== 0 ? KoopaPose2 : KoopaPose1, 1);
      }
    }
    const relX = player.x - player.screenLeftX & 255;
    renderMarioSprite(ctx, relX, player.y, palettes, currentPoseTiles(player), player.facingDir === 2);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
