"use strict";
(() => {
  // src/constants/metatiles.ts
  var VINE_ENTRY_FILL_METATILE = 8;
  var WATER_BLANK_METATILE = 10;
  var WARP_PIPE_TOP_LEFT = 16;
  var WARP_PIPE_TOP_RIGHT = 17;
  var SIDE_PIPE_TOP_METATILE = 28;
  var SIDE_PIPE_BOTTOM_METATILE = 31;
  var STRUCK_BLOCK_METATILE = 35;
  var FLAGPOLE_BALL_METATILE = 36;
  var FLAGPOLE_SHAFT_METATILE = 37;
  var VINE_METATILE = 38;
  var BRICK_WITH_LINE_METATILE = 81;
  var BRICK_WITHOUT_LINE_METATILE = 82;
  var GROUND_BRICK_MUSHROOM = 85;
  var GROUND_BRICK_VINE = 86;
  var GROUND_BRICK_STAR = 87;
  var GROUND_BRICK_COINS = 88;
  var GROUND_BRICK_1UP = 89;
  var ALT_BRICK_MUSHROOM = 90;
  var ALT_BRICK_VINE = 91;
  var ALT_BRICK_STAR = 92;
  var ALT_BRICK_COINS = 93;
  var ALT_BRICK_1UP = 94;
  var HIDDEN_COIN_METATILE = 95;
  var HIDDEN_1UP_METATILE = 96;
  var JUMPSPRING_TOP = 103;
  var JUMPSPRING_BOTTOM = 104;
  var WATER_PIPE_TOP_METATILE = 107;
  var WATER_PIPE_BOTTOM_METATILE = 108;
  var QUESTION_COIN_METATILE = 192;
  var QUESTION_MUSHROOM_METATILE = 193;
  var COIN_METATILE = 194;
  var UNDERGROUND_COIN_METATILE = 195;
  var USED_BLOCK_METATILE = 196;
  var AXE_METATILE = 197;

  // src/glitches.ts
  var DEFAULT_GLITCH_TOGGLES = {
    collisionProbeSpillover: true,
    vineTeleport: true,
    moonwalking: true,
    minusWorld: true,
    smallFireMario: true,
    wallJumps: true,
    flagpoleGlitch: true,
    alternatingFrameCollisions: true,
    frameRule21: true,
    vramBufferContention: true,
    nmiLagFrames: true
  };
  function createGlitchToggles(overrides) {
    return { ...DEFAULT_GLITCH_TOGGLES, ...overrides };
  }

  // src/constants/chrBytes.ts
  var CHR_ROM_SIZE = 8192;
  var TITLE_SCREEN_DATA_OFFSET = 7872;
  var TITLE_SCREEN_DATA_LENGTH = 314;
  var chrBytes = new Uint8Array(CHR_ROM_SIZE);
  var TitleScreenData = chrBytes.subarray(
    TITLE_SCREEN_DATA_OFFSET,
    TITLE_SCREEN_DATA_OFFSET + TITLE_SCREEN_DATA_LENGTH
  );
  var chrRevision = 0;
  function getChrRevision() {
    return chrRevision;
  }
  function isChrLoaded() {
    return chrRevision > 0;
  }
  function loadChrBytes(bytes) {
    if (bytes.length !== CHR_ROM_SIZE) {
      throw new RangeError(`Expected ${CHR_ROM_SIZE} bytes of CHR-ROM, got ${bytes.length}`);
    }
    chrBytes.set(bytes);
    chrRevision++;
  }

  // src/chrDecoder.ts
  var TILE_SIZE_BYTES = 16;
  var TILE_W = 8;
  var TILE_H = 8;
  var TILE_PIXELS = TILE_W * TILE_H;
  var CHR_TILE_COUNT = 512;
  var BG_TILE_BANK_OFFSET = 256;
  var decodedChrPixels = new Uint8Array(CHR_TILE_COUNT * TILE_PIXELS);
  var decodedTileBlank = new Uint8Array(CHR_TILE_COUNT);
  var tileViews = Array.from(
    { length: CHR_TILE_COUNT },
    (_, index) => decodedChrPixels.subarray(index * TILE_PIXELS, (index + 1) * TILE_PIXELS)
  );
  var emptyTile = new Uint8Array(TILE_PIXELS);
  var cachedRevision = -1;
  function syncDecodedChr() {
    if (!isChrLoaded()) {
      throw new Error("CHR-ROM has not been loaded yet");
    }
    const revision = getChrRevision();
    if (cachedRevision === revision) return;
    for (let tileIndex = 0; tileIndex < CHR_TILE_COUNT; tileIndex++) {
      const base = tileIndex * TILE_SIZE_BYTES;
      const dstBase = tileIndex * TILE_PIXELS;
      let nonZero = 0;
      for (let row = 0; row < TILE_H; row++) {
        const plane0 = chrBytes[base + row];
        const plane1 = chrBytes[base + TILE_H + row];
        nonZero |= plane0 | plane1;
        const rowBase = dstBase + (row << 3);
        decodedChrPixels[rowBase] = plane0 >> 7 & 1 | (plane1 >> 7 & 1) << 1;
        decodedChrPixels[rowBase + 1] = plane0 >> 6 & 1 | (plane1 >> 6 & 1) << 1;
        decodedChrPixels[rowBase + 2] = plane0 >> 5 & 1 | (plane1 >> 5 & 1) << 1;
        decodedChrPixels[rowBase + 3] = plane0 >> 4 & 1 | (plane1 >> 4 & 1) << 1;
        decodedChrPixels[rowBase + 4] = plane0 >> 3 & 1 | (plane1 >> 3 & 1) << 1;
        decodedChrPixels[rowBase + 5] = plane0 >> 2 & 1 | (plane1 >> 2 & 1) << 1;
        decodedChrPixels[rowBase + 6] = plane0 >> 1 & 1 | (plane1 >> 1 & 1) << 1;
        decodedChrPixels[rowBase + 7] = plane0 & 1 | (plane1 & 1) << 1;
      }
      decodedTileBlank[tileIndex] = nonZero === 0 ? 1 : 0;
    }
    cachedRevision = revision;
  }
  function ensureDecodedChrPixels() {
    syncDecodedChr();
    return decodedChrPixels;
  }
  function ensureDecodedTileBlankFlags() {
    syncDecodedChr();
    return decodedTileBlank;
  }

  // src/constants/metatileGraphics.ts
  var Palette0_MTiles = new Uint8Array(156);
  var Palette1_MTiles = new Uint8Array(184);
  var Palette2_MTiles = new Uint8Array(40);
  var Palette3_MTiles = new Uint8Array(24);
  function loadMetatileGraphics(prgRom) {
    Palette0_MTiles.set(prgRom.subarray(2832, 2988));
    Palette1_MTiles.set(prgRom.subarray(2988, 3172));
    Palette2_MTiles.set(prgRom.subarray(3172, 3212));
    Palette3_MTiles.set(prgRom.subarray(3212, 3236));
  }

  // src/metatileResolver.ts
  var PALETTE_TABLES = [Palette0_MTiles, Palette1_MTiles, Palette2_MTiles, Palette3_MTiles];
  function resolveMetatileTilePair(byte, pairOffset) {
    const table = PALETTE_TABLES[(byte & 192) >> 6];
    const offset = (byte & 63) * 4 + pairOffset;
    return [table[offset] ?? 0, table[offset + 1] ?? 0];
  }
  var BlockBuffLowBounds = new Uint8Array(4);
  function loadMetatileBoundsData(prgRom) {
    BlockBuffLowBounds.set(prgRom.subarray(5380, 5384));
  }
  function toBlockBufferMetatile(byte) {
    return byte >= BlockBuffLowBounds[byte >> 6] ? byte : 0;
  }
  function isCoinMetatile(metatile) {
    return metatile === COIN_METATILE || metatile === UNDERGROUND_COIN_METATILE;
  }
  function blocksEnemy(metatile) {
    return metatile !== void 0 && metatile !== 0 && metatile !== VINE_METATILE && !isCoinMetatile(metatile) && metatile !== HIDDEN_COIN_METATILE && metatile !== HIDDEN_1UP_METATILE;
  }

  // src/blockBuffer.ts
  var PAGE_WIDTH = 16;
  var PLAYFIELD_ROWS = 13;
  var PAGE_SIZE = PAGE_WIDTH * PLAYFIELD_ROWS;
  var BLOCK_BUFFER_BASE = 1280;
  function isJumpspringMetatile(metatile) {
    return metatile === JUMPSPRING_TOP || metatile === JUMPSPRING_BOTTOM;
  }
  function columnOffset(column) {
    return (column >> 4 & 1) * PAGE_SIZE + (column & 15);
  }
  var BlockBuffer = class {
    constructor(parserBytes, readProbeSpillByte, clearProbeSpillByte, glitches = DEFAULT_GLITCH_TOGGLES) {
      this.parserBytes = parserBytes;
      this.readProbeSpillByte = readProbeSpillByte;
      this.clearProbeSpillByte = clearProbeSpillByte;
      this.glitches = glitches;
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
    readProbeByteAtPixel(worldX, screenY) {
      if (!this.glitches.collisionProbeSpillover && !this.isInPlayfieldY(screenY)) return void 0;
      const address = this.probeAddress(worldX, screenY);
      if (address < this.metatiles.length) return this.metatiles[address];
      return this.parserBytes?.[address - this.metatiles.length] ?? this.readProbeSpillByte?.(BLOCK_BUFFER_BASE + address);
    }
    clearProbeByteAtPixel(worldX, screenY) {
      if (!this.glitches.collisionProbeSpillover && !this.isInPlayfieldY(screenY)) return;
      const address = this.probeAddress(worldX, screenY);
      if (address < this.metatiles.length) {
        this.metatiles[address] = 0;
        return;
      }
      const parserIndex = address - this.metatiles.length;
      if (this.parserBytes && parserIndex < this.parserBytes.length) {
        this.parserBytes[parserIndex] = 0;
        return;
      }
      if (!this.clearProbeSpillByte?.(BLOCK_BUFFER_BASE + address)) {
        throw new RangeError("Probe address outside the block buffer");
      }
    }
    isInPlayfieldY(screenY) {
      return screenY >= 32 && screenY < 240;
    }
    probeAddress(worldX, screenY) {
      const yOffset = (screenY & 240) - 32 & 255;
      return columnOffset(worldX >> 4) + yOffset;
    }
    index(column, row) {
      if (!Number.isInteger(row) || row < 0 || row >= PLAYFIELD_ROWS) throw new RangeError("Block buffer row outside the playfield");
      return columnOffset(column) + row * PAGE_WIDTH;
    }
  };

  // src/constants/enemyIds.ts
  var GreenKoopa = 0;
  var DemotedRedKoopa = 1;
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
  var GreenParatroopaFly = 16;
  var Lakitu = 17;
  var Spiny = 18;
  var DummyEnemy = 19;
  var FlyCheepCheepFrenzy = 20;
  var FlyingCheepCheep = 20;
  var BowserFlame = 21;
  var Fireworks = 22;
  var BBill_CCheep_Frenzy = 23;
  var Stop_Frenzy = 24;
  var FirstShortFirebar = 27;
  var LastShortFirebar = 30;
  var LongFirebar = 31;
  var BalancePlatform = 36;
  var VerticalMovingPlatform = 37;
  var LargeLiftUp = 38;
  var LargeLiftDown = 39;
  var HorizontalMovingPlatform = 40;
  var DropPlatform = 41;
  var RightMovingPlatform = 42;
  var SmallLiftUp = 43;
  var SmallLiftDown = 44;
  var Bowser = 45;
  var PowerUpObject = 46;
  var WarpZoneObject = 52;
  var RetainerObject = 53;

  // src/constants/scenery.ts
  var BSceneDataOffsets = new Uint8Array(3);
  var BackSceneryData = new Uint8Array(144);
  var BackSceneryMetatiles = new Uint8Array(36);
  var FSceneDataOffsets = new Uint8Array(3);
  var ForeSceneryData = new Uint8Array(39);
  function loadSceneryData(prgRom) {
    BSceneDataOffsets.set(prgRom.subarray(4855, 4858));
    BackSceneryData.set(prgRom.subarray(4858, 5002));
    BackSceneryMetatiles.set(prgRom.subarray(5002, 5038));
    FSceneDataOffsets.set(prgRom.subarray(5038, 5041));
    ForeSceneryData.set(prgRom.subarray(5041, 5080));
  }

  // src/constants/terrain.ts
  var TerrainMetatiles = new Uint8Array(4);
  var TerrainRenderBits = new Uint8Array(32);
  function loadTerrainData(prgRom) {
    TerrainMetatiles.set(prgRom.subarray(5080, 5084));
    TerrainRenderBits.set(prgRom.subarray(5084, 5116));
  }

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
    constructor(areaData, header, areaType, worldNumber, areaNumber) {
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
      this.loopCommand = false;
      this.collisionProbeTail = new Uint8Array(14);
      this.metatileBuffer = this.collisionProbeTail.subarray(1);
      this.bowserPaletteLoaded = false;
      this.staircaseControl = 0;
      this.areaData = areaData;
      this.areaType = areaType;
      this.areaStyle = header.areaStyle;
      this.worldNumber = worldNumber;
      this.terrainControl = header.terrainControl;
      this.backgroundScenery = header.backgroundScenery;
      this.foregroundScenery = header.foregroundScenery;
      this.backgroundColorCtrl = header.backgroundColorCtrl;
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
  var VerticalPipeData = new Uint8Array(8);
  var SolidBlockMetatiles = new Uint8Array(4);
  var BrickMetatiles = new Uint8Array(5);
  var CoinMetatileData = new Uint8Array(4);
  var HoleMetatiles = new Uint8Array(4);
  var PulleyRopeMetatiles = new Uint8Array(3);
  var CastleMetatiles = new Uint8Array(55);
  var StaircaseHeightData = new Uint8Array(9);
  var StaircaseRowData = new Uint8Array(9);
  var BrickQBlockMetatiles = new Uint8Array(14);
  var SidePipeShaftData = new Uint8Array(4);
  var SidePipeTopPart = new Uint8Array(4);
  var SidePipeBottomPart = new Uint8Array(4);
  function loadAreaParserData(prgRom) {
    PulleyRopeMetatiles.set(prgRom.subarray(6071, 6074));
    CastleMetatiles.set(prgRom.subarray(6095, 6150));
    SidePipeShaftData.set(prgRom.subarray(6303, 6307));
    SidePipeTopPart.set(prgRom.subarray(6307, 6311));
    SidePipeBottomPart.set(prgRom.subarray(6311, 6315));
    VerticalPipeData.set(prgRom.subarray(6365, 6373));
    CoinMetatileData.set(prgRom.subarray(6638, 6642));
    SolidBlockMetatiles.set(prgRom.subarray(6693, 6697));
    BrickMetatiles.set(prgRom.subarray(6697, 6702));
    StaircaseHeightData.set(prgRom.subarray(6821, 6830));
    StaircaseRowData.set(prgRom.subarray(6830, 6839));
    HoleMetatiles.set(prgRom.subarray(6973, 6977));
    BrickQBlockMetatiles.set(prgRom.subarray(15848, 15862));
  }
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
  function holeEmpty(s, x) {
    const { len, justStarting } = s.chkLrgObjLength(x);
    if (justStarting && s.areaType === AreaType.Water) {
      s.onWhirlpoolParsed?.({
        left: s.currentPageLoc * 256 + s.getAreaObjXPosition() - 16,
        length: (len + 2) * 16 & 255
      });
    }
    const tile = HoleMetatiles[s.areaType];
    s.renderUnderPart(8, 15, tile);
  }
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
      s.chkLrgObjLength(x);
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
    s.chkLrgObjLength(x);
    s.metatileBuffer[3] = QUESTION_COIN_METATILE;
  }
  function questionBlockRowLow(s, x) {
    s.chkLrgObjLength(x);
    s.metatileBuffer[7] = QUESTION_COIN_METATILE;
  }
  function endlessRope(s) {
    s.renderUnderPart(0, 15, 64);
  }
  function balancePlatRope(s, x) {
    s.renderUnderPart(1, 15, 68);
    const { len } = s.getLrgObjAttrib(x);
    s.renderUnderPart(1, len, 64);
  }
  function castleObject(s, x) {
    const { len: row } = s.getLrgObjAttrib(x);
    const { len } = s.chkLrgObjFixedLength(x, 4);
    for (let rowIdx = row, dataIdx = len; rowIdx < 11; rowIdx++, dataIdx += 5) {
      s.metatileBuffer[rowIdx] = CastleMetatiles[dataIdx];
    }
    if (s.currentPageLoc === 0) return;
    if (len === 1 || row === 0 && len === 3) {
      s.metatileBuffer[10] = BRICK_WITHOUT_LINE_METATILE;
    } else if (len === 2) {
      s.castleFlagColumn = s.currentPageLoc << 4 | s.currentColumnPos;
      s.onCastleFlagParsed?.();
    }
  }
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
    s.onJumpspringParsed?.({ x: (s.currentPageLoc * 16 + s.currentColumnPos) * 16, y: row * 16 + 32 });
    s.metatileBuffer[row] = JUMPSPRING_TOP;
    s.metatileBuffer[row + 1] = JUMPSPRING_BOTTOM;
  }
  function questionBlock(s, x, id) {
    const tile = BrickQBlockMetatiles[id];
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
    s.metatileBuffer[row] = WATER_PIPE_TOP_METATILE;
    s.metatileBuffer[row + 1] = WATER_PIPE_BOTTOM_METATILE;
  }
  function emptyBlock(s, x) {
    const { row } = s.getLrgObjAttrib(x);
    s.renderUnderPart(row, 0, USED_BLOCK_METATILE);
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
    s.metatileBuffer[0] = FLAGPOLE_BALL_METATILE;
    s.renderUnderPart(1, 8, FLAGPOLE_SHAFT_METATILE);
    s.metatileBuffer[10] = 97;
    s.flagpoleColumn = s.currentPageLoc << 4 | s.currentColumnPos;
    s.onFlagpoleParsed?.(s.flagpoleColumn);
  }
  function axeObj(s, x, id) {
    s.bowserPaletteLoaded = true;
    chainObj(s, x, id);
  }
  var C_ObjectRow = [6, 7, 8];
  var C_ObjectMetatile = [AXE_METATILE, 12, 137];
  function chainObj(s, _x, id) {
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
    s.onScrollLockParsed?.(true);
  }
  function scrollLockObject(s) {
    s.onScrollLockParsed?.(false);
  }
  var areaFrenzyIds = [FlyCheepCheepFrenzy, BBill_CCheep_Frenzy, Stop_Frenzy];
  function areaFrenzy(s, _x, id) {
    s.onFrenzyParsed?.(areaFrenzyIds[id - 8]);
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
        s.backgroundColorCtrl = v;
        s.foregroundScenery = 0;
      } else {
        s.foregroundScenery = v;
      }
    }
  }
  function areaStyleObject(s, x) {
    if (s.areaStyle === 2) {
      const { row: row2, len: len2 } = s.getLrgObjAttrib(x);
      s.metatileBuffer[row2] = 100;
      if (len2 >= 1) s.metatileBuffer[row2 + 1] = 101;
      if (len2 >= 2) s.renderUnderPart(row2 + 2, len2 - 2, 102);
      s.onCannonParsed?.({ x: (s.currentPageLoc * 16 + s.currentColumnPos) * 16, y: row2 * 16 + 32 });
      return;
    }
    if (s.areaStyle !== 0 && s.areaStyle !== 1) return;
    const { row, len, justStarting } = s.chkLrgObjLength(x);
    if (s.areaStyle === 1) {
      if (justStarting || len === 0) {
        s.renderUnderPart(row, 0, justStarting ? 25 : 27);
      } else {
        s.metatileBuffer[row] = 26;
        if (len === s.getLrgObjAttrib(x).len >> 1) {
          s.metatileBuffer[row + 1] = 79;
          s.renderUnderPart(row + 2, 15, 80);
        }
      }
      return;
    }
    if (justStarting && (s.currentPageLoc !== 0 || s.currentColumnPos !== 0)) {
      s.renderUnderPart(row, 0, 22);
    } else if (!justStarting && len === 0) {
      s.renderUnderPart(row, 0, 24);
    } else {
      s.metatileBuffer[row] = 23;
      s.renderUnderPart(row + 1, 15, 76);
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
  var LARGE_OBJECT_ADDER = 0;
  var ROW_12_ADDER = 8;
  var ROW_15_ADDER = 16;
  var SMALL_OBJECT_ADDER = 22;
  var ROW_13_ADDER = 34;
  var ALTER_AREA_HANDLER_INDEX = 46;
  function decodeAreaData(s, x) {
    const y = s.areaObjectLength[x] >= 0 ? s.areaObjOffsetBuffer[x] : s.areaDataOffset;
    const b0 = s.areaData[y];
    if (b0 === 253) return;
    const rowNibble = b0 & 15;
    let adder;
    let id;
    if (rowNibble === 14) {
      runObject(s, x, ALTER_AREA_HANDLER_INDEX, 46);
      return;
    }
    if (rowNibble === 13) {
      const b1 = s.areaData[y + 1];
      if ((b1 & 64) === 0) return;
      if ((b1 & 127) === 75) s.loopCommand = true;
      id = b1 & 63;
      adder = ROW_13_ADDER;
      runObject(s, x, adder + id, id);
      return;
    }
    if (rowNibble === 15) {
      adder = ROW_15_ADDER;
      const b1 = s.areaData[y + 1];
      id = (b1 & 112) >> 4;
    } else if (rowNibble === 12) {
      adder = ROW_12_ADDER;
      const b1 = s.areaData[y + 1];
      id = (b1 & 112) >> 4;
    } else {
      const b1 = s.areaData[y + 1];
      if ((b1 & 112) !== 0) {
        let val = b1 & 112;
        if (val === 112 && (b1 & 8) !== 0) val = 0;
        adder = LARGE_OBJECT_ADDER;
        id = val >> 4;
      } else {
        adder = SMALL_OBJECT_ADDER;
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
            incAreaObjOffset(s);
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
      state.collisionProbeTail[0] = state.collisionProbeTail[0] + 1 & 31;
    }
    while (state.currentPageLoc < startPage) {
      renderSceneryTerrain(state);
      processAreaData(state);
      incrementColumn();
    }
    state.loopCommand = false;
    state.bowserPaletteLoaded = false;
    state.onPiranhaPlantParsed = options.onPiranhaPlantParsed;
    state.onCannonParsed = options.onCannonParsed;
    state.onJumpspringParsed = options.onJumpspringParsed;
    state.onFlagpoleParsed = options.onFlagpoleParsed;
    state.onCastleFlagParsed = options.onCastleFlagParsed;
    state.onWhirlpoolParsed = options.onWhirlpoolParsed;
    state.onFrenzyParsed = options.onFrenzyParsed;
    state.onScrollLockParsed = options.onScrollLockParsed;
    const blockBuffer = new BlockBuffer(
      state.collisionProbeTail,
      options.readProbeSpillByte,
      options.clearProbeSpillByte,
      options.glitches
    );
    return {
      blockBuffer,
      get currentColumnPos() {
        return state.currentColumnPos;
      },
      get currentPageLoc() {
        return state.currentPageLoc;
      },
      get loopCommand() {
        return state.loopCommand;
      },
      clearLoopCommand() {
        state.loopCommand = false;
      },
      rewindLoop(areaDataOffset) {
        if (areaDataOffset >= state.areaData.length) {
          throw new RangeError(`Castle loop offset $${areaDataOffset.toString(16)} is outside the area stream`);
        }
        state.currentPageLoc -= 4;
        state.areaObjectPageLoc -= 4;
        state.areaObjectPageSel = 0;
        state.areaDataOffset = areaDataOffset;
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
      get backgroundColorCtrl() {
        return state.backgroundColorCtrl;
      },
      get bowserPaletteLoaded() {
        return state.bowserPaletteLoaded;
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

  // src/constants/gameConstants.ts
  var World1 = 0;
  var World2 = 1;
  var World3 = 2;
  var World4 = 3;
  var World5 = 4;
  var World6 = 5;
  var World7 = 6;
  var World8 = 7;
  var MinusWorld = 35;
  var WarpZoneDestinations = {
    4: [World4, World3, World2],
    5: [void 0, World5, void 0],
    6: [World8, World7, World6]
  };
  var Level1 = 0;
  var Level3 = 2;
  var Hidden1UpCoinAmts = new Uint8Array(8);
  var HalfwayPageNybbles = new Uint8Array(16);
  var minusWorldHalfwayPageNybbles = 0;
  function getHalfwayPage(world, level) {
    const pages = world === MinusWorld ? minusWorldHalfwayPageNybbles : HalfwayPageNybbles[world * 2 + ((level & 2) >> 1)];
    return pages >> ((level & 1) === 0 ? 4 : 0) & 15;
  }
  function loadGameConstantsData(prgRom) {
    Hidden1UpCoinAmts.set(prgRom.subarray(12994, 13002));
    const halfwayTableStart = 4541;
    HalfwayPageNybbles.set(prgRom.subarray(halfwayTableStart, halfwayTableStart + HalfwayPageNybbles.length));
    minusWorldHalfwayPageNybbles = prgRom[halfwayTableStart + MinusWorld * 2];
  }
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
  var OnePlayerGame = 0;
  var TwoPlayerGame = 1;

  // src/constants/areaPointers.ts
  var WorldAddrOffsets = new Uint8Array(8);
  var AreaAddrOffsets = new Uint8Array(36);
  var EnemyAddrHOffsets = new Uint8Array(4);
  var AreaDataHOffsets = new Uint8Array(4);
  var minusWorldAreaPointer;
  function loadAreaPointerData(prgRom) {
    const worldTableStart = 7348;
    const areaTableStart = 7356;
    WorldAddrOffsets.set(prgRom.subarray(worldTableStart, areaTableStart));
    AreaAddrOffsets.set(prgRom.subarray(areaTableStart, 7392));
    minusWorldAreaPointer = prgRom[areaTableStart + prgRom[worldTableStart + MinusWorld]];
    EnemyAddrHOffsets.set(prgRom.subarray(7392, 7396));
    AreaDataHOffsets.set(prgRom.subarray(7464, 7468));
  }

  // src/constants/levelData.ts
  var PRG_ROM_SIZE = 32768;
  var PRG_CPU_BASE = 32768;
  var STREAM_COUNT = 34;
  var ENEMY_ADDR_LOW_OFFSET = 7396;
  var ENEMY_ADDR_HIGH_OFFSET = 7430;
  var AREA_ADDR_LOW_OFFSET = 7468;
  var AREA_ADDR_HIGH_OFFSET = 7502;
  var areaDataStreams = [];
  var enemyDataStreams = [];
  function extractTerminatedStreams(prgRom, addrLowOffset, addrHighOffset, terminator, minLength, label) {
    const streams = [];
    for (let i = 0; i < STREAM_COUNT; i++) {
      const cpuAddr = prgRom[addrLowOffset + i] | prgRom[addrHighOffset + i] << 8;
      const start = cpuAddr - PRG_CPU_BASE;
      if (start < 0 || start >= prgRom.length) {
        throw new Error(`Unsupported NES ROM: invalid Super Mario Bros. ${label} stream address.`);
      }
      let end = start;
      while (end < prgRom.length && prgRom[end] !== terminator) end++;
      if (end >= prgRom.length || end - start + 1 < minLength) {
        throw new Error(`Unsupported NES ROM: unterminated Super Mario Bros. ${label} stream.`);
      }
      streams.push(prgRom.slice(start, end + 1));
    }
    return streams;
  }
  function extractLevelData(prgRom) {
    if (prgRom.length !== PRG_ROM_SIZE) {
      throw new RangeError(`Expected ${PRG_ROM_SIZE} bytes of PRG-ROM, got ${prgRom.length}`);
    }
    return {
      areaStreams: extractTerminatedStreams(
        prgRom,
        AREA_ADDR_LOW_OFFSET,
        AREA_ADDR_HIGH_OFFSET,
        253,
        3,
        "area"
      ),
      enemyStreams: extractTerminatedStreams(
        prgRom,
        ENEMY_ADDR_LOW_OFFSET,
        ENEMY_ADDR_HIGH_OFFSET,
        255,
        1,
        "enemy"
      )
    };
  }
  function applyLevelData({ areaStreams, enemyStreams }) {
    areaDataStreams.splice(0, areaDataStreams.length, ...areaStreams);
    enemyDataStreams.splice(0, enemyDataStreams.length, ...enemyStreams);
  }

  // src/areaPointer.ts
  var availableAreaData = {
    areaData: areaDataStreams,
    enemyData: enemyDataStreams
  };
  function getAreaType(areaPointer) {
    return (areaPointer & 96) >> 5;
  }
  function findAreaPointer(worldNumber, areaNumber) {
    if (worldNumber === MinusWorld && areaNumber === 0 && minusWorldAreaPointer !== void 0) return minusWorldAreaPointer;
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

  // src/browserInput.ts
  var PAL_FRAME_RATE = 50.007;
  var DEFAULT_PRNG_SEED_HEX = "a5000000000000";
  var KEY_BUTTONS = /* @__PURE__ */ new Map([
    ["ArrowLeft", Left_Dir],
    ["ArrowRight", Right_Dir],
    ["ShiftLeft", B_Button],
    ["ShiftRight", B_Button],
    ["ArrowDown", Down_Dir],
    ["ArrowUp", Up_Dir],
    ["KeyX", B_Button],
    ["Space", A_Button],
    ["KeyZ", A_Button],
    ["Enter", Start_Button],
    ["KeyC", Select_Button]
  ]);
  var NUMPAD_BUTTONS = /* @__PURE__ */ new Map([
    ["Numpad4", Left_Dir],
    ["Numpad6", Right_Dir],
    ["Numpad8", Up_Dir],
    ["Numpad5", Down_Dir],
    ["Numpad1", B_Button],
    ["Numpad2", A_Button],
    ["Numpad0", Start_Button],
    ["NumpadDecimal", Select_Button]
  ]);
  var TOUCH_BUTTONS = /* @__PURE__ */ new Map([
    ["up", Up_Dir],
    ["down", Down_Dir],
    ["left", Left_Dir],
    ["right", Right_Dir],
    ["a", A_Button],
    ["b", B_Button],
    ["start", Start_Button],
    ["select", Select_Button]
  ]);
  function mapKeyCodeToJoypad(code) {
    const p2Button = NUMPAD_BUTTONS.get(code);
    if (p2Button !== void 0) return { player: 2, button: p2Button };
    const p1Button = KEY_BUTTONS.get(code);
    if (p1Button !== void 0) return { player: 1, button: p1Button };
    return void 0;
  }
  function mapTouchButtonName(name) {
    if (!name) return void 0;
    return TOUCH_BUTTONS.get(name);
  }
  function resolveDpadTouch(dx, dy, deadzoneRadius = 10) {
    const dist = Math.hypot(dx, dy);
    if (dist < deadzoneRadius) return 0;
    const ax = Math.abs(dx);
    const ay = Math.abs(dy);
    const diagonalRatio = 0.58;
    const diagonalMinDist = deadzoneRadius * 2;
    let mask = 0;
    if (ax >= ay) {
      mask |= dx < 0 ? Left_Dir : Right_Dir;
      if (dist >= diagonalMinDist && ay > ax * diagonalRatio) {
        mask |= dy < 0 ? Up_Dir : Down_Dir;
      }
    } else {
      mask |= dy < 0 ? Up_Dir : Down_Dir;
      if (dist >= diagonalMinDist && ax > ay * diagonalRatio) {
        mask |= dx < 0 ? Left_Dir : Right_Dir;
      }
    }
    return mask;
  }
  function resolveActionClusterTouch(point, bCenter, aCenter) {
    const centerDist = Math.hypot(aCenter.x - bCenter.x, aCenter.y - bCenter.y);
    if (centerDist <= 0) return 0;
    const distB = Math.hypot(point.x - bCenter.x, point.y - bCenter.y);
    const distA = Math.hypot(point.x - aCenter.x, point.y - aCenter.y);
    if (Math.min(distB, distA) > centerDist * 1.25) return 0;
    if (Math.abs(distB - distA) <= centerDist * 0.25 && Math.min(distB, distA) <= centerDist * 0.75) {
      return B_Button | A_Button;
    }
    return distB <= distA ? B_Button : A_Button;
  }
  function isFormControlTarget(target) {
    if (!target || typeof target !== "object") return false;
    return typeof HTMLInputElement !== "undefined" && target instanceof HTMLInputElement || typeof HTMLSelectElement !== "undefined" && target instanceof HTMLSelectElement || typeof HTMLTextAreaElement !== "undefined" && target instanceof HTMLTextAreaElement;
  }
  function clampInt(raw, fallback, min, max) {
    if (raw === void 0) return fallback;
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.max(min, Math.min(max, parsed));
  }
  function clampFloat(raw, fallback, min, max) {
    if (raw === void 0) return fallback;
    const parsed = Number.parseFloat(raw);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.max(min, Math.min(max, parsed));
  }
  function isIosTouchDevice() {
    if (typeof navigator === "undefined") return false;
    return /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  }
  function attachIosSwitchHapticOverlay(element) {
    if (!element || typeof document === "undefined" || !isIosTouchDevice()) return;
    if (element.querySelector(":scope > [data-ios-haptic]")) return;
    const input = document.createElement("input");
    input.type = "checkbox";
    input.setAttribute("switch", "");
    if (!("switch" in input)) return;
    input.tabIndex = -1;
    input.addEventListener("click", (event) => event.stopPropagation());
    const label = document.createElement("label");
    label.setAttribute("data-ios-haptic", "");
    label.setAttribute("aria-hidden", "true");
    label.className = "ios-haptic-overlay";
    label.appendChild(input);
    element.appendChild(label);
  }

  // src/constants/gameTimers.ts
  var NTSC_FRAME_RATE = 60.0988;
  var INTERVAL_TIMER_RELOAD = 20;
  var GameTimerData = new Uint8Array(4);
  var FlagpoleScoreMods = new Uint8Array(5);
  var FlagpoleScoreDigits = new Uint8Array(5);
  function loadGameTimerData(prgRom) {
    GameTimerData.set(prgRom.subarray(4397, 4401));
    FlagpoleScoreMods.set(prgRom.subarray(14411, 14416));
    FlagpoleScoreDigits.set(prgRom.subarray(14416, 14421));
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
  var Sfx_BowserFall = 128;
  var Sfx_ExtraLife = 64;
  var Sfx_PowerUpGrab = 32;
  var Sfx_TimerTick = 16;
  var Sfx_Blast = 8;
  var Sfx_GrowVine = 4;
  var Sfx_GrowPowerUp = 2;
  var Sfx_CoinGrab = 1;
  var Sfx_BowserFlame = 2;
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

  // src/constants/musicData.ts
  var PRG_ROM_SIZE2 = 32768;
  var PRG_CPU_BASE2 = 32768;
  var MUSIC_HEADER_DATA_OFFSET = 30989;
  var MUSIC_DATA_OFFSET = 31160;
  var MUSIC_DATA_CPU_BASE = PRG_CPU_BASE2 + MUSIC_DATA_OFFSET;
  var MUSIC_DATA_LENGTH = 1352;
  var FREQUENCY_REGISTERS_OFFSET = 32512;
  var FREQUENCY_REGISTERS_LENGTH = 102;
  var NOTE_LENGTHS_OFFSET = 32614;
  var NOTE_LENGTHS_LENGTH = 48;
  var GROUND_MUSIC_ORDER_OFFSET = 16;
  var GROUND_MUSIC_ORDER_LENGTH = 33;
  var FIRST_HEADER_OFFSET = 49;
  var EVENT_TRACK_ORDER = [
    DeathMusic,
    GameOverMusic,
    VictoryMusic,
    EndOfCastleMusic,
    AltGameOverMusic,
    EndOfLevelMusic,
    TimeRunningOutMusic
  ];
  var SINGLE_HEADER_AREA_TRACKS = [
    [WaterMusic, 9, true],
    [UndergroundMusic, 10, false],
    [CastleMusic, 11, false],
    [CloudMusic, 12, true],
    [PipeIntroMusic, 13, true],
    [StarPowerMusic, 14, true]
  ];
  var areaMusicTracks = {};
  var eventMusicTracks = {};
  var musicLoaded = false;
  function loadMusicData(prgRom) {
    if (prgRom.length !== PRG_ROM_SIZE2) {
      throw new RangeError(`Expected ${PRG_ROM_SIZE2} bytes of PRG-ROM, got ${prgRom.length}`);
    }
    const rawHeaderData = prgRom.subarray(MUSIC_HEADER_DATA_OFFSET, MUSIC_DATA_OFFSET);
    const headers = rawHeaderData.slice();
    const data = prgRom.slice(MUSIC_DATA_OFFSET, MUSIC_DATA_OFFSET + MUSIC_DATA_LENGTH);
    const frequencyRegisters = prgRom.slice(
      FREQUENCY_REGISTERS_OFFSET,
      FREQUENCY_REGISTERS_OFFSET + FREQUENCY_REGISTERS_LENGTH
    );
    const noteLengths = prgRom.slice(NOTE_LENGTHS_OFFSET, NOTE_LENGTHS_OFFSET + NOTE_LENGTHS_LENGTH);
    const groundOrder = rawHeaderData.slice(
      GROUND_MUSIC_ORDER_OFFSET,
      GROUND_MUSIC_ORDER_OFFSET + GROUND_MUSIC_ORDER_LENGTH
    );
    const requiredHeaderSizes = /* @__PURE__ */ new Map();
    const requireHeader = (offset, size) => {
      const existing = requiredHeaderSizes.get(offset) ?? 0;
      if (size > existing) requiredHeaderSizes.set(offset, size);
    };
    for (let i = 0; i < EVENT_TRACK_ORDER.length; i++) {
      requireHeader(rawHeaderData[i], i === 0 ? 6 : 5);
    }
    for (const [, index, hasNoise] of SINGLE_HEADER_AREA_TRACKS) {
      requireHeader(rawHeaderData[index], hasNoise ? 6 : 5);
    }
    for (const offset of groundOrder) {
      requireHeader(offset, 6);
    }
    for (const [offset, size] of requiredHeaderSizes) {
      if (offset < FIRST_HEADER_OFFSET || offset + size > headers.length) {
        throw new Error("Unsupported NES ROM: invalid Super Mario Bros. music header offset.");
      }
      const cpuAddr = rawHeaderData[offset + 1] | rawHeaderData[offset + 2] << 8;
      const relAddr = cpuAddr - MUSIC_DATA_CPU_BASE;
      if (relAddr < 0 || relAddr >= MUSIC_DATA_LENGTH) {
        throw new Error("Unsupported NES ROM: invalid Super Mario Bros. music stream address.");
      }
      headers[offset + 1] = relAddr & 255;
      headers[offset + 2] = relAddr >> 8 & 255;
    }
    const track = (headerOrder) => ({
      headerOrder,
      headers,
      data,
      noteLengths,
      frequencyRegisters
    });
    areaMusicTracks[GroundMusic] = track(groundOrder);
    for (const [bit, index] of SINGLE_HEADER_AREA_TRACKS) {
      areaMusicTracks[bit] = track(Uint8Array.of(rawHeaderData[index]));
    }
    for (let i = 0; i < EVENT_TRACK_ORDER.length; i++) {
      eventMusicTracks[EVENT_TRACK_ORDER[i]] = track(Uint8Array.of(rawHeaderData[i]));
    }
    musicLoaded = true;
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
          const pageX = this.widthTiles > NAMETABLE_WIDTH_TILES ? ((address & 1024) >> 10) * NAMETABLE_WIDTH_TILES : 0;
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
     * `tiles` is column-major `[top-left, bottom-left, top-right, bottom-right]`,
     * matching the `PaletteN_MTiles` table layout in PRG-ROM.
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

  // src/constants/palettes.ts
  var BackgroundColors = new Uint8Array(8);
  var ColorRotatePalette = new Uint8Array(6);
  var Palette3Data = new Uint8Array(16);
  var WaterPaletteData = new Uint8Array(36);
  var GroundPaletteData = new Uint8Array(36);
  var UndergroundPaletteData = new Uint8Array(36);
  var CastlePaletteData = new Uint8Array(36);
  var DaySnowPaletteData = new Uint8Array(8);
  var NightSnowPaletteData = new Uint8Array(8);
  var MushroomPaletteData = new Uint8Array(8);
  var BowserPaletteData = new Uint8Array(8);
  function loadPaletteData(prgRom) {
    BackgroundColors.set(prgRom.subarray(1487, 1495));
    ColorRotatePalette.set(prgRom.subarray(2499, 2505));
    Palette3Data.set(prgRom.subarray(2513, 2529));
    WaterPaletteData.set(prgRom.subarray(3236, 3272));
    GroundPaletteData.set(prgRom.subarray(3272, 3308));
    UndergroundPaletteData.set(prgRom.subarray(3308, 3344));
    CastlePaletteData.set(prgRom.subarray(3344, 3380));
    DaySnowPaletteData.set(prgRom.subarray(3380, 3388));
    NightSnowPaletteData.set(prgRom.subarray(3388, 3396));
    MushroomPaletteData.set(prgRom.subarray(3396, 3404));
    BowserPaletteData.set(prgRom.subarray(3404, 3412));
  }

  // src/paletteModel.ts
  var HEADER_LEN = 3;
  var PALETTES_PER_GROUP = 4;
  var COLORS_PER_PALETTE = 4;
  var AreaPaletteData = [WaterPaletteData, GroundPaletteData, UndergroundPaletteData, CastlePaletteData];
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
  function resolveAreaPalettes(areaType, backgroundColorCtrl, areaStyle, bowserPalette = false) {
    const backdropColor = BackgroundColors[backgroundColorCtrl || areaType];
    const basePaletteData = backgroundColorCtrl === 7 ? CastlePaletteData : AreaPaletteData[areaType];
    const palettes = resolvePalettes(basePaletteData, backdropColor);
    if (backgroundColorCtrl === 5) {
      palettes.bg[0].splice(1, 3, ...DaySnowPaletteData.subarray(4, 7));
    } else if (backgroundColorCtrl === 6) {
      palettes.bg[0].splice(1, 3, ...NightSnowPaletteData.subarray(4, 7));
    }
    if (areaStyle === 1) {
      palettes.bg[0].splice(1, 3, ...MushroomPaletteData.subarray(4, 7));
    }
    if (bowserPalette) {
      palettes.sprite[1].splice(1, 3, ...BowserPaletteData.subarray(4, 7));
    }
    return {
      palettes,
      fieryPalettes: { sprite: [[backdropColor, 55, 39, 22], ...palettes.sprite.slice(1)] },
      luigiPalettes: { sprite: [[backdropColor, 48, 39, 25], ...palettes.sprite.slice(1)] }
    };
  }
  function applyBackgroundPalette3Rotation(palettes, areaType, rotatingColor, rotated) {
    palettes.bg[3][1] = rotatingColor;
    if (rotated) {
      const off = areaType * 4;
      palettes.bg[3][2] = Palette3Data[off + 2];
      palettes.bg[3][3] = Palette3Data[off + 3];
    }
  }
  var NES_PALETTE_RGB = nesPalette.map((hex) => [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16)
  ]);
  var NES_PALETTE_STRING = NES_PALETTE_RGB.map(([r, g, b]) => `rgb(${r},${g},${b})`);
  var IS_LITTLE_ENDIAN = (() => {
    const probe = new Uint16Array([255]);
    return new Uint8Array(probe.buffer)[0] === 255;
  })();
  var NES_PALETTE_RGBA32 = (() => {
    const out = new Uint32Array(NES_PALETTE_RGB.length);
    for (let i = 0; i < NES_PALETTE_RGB.length; i++) {
      const [r, g, b] = NES_PALETTE_RGB[i];
      out[i] = IS_LITTLE_ENDIAN ? (255 << 24 | b << 16 | g << 8 | r) >>> 0 : (r << 24 | g << 16 | b << 8 | 255) >>> 0;
    }
    return out;
  })();
  function paletteColorToString(colorIndex) {
    return NES_PALETTE_STRING[colorIndex];
  }

  // src/backgroundRenderer.ts
  var CANVAS_WIDTH = 256;
  var CANVAS_HEIGHT = 240;
  var VISIBLE_WIDTH_TILES = NAMETABLE_WIDTH_TILES;
  var scratchBgColors32 = new Uint32Array(16);
  function wrap(value, width) {
    const remainder = value % width;
    return remainder < 0 ? remainder + width : remainder;
  }
  function packBackgroundColors32(palettes, out = scratchBgColors32) {
    for (let p = 0; p < 4; p++) {
      const pal = palettes.bg[p];
      const base = p << 2;
      out[base] = NES_PALETTE_RGBA32[pal[0]];
      out[base + 1] = NES_PALETTE_RGBA32[pal[1]];
      out[base + 2] = NES_PALETTE_RGBA32[pal[2]];
      out[base + 3] = NES_PALETTE_RGBA32[pal[3]];
    }
    return out;
  }
  function occludeFramebufferSpritePixel(pixels32, statusBar, hudTileRows, world, scrollX, bgColors32, x, y) {
    if (x < 0 || x >= CANVAS_WIDTH || y < 0 || y >= CANVAS_HEIGHT) return false;
    const inHud = y < hudTileRows * 8;
    const source = inHud ? statusBar : world;
    if (y >= source.heightTiles * 8) return false;
    const sampleX = inHud ? x : x + scrollX;
    const widthTiles = source.widthTiles;
    const tileX = wrap(sampleX >> 3, widthTiles);
    const tileY = y >> 3;
    const tileIndex = source.tiles[tileY * widthTiles + tileX];
    const chrPixels = ensureDecodedChrPixels();
    const chrColor = chrPixels[tileIndex << 6 | (y & 7) << 3 | sampleX & 7];
    if (chrColor === 0) return false;
    const attrByte = source.attribute[(tileY >> 2) * (widthTiles >> 2) + (tileX >> 2)];
    const paletteIndex = attrByte >> ((tileY & 2) << 1 | tileX & 2) & 3;
    pixels32[y << 8 | x] = bgColors32[paletteIndex << 2 | chrColor];
    return true;
  }
  function drawTileGridFixed32(pixels32, chrPixels, tileBlank, bgColors32, source, tileRowStart, tileRowEnd, tileOffsetX) {
    const tiles = source.tiles;
    const attrs = source.attribute;
    const widthTiles = source.widthTiles;
    const attrCols = widthTiles >> 2;
    for (let ty = tileRowStart; ty < tileRowEnd; ty++) {
      const tileRowBase = ty * widthTiles;
      const attrRowBase = (ty >> 2) * attrCols;
      const rowShiftPart = (ty & 2) << 1;
      const baseScreenY = ty << 3;
      for (let screenTx = 0; screenTx < VISIBLE_WIDTH_TILES; screenTx++) {
        let tx = screenTx + tileOffsetX;
        if (tx >= widthTiles) tx %= widthTiles;
        const tileIndex = tiles[tileRowBase + tx];
        const paletteIndex = attrs[attrRowBase + (tx >> 2)] >> (rowShiftPart | tx & 2) & 3;
        const palBase = paletteIndex << 2;
        const screenX = screenTx << 3;
        if (tileBlank[tileIndex] !== 0) {
          const c0 = bgColors32[palBase];
          for (let py = 0; py < 8; py++) {
            const dst = baseScreenY + py << 8 | screenX;
            pixels32[dst] = c0;
            pixels32[dst + 1] = c0;
            pixels32[dst + 2] = c0;
            pixels32[dst + 3] = c0;
            pixels32[dst + 4] = c0;
            pixels32[dst + 5] = c0;
            pixels32[dst + 6] = c0;
            pixels32[dst + 7] = c0;
          }
        } else {
          const chrBase = tileIndex << 6;
          for (let py = 0; py < 8; py++) {
            const src = chrBase + (py << 3);
            const dst = baseScreenY + py << 8 | screenX;
            pixels32[dst] = bgColors32[palBase + chrPixels[src]];
            pixels32[dst + 1] = bgColors32[palBase + chrPixels[src + 1]];
            pixels32[dst + 2] = bgColors32[palBase + chrPixels[src + 2]];
            pixels32[dst + 3] = bgColors32[palBase + chrPixels[src + 3]];
            pixels32[dst + 4] = bgColors32[palBase + chrPixels[src + 4]];
            pixels32[dst + 5] = bgColors32[palBase + chrPixels[src + 5]];
            pixels32[dst + 6] = bgColors32[palBase + chrPixels[src + 6]];
            pixels32[dst + 7] = bgColors32[palBase + chrPixels[src + 7]];
          }
        }
      }
    }
  }
  function drawTileGridScrolled32(pixels32, chrPixels, tileBlank, bgColors32, source, tileRowStart, tileRowEnd, pixelOffsetX) {
    const tiles = source.tiles;
    const attrs = source.attribute;
    const widthTiles = source.widthTiles;
    const attrCols = widthTiles >> 2;
    const tileBase = Math.floor(pixelOffsetX / 8);
    const fracX = pixelOffsetX - tileBase * 8;
    if (!Number.isInteger(fracX)) {
      for (let ty = tileRowStart; ty < tileRowEnd; ty++) {
        const tileRowBase = ty * widthTiles;
        const attrRowBase = (ty >> 2) * attrCols;
        const rowShiftPart = (ty & 2) << 1;
        const baseScreenY = ty << 3;
        for (let strip = 0; strip < VISIBLE_WIDTH_TILES + 1; strip++) {
          const tx = (tileBase + strip) % widthTiles;
          const tileIndex = tiles[tileRowBase + tx];
          const palBase = (attrs[attrRowBase + (tx >> 2)] >> (rowShiftPart | tx & 2) & 3) << 2;
          const chrBase = tileIndex << 6;
          for (let py = 0; py < 8; py++) {
            const screenY = baseScreenY + py;
            for (let px = 0; px < 8; px++) {
              const screenX = strip * 8 + px - fracX;
              if (screenX >= 0 && screenX < CANVAS_WIDTH && Number.isInteger(screenX)) {
                pixels32[screenY << 8 | screenX] = bgColors32[palBase + chrPixels[chrBase + (py << 3) + px]];
              }
            }
          }
        }
      }
      return;
    }
    for (let ty = tileRowStart; ty < tileRowEnd; ty++) {
      const tileRowBase = ty * widthTiles;
      const attrRowBase = (ty >> 2) * attrCols;
      const rowShiftPart = (ty & 2) << 1;
      const baseScreenY = ty << 3;
      {
        let tx = tileBase;
        if (tx >= widthTiles) tx %= widthTiles;
        const tileIndex = tiles[tileRowBase + tx];
        const palBase = (attrs[attrRowBase + (tx >> 2)] >> (rowShiftPart | tx & 2) & 3) << 2;
        if (tileBlank[tileIndex] !== 0) {
          const c0 = bgColors32[palBase];
          const count = 8 - fracX;
          for (let py = 0; py < 8; py++) {
            const dst = baseScreenY + py << 8;
            for (let x = 0; x < count; x++) pixels32[dst + x] = c0;
          }
        } else {
          const chrBase = tileIndex << 6;
          for (let py = 0; py < 8; py++) {
            const src = chrBase + (py << 3);
            const dst = baseScreenY + py << 8;
            for (let px = fracX; px < 8; px++) {
              pixels32[dst + px - fracX] = bgColors32[palBase + chrPixels[src + px]];
            }
          }
        }
      }
      for (let strip = 1; strip < VISIBLE_WIDTH_TILES; strip++) {
        let tx = tileBase + strip;
        if (tx >= widthTiles) tx %= widthTiles;
        const tileIndex = tiles[tileRowBase + tx];
        const palBase = (attrs[attrRowBase + (tx >> 2)] >> (rowShiftPart | tx & 2) & 3) << 2;
        const screenX = (strip << 3) - fracX;
        if (tileBlank[tileIndex] !== 0) {
          const c0 = bgColors32[palBase];
          for (let py = 0; py < 8; py++) {
            const dst = (baseScreenY + py << 8) + screenX;
            pixels32[dst] = c0;
            pixels32[dst + 1] = c0;
            pixels32[dst + 2] = c0;
            pixels32[dst + 3] = c0;
            pixels32[dst + 4] = c0;
            pixels32[dst + 5] = c0;
            pixels32[dst + 6] = c0;
            pixels32[dst + 7] = c0;
          }
        } else {
          const chrBase = tileIndex << 6;
          for (let py = 0; py < 8; py++) {
            const src = chrBase + (py << 3);
            const dst = (baseScreenY + py << 8) + screenX;
            pixels32[dst] = bgColors32[palBase + chrPixels[src]];
            pixels32[dst + 1] = bgColors32[palBase + chrPixels[src + 1]];
            pixels32[dst + 2] = bgColors32[palBase + chrPixels[src + 2]];
            pixels32[dst + 3] = bgColors32[palBase + chrPixels[src + 3]];
            pixels32[dst + 4] = bgColors32[palBase + chrPixels[src + 4]];
            pixels32[dst + 5] = bgColors32[palBase + chrPixels[src + 5]];
            pixels32[dst + 6] = bgColors32[palBase + chrPixels[src + 6]];
            pixels32[dst + 7] = bgColors32[palBase + chrPixels[src + 7]];
          }
        }
      }
      {
        const tx = (tileBase + VISIBLE_WIDTH_TILES) % widthTiles;
        const tileIndex = tiles[tileRowBase + tx];
        const palBase = (attrs[attrRowBase + (tx >> 2)] >> (rowShiftPart | tx & 2) & 3) << 2;
        const baseX = CANVAS_WIDTH - fracX;
        if (tileBlank[tileIndex] !== 0) {
          const c0 = bgColors32[palBase];
          for (let py = 0; py < 8; py++) {
            const dst = (baseScreenY + py << 8) + baseX;
            for (let px = 0; px < fracX; px++) pixels32[dst + px] = c0;
          }
        } else {
          const chrBase = tileIndex << 6;
          for (let py = 0; py < 8; py++) {
            const src = chrBase + (py << 3);
            const dst = (baseScreenY + py << 8) + baseX;
            for (let px = 0; px < fracX; px++) {
              pixels32[dst + px] = bgColors32[palBase + chrPixels[src + px]];
            }
          }
        }
      }
    }
  }
  function renderBackgroundInto(pixels32, nametable, palettes, scrollPixelX = 0, overlay, bgColors32 = packBackgroundColors32(palettes)) {
    const chrPixels = ensureDecodedChrPixels();
    const tileBlank = ensureDecodedTileBlankFlags();
    const overlayRows = overlay?.tileRows ?? 0;
    const wrappedScrollX = wrap(scrollPixelX, nametable.widthTiles * 8);
    if (Number.isInteger(wrappedScrollX) && (wrappedScrollX & 7) === 0) {
      drawTileGridFixed32(pixels32, chrPixels, tileBlank, bgColors32, nametable, overlayRows, NAMETABLE_HEIGHT_TILES, wrappedScrollX >> 3);
    } else {
      drawTileGridScrolled32(pixels32, chrPixels, tileBlank, bgColors32, nametable, overlayRows, NAMETABLE_HEIGHT_TILES, wrappedScrollX);
    }
    if (overlay) {
      drawTileGridFixed32(pixels32, chrPixels, tileBlank, bgColors32, overlay.nametable, 0, overlayRows, 0);
    }
    return bgColors32;
  }

  // src/gameText.ts
  var SPACE_TILE = 36;
  var DASH_TILE = 40;
  function gameTextTile(ch) {
    if (ch === "-") return DASH_TILE;
    if (ch === "!") return 43;
    if (ch >= "0" && ch <= "9") return ch.charCodeAt(0) - "0".charCodeAt(0);
    if (ch >= "A" && ch <= "Z") return 10 + (ch.charCodeAt(0) - "A".charCodeAt(0));
    return SPACE_TILE;
  }
  var welcome = "WELCOME TO WARP ZONE!";
  function writeWarpZone(nametable, group) {
    nametable.applyVramUpdates(Uint8Array.of(
      37,
      132,
      welcome.length,
      ...Array.from(welcome, gameTextTile),
      ...WarpZoneDestinations[group].flatMap((world, pipe) => [38, 37 + pipe * 8, 1, world === void 0 ? SPACE_TILE : world + 1]),
      39,
      217,
      70,
      170,
      39,
      225,
      69,
      170,
      0
    ));
  }

  // src/constants/physics.ts
  var JumpMForceData = new Uint8Array(7);
  var FallMForceData = new Uint8Array(7);
  var PlayerYSpdData = new Uint8Array(7);
  var InitMForceData = new Uint8Array(7);
  var MaxLeftXSpdData = new Uint8Array(3);
  var MaxRightXSpdData = new Uint8Array(4);
  var FrictionData = new Uint8Array(3);
  var Climb_Y_SpeedData = new Uint8Array(3);
  var Climb_Y_MForceData = new Uint8Array(3);
  function loadPhysicsData(prgRom) {
    JumpMForceData.set(prgRom.subarray(13348, 13355));
    FallMForceData.set(prgRom.subarray(13355, 13362));
    PlayerYSpdData.set(prgRom.subarray(13362, 13369));
    InitMForceData.set(prgRom.subarray(13369, 13376));
    MaxLeftXSpdData.set(prgRom.subarray(13376, 13379));
    MaxRightXSpdData.set(prgRom.subarray(13379, 13383));
    FrictionData.set(prgRom.subarray(13383, 13386));
    Climb_Y_SpeedData.set(prgRom.subarray(13386, 13389));
    Climb_Y_MForceData.set(prgRom.subarray(13389, 13392));
  }

  // src/objectMotion.ts
  function signedByte(byte) {
    return byte << 24 >> 24;
  }
  function moveObjectHorizontally(object, speed = object.xSpeed) {
    const fraction = object.xPositionFraction + speed * 16;
    object.x += fraction >> 8;
    object.xPositionFraction = fraction & 255;
  }
  function moveHorizontalPatrol(object, frame, maximumSpeed) {
    if ((frame & 3) === 0) {
      const slowing = (object.primaryCounter & 1) !== 0;
      if (object.secondaryCounter === (slowing ? 0 : maximumSpeed)) {
        object.primaryCounter = object.primaryCounter + 1 & 255;
      } else {
        object.secondaryCounter += slowing ? -1 : 1;
      }
    }
    object.xSpeed = (object.primaryCounter & 2) !== 0 ? object.secondaryCounter : -object.secondaryCounter;
    moveObjectHorizontally(object);
  }
  function moveObjectVertically(object) {
    const positionFraction = object.yPositionFraction + object.yMoveForce;
    object.y += object.ySpeed + (positionFraction >> 8);
    object.yPositionFraction = positionFraction & 255;
  }
  function imposeGravity(object, force, maximumSpeed, upwardForce = 0) {
    moveObjectVertically(object);
    const moveForce = object.yMoveForce + force;
    object.ySpeed += moveForce >> 8;
    object.yMoveForce = moveForce & 255;
    if (object.ySpeed >= maximumSpeed && object.yMoveForce >= 128) {
      object.ySpeed = maximumSpeed;
      object.yMoveForce = 0;
    }
    if (upwardForce !== 0) {
      const moveForce2 = object.yMoveForce - upwardForce;
      object.ySpeed += moveForce2 >> 8;
      object.yMoveForce = moveForce2 & 255;
      if (object.ySpeed < -maximumSpeed && object.yMoveForce < 128) {
        object.ySpeed = -maximumSpeed;
        object.yMoveForce = 255;
      }
    }
  }
  function moveVerticalPatrol(object, frame, topY, centerY, force, maximumSpeed) {
    const y = object.y & 255;
    if (object.ySpeed === 0 && object.yMoveForce === 0) {
      object.yPositionFraction = 0;
      if (y < topY) {
        if ((frame & 7) === 0) object.y++;
        return;
      }
    }
    imposeGravity(object, force, maximumSpeed, y >= centerY ? force * 2 : 0);
  }

  // src/player.ts
  var PlayerState = { Grounded: 0, Jumping: 1, Falling: 2, Climbing: 3 };
  var SMALL_PLAYER_SPRITE_Y_OFFSET = 16;
  var ENTRANCE_FALL_FORCE = 40;
  var MAX_Y_SPEED = 4;
  var DIFF_TO_HALT_JUMP = 1;
  var VINE_AUTO_CLIMB_Y = 32;
  var VINE_EXIT_Y = 228 - 256;
  var HORIZONTAL_BUTTONS = Left_Dir | Right_Dir;
  var climbSnapXAdders = [138, -7, 7, -1];
  var climbSnapPageAdders = [7, -1, 0, 24];
  var SolidMTileUpperExt = new Uint8Array(4);
  var ClimbMTileUpperExt = new Uint8Array(4);
  var WALK_POSES = ["walk1", "walk2", "walk3"];
  var jumpspringYOffsets = new Uint8Array(4);
  function loadPlayerTablesData(prgRom) {
    jumpspringYOffsets.set(prgRom.subarray(14518, 14522));
    SolidMTileUpperExt.set(prgRom.subarray(24459, 24463));
    ClimbMTileUpperExt.set(prgRom.subarray(24470, 24474));
  }
  var jumpspringFrames = [1, 2, 1, 0];
  var GROWTH_POSES = ["small", "intermediate", "small", "intermediate", "small", "intermediate", "big", "small", "intermediate", "big"];
  function boxesOverlap(first, second, byteY = false) {
    if (first.left > second.right || first.right < second.left) return false;
    if (!byteY) return first.top <= second.bottom && first.bottom >= second.top;
    const firstTop = first.top & 255;
    const firstBottom = first.bottom & 255;
    const secondTop = second.top & 255;
    const secondBottom = second.bottom & 255;
    if (firstTop === secondTop || firstTop === secondBottom) return true;
    if (firstTop > secondTop) return firstTop < secondBottom || firstBottom < firstTop && firstBottom >= secondTop;
    return firstBottom >= secondTop || (firstTop < secondBottom ? secondBottom < secondTop : firstBottom < firstTop);
  }
  function playerInVerticalContactRange(y) {
    return y >= -31 && y < 208;
  }
  function blocksMovement(metatile) {
    return metatile !== 0 && !isClimbableMetatile(metatile) && metatile !== HIDDEN_COIN_METATILE && metatile !== HIDDEN_1UP_METATILE && !isCoinMetatile(metatile);
  }
  function isClimbableMetatile(metatile) {
    return metatile >= ClimbMTileUpperExt[metatile >> 6];
  }
  var MarioPlayer = class {
    constructor(x, y, form = "small", underwater = false, queuePlayerPalette, big = form !== "small", glitches = DEFAULT_GLITCH_TOGGLES) {
      this.x = x;
      this.y = y;
      this.underwater = underwater;
      this.queuePlayerPalette = queuePlayerPalette;
      this.glitches = glitches;
      this.state = PlayerState.Grounded;
      this.pose = "standing";
      this.xSpeed = 0;
      this.xPositionFraction = 0;
      this.sideCollisionTimer = 0;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.yPositionFraction = 0;
      this.stompChain = 0;
      this.facingDirection = Right_Dir;
      this.movingDirection = 0;
      this.collisionBits = HORIZONTAL_BUTTONS;
      this.xSpeedAbsolute = 0;
      this.xMoveForce = 0;
      this.runningTimer = 0;
      this.runningSpeed = false;
      this.poseDirections = 0;
      this.walkFrame = 0;
      this.walkTimer = 0;
      this.walkTimerSet = 7;
      this.walkAdvancePending = false;
      this.climbSideTimer = 0;
      this.previousJumpHeld = false;
      this.jumpPressed = false;
      this.swimTimer = 0;
      this.whirlpoolActive = false;
      this.swimPoseFrame = 0;
      this.jumpOriginY = 0;
      this.verticalForce = ENTRANCE_FALL_FORCE;
      this.verticalForceDown = ENTRANCE_FALL_FORCE;
      this.growthTimer = 0;
      this.growthResetDraw = false;
      this.fireTimer = 0;
      this.starTimer = 0;
      this.fireballThrowingTimer = 0;
      this.frame = 0;
      this.injuryControl = 0;
      this.injuryTimer = 0;
      this.crouching = false;
      this.throwingRows = 0;
      this.sidePipeContact = false;
      this.verticalPipeContact = false;
      this.big = big;
      this.status = form;
      this.uploadedFieryPalette = this.isFiery;
    }
    get form() {
      return this.status;
    }
    get facingLeft() {
      return (this.facingDirection & Right_Dir) === 0;
    }
    get facingBits() {
      return this.facingDirection;
    }
    get spriteFlipH() {
      return (this.facingDirection & Left_Dir) !== 0;
    }
    get movingRight() {
      return this.movingDirection === Right_Dir;
    }
    get movingDirectionBits() {
      return this.movingDirection;
    }
    get rightBlocked() {
      return (this.collisionBits & Right_Dir) === 0;
    }
    get isDying() {
      return this.deathTimer !== void 0;
    }
    get deathMovementActive() {
      return this.deathTimer !== void 0 && this.deathTimer < 240;
    }
    get isBig() {
      return this.big;
    }
    get isFiery() {
      return this.status === "fire";
    }
    get hasPowerUp() {
      return this.status !== "small";
    }
    get usesFieryPalette() {
      return this.uploadedFieryPalette;
    }
    uploadPlayerPalette(fiery) {
      this.uploadedFieryPalette = fiery;
    }
    requestPlayerPalette(fiery) {
      if (this.queuePlayerPalette) this.queuePlayerPalette(fiery);
      else this.uploadPlayerPalette(fiery);
    }
    get isCrouching() {
      return this.big && this.crouching;
    }
    get bigPose() {
      return this.isCrouching && (this.state === PlayerState.Grounded || this.state === PlayerState.Jumping) ? "crouch" : this.pose;
    }
    get vineAutoClimbing() {
      return this.vineClimb === "auto";
    }
    get vineAscentComplete() {
      return this.vineAutoClimbing && this.y < VINE_EXIT_Y;
    }
    get swimFrame() {
      return this.underwater && this.state === PlayerState.Jumping && this.growthTimer === 0 ? this.swimPoseFrame : void 0;
    }
    get swimKickColumn() {
      if ((this.artworkPhase & 4) !== 0) return void 0;
      return (this.facingDirection & Right_Dir) !== 0 ? 0 : 1;
    }
    applyWhirlpool(center, oddFrame) {
      this.whirlpoolActive = center !== void 0 && !this.isFrozen;
      if (center === void 0 || !this.whirlpoolActive) return false;
      if (oddFrame) {
        if (this.x > center) this.x--;
        else if (!this.rightBlocked) this.x++;
      }
      imposeGravity(this, 16, 1);
      return true;
    }
    get spritePalette() {
      return this.paletteWithStar();
    }
    paletteWithStar(starPalette = 0) {
      return this.fireTimer !== 0 && this.fireTimer !== 255 ? this.artworkPhase >> 2 & 3 : starPalette;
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
    tickIntervalTimers() {
      if (this.starTimer > 0) this.starTimer--;
      if (this.injuryTimer > 0) this.injuryTimer--;
    }
    tickFrameWithoutMovement(castleVictory = false) {
      this.frame++;
      if (castleVictory && this.injuryControl !== 0) {
        this.injuryControl--;
        if (!this.glitches.smallFireMario && this.injuryControl === 240) {
          this.big = this.hasPowerUp;
          this.controlCollisionBox = void 0;
        }
      }
      if (!this.isFrozen) this.tickWalkAndSideTimers();
    }
    updatePoseWithoutMovement(directions = 0) {
      if (this.state === PlayerState.Climbing) this.updateClimbPose();
      else this.updatePose(directions);
    }
    updateVictoryArtwork(walking) {
      if (!walking) this.updatePoseWithoutMovement(this.poseDirections);
      this.updateFireballThrow(this.poseDirections);
    }
    tickWalkAndSideTimers() {
      if (this.sideCollisionTimer > 0) this.sideCollisionTimer--;
      if (this.walkTimer > 0) this.walkTimer--;
    }
    tickFrameTimers() {
      if (this.runningTimer > 0) this.runningTimer--;
      this.tickWalkAndSideTimers();
      if (this.climbSideTimer > 0) this.climbSideTimer--;
      if (this.swimTimer > 0 && this.state !== PlayerState.Climbing) this.swimTimer--;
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
    finishWalkAnimation() {
      if (!this.walkAdvancePending) return;
      this.walkAdvancePending = false;
      if (this.walkTimer !== 0) return;
      this.walkTimer = this.walkTimerSet;
      this.walkFrame = (this.walkFrame + 1) % WALK_POSES.length;
    }
    updateFireballThrow(buttons) {
      this.throwingRows = 0;
      if (!this.isSpriteVisible) return;
      const timer = this.fireballThrowingTimer;
      this.fireballThrowingTimer = 0;
      if (!this.isFiery || this.isFrozen || this.state === PlayerState.Climbing || timer === 0 || this.walkTimer >= timer) return;
      this.fireballThrowingTimer = this.walkTimer;
      this.throwingRows = this.xSpeed !== 0 || (buttons & HORIZONTAL_BUTTONS) !== 0 ? 3 : 4;
    }
    updateSwimAnimation(buttons) {
      if (this.swimFrame === void 0 || this.shrinkPose !== void 0 || this.isDying || !this.isSpriteVisible) return;
      this.swimPoseFrame = this.walkFrame;
      if (this.walkTimer === 0 && (this.swimTimer !== 0 || this.walkFrame !== 0 || (buttons & A_Button) !== 0)) {
        this.walkTimer = this.walkTimerSet;
        this.walkFrame = (this.walkFrame + 1) % WALK_POSES.length;
      }
    }
    get isFrozen() {
      if (this.deathTimer !== void 0) return this.deathTimer !== 0;
      return this.growthTimer !== 0 || this.fireTimer !== 0 || this.injuryControl !== 0;
    }
    get timersRunOnNextTick() {
      return this.deathTimer === 1 || this.injuryControl === 1 || !this.isFrozen;
    }
    get deathHoldActive() {
      return this.deathTimer !== void 0 && this.deathTimer > 1;
    }
    tickDeathTimer() {
      if (this.deathTimer === void 0) return 0;
      if (this.deathTimer > 0) this.deathTimer--;
      return this.deathTimer;
    }
    get isInjuryRecovering() {
      return this.injuryControl !== 0;
    }
    get isInjuryBlinking() {
      return this.injuryTimer !== 0;
    }
    get injurySkipsNextInput() {
      const nextTimer = this.injuryControl - 1;
      return nextTimer >= 240 || nextTimer === 200;
    }
    get shrinkSwimPose() {
      return this.shrinkPose;
    }
    get isChangingToFire() {
      return this.fireTimer !== 0;
    }
    get isGrowingFromMushroom() {
      return this.growthTimer !== 0;
    }
    filterControllerButtons(buttons) {
      if (this.underwater && (this.y < 0 || this.y >= 208)) return 0;
      if (!this.glitches.moonwalking && (buttons & HORIZONTAL_BUTTONS) === HORIZONTAL_BUTTONS) {
        return buttons & ~HORIZONTAL_BUTTONS;
      }
      return buttons;
    }
    get sizePose() {
      if (this.growthResetDraw) return GROWTH_POSES[0];
      return this.growthFrame === void 0 ? this.big ? "big" : "small" : GROWTH_POSES[this.growthFrame];
    }
    setArtworkFrame(frame) {
      this.nmiArtworkFrame = frame;
    }
    get artworkPhase() {
      return this.nmiArtworkFrame ?? this.frame;
    }
    get isSpriteVisible() {
      return !this.isInjuryBlinking || (this.artworkPhase & 1) === 0;
    }
    get canTakeEnemyHit() {
      return !this.isDying && !this.isStarInvincible && !this.isFrozen && this.injuryTimer === 0;
    }
    get hasLostLife() {
      return this.y >= (this.isDying ? 768 : 1280);
    }
    bounceFromStomp(speed = -4) {
      this.squareOneCue = Sfx_EnemyStomp;
      this.ySpeed = speed;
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
      if (this.hasPowerUp || this.isFrozen) return;
      this.status = "big";
      this.growthTimer = 255;
      this.groundForPowerUp();
    }
    applyGrowthPowerUp() {
      if (this.isFrozen || this.isFiery) return;
      if (!this.hasPowerUp) {
        this.growFromMushroom();
      } else {
        this.status = "fire";
        this.requestPlayerPalette(true);
        this.fireTimer = 255;
        this.groundForPowerUp();
      }
    }
    groundForPowerUp() {
      if (this.state === PlayerState.Grounded) return;
      this.state = PlayerState.Grounded;
      this.updatePose(this.poseDirections);
    }
    get collisionBox() {
      return {
        left: this.x + (this.big ? 2 : 3),
        right: this.x + (this.big ? 14 : 13),
        top: this.y + (this.big && !this.isCrouching ? 8 : 20),
        bottom: this.y + 32
      };
    }
    collisionBoxForLateContact(screenLeftX) {
      const box = this.controlCollisionBox ?? this.collisionBox;
      const scroll = screenLeftX - (this.controlBoxScreenLeftX ?? screenLeftX);
      return scroll === 0 ? box : { ...box, left: box.left + scroll, right: box.right + scroll };
    }
    overlapsBox(box, byteY = false) {
      if (this.state === PlayerState.Climbing || !playerInVerticalContactRange(this.y)) return false;
      const playerBox = this.controlCollisionBox && this.x === this.postStepX && this.y === this.postStepY ? this.controlCollisionBox : this.collisionBox;
      return boxesOverlap(box, playerBox, byteY || this.y < 0);
    }
    checkPlatformContact(box) {
      if (this.state === PlayerState.Climbing || !playerInVerticalContactRange(this.y)) return "miss";
      const playerBox = this.controlCollisionBox && this.x === this.postStepX && this.y === this.postStepY ? this.controlCollisionBox : this.collisionBox;
      if (!boxesOverlap(box, playerBox, true)) return "miss";
      const { left, right, top, bottom } = playerBox;
      const platformBottom = box.bottom & 255;
      if (this.ySpeed < 0 && (platformBottom - top & 255) < 4) this.ySpeed = 1;
      if (this.ySpeed >= 0 && (bottom - box.top & 255) < 6) return "landing";
      if ((right - box.left & 255) < 8) this.impedeMovement(Right_Dir);
      else if ((box.right - left - 1 & 255) < 9) this.impedeMovement(Left_Dir);
      return "contact";
    }
    landOnPlatform(platformY) {
      this.y = platformY - 32;
      this.ySpeed = this.yMoveForce = 0;
      if (this.state !== PlayerState.Grounded) {
        this.state = PlayerState.Grounded;
        this.updatePose(this.poseDirections);
      }
    }
    stepJumpspring(y, fixedY, timersRunning) {
      const spring = this.jumpspring;
      if (!spring) return { y, frame: 0 };
      const { phase } = spring;
      if (timersRunning && !this.isFrozen) {
        this.y += phase < 3 ? 2 : -2;
        y = fixedY + jumpspringYOffsets[phase - 1] & 255;
        if (phase >= 2 && this.jumpPressed) spring.launchSpeed = -12;
        if (phase === 4) {
          this.ySpeed = spring.launchSpeed;
          this.jumpspring = void 0;
        }
      }
      if (spring.ticks === 0 && phase !== 4) {
        spring.ticks = 4;
        spring.phase = phase === 1 ? 2 : phase === 2 ? 3 : 4;
      }
      return { y, frame: jumpspringFrames[phase - 1] };
    }
    grabFlagpole(poleX, screenLeftX, keepFacing = false) {
      this.vineClimb = void 0;
      if (!keepFacing) this.facingDirection = Right_Dir;
      this.snapToClimbable(poleX >> 4, screenLeftX);
      this.xSpeed = this.xMoveForce = 0;
      this.state = PlayerState.Climbing;
      this.updateClimbPose();
    }
    beginVineEntrance() {
      this.vineClimb = "manual";
      this.state = PlayerState.Climbing;
      this.pose = "climb1";
    }
    finishVineEntrance() {
      this.facingDirection = Right_Dir;
    }
    updateClimbing(buttons, holdSizeMovement) {
      const down = (buttons & Down_Dir) !== 0;
      const onVine = this.vineClimb !== void 0;
      const up = onVine && (buttons & Up_Dir) !== 0;
      const index = up ? 1 : down ? 2 : 0;
      this.ySpeed = signedByte(Climb_Y_SpeedData[index]);
      this.yMoveForce = Climb_Y_MForceData[index];
      this.walkTimerSet = this.ySpeed < 0 ? 8 : 4;
      if (holdSizeMovement) return;
      moveObjectVertically(this);
      const requested = buttons & (onVine ? HORIZONTAL_BUTTONS : Right_Dir);
      const directions = requested & this.collisionBits;
      if (directions === 0) {
        this.climbSideTimer = 0;
      } else if (this.climbSideTimer === 0) {
        const right = (directions & Right_Dir) !== 0;
        const facingRight = this.facingDirection === Right_Dir;
        this.x += right ? facingRight ? 14 : 4 : facingRight ? -4 : -14;
        this.facingDirection = requested ^ HORIZONTAL_BUTTONS;
        this.climbSideTimer = 24;
      }
    }
    grabClimbable(column, screenLeftX, metatile) {
      this.vineClimb = metatile === VINE_METATILE && this.y < VINE_AUTO_CLIMB_Y ? "auto" : "manual";
      this.state = PlayerState.Climbing;
      this.snapToClimbable(column, screenLeftX);
      this.xSpeed = this.xMoveForce = 0;
    }
    snapToClimbable(column, screenLeftX) {
      if ((this.x - screenLeftX & 255) < 16) this.facingDirection = Left_Dir;
      if (!this.glitches.vineTeleport) {
        this.x = column * 16 + (this.facingDirection === Left_Dir ? 7 : -7);
        return;
      }
      const lowX = column * 16 + climbSnapXAdders[this.facingDirection] & 255;
      const page = (column & 31) === 0 ? (screenLeftX + 255 >> 8) + climbSnapPageAdders[this.facingDirection] : this.x >> 8;
      this.x = page * 256 + lowX;
    }
    updateClimbPose() {
      if (!this.isSpriteVisible || this.shrinkPose !== void 0) return;
      if (this.ySpeed === 0) {
        this.walkFrame = 0;
        this.pose = "climb1";
        return;
      }
      this.pose = this.walkFrame === 2 ? "climbOverflow" : this.walkFrame === 1 ? "climb2" : "climb1";
      if (this.walkTimer === 0) {
        this.walkTimer = this.walkTimerSet;
        this.walkFrame = this.walkFrame === 0 ? 1 : 0;
      }
    }
    takeEnemyHit() {
      if (!this.canTakeEnemyHit) return;
      if (!this.hasPowerUp) {
        this.dieFromEnemy();
        return;
      }
      this.status = "small";
      this.requestPlayerPalette(false);
      this.state = PlayerState.Jumping;
      this.injuryControl = 255;
      this.injuryTimer = 8;
      this.updatePose(0);
      this.queueSquareOneCue(Sfx_PipeDown_Injury);
    }
    dieFromEnemy() {
      this.startDeath();
    }
    dieFromTimeUp() {
      this.big = false;
      this.status = "small";
      this.growthFrame = void 0;
      this.growthTimer = this.fireTimer = 0;
      this.startDeath();
    }
    startDeath() {
      this.shrinkFrame = this.shrinkPose = void 0;
      this.xSpeed = 0;
      this.ySpeed = -4;
      this.state = PlayerState.Jumping;
      this.deathTimer = 255;
    }
    step(blocks, buttons = 0, scrollView, blockObjects, pipeMotion, disableBackgroundCollision = false, deferWalkAdvance = false, castleVictoryWalk = false) {
      this.frame++;
      this.growthResetDraw = false;
      this.shrinkPose = void 0;
      this.flagpoleContact = void 0;
      this.axeContact = void 0;
      this.sidePipeContact = false;
      this.verticalPipeContact = false;
      this.jumpPressed = false;
      if (this.jumpspring) {
        if (this.isFrozen) this.previousJumpHeld = (buttons & A_Button) !== 0;
        else if (this.jumpspring.ticks > 0) this.jumpspring.ticks--;
      }
      if (this.deathTimer !== void 0) {
        if (this.tickDeathTimer() === 0) this.tickFrameTimers();
        if (this.deathMovementActive) {
          imposeGravity(this, 40, MAX_Y_SPEED);
          const bounds2 = scrollView?.(0);
          if (bounds2) this.clampToViewport(bounds2.minX, bounds2.maxX, 0);
        }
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
      let holdSizeMovement = false;
      if (castleVictoryWalk && this.injuryControl !== 0) {
        this.injuryControl--;
        if (!this.glitches.smallFireMario && this.injuryControl === 240) {
          this.big = this.hasPowerUp;
          this.controlCollisionBox = void 0;
        }
        if (this.injuryControl === 0) this.tickFrameTimers();
      } else if (this.injuryControl !== 0) {
        this.injuryControl--;
        if (this.injuryControl === 240) {
          this.beginSizeChange();
        }
        holdSizeMovement = this.shrinkFrame !== void 0 || this.growthFrame !== void 0;
        if (this.big) this.stepGrowthArtwork();
        else this.stepShrinkArtwork();
        if (this.injuryControl >= 240) {
          this.updatePose(0);
          return;
        }
        if (this.injuryControl === 200) {
          this.injuryControl = 0;
          this.updatePose(0);
          return;
        }
      } else {
        this.tickFrameTimers();
      }
      buttons = this.filterControllerButtons(buttons);
      if (pipeMotion === "entering" || pipeMotion === "exiting") {
        const aligned = (this.x & 15) === 0;
        this.xSpeed = aligned ? 0 : 8;
        if (aligned) buttons = 0;
      }
      const autoClimb = this.vineAutoClimbing;
      if (autoClimb) {
        buttons = Up_Dir;
        this.state = PlayerState.Climbing;
      }
      const sampledButtons = buttons;
      if (this.state === PlayerState.Grounded && (buttons & Down_Dir) !== 0 && (buttons & HORIZONTAL_BUTTONS) !== 0) {
        buttons &= ~(Down_Dir | HORIZONTAL_BUTTONS);
      }
      if (!this.big || this.state === PlayerState.Grounded) this.crouching = this.big && (buttons & Down_Dir) !== 0;
      const directions = buttons & HORIZONTAL_BUTTONS;
      const previousX = this.x;
      const climbing = this.state === PlayerState.Climbing;
      const onVine = this.vineClimb !== void 0 && climbing;
      if (!onVine) this.vineClimb = void 0;
      if (climbing) {
        this.updateClimbing(buttons, holdSizeMovement);
        if (onVine) this.previousJumpHeld = (buttons & A_Button) !== 0;
        else if ((directions & Right_Dir) === 0) {
          this.controlCollisionBox = this.collisionBox;
          this.controlBoxScreenLeftX = void 0;
          this.updateClimbPose();
          return;
        }
      } else {
        if (!holdSizeMovement) this.climbSideTimer = 24;
        this.movePlayer(buttons, directions, pipeMotion === "approach" || pipeMotion === "entering", sampledButtons, holdSizeMovement);
      }
      const bounds = scrollView?.(holdSizeMovement || climbing ? void 0 : this.jumpspring ? this.jumpspring.phase : this.x - previousX);
      if (bounds) this.clampToViewport(bounds.minX, bounds.maxX, directions);
      this.controlCollisionBox = this.collisionBox;
      this.controlBoxScreenLeftX = bounds?.minX;
      if (!autoClimb && pipeMotion !== "exiting" && !disableBackgroundCollision) {
        this.checkBackground(blocks, blockObjects, (buttons & Down_Dir) !== 0, bounds?.minX ?? 0);
      }
      this.postStepX = this.x;
      this.postStepY = this.y;
      if (this.state === PlayerState.Climbing && this.vineClimb !== void 0) this.updateClimbPose();
      else {
        this.vineClimb = void 0;
        this.updatePose(directions, deferWalkAdvance);
      }
    }
    clampToViewport(minX, maxX, directions) {
      if (this.x > minX && this.x <= maxX) return;
      const leavingLeft = this.x <= minX || this.x > minX + 255;
      this.x = leavingLeft ? minX : maxX;
      if (directions !== (leavingLeft ? Right_Dir : Left_Dir)) this.xSpeed = 0;
    }
    movePlayer(buttons, directions, pipeIntro, sampledButtons, holdSizeMovement) {
      const jumpHeld = (buttons & A_Button) !== 0;
      const heldAcrossTicks = jumpHeld && this.previousJumpHeld;
      this.jumpPressed = jumpHeld && !this.previousJumpHeld;
      const canStroke = this.underwater && (this.swimTimer !== 0 || this.ySpeed >= 0);
      if (this.jumpPressed && !this.jumpspring && (this.state === PlayerState.Grounded || canStroke)) this.startJump();
      this.previousJumpHeld = jumpHeld;
      this.moveHorizontally(buttons, directions, pipeIntro, sampledButtons, holdSizeMovement);
      if (holdSizeMovement) return;
      const swimming = this.underwater && this.state === PlayerState.Jumping;
      if (this.state !== PlayerState.Grounded && !this.jumpspring) {
        const risen = this.jumpOriginY - this.y & 255;
        if (this.state === PlayerState.Falling || this.ySpeed >= 0 || !heldAcrossTicks && risen >= DIFF_TO_HALT_JUMP) {
          this.verticalForce = this.verticalForceDown;
        }
        if (swimming && (this.y & 255) < 20) this.verticalForce = 24;
        imposeGravity(this, this.verticalForce, MAX_Y_SPEED);
      }
    }
    stepGrowth() {
      this.growthTimer--;
      if (this.growthTimer === 248) {
        this.beginSizeChange();
        this.pose = "standing";
      }
      if (this.growthFrame === void 0 && this.shrinkFrame === void 0) {
        this.updatePoseWithoutMovement();
      } else if (this.big) {
        this.stepGrowthArtwork();
      } else {
        this.stepShrinkArtwork();
      }
      if (this.growthTimer === 196) this.growthTimer = 0;
    }
    beginSizeChange() {
      this.big = this.glitches.smallFireMario ? !this.big : this.hasPowerUp;
      this.controlCollisionBox = void 0;
      this.walkFrame = 0;
      this.growthFrame = this.big ? 0 : void 0;
      this.shrinkFrame = this.big ? void 0 : 0;
    }
    stepGrowthArtwork() {
      if (this.growthFrame !== void 0 && (this.artworkPhase & 3) === 0) {
        this.growthFrame++;
        if (this.growthFrame === GROWTH_POSES.length) {
          this.growthFrame = void 0;
          this.growthResetDraw = true;
        }
      }
    }
    stepShrinkArtwork() {
      if (this.shrinkFrame === void 0 || !this.isSpriteVisible) return;
      const frame = this.shrinkFrame + Number((this.artworkPhase & 3) === 0);
      this.shrinkFrame = frame === 10 ? void 0 : frame;
      this.shrinkPose = (frame & 1) === 0 ? "small" : "big";
    }
    moveHorizontally(buttons, directions, pipeIntro, sampledButtons, holdSizeMovement) {
      const onGround = this.state === PlayerState.Grounded;
      const runHeld = (buttons & B_Button) !== 0;
      let speedIndex = 1;
      let frictionIndex = this.runningSpeed || this.xSpeedAbsolute >= 33 ? 2 : 1;
      if (onGround && this.underwater) {
        speedIndex = 2;
      } else if (onGround && directions === this.movingDirection && (runHeld || this.runningTimer > 0)) {
        if (runHeld) this.runningTimer = 10;
        speedIndex = frictionIndex = 0;
      } else if (!onGround && this.xSpeedAbsolute >= 25) {
        speedIndex = frictionIndex = 0;
      }
      if (holdSizeMovement) return;
      if (!this.glitches.moonwalking && (this.facingDirection === HORIZONTAL_BUTTONS || this.facingDirection === 0)) {
        this.facingDirection = this.movingDirection || Right_Dir;
      }
      const friction = FrictionData[frictionIndex] * (this.facingDirection === this.movingDirection ? 1 : 2);
      if (onGround || this.underwater && this.state === PlayerState.Jumping) {
        this.updateAnimationSpeed(sampledButtons & ~A_Button);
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
      if (!this.jumpspring) moveObjectHorizontally(this);
      if (this.xSpeed !== 0) this.movingDirection = this.xSpeed < 0 ? Left_Dir : Right_Dir;
    }
    updateAnimationSpeed(buttons) {
      this.walkTimerSet = this.xSpeedAbsolute >= 28 ? 2 : this.xSpeedAbsolute >= 14 ? 4 : 7;
      if (this.xSpeedAbsolute >= 28) {
        this.runningSpeed = true;
      } else if (buttons !== 0) {
        if ((buttons & HORIZONTAL_BUTTONS) === this.movingDirection) {
          this.runningSpeed = false;
        } else if (this.xSpeedAbsolute < 11) {
          this.movingDirection = this.facingDirection;
          this.xSpeed = this.xMoveForce = 0;
        }
      }
    }
    checkBackground(blocks, blockObjects, down, screenLeftX) {
      if (this.underwater) this.state = PlayerState.Jumping;
      else if (this.state === PlayerState.Grounded || this.state === PlayerState.Climbing) this.state = PlayerState.Falling;
      if (this.y < 0 || this.y >= 256) return;
      this.collisionBits = HORIZONTAL_BUTTONS;
      if (this.y >= 207) return;
      if (this.checkHead(blocks, blockObjects)) return;
      const footRow = this.y >> 4;
      const leftColumn = this.x + 3 >> 4;
      const rightColumn = this.x + 12 >> 4;
      const left = blocks.getMetatile(leftColumn, footRow);
      const footColumn = left !== 0 ? leftColumn : rightColumn;
      const metatile = left || blocks.getMetatile(footColumn, footRow);
      if (isCoinMetatile(metatile) && blockObjects?.tryCollectCoin(footColumn, footRow)) return;
      if (metatile === AXE_METATILE && this.ySpeed >= 0) {
        this.axeContact = { column: rightColumn, row: footRow };
        this.xSpeed = 24;
        return;
      }
      if (blocksMovement(metatile) && this.ySpeed >= 0) {
        if (!this.jumpspring) {
          const isWallSeam = !this.glitches.wallJumps && footRow > 0 && blocksMovement(blocks.getMetatile(footColumn, footRow - 1));
          const canLandOnOtherFoot = isWallSeam && footColumn === leftColumn && rightColumn !== leftColumn && blocksMovement(blocks.getMetatile(rightColumn, footRow)) && !blocksMovement(blocks.getMetatile(rightColumn, footRow - 1));
          if ((this.y & 15) >= 5 || isWallSeam && !canLandOnOtherFoot) {
            this.impedeMovement(this.movingDirection);
            return;
          }
          if (isJumpspringMetatile(metatile)) {
            this.verticalForce = 112;
            this.jumpspring = { phase: 1, ticks: 3, launchSpeed: -7 };
          }
          this.y &= 240;
          this.ySpeed = this.yMoveForce = 0;
          this.stompChain = 0;
          this.verticalPipeContact = down && left === WARP_PIPE_TOP_LEFT && blocks.getMetatile(rightColumn, footRow) === WARP_PIPE_TOP_RIGHT;
        }
        this.state = PlayerState.Grounded;
      }
      if (this.y < 8) return;
      const upperSide = this.big && !this.isCrouching && this.y >= 32;
      if (upperSide && this.checkSide(blocks, 2, this.y + 8, Left_Dir, blockObjects, screenLeftX, true)) return;
      const sideY = this.y + 24;
      if (this.checkSide(blocks, 2, sideY, Left_Dir, blockObjects, screenLeftX)) return;
      if (upperSide && this.checkSide(blocks, 13, this.y + 8, Right_Dir, blockObjects, screenLeftX, true)) return;
      this.checkSide(blocks, 13, sideY, Right_Dir, blockObjects, screenLeftX);
    }
    checkSide(blocks, xOffset, y, direction, blockObjects, screenLeftX, upper = false) {
      const column = this.x + xOffset >> 4;
      const row = y - 32 >> 4;
      const metatile = blocks.getMetatile(column, row);
      if (upper && (metatile === SIDE_PIPE_TOP_METATILE || metatile === WATER_PIPE_TOP_METATILE || isClimbableMetatile(metatile))) return false;
      if (isClimbableMetatile(metatile)) {
        const offset = this.x & 15;
        if (offset >= 6 && offset < 10) {
          if (metatile === FLAGPOLE_BALL_METATILE || metatile === FLAGPOLE_SHAFT_METATILE) this.flagpoleContact = column;
          else this.grabClimbable(column, screenLeftX, metatile);
        }
      } else if (isCoinMetatile(metatile)) {
        blockObjects?.tryCollectCoin(column, row);
      } else if (this.state === PlayerState.Grounded && this.facingDirection === Right_Dir && (metatile === SIDE_PIPE_BOTTOM_METATILE || metatile === WATER_PIPE_BOTTOM_METATILE)) {
        this.sidePipeContact = true;
      } else if (blocksMovement(metatile) && !(this.jumpspring && isJumpspringMetatile(metatile))) {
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
    updatePose(directions, deferWalkAdvance = false) {
      this.poseDirections = directions;
      if (!this.isSpriteVisible || this.shrinkPose !== void 0) return;
      if (this.underwater && this.state === PlayerState.Jumping) return;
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
          this.walkAdvancePending = true;
          if (!deferWalkAdvance) this.finishWalkAnimation();
        }
        return;
      }
      this.walkFrame = 0;
    }
    startJump() {
      this.squareOneCue = this.underwater ? Sfx_EnemyStomp : this.big ? Sfx_BigJump : Sfx_SmallJump;
      let index = 0;
      for (const threshold of [9, 16, 25, 28]) {
        if (this.xSpeedAbsolute >= threshold) index++;
      }
      if (this.underwater) {
        index = this.whirlpoolActive ? 6 : 5;
      }
      this.swimTimer = 32;
      this.state = PlayerState.Jumping;
      this.jumpOriginY = this.y;
      this.yPositionFraction = 0;
      this.yMoveForce = InitMForceData[index];
      this.ySpeed = this.underwater && (this.y & 255) < 20 ? 0 : signedByte(PlayerYSpdData[index]);
      this.verticalForce = JumpMForceData[index];
      this.verticalForceDown = FallMForceData[index];
    }
    checkHead(blocks, blockObjects) {
      const tall = this.big && !this.isCrouching;
      if (this.y < (tall ? 32 : 16)) return false;
      const column = this.x + 8 >> 4;
      const row = this.y + (tall ? this.underwater ? 2 : 4 : 18) - 32 >> 4;
      const metatile = blocks.getMetatile(column, row);
      if (isCoinMetatile(metatile)) return blockObjects?.tryCollectCoin(column, row) ?? false;
      if (metatile === 0 || this.ySpeed >= 0 || (this.y & 15) < 4) return false;
      if (metatile === STRUCK_BLOCK_METATILE || metatile >= SolidMTileUpperExt[metatile >> 6]) {
        if (metatile !== VINE_METATILE) this.squareOneCue = Sfx_Bump;
        this.ySpeed = 1;
      } else if (this.underwater) {
        this.ySpeed = 1;
      } else {
        const hit = blockObjects?.tryHit(column, row, metatile, this.big, this.hasPowerUp);
        if (hit === "bumped") this.squareOneCue = Sfx_Bump;
        this.ySpeed = hit === "shattered" ? -2 : blockObjects !== void 0 && hit === void 0 ? 1 : 0;
      }
      return false;
    }
  };

  // src/spriteEvaluation.ts
  var VISIBLE_SCANLINES = 240;
  var scratchCounts = new Uint8Array(VISIBLE_SCANLINES);
  var SPRITE_ZERO_ENTRY = { oamOffset: 0, y: 24 };
  function evaluatePackedSpriteScanlines(offsets, ys, count, maxSpritesPerScanline, admitted, counts = scratchCounts) {
    admitted.fill(0);
    counts.fill(0);
    for (let i = 1; i < count; i++) {
      const keyOffset = offsets[i];
      const keyY = ys[i];
      let j = i - 1;
      while (j >= 0 && offsets[j] > keyOffset) {
        offsets[j + 1] = offsets[j];
        ys[j + 1] = ys[j];
        j--;
      }
      offsets[j + 1] = keyOffset;
      ys[j + 1] = keyY;
    }
    for (let i = 0; i < count; i++) {
      const slot = offsets[i] >> 2;
      const y = ys[i];
      const rowEnd = y + 8 < VISIBLE_SCANLINES ? 8 : VISIBLE_SCANLINES - y;
      for (let row = y < 0 ? -y : 0; row < rowEnd; row++) {
        const scanline = y + row;
        if (maxSpritesPerScanline > 0 && counts[scanline] >= maxSpritesPerScanline) continue;
        counts[scanline]++;
        admitted[slot] |= 1 << row;
      }
    }
    return admitted;
  }
  function appendPlayerSpriteEntries(append, y, visible) {
    if (!visible) return;
    for (let row = 0; row < 4; row++) {
      const origin = y + row * 8;
      if (origin < 0 || origin >= VISIBLE_SCANLINES) continue;
      const pair = 4 + row * 8;
      append(pair, origin);
      append(pair + 4, origin);
    }
  }
  function appendSpritePairEntries(append, oamOffset, firstY, secondY = firstY) {
    if (oamOffset === void 0) return;
    const first = firstY & 255;
    const second = secondY & 255;
    if (first < VISIBLE_SCANLINES) append(oamOffset, first);
    if (second < VISIBLE_SCANLINES) append(oamOffset + 4, second);
  }
  function appendNormalEnemyEntries(append, base, x, y, replacedPairs, offscreenY = y, wrapY = false) {
    if (offscreenY < -7) return;
    for (let row = 0; row < 3; row++) {
      const pair = base + row * 8;
      const rowY = y + row * 8;
      const origin = wrapY ? rowY & 255 : rowY;
      if (origin < 0 || origin >= VISIBLE_SCANLINES || offscreenY + row * 8 >= 248 || replacedPairs.includes(pair)) continue;
      if (x > 0 && x < 256) append(pair, origin);
      if (x >= -7 && x <= 247) append(pair + 4, origin);
    }
  }

  // src/spriteRenderer.ts
  var scratchRankedLayers = [];
  function paintSpriteLayers(layers) {
    const len = layers.length;
    if (len === 0) return;
    scratchRankedLayers.length = 0;
    for (let i = 0; i < len; i++) {
      const layer = layers[i];
      if (layer.oamOffset !== void 0) scratchRankedLayers.push(layer);
    }
    for (let i = 1; i < scratchRankedLayers.length; i++) {
      const cur = scratchRankedLayers[i];
      const curOff = cur.oamOffset;
      let j = i - 1;
      while (j >= 0 && scratchRankedLayers[j].oamOffset < curOff) {
        scratchRankedLayers[j + 1] = scratchRankedLayers[j];
        j--;
      }
      scratchRankedLayers[j + 1] = cur;
    }
    let index = 0;
    for (let i = 0; i < len; i++) {
      const layer = layers[i];
      (layer.oamOffset === void 0 ? layer : scratchRankedLayers[index++]).paint();
    }
    scratchRankedLayers.length = 0;
  }
  function queueSpriteRows(layers, base, laterPairWrites, paint, rowCount = 3) {
    for (let row = 0; row < rowCount; row++) {
      const oamOffset = base + row * 8;
      if (!laterPairWrites.includes(oamOffset)) layers.push({ oamOffset, paint: () => paint(1 << row) });
    }
  }
  var playerGraphicsTable = new Uint8Array(208);
  var enemyGraphicsTable = new Uint8Array(259);
  var scorePopupTable = new Uint8Array(22);
  var hammerTileTable = new Uint8Array(8);
  var smallKilledTiles = playerGraphicsTable.subarray(180, 184);
  var bigCrouchTiles = playerGraphicsTable.subarray(80, 88);
  var MarioPoses = {
    standing: playerGraphicsTable.subarray(188, 192),
    walk1: playerGraphicsTable.subarray(100, 104),
    walk2: playerGraphicsTable.subarray(108, 112),
    walk3: playerGraphicsTable.subarray(116, 120),
    skid: playerGraphicsTable.subarray(124, 128),
    jump: playerGraphicsTable.subarray(132, 136),
    climb1: playerGraphicsTable.subarray(164, 168),
    climb2: playerGraphicsTable.subarray(172, 176),
    climbOverflow: smallKilledTiles
  };
  var bigMarioPoses = {
    walk1: playerGraphicsTable.subarray(0, 8),
    walk2: playerGraphicsTable.subarray(8, 16),
    walk3: playerGraphicsTable.subarray(16, 24),
    skid: playerGraphicsTable.subarray(24, 32),
    jump: playerGraphicsTable.subarray(32, 40),
    standing: playerGraphicsTable.subarray(200, 208),
    climb1: playerGraphicsTable.subarray(64, 72),
    climb2: playerGraphicsTable.subarray(72, 80),
    climbOverflow: bigCrouchTiles,
    crouch: bigCrouchTiles
  };
  var intermediateMario = playerGraphicsTable.subarray(192, 200);
  var throwingMario = playerGraphicsTable.subarray(88, 96);
  var smallSwimPoses = [
    playerGraphicsTable.subarray(136, 144),
    playerGraphicsTable.subarray(144, 152),
    playerGraphicsTable.subarray(152, 160)
  ];
  var bigSwimPoses = [
    playerGraphicsTable.subarray(40, 48),
    playerGraphicsTable.subarray(48, 56),
    playerGraphicsTable.subarray(56, 64)
  ];
  var scorePopupTiles = Array.from({ length: 11 }, (_, i) => scorePopupTable.subarray(i * 2, i * 2 + 2));
  var flagpoleScoreTiles = [
    scorePopupTiles[8],
    scorePopupTiles[6],
    scorePopupTiles[4],
    scorePopupTiles[2],
    scorePopupTiles[0]
  ];
  var GoombaPose = enemyGraphicsTable.subarray(86, 90);
  var koopaTiles = {
    walk1: enemyGraphicsTable.subarray(12, 18),
    walk2: enemyGraphicsTable.subarray(18, 24),
    wing1: enemyGraphicsTable.subarray(24, 30),
    wing2: enemyGraphicsTable.subarray(30, 36),
    shell: enemyGraphicsTable.subarray(104, 108),
    wakingShell: enemyGraphicsTable.subarray(110, 114),
    upsideDownShell: enemyGraphicsTable.subarray(92, 96),
    wakingUpsideDownShell: enemyGraphicsTable.subarray(98, 102)
  };
  var buzzyShell = enemyGraphicsTable.subarray(116, 120);
  var buzzyUpsideDownShell = enemyGraphicsTable.subarray(128, 132);
  var buzzyTiles = {
    walk1: enemyGraphicsTable.subarray(2, 6),
    walk2: enemyGraphicsTable.subarray(8, 12),
    shell: buzzyShell,
    wakingShell: buzzyShell,
    upsideDownShell: buzzyUpsideDownShell,
    wakingUpsideDownShell: buzzyUpsideDownShell,
    wing1: koopaTiles.wing1,
    wing2: koopaTiles.wing2
  };
  var dummyEnemyTiles = {
    base: new Uint8Array(6),
    alternate: new Uint8Array(6)
  };
  var hammerFirstTiles = hammerTileTable.subarray(0, 4);
  var hammerSecondTiles = hammerTileTable.subarray(4, 8);
  function drawTile(ctx, tileIndex, screenX, screenY, palette, flipH, flipV = false, occluded, rows = 255) {
    if (rows === 0) return;
    const tileBlank = ensureDecodedTileBlankFlags();
    if (tileBlank[tileIndex] !== 0) return;
    const chrPixels = ensureDecodedChrPixels();
    const tileBase = tileIndex << 6;
    if ("framebuffer32" in ctx) {
      const fb32 = ctx.framebuffer32;
      if (screenX <= -8 || screenX >= 256 || screenY <= -8 || screenY >= 240) return;
      const c1 = NES_PALETTE_RGBA32[palette[1]];
      const c2 = NES_PALETTE_RGBA32[palette[2]];
      const c3 = NES_PALETTE_RGBA32[palette[3]];
      const pyStart = screenY < 0 ? -screenY : 0;
      const pyEnd = screenY + 8 <= 240 ? 8 : 240 - screenY;
      const pxStart = screenX < 0 ? -screenX : 0;
      const pxEnd = screenX + 8 <= 256 ? 8 : 256 - screenX;
      for (let py = pyStart; py < pyEnd; py++) {
        if ((rows & 1 << py) === 0) continue;
        const dstY = screenY + py;
        const rowDst = dstY << 8;
        const rowSrc = tileBase + ((flipV ? 7 - py : py) << 3);
        for (let px = pxStart; px < pxEnd; px++) {
          const colorIndex = chrPixels[rowSrc + (flipH ? 7 - px : px)];
          if (colorIndex === 0) continue;
          const dstX = screenX + px;
          if (occluded !== void 0 && occluded(dstX, dstY)) continue;
          fb32[rowDst | dstX] = colorIndex === 1 ? c1 : colorIndex === 2 ? c2 : c3;
        }
      }
      return;
    }
    for (let py = 0; py < 8; py++) {
      if ((rows & 1 << py) === 0) continue;
      const rowSrc = tileBase + ((flipV ? 7 - py : py) << 3);
      for (let px = 0; px < 8; px++) {
        const colorIndex = chrPixels[rowSrc + (flipH ? 7 - px : px)];
        if (colorIndex === 0) continue;
        if (occluded?.(screenX + px, screenY + py)) continue;
        ctx.fillStyle = paletteColorToString(palette[colorIndex]);
        ctx.fillRect(screenX + px, screenY + py, 1, 1);
      }
    }
  }
  function composeFlagpoleTiles({ x, y, score, oamOffset }) {
    if (x <= 0 || x >= 240) return [];
    const scoreX = x + 20;
    const tiles = [
      { tile: 126, x, y },
      { tile: 127, x: x + 8, y },
      // The score X addition leaves carry set for the third Y addition.
      { tile: 126, x: x + 8, y: y + 8 + Number(scoreX > 255) }
    ];
    if (score) {
      const [left, right] = flagpoleScoreTiles[score.index];
      tiles.push({ tile: left, x: scoreX, y: score.y }, { tile: right, x: scoreX + 8, y: score.y });
    }
    return tiles.map(({ tile, x: x2, y: y2 }, index) => ({ tile, x: x2 & 255, y: y2 & 255, oamOffset: oamOffset + 4 * index }));
  }
  function renderFlagpoleTile(ctx, { tile, x, y }, palettes, rows) {
    drawAdmittedTile(ctx, tile, x, y, palettes.sprite[1], rows);
  }
  function composeCastleFlagTiles({ x, y, oamOffset }) {
    return Array.from({ length: 4 }, (_, index) => ({
      tile: 84 + index,
      x: x + (index & 1) * 8 & 255,
      y: y + (index >> 1) * 8 & 255,
      oamOffset: oamOffset + 4 * index
    }));
  }
  function renderCastleFlagTile(ctx, { tile, x, y }, palettes, occluded, rows) {
    drawAdmittedTile(ctx, tile, x, y, palettes.sprite[2], rows, false, false, occluded);
  }
  function renderBrickChunk(ctx, x, y, palettes, flipH, flipV, endOfLevel, rows) {
    drawTile(ctx, endOfLevel ? 117 : 132, x, y, palettes.sprite[endOfLevel ? 2 : 3], flipH, flipV, void 0, rows);
  }
  function renderFireball(ctx, sprite, scrollX, palettes, rows) {
    const { y } = sprite;
    const x = sprite.x - scrollX;
    if (sprite.kind === "fireball") {
      renderFireballTile(ctx, x & 255, y & 255, palettes, sprite.alternate, sprite.flip, rows);
    } else {
      renderExplosion(ctx, x, y, sprite.frame, palettes);
    }
  }
  function renderFireballTile(ctx, x, y, palettes, alternate, flip, rows) {
    drawTile(ctx, alternate ? 101 : 100, x, y, palettes.sprite[2], flip, flip, void 0, rows);
  }
  function renderAirBubble(ctx, x, y, palettes, rows) {
    drawTile(ctx, 116, x, y, palettes.sprite[2], false, false, void 0, rows);
  }
  var bowserTiles = {
    front: enemyGraphicsTable.subarray(210, 216),
    rear: enemyGraphicsTable.subarray(216, 222),
    frontOpen: enemyGraphicsTable.subarray(222, 228),
    rearAlternate: enemyGraphicsTable.subarray(228, 234)
  };
  function bowserHalfOffscreenY(y, pose, flipV = false) {
    return flipV && (pose === "rear" || pose === "rearAlternate") ? y + 16 : y;
  }
  function renderBowserHalf(ctx, x, y, palettes, pose, flipH, flipV = false, oamRows = 7, occluded) {
    const tiles = bowserTiles[pose];
    const offscreenY = bowserHalfOffscreenY(y, pose, flipV);
    if (offscreenY < -7) return;
    for (let row = 0; row < 3; row++) {
      if ((oamRows & 1 << row) === 0) continue;
      const tileY = y + row * 8 & 255;
      if (tileY >= 240 || offscreenY + row * 8 >= 248) continue;
      for (let col = 0; col < 2; col++) {
        const tile = tiles[(flipV ? 2 - row : row) * 2 + (flipH ? 1 - col : col)];
        const tileX = x + col * 8;
        if (tile !== 252 && enemyColumnVisible(tileX)) {
          drawTile(ctx, tile, tileX, tileY, palettes.sprite[1], flipH, flipV, occluded);
        }
      }
    }
  }
  var hammerBroDefeatedTiles = new Uint8Array(6);
  var hammerBroTiles = {
    walk1: enemyGraphicsTable.subarray(168, 174),
    walk2: enemyGraphicsTable.subarray(174, 180),
    throw1: enemyGraphicsTable.subarray(180, 186),
    throw2: enemyGraphicsTable.subarray(186, 192),
    defeated: hammerBroDefeatedTiles
  };
  function renderHammerBro(ctx, x, y, palettes, pose, flipH, oamRows = 7, occluded) {
    const tiles = hammerBroTiles[pose];
    for (let i = 0; i < tiles.length; i++) {
      const row = i >> 1;
      if ((oamRows & 1 << row) === 0) continue;
      const tileX = x + (i & 1) * 8;
      const tileY = y + row * 8;
      if (enemyColumnVisible(tileX) && tileY < 240) {
        drawTile(ctx, tiles[i ^ Number(flipH)], tileX, tileY, palettes.sprite[1], flipH, pose === "defeated", occluded);
      }
    }
  }
  var bulletBillTiles = enemyGraphicsTable.subarray(236, 240);
  var cheepCheepTiles = [
    enemyGraphicsTable.subarray(74, 78),
    enemyGraphicsTable.subarray(80, 84)
  ];
  var blooberCompactTiles = new Uint8Array(2);
  var blooberExtendedTiles = new Uint8Array(3);
  function enemyColumnVisible(origin) {
    return origin > 0 && origin < 256;
  }
  function renderBloober(ctx, x, y, palettes, extended, flipV = false, oamRows = 7, occluded) {
    const tiles = extended ? blooberExtendedTiles : blooberCompactTiles;
    for (let row = 0; row < tiles.length; row++) {
      const oamRow = row + (extended ? 0 : 1);
      if ((oamRows & 1 << oamRow) === 0) continue;
      const tile = tiles[flipV ? tiles.length - 1 - row : row];
      const tileY = y + oamRow * 8;
      if (tileY < 0 || tileY >= 240) continue;
      if (enemyColumnVisible(x)) drawTile(ctx, tile, x, tileY, palettes.sprite[3], false, flipV, occluded);
      if (enemyColumnVisible(x + 8)) drawTile(ctx, tile, x + 8, tileY, palettes.sprite[3], true, flipV, occluded);
    }
  }
  function renderCheepCheep(ctx, x, y, palettes, frame, flipH, flipV = false, grey = false, oamRows = 7, occluded) {
    renderTwoEnemyRows(ctx, x, y, palettes.sprite[grey ? 1 : 2], cheepCheepTiles[frame], flipH, flipV, occluded, oamRows >> 1);
  }
  function renderBulletBill(ctx, x, y, palettes, flipH, occluded, oamRows = 7) {
    renderTwoEnemyRows(ctx, x, y + 8 & 255, palettes.sprite[3], bulletBillTiles, flipH, false, occluded, oamRows >> 1);
  }
  function renderTwoEnemyRows(ctx, x, y, palette, tiles, flipH, flipV, occluded, rows = 3) {
    for (let i = 0; i < tiles.length; i++) {
      if ((rows & 1 << (i >> 1)) === 0) continue;
      const tileX = x + (i & 1) * 8;
      const tileY = y + (i >> 1) * 8 & 255;
      if (enemyColumnVisible(tileX) && tileY < 240) {
        const tile = tiles[i ^ Number(flipH) ^ (flipV ? 2 : 0)];
        drawTile(ctx, tile, tileX, tileY, palette, flipH, flipV, occluded);
      }
    }
  }
  var bowserDisguiseGoombaTiles = new Uint8Array(4);
  var bowserDisguiseSpinyTiles = new Uint8Array(4);
  var bowserDisguiseLakituTiles = new Uint8Array(6);
  var bowserDisguiseBlooberTiles = new Uint8Array(4);
  var bowserDisguisePoses = {
    [Goomba]: { tiles: bowserDisguiseGoombaTiles, bankOffset: 2, palette: 3, flipV: true },
    [GreenKoopa]: { tiles: koopaTiles.upsideDownShell, bankOffset: 0, palette: 1, mirrorRows: 3 },
    [BuzzyBeetle]: { tiles: buzzyUpsideDownShell, bankOffset: 1, palette: 3, mirrorRows: 3 },
    [Spiny]: { tiles: bowserDisguiseSpinyTiles, bankOffset: 0, palette: 2, flipV: true },
    [Lakitu]: { tiles: bowserDisguiseLakituTiles, bankOffset: 0, palette: 1, flipV: true, mirrorRows: 1 },
    [Bloober]: { tiles: bowserDisguiseBlooberTiles, bankOffset: 3, palette: 3, flipV: true, mirrorRows: 3 },
    [HammerBro]: { tiles: hammerBroTiles.defeated, bankOffset: 0, palette: 1, flipV: true }
  };
  function bowserDisguiseBankY(y, identity) {
    return y + bowserDisguisePoses[identity].bankOffset;
  }
  function renderBowserDisguise(ctx, x, y, palettes, identity, flipH, oamRows = 7, occluded) {
    if (y < -7) return;
    const { tiles, palette, flipV, mirrorRows = 0 } = bowserDisguisePoses[identity];
    const bankY = bowserDisguiseBankY(y, identity);
    const firstRow = 3 - tiles.length / 2;
    for (let i = 0; i < tiles.length; i++) {
      const row = i >> 1;
      if ((oamRows & 1 << firstRow + row) === 0) continue;
      const col = i & 1;
      const tileX = x + col * 8;
      const tileY = bankY + (firstRow + row) * 8;
      if (!enemyColumnVisible(tileX) || tileY < 0 || tileY >= 240) continue;
      const rowFlip = (mirrorRows & 1 << row) !== 0 ? col === 1 : flipH;
      drawTile(ctx, tiles[i ^ Number(flipH)], tileX, tileY, palettes.sprite[palette], rowFlip, flipV, occluded);
    }
  }
  var raisedLakituTiles = enemyGraphicsTable.subarray(144, 150);
  var duckedLakituTiles = enemyGraphicsTable.subarray(150, 156);
  function renderLakitu(ctx, x, y, palettes, ducked, flipH, flipV = false, oamRows = 7, occluded) {
    const tiles = ducked ? duckedLakituTiles : raisedLakituTiles;
    for (let i = ducked ? 2 : 0; i < tiles.length; i++) {
      const col = i & 1;
      const tileX = x + col * 8;
      if (!enemyColumnVisible(tileX)) continue;
      const row = i >> 1;
      if ((oamRows & 1 << row) === 0) continue;
      const mirror = row === (flipV ? 0 : 2) || ducked ? col === 1 : flipH;
      const tile = tiles[(flipV ? 2 - row : row) * 2 + (col ^ Number(flipH))];
      drawTile(ctx, tile, tileX, y + row * 8, palettes.sprite[1], mirror, flipV, occluded);
    }
  }
  var spinyEggTiles = [new Uint8Array(4), new Uint8Array(4)];
  var spinyWalkTiles = [
    enemyGraphicsTable.subarray(38, 42),
    enemyGraphicsTable.subarray(44, 48)
  ];
  function renderSpiny(ctx, x, y, palettes, egg, alternate, flipH, flipV = false, oamRows = 7, occluded) {
    const tiles = (egg ? spinyEggTiles : spinyWalkTiles)[Number(alternate)];
    for (let i = 0; i < tiles.length; i++) {
      const row = i >> 1;
      if ((oamRows & 2 << row) === 0) continue;
      const col = i & 1;
      const tileX = x + col * 8;
      const tileY = y + row * 8;
      if (!enemyColumnVisible(tileX) || tileY < 0 || tileY >= 240) continue;
      const mirror = col === 1;
      const tile = tiles[i ^ Number(!egg && flipH) ^ (flipV ? 2 : 0)];
      drawTile(
        ctx,
        tile,
        tileX,
        tileY,
        palettes.sprite[2],
        egg ? mirror : flipH,
        flipV || egg && mirror,
        occluded
      );
    }
  }
  function renderPodoboo(ctx, x, y, palettes, flipV = false, oamRows = 7, occluded) {
    for (let row = 0; row < 2; row++) {
      const tileY = y + row * 8;
      if ((oamRows & 2 << row) === 0 || tileY >= 240) continue;
      const tile = row === 0 !== flipV ? 208 : 215;
      if (enemyColumnVisible(x)) drawTile(ctx, tile, x, tileY, palettes.sprite[2], false, flipV, occluded);
      if (enemyColumnVisible(x + 8)) drawTile(ctx, tile, x + 8, tileY, palettes.sprite[2], true, flipV, occluded);
    }
  }
  function hammerTileYs(y, pose) {
    return (pose & 1) !== 0 ? [y + 4, y + 4] : [y, y + 8];
  }
  function renderHammer(ctx, x, y, palettes, pose, tiles = 3, scanlines) {
    const horizontal = (pose & 1) !== 0;
    const flip = (pose & 2) !== 0;
    const [firstY, secondY] = hammerTileYs(y, pose);
    const first = hammerFirstTiles[pose];
    const second = hammerSecondTiles[pose];
    if ((tiles & 1) !== 0) drawAdmittedTile(ctx, first, x + (horizontal ? 0 : 4), firstY, palettes.sprite[3], scanlines?.[0], flip, flip);
    if ((tiles & 2) !== 0) drawAdmittedTile(ctx, second, x + (horizontal ? 8 : 4), secondY, palettes.sprite[3], scanlines?.[1], flip, flip);
  }
  function bowserFlameTileX(x, segment) {
    const tileX = x + segment * 8;
    return tileX > 0 && tileX <= 255 ? tileX : void 0;
  }
  function renderBowserFlameTile(ctx, x, y, palettes, segment, flipV = false, rows) {
    const tileX = bowserFlameTileX(x, segment);
    if (tileX !== void 0) drawAdmittedTile(ctx, 81 + segment, tileX, y, palettes.sprite[2], rows, false, flipV);
  }
  var castleRescueTiles = {
    retainer: enemyGraphicsTable.subarray(162, 168),
    princess: enemyGraphicsTable.subarray(156, 162)
  };
  function renderCastleRescue(ctx, x, y, palettes, pose, oamRows = 7, occluded) {
    const tiles = castleRescueTiles[pose];
    for (let i = 0; i < tiles.length; i++) {
      const row = i >> 1;
      if ((oamRows & 1 << row) === 0) continue;
      const right = (i & 1) !== 0;
      const tileX = x + (right ? 8 : 0);
      if (!enemyColumnVisible(tileX)) continue;
      drawTile(ctx, tiles[i], tileX, y + row * 8, palettes.sprite[2], right && (pose === "retainer" || i === 5), false, occluded);
    }
  }
  var jumpspringTiles = [new Uint8Array(3), new Uint8Array(2), new Uint8Array(1)];
  function composeVineTiles(x, y, height, linked, tip, tail, startY = y + height) {
    const first = linked && tip !== void 0 && tip === tail ? 6 : 0;
    return Array.from({ length: (linked ? 12 : 6) - first }, (_, offset) => {
      const index = first + offset;
      const base = index < 6 ? tip : tail;
      return {
        x: x + ((index & 1) !== 0 ? 6 : 0) & 255,
        y: y + index * 8 & 255,
        index,
        oamOffset: base === void 0 ? void 0 : base + 4 * (index % 6)
      };
    }).filter((tile) => (startY - tile.y & 255) < 100);
  }
  function renderVineTile(ctx, x, y, index, palettes, occluded, rows) {
    drawAdmittedTile(ctx, index === 0 ? 224 : 225, x, y, palettes.sprite[1], rows, (index & 1) !== 0, false, occluded);
  }
  function renderJumpspring(ctx, x, y, palettes, frame, oamRows = 7, occluded) {
    const rows = jumpspringTiles[frame];
    for (let row = 0; row < rows.length; row++) {
      if ((oamRows & 1 << row) === 0) continue;
      const tileY = y + row * 8;
      if (enemyColumnVisible(x)) drawTile(ctx, rows[row], x, tileY, palettes.sprite[2], false, row !== 0, occluded);
      if (enemyColumnVisible(x + 8)) drawTile(ctx, rows[row], x + 8, tileY, palettes.sprite[2], true, row !== 0, occluded);
    }
  }
  function renderDummyEnemy(ctx, x, y, palettes, pose, swapColumns, swapLowerRows, oamRows, occluded) {
    const tiles = dummyEnemyTiles[pose];
    for (let row = 0; row < 3; row++) {
      if ((oamRows & 1 << row) === 0) continue;
      const sourceRow = row !== 0 && swapLowerRows ? 3 - row : row;
      for (let column = 0; column < 2; column++) {
        const tileX = x + column * 8;
        if (enemyColumnVisible(tileX)) {
          drawTile(
            ctx,
            tiles[2 * sourceRow + (column ^ Number(swapColumns))],
            tileX,
            y + row * 8,
            palettes.sprite[3],
            true,
            true,
            occluded
          );
        }
      }
    }
  }
  function explosionTileY(y, index) {
    return y + ((index & 1) !== 0 ? 4 : -4) & 255;
  }
  function renderExplosionTile(ctx, x, y, frame, palettes, index, rows) {
    const right = (index & 2) !== 0;
    const tile = frame === 3 ? 188 : frame === 4 ? 236 : 104 - frame;
    drawAdmittedTile(
      ctx,
      tile,
      x + (right ? 4 : -4),
      explosionTileY(y, index),
      palettes.sprite[2],
      rows,
      right,
      (index & 1) !== 0
    );
  }
  function renderExplosion(ctx, x, y, frame, palettes) {
    for (let index = 0; index < 4; index++) renderExplosionTile(ctx, x, y, frame, palettes, index);
  }
  function renderMarioSprite(ctx, x, y, palettes, pose, flipH = false, paletteIndex = 0, flipV = false, occluded, rows = 3) {
    const palette = palettes.sprite[paletteIndex];
    const tl = flipV ? pose[2] : pose[0];
    const tr = flipV ? pose[3] : pose[1];
    const bl = flipV ? pose[0] : pose[2];
    const br = flipV ? pose[1] : pose[3];
    const topLeftTile = flipH ? tr : tl;
    const topRightTile = flipH ? tl : tr;
    const botLeftTile = flipH ? br : bl;
    const botRightTile = flipH ? bl : br;
    if ((rows & 1) !== 0) {
      drawTile(ctx, topLeftTile, x, y, palette, flipH, flipV, occluded);
      drawTile(ctx, topRightTile, x + 8, y, palette, flipH, flipV, occluded);
    }
    if ((rows & 2) !== 0) {
      drawTile(ctx, botLeftTile, x, y + 8, palette, flipH, flipV, occluded);
      drawTile(ctx, botRightTile, x + 8, y + 8, palette, flipH, flipV, occluded);
    }
  }
  function renderSmallMario(ctx, x, y, palettes, pose, flipH = false, paletteIndex = 0, occluded, throwingRows = 0) {
    if (throwingRows !== 0) {
      renderPlayerRows(
        ctx,
        x,
        y - SMALL_PLAYER_SPRITE_Y_OFFSET,
        palettes.sprite[paletteIndex],
        [252, 252, 252, 252, ...MarioPoses[pose]],
        flipH,
        throwingRows,
        pose === "standing" ? 1 : 0,
        occluded
      );
      return;
    }
    renderPlayerRows(ctx, x, y, palettes.sprite[paletteIndex], MarioPoses[pose], flipH, 0, pose === "standing" ? 1 : 0, occluded);
  }
  function renderBigMario(ctx, x, y, palettes, pose, flipH, paletteIndex = 0, throwingRows = 0, occluded) {
    const tiles = pose === "intermediate" ? intermediateMario : bigMarioPoses[pose];
    const mirrorBottomRows = pose === "standing" ? 2 : pose === "intermediate" || tiles === bigCrouchTiles ? 1 : 0;
    renderPlayerRows(ctx, x, y, palettes.sprite[paletteIndex], tiles, flipH, throwingRows, mirrorBottomRows, occluded);
  }
  function renderSwimmingMario(ctx, x, y, palettes, big, frame, kickColumn, flipH, paletteIndex, throwingRows, occluded) {
    const tiles = (big ? bigSwimPoses : smallSwimPoses)[frame];
    renderPlayerRows(
      ctx,
      x,
      y,
      palettes.sprite[paletteIndex],
      tiles,
      flipH,
      throwingRows,
      0,
      occluded,
      kickColumn ?? -1,
      big ? 49 : 70
    );
  }
  function renderPlayerRows(ctx, x, y, palette, tiles, flipH, throwingRows, mirrorBottomRows, occluded, kickColumn = -1, kickTile = 0) {
    const lastRow = tiles.length / 2 - 1;
    for (let row = 0; row <= lastRow; row++) {
      const throwing = row < throwingRows;
      const rowTiles = throwing ? throwingMario : tiles;
      for (let col = 0; col < 2; col++) {
        const sourceColumn = flipH ? 1 - col : col;
        const baseTile = rowTiles[row * 2 + sourceColumn];
        const tile = row === lastRow && kickColumn === col && baseTile !== 72 ? kickTile : baseTile;
        const flip = !throwing && row > lastRow - mirrorBottomRows ? col === 1 : flipH;
        if (tile !== 252) drawPlayerTile(ctx, tile, x + col * 8, y + row * 8, palette, flip, occluded);
      }
    }
  }
  function renderEnemySprite(ctx, x, y, palettes, pose, paletteIndex, flipH = false, flipV = false, oamRows = 7, occluded) {
    renderMarioSprite(ctx, x, y, palettes, pose, flipH, paletteIndex, flipV, occluded, oamRows >> 1);
  }
  function renderFlattenedGoomba(ctx, x, y, palettes, oamRows = 7, occluded) {
    if ((oamRows & 4) === 0) return;
    drawTile(ctx, 239, x, y, palettes.sprite[3], false, true, occluded);
    drawTile(ctx, 239, x + 8, y, palettes.sprite[3], true, true, occluded);
  }
  function composePlatformTiles(x, y, count, base) {
    return Array.from({ length: count }, (_, index) => ({
      x: x + 8 * index,
      y,
      oamOffset: base === void 0 ? void 0 : base + 4 * index
    })).filter((tile) => tile.x > 0 && tile.x < 256);
  }
  function renderPlatformTile(ctx, x, y, palettes, cloud, rows) {
    drawTile(ctx, cloud ? 117 : 91, x, y, palettes.sprite[2], false, false, void 0, rows);
  }
  var piranhaTiles = [new Uint8Array(3), new Uint8Array(3)];
  function renderPiranhaPlant(ctx, x, y, palettes, frame, occluded, flipV = false, oamRows = 7) {
    const tiles = piranhaTiles[frame];
    for (let row = 0; row < tiles.length; row++) {
      if ((oamRows & 1 << row) === 0) continue;
      const tile = tiles[flipV && row > 0 ? 3 - row : row];
      if (enemyColumnVisible(x)) drawTile(ctx, tile, x, y + row * 8, palettes.sprite[1], false, flipV, occluded);
      if (enemyColumnVisible(x + 8)) drawTile(ctx, tile, x + 8, y + row * 8, palettes.sprite[1], true, flipV, occluded);
    }
  }
  function renderKoopa(ctx, x, y, palettes, pose, flipH, red = false, buzzy = false, oamRows = 7, occluded) {
    const tiles = buzzy ? buzzyTiles[pose] : koopaTiles[pose];
    const winged = pose === "wing1" || pose === "wing2";
    if (winged && y < -7) return;
    const uprightShell = pose === "shell" || pose === "wakingShell";
    const shell = uprightShell || pose === "upsideDownShell" || pose === "wakingUpsideDownShell";
    const rowCount = tiles.length / 2;
    for (let row = 0; row < rowCount; row++) {
      if ((oamRows & 1 << 3 - rowCount + row) === 0) continue;
      const tileY = y + row * 8;
      if (winged && (tileY < 0 || tileY >= 240)) continue;
      for (let col = 0; col < 2; col++) {
        const tile = tiles[row * 2 + (flipH ? 1 - col : col)];
        if (tile !== 252) {
          const tileX = x + col * 8;
          if (winged && !enemyColumnVisible(tileX)) continue;
          if (buzzy && (tileX < 0 || tileX > 255)) continue;
          drawTile(ctx, tile, tileX, tileY, palettes.sprite[buzzy ? 3 : red ? 2 : 1], shell ? col === 1 : flipH, uprightShell, occluded);
        }
      }
    }
  }
  function drawPlayerTile(ctx, tile, x, y, palette, flipH, occluded) {
    if (y >= 0 && y < 248) drawTile(ctx, tile, x & 255, y, palette, flipH, false, occluded);
  }
  function renderMarioKilled(ctx, x, y, palettes, paletteIndex = 0, occluded) {
    const [tl, tr, bl, br] = smallKilledTiles;
    const palette = palettes.sprite[paletteIndex];
    drawPlayerTile(ctx, tl, x, y, palette, false, occluded);
    drawPlayerTile(ctx, tr, x + 8, y, palette, true, occluded);
    drawPlayerTile(ctx, bl, x, y + 8, palette, false, occluded);
    drawPlayerTile(ctx, br, x + 8, y + 8, palette, true, occluded);
  }
  function composeSpriteQuad(x, y, base) {
    return [0, 1, 2, 3].map((index) => ({
      index,
      x: x + (index & 1) * 8,
      y: y + (index >> 1) * 8 & 255,
      oamOffset: base === void 0 ? void 0 : base + 4 * index
    })).filter((tile) => enemyColumnVisible(tile.x));
  }
  var jumpingCoinPairTiles = Uint8Array.of(247, 251);
  var mushroomTiles = Uint8Array.of(118, 119, 120, 121);
  var fireFlowerTiles = Uint8Array.of(214, 214, 217, 217);
  var powerUpStarTiles = Uint8Array.of(141, 141, 228, 228);
  function renderBlockBounce(ctx, x, y, palettes, used, ground, scanlines) {
    const palette = palettes.sprite[used && !ground ? 1 : 3];
    for (let index = 0; index < 4; index++) {
      const tx = x + (index & 1) * 8;
      if (!enemyColumnVisible(tx)) continue;
      const ty = y + (index >> 1) * 8 & 255;
      const bottom = index >= 2;
      drawAdmittedTile(
        ctx,
        used ? 135 : ground && !bottom ? 133 : 134,
        tx,
        ty,
        palette,
        scanlines?.[index],
        used && (index & 1) !== 0,
        used && bottom
      );
    }
  }
  function renderJumpingCoin(ctx, x, y, palettes, spinFrame, scanlines) {
    const palette = palettes.sprite[2];
    if (spinFrame === void 0) {
      drawScorePair(ctx, jumpingCoinPairTiles, x, y, palette, scanlines);
    } else {
      const tile = 96 + spinFrame;
      drawAdmittedTile(ctx, tile, x, y, palette, scanlines?.[0]);
      drawAdmittedTile(ctx, tile, x, y + 8, palette, scanlines?.[1], false, true);
    }
  }
  function composePowerUpTiles(x, y, base) {
    return y <= 0 || y >= 240 ? [] : composeSpriteQuad(x, y, base).filter((tile) => tile.y < 240);
  }
  function powerUpOverwritesOam(x, y, base, address) {
    const offset = address - base;
    if (offset < 0 || offset >= 24) return false;
    return offset < 16 || y <= 0 || y >= 240 || !enemyColumnVisible(x + ((offset & 4) !== 0 ? 8 : 0));
  }
  function drawPowerUp(ctx, x, y, tiles, topPalette, bottomPalette, flipRight, occluded, oamRows = 3, scanlines) {
    if (y <= 0 || y >= 240) return;
    for (let index = 0; index < 4; index++) {
      const row = index >> 1;
      if ((oamRows & 1 << row) === 0) continue;
      const tx = x + (index & 1) * 8;
      const ty = y + row * 8 & 255;
      if (!enemyColumnVisible(tx) || ty >= 240) continue;
      drawTile(
        ctx,
        tiles[index],
        tx,
        ty,
        row === 0 ? topPalette : bottomPalette,
        flipRight && (index & 1) !== 0,
        false,
        occluded,
        scanlines?.[index]
      );
    }
  }
  function renderMushroom(ctx, x, y, palettes, extraLife, occluded, oamRows, scanlines) {
    const palette = palettes.sprite[extraLife ? 1 : 2];
    drawPowerUp(ctx, x, y, mushroomTiles, palette, palette, false, occluded, oamRows, scanlines);
  }
  function renderFireFlower(ctx, x, y, palettes, petalPalette, occluded, oamRows, scanlines) {
    drawPowerUp(ctx, x, y, fireFlowerTiles, palettes.sprite[petalPalette], palettes.sprite[1], true, occluded, oamRows, scanlines);
  }
  function renderPowerUpStar(ctx, x, y, palettes, paletteIndex, occluded, oamRows, scanlines) {
    const palette = palettes.sprite[paletteIndex];
    drawPowerUp(ctx, x, y, powerUpStarTiles, palette, palette, true, occluded, oamRows, scanlines);
  }
  function drawAdmittedTile(ctx, tile, x, y, palette, rows = 255, flipH = false, flipV = false, occluded) {
    const origin = y & 255;
    if (origin >= 240) return;
    drawTile(ctx, tile, x & 255, origin, palette, flipH, flipV, occluded, rows);
  }
  function drawScorePair(ctx, tiles, x, y, palette, scanlines) {
    drawAdmittedTile(ctx, tiles[0], x, y, palette, scanlines?.[0]);
    drawAdmittedTile(ctx, tiles[1], x + 8, y, palette, scanlines?.[1]);
  }
  function renderScorePopup(ctx, popup, palettes, scanlines) {
    drawScorePair(ctx, scorePopupTiles[popup.scoreCode - 1], popup.x, popup.y, palettes.sprite[2], scanlines);
  }
  function loadSpriteRendererData(prgRom) {
    scorePopupTable.set(prgRom.subarray(1185, 1207));
    hammerTileTable.set(prgRom.subarray(25808, 25816));
    enemyGraphicsTable.set(prgRom.subarray(26430, 26689));
    playerGraphicsTable.set(prgRom.subarray(28183, 28391));
    for (let frame = 0; frame < 2; frame++) {
      const base = 50 + frame * 6;
      spinyEggTiles[frame].set([
        enemyGraphicsTable[base + 1],
        enemyGraphicsTable[base],
        enemyGraphicsTable[base + 3],
        enemyGraphicsTable[base + 2]
      ]);
    }
    blooberCompactTiles.set([enemyGraphicsTable[62], enemyGraphicsTable[64]]);
    blooberExtendedTiles.set([enemyGraphicsTable[66], enemyGraphicsTable[68], enemyGraphicsTable[70]]);
    piranhaTiles[0].set([enemyGraphicsTable[192], enemyGraphicsTable[194], enemyGraphicsTable[196]]);
    piranhaTiles[1].set([enemyGraphicsTable[198], enemyGraphicsTable[200], enemyGraphicsTable[202]]);
    jumpspringTiles[0].set([enemyGraphicsTable[240], enemyGraphicsTable[242], enemyGraphicsTable[244]]);
    jumpspringTiles[1].set([enemyGraphicsTable[246], enemyGraphicsTable[248]]);
    jumpspringTiles[2].set([enemyGraphicsTable[252]]);
    const hb = hammerBroTiles.walk1;
    hammerBroDefeatedTiles.set([hb[4], hb[5], hb[2], hb[3], hb[0], hb[1]]);
    dummyEnemyTiles.base.set([
      enemyGraphicsTable[255],
      enemyGraphicsTable[258],
      enemyGraphicsTable[0],
      buzzyTiles.walk1[0],
      buzzyTiles.walk1[1],
      buzzyTiles.walk1[2]
    ]);
    dummyEnemyTiles.alternate.set([
      buzzyTiles.walk1[3],
      enemyGraphicsTable[6],
      enemyGraphicsTable[7],
      buzzyTiles.walk2[0],
      buzzyTiles.walk2[1],
      buzzyTiles.walk2[2]
    ]);
    bowserDisguiseGoombaTiles.set([GoombaPose[2], GoombaPose[3], GoombaPose[0], GoombaPose[1]]);
    const sp = spinyWalkTiles[0];
    bowserDisguiseSpinyTiles.set([sp[2], sp[3], sp[0], sp[1]]);
    bowserDisguiseLakituTiles.set([
      raisedLakituTiles[4],
      raisedLakituTiles[5],
      raisedLakituTiles[2],
      raisedLakituTiles[3],
      raisedLakituTiles[0],
      raisedLakituTiles[1]
    ]);
    bowserDisguiseBlooberTiles.set([
      blooberCompactTiles[1],
      blooberCompactTiles[1],
      blooberCompactTiles[0],
      blooberCompactTiles[0]
    ]);
  }

  // src/statusBarRenderer.ts
  var COIN_ICON_TILE = 46;
  var COIN_X_TILE = 41;
  var STATUS_BAR_PALETTE = 2;
  function offsetToTileXY(offset, colOffset) {
    return { tileX: (offset & 31) + colOffset, tileY: offset >> 5 };
  }
  function writeText(nametable, offset, text, colOffset) {
    const { tileX, tileY } = offsetToTileXY(offset, colOffset);
    for (let i = 0; i < text.length; i++) {
      nametable.setTile(tileX + i, tileY, BG_TILE_BANK_OFFSET + gameTextTile(text[i]));
    }
  }
  function writeTile(nametable, offset, tile, colOffset) {
    const { tileX, tileY } = offsetToTileXY(offset, colOffset);
    nametable.setTile(tileX, tileY, BG_TILE_BANK_OFFSET + tile);
  }
  function writeDigits(nametable, offset, value, digitCount, colOffset, suppressLeadingZero = false) {
    const digits = value.toString().padStart(digitCount, "0").slice(-digitCount);
    writeText(nametable, offset, suppressLeadingZero ? digits.replace(/^0/, " ") : digits, colOffset);
  }
  function renderStatusBar(nametable, values, colOffset = 0) {
    for (let tileY = 0; tileY < 4; tileY++) {
      for (let tileX = 0; tileX < 32; tileX++) {
        nametable.setPalette(tileX + colOffset, tileY, STATUS_BAR_PALETTE);
      }
    }
    writeText(nametable, 67, values.playerName ?? "MARIO", colOffset);
    writeText(nametable, 82, "WORLD  TIME", colOffset);
    writeDigits(nametable, 98, Math.floor(values.score / 10), 6, colOffset, true);
    writeTile(nametable, 104, 0, colOffset);
    writeTile(nametable, 107, COIN_ICON_TILE, colOffset);
    writeTile(nametable, 108, COIN_X_TILE, colOffset);
    writeDigits(nametable, 109, values.coins, 2, colOffset);
    {
      const { tileX, tileY } = offsetToTileXY(107, colOffset);
      nametable.setPalette(tileX, tileY, 3);
    }
    writeTile(nametable, 115, values.worldNumber + 1, colOffset);
    writeTile(nametable, 116, DASH_TILE, colOffset);
    writeDigits(nametable, 117, values.levelNumber + 1, 1, colOffset);
    if (values.time === void 0) {
      writeText(nametable, 122, "   ", colOffset);
    } else {
      writeDigits(nametable, 122, values.time, 3, colOffset);
    }
  }
  function renderLifeScreen(nametable, lives, timeUp = false, levelNumber = 0, worldNumber = 0, twoPlayerName) {
    nametable.tiles.fill(BG_TILE_BANK_OFFSET + SPACE_TILE);
    nametable.attribute.fill(170);
    if (timeUp) {
      if (twoPlayerName) writeText(nametable, 461, twoPlayerName, 0);
      writeText(nametable, 524, "TIME UP", 0);
    } else if (lives === 0) {
      if (twoPlayerName) writeText(nametable, 461, twoPlayerName, 0);
      writeText(nametable, 523, "GAME OVER", 0);
      writeText(nametable, 585, "PRESS ENTER", 0);
    } else {
      writeText(nametable, 331, "WORLD", 0);
      writeTile(nametable, 337, worldNumber + 1, 0);
      writeTile(nametable, 338, DASH_TILE, 0);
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
  var MUSHROOM_ICON_TILE = 206;
  function renderTitleScreen(nametable, numberOfPlayers, topScore, background) {
    if (background && background !== nametable) {
      for (let tileY = 0; tileY < nametable.heightTiles; tileY++) {
        for (let tileX = 0; tileX < nametable.widthTiles; tileX++) {
          nametable.setTile(tileX, tileY, background.getTile(tileX, tileY));
        }
      }
      for (let tileY = 0; tileY < nametable.heightTiles; tileY += 2) {
        for (let tileX = 0; tileX < nametable.widthTiles; tileX += 2) {
          nametable.setPalette(tileX, tileY, background.getPalette(tileX, tileY));
        }
      }
    } else if (!background) {
      nametable.tiles.fill(BG_TILE_BANK_OFFSET + SPACE_TILE);
      nametable.attribute.fill(170);
    }
    nametable.applyVramUpdates(TitleScreenData);
    writeTile(nametable, 585, numberOfPlayers === 0 ? MUSHROOM_ICON_TILE : SPACE_TILE, 0);
    writeTile(nametable, 617, SPACE_TILE, 0);
    writeTile(nametable, 649, numberOfPlayers === 0 ? SPACE_TILE : MUSHROOM_ICON_TILE, 0);
    writeDigits(nametable, 752, Math.floor(topScore / 10), 6, 0, true);
  }

  // src/frameRenderer.ts
  var NO_SPRITES = [];
  function packedPaletteKeyFor({ area, backgroundColorCtrl, bowserPaletteLoaded }) {
    return area.areaType | backgroundColorCtrl << 2 | area.header.areaStyle << 5 | Number(bowserPaletteLoaded) << 7;
  }
  function resolvePlayfieldPalettes(attempt) {
    return resolveAreaPalettes(
      attempt.area.areaType,
      attempt.backgroundColorCtrl,
      attempt.area.header.areaStyle,
      attempt.bowserPaletteLoaded
    );
  }
  function statusBarChanged(previous, next) {
    return previous.score !== next.score || previous.coins !== next.coins || previous.time !== next.time || previous.levelNumber !== next.levelNumber || previous.worldNumber !== next.worldNumber || previous.playerName !== next.playerName;
  }
  var FrameRenderer = class {
    constructor(titleArea, initialGame) {
      this.titleBackground = new Nametable();
      this.statusBar = new Nametable();
      this.lifeScreen = new Nametable();
      this.backgroundColors32 = new Uint32Array(16);
      this.layers = [];
      this.castleFlagTiles = [];
      this.explosionTiles = [];
      this.enemyScoreOffsets = [];
      this.laterEnemyWrites = [];
      this.powerUpReplacedPairs = [];
      this.powerUpScanlines = new Uint8Array(4);
      this.admittedScanlines = new Uint8Array(64);
      this.scanlineOffsets = new Int16Array(64);
      this.scanlineYs = new Int16Array(64);
      this.scanlineEntryCount = 0;
      this.appendOam = (oamOffset, y) => {
        if (oamOffset === void 0) return;
        const index = this.scanlineEntryCount++;
        if (index === this.scanlineOffsets.length) {
          const offsets = new Int16Array(index * 2);
          const ys = new Int16Array(index * 2);
          offsets.set(this.scanlineOffsets);
          ys.set(this.scanlineYs);
          this.scanlineOffsets = offsets;
          this.scanlineYs = ys;
        }
        this.scanlineOffsets[index] = oamOffset;
        this.scanlineYs[index] = y;
      };
      for (let tileY = 0; tileY < this.titleBackground.heightTiles; tileY++) {
        for (let tileX = 0; tileX < this.titleBackground.widthTiles; tileX++) {
          this.titleBackground.setTile(tileX, tileY, initialGame.attempt.world.getTile(tileX, tileY));
        }
      }
      for (let tileY = 0; tileY < this.titleBackground.heightTiles; tileY += 2) {
        for (let tileX = 0; tileX < this.titleBackground.widthTiles; tileX += 2) {
          this.titleBackground.setPalette(tileX, tileY, initialGame.attempt.world.getPalette(tileX, tileY));
        }
      }
      for (let tileY = 0; tileY < 4; tileY++) {
        for (let tileX = 0; tileX < 32; tileX++) {
          this.statusBar.setTile(tileX, tileY, BG_TILE_BANK_OFFSET + SPACE_TILE);
        }
      }
      this.hud = { nametable: this.statusBar, tileRows: 4 };
      this.statusValues = initialGame.displayHud;
      renderStatusBar(this.statusBar, this.statusValues);
      this.displayedPaletteKey = packedPaletteKeyFor(initialGame.playfieldAttempt);
      this.playfieldPalettes = resolvePlayfieldPalettes(initialGame.playfieldAttempt);
      this.titlePalettes = resolveAreaPalettes(
        titleArea.areaType,
        titleArea.header.backgroundColorCtrl,
        titleArea.header.areaStyle
      ).palettes;
      this.lifePalettes = resolvePalettes(GroundPaletteData, 15);
      this.lifeLuigiPalettes = { sprite: [[15, 48, 39, 25], ...this.lifePalettes.sprite.slice(1)] };
    }
    syncFromGame(game) {
      this.statusValues = game.displayHud;
      renderStatusBar(this.statusBar, this.statusValues);
      this.displayedPaletteKey = packedPaletteKeyFor(game.playfieldAttempt);
      this.playfieldPalettes = resolvePlayfieldPalettes(game.playfieldAttempt);
      this.displayedLives = void 0;
      this.displayedLevel = void 0;
      this.displayedWorld = void 0;
      this.displayedPlayers = void 0;
      this.displayedTopScore = void 0;
      this.displayedPlayerName = void 0;
      this.displayedScreen = void 0;
    }
    render(ctx, game, maxSpritesPerScanline = 8) {
      this.renderFrame(game, maxSpritesPerScanline);
      const frame = this.frame;
      if (frame.image === void 0) {
        frame.image = ctx.createImageData(CANVAS_WIDTH, CANVAS_HEIGHT);
      }
      frame.image.data.set(frame.backing);
      ctx.putImageData(frame.image, 0, 0);
    }
    /** Rasterizes one frame and uploads it through `sink` (WebGL or 2D). */
    renderToSink(sink, game, maxSpritesPerScanline = 8) {
      this.renderFrame(game, maxSpritesPerScanline);
      sink.present(this.frame.framebuffer32);
    }
    renderFrame(game, maxSpritesPerScanline) {
      if (this.frame === void 0) {
        const backing = new Uint8ClampedArray(CANVAS_WIDTH * CANVAS_HEIGHT * 4);
        const framebuffer32 = new Uint32Array(backing.buffer, backing.byteOffset, CANVAS_WIDTH * CANVAS_HEIGHT);
        this.frame = { framebuffer32, backing, image: void 0 };
      }
      const frame = this.frame;
      const nextHud = game.displayHud;
      if (statusBarChanged(this.statusValues, nextHud)) {
        this.statusValues = nextHud;
        renderStatusBar(this.statusBar, this.statusValues);
      }
      const card = game.visibleIntermissionCard;
      const playfield = game.visiblePlayfield;
      if (playfield === void 0 && game.screen !== "title" && card === void 0) {
        frame.framebuffer32.fill(NES_PALETTE_RGBA32[15]);
      } else if (game.screen === "title" && playfield === void 0) {
        if (this.displayedScreen !== "title" || this.displayedPlayers !== game.numberOfPlayers || this.displayedTopScore !== game.topScore) {
          renderTitleScreen(this.lifeScreen, game.numberOfPlayers, game.topScore, this.titleBackground);
          this.displayedScreen = "title";
          this.displayedPlayers = game.numberOfPlayers;
          this.displayedTopScore = game.topScore;
        }
        this.titlePalettes.bg[3][1] = game.titlePalette3Color;
        renderBackgroundInto(frame.framebuffer32, this.lifeScreen, this.titlePalettes, 0, this.hud);
        renderSmallMario(frame, 40, 176 + SMALL_PLAYER_SPRITE_Y_OFFSET, this.titlePalettes, "standing");
      } else if (card !== void 0) {
        const twoPlayerName = game.intermissionPlayerName;
        if (this.displayedLives !== game.lives || this.displayedScreen !== card || this.displayedLevel !== game.levelNumber || this.displayedWorld !== game.worldNumber || this.displayedPlayerName !== twoPlayerName) {
          renderLifeScreen(this.lifeScreen, game.lives, card === "timeUp", game.levelNumber, game.worldNumber, twoPlayerName);
          this.displayedLives = game.lives;
          this.displayedScreen = card;
          this.displayedLevel = game.levelNumber;
          this.displayedWorld = game.worldNumber;
          this.displayedPlayerName = twoPlayerName;
        }
        renderBackgroundInto(frame.framebuffer32, this.lifeScreen, this.lifePalettes, 0, this.hud);
        if (game.visibleIntermissionPlayer) {
          renderSmallMario(frame, 96, 104, game.isLuigi ? this.lifeLuigiPalettes : this.lifePalettes, "standing");
        }
      } else {
        this.renderPlayfield(frame, game, playfield, maxSpritesPerScanline);
      }
    }
    renderPlayfield(ctx, game, playfield, maxSpritesPerScanline) {
      const attempt = game.playfieldAttempt;
      const {
        area,
        world,
        backgroundScrollX: scrollX,
        enemySprites,
        fireballDraw,
        bubbleSprites,
        blockObjects,
        flagpoleSprite,
        uploadedCastleFlagSprites: castleFlagSprites,
        uploadedFireworkSprites: fireworkSprites,
        powerUpSprite,
        pickupScoreSprite,
        enemyScoreSprites,
        jumpingCoinSprites,
        hammerSprites,
        hammerOamWrites,
        backgroundPalette3Color,
        backgroundPalette3Rotated,
        spriteCastleEndTask: castleEndTask,
        axeSpriteUploadEmpty
      } = attempt;
      const nextPaletteKey = packedPaletteKeyFor(attempt);
      if (nextPaletteKey !== this.displayedPaletteKey) {
        this.displayedPaletteKey = nextPaletteKey;
        this.playfieldPalettes = resolvePlayfieldPalettes(attempt);
      }
      const { palettes, fieryPalettes, luigiPalettes } = this.playfieldPalettes;
      applyBackgroundPalette3Rotation(palettes, area.areaType, backgroundPalette3Color, backgroundPalette3Rotated);
      const pixels32 = ctx.framebuffer32;
      const bgColors32 = packBackgroundColors32(palettes, this.backgroundColors32);
      renderBackgroundInto(pixels32, world, palettes, scrollX, this.hud, bgColors32);
      if (axeSpriteUploadEmpty || playfield !== "full") return;
      const {
        artwork: player,
        x: spriteX,
        y: playerDrawY,
        behindBackground: playerBehindBackground,
        palette: playerPalette
      } = attempt.playerSprite;
      const occludeWinningSprite = (x, y) => occludeFramebufferSpritePixel(pixels32, this.statusBar, this.hud.tileRows, world, scrollX, bgColors32, x, y);
      const layers = this.layers;
      layers.length = 0;
      const enemyScoreOffsets = this.enemyScoreOffsets;
      enemyScoreOffsets.length = 0;
      const laterEnemyWrites = this.laterEnemyWrites;
      laterEnemyWrites.length = 0;
      const pickupScore = castleEndTask === void 0 ? pickupScoreSprite : void 0;
      if (castleEndTask === void 0) {
        for (const offset of hammerOamWrites) laterEnemyWrites.push(offset);
        for (const popup of enemyScoreSprites) {
          const offset = attempt.enemies.scorePopupOamOffset(popup);
          enemyScoreOffsets.push(offset);
          if (offset !== void 0) laterEnemyWrites.push(offset);
        }
        if (pickupScore?.oamOffset !== void 0) laterEnemyWrites.push(pickupScore.oamOffset);
      }
      const flagpole = castleEndTask === void 0 ? flagpoleSprite : void 0;
      const flagTiles = flagpole ? composeFlagpoleTiles(flagpole) : NO_SPRITES;
      const flagWriteEnd = flagpole ? flagpole.oamOffset + 4 * (flagTiles.length || 6) : 0;
      const flagOverwrites = (address) => flagpole !== void 0 && address >= flagpole.oamOffset && address < flagWriteEnd;
      const enemyTileSurvives = (address) => !laterEnemyWrites.includes(address) && !laterEnemyWrites.includes(address - 4) && !flagOverwrites(address);
      const castleFlagTiles = this.castleFlagTiles;
      castleFlagTiles.length = 0;
      if (castleEndTask === void 0) {
        for (const flag of castleFlagSprites) {
          for (const tile of composeCastleFlagTiles(flag)) {
            if (enemyTileSurvives(tile.oamOffset)) castleFlagTiles.push(tile);
          }
        }
      }
      const fireballs = castleEndTask === void 0 ? fireballDraw.sprites : NO_SPRITES;
      const bubbles = castleEndTask === void 0 ? bubbleSprites : NO_SPRITES;
      const block = castleEndTask === void 0 ? blockObjects.sprite : void 0;
      const chunks = castleEndTask === void 0 ? blockObjects.chunks : NO_SPRITES;
      const powerUp = castleEndTask === void 0 ? powerUpSprite : void 0;
      let powerUpReplacedPairs = hammerOamWrites;
      if (powerUp?.oamOffset !== void 0 && pickupScore?.oamOffset === powerUp.oamOffset) {
        const pairs = this.powerUpReplacedPairs;
        pairs.length = 0;
        for (const offset of hammerOamWrites) pairs.push(offset);
        pairs.push(powerUp.oamOffset);
        powerUpReplacedPairs = pairs;
      }
      const powerUpTiles = powerUp ? composePowerUpTiles(powerUp.x, powerUp.y, powerUp.oamOffset).filter(({ oamOffset, index }) => oamOffset === void 0 || !powerUpReplacedPairs.includes(oamOffset - 4 * (index & 1)) && !flagOverwrites(oamOffset)) : NO_SPRITES;
      const explosionTiles = this.explosionTiles;
      explosionTiles.length = 0;
      const appendExplosion = (x, y, frame, base) => {
        for (let index = 0; index < 4; index++) {
          const oamOffset = base + 4 * index;
          if (enemyTileSurvives(oamOffset)) explosionTiles.push({ x, y, frame, index, oamOffset });
        }
      };
      if (castleEndTask === void 0) {
        for (const { x, y, frame, oamOffset } of fireworkSprites) appendExplosion(x, y, frame, oamOffset);
      }
      for (const sprite of fireballs) {
        if (sprite.kind === "explosion" && sprite.oamOffset !== void 0) {
          appendExplosion(sprite.x - fireballDraw.scrollX, sprite.y, sprite.frame, sprite.oamOffset);
        }
      }
      const spriteBankY = (enemy) => enemy.bowserDisguise === void 0 ? attempt.enemies.normalSpriteOamY(enemy) : bowserDisguiseBankY(enemy.y, enemy.bowserDisguise);
      const linkedTileSurvives = (enemy, address) => !attempt.linkedTileOwners.has(address) || attempt.linkedTileOwners.get(address) === enemy;
      const firebarTileSurvives = (address) => enemyTileSurvives(address) && !attempt.specialBankWrites.some((base) => address >= base && address < base + 24) && !(castleEndTask === void 0 && castleFlagSprites.some(({ oamOffset }) => address >= oamOffset && address < oamOffset + 16)) && (powerUp?.oamOffset === void 0 || !powerUpOverwritesOam(powerUp.x, powerUp.y, powerUp.oamOffset, address));
      const forEachFirebarTile = (enemy, visit) => {
        const { firebar } = enemy;
        if (!firebar || castleEndTask === "bridgeCollapse") return;
        const survives = (offset) => offset === void 0 || linkedTileSurvives(enemy, offset) && firebarTileSurvives(offset);
        if (survives(firebar.pivotOamOffset)) visit(firebar.pivotOamOffset, enemy.y, enemy.x);
        for (const { x, y, oamOffset } of firebar.segments) {
          if (survives(oamOffset)) visit(oamOffset, y, x);
        }
      };
      const forEachFlameTile = (enemy, base, visit) => {
        if (!enemy.bowserFlame || castleEndTask === "bridgeCollapse") return;
        for (let segment = 0; segment < 3; segment++) {
          const oamOffset = base === void 0 ? void 0 : base + 4 * segment;
          if (bowserFlameTileX(enemy.x, segment) !== void 0 && (oamOffset === void 0 || linkedTileSurvives(enemy, oamOffset) && enemyTileSurvives(oamOffset))) {
            visit(oamOffset, enemy.y & 255, segment);
          }
        }
      };
      const platformTiles = (enemy, base) => enemy.platformTiles === void 0 || castleEndTask === "bridgeCollapse" ? NO_SPRITES : composePlatformTiles(enemy.x, enemy.y, enemy.platformTiles, base).filter(({ oamOffset }) => oamOffset === void 0 || enemyTileSurvives(oamOffset) && linkedTileSurvives(enemy, oamOffset));
      const vineTiles = (enemy, base) => enemy.vineHeight === void 0 || castleEndTask === "bridgeCollapse" ? NO_SPRITES : composeVineTiles(enemy.x, enemy.y, enemy.vineHeight, enemy.linkedVine === true, base, enemy.vineTailOamOffset, enemy.vineStartY).filter(({ oamOffset }) => oamOffset === void 0 || enemyTileSurvives(oamOffset) && linkedTileSurvives(enemy, oamOffset));
      const append = this.appendOam;
      this.scanlineEntryCount = 0;
      append(SPRITE_ZERO_ENTRY.oamOffset, SPRITE_ZERO_ENTRY.y);
      appendPlayerSpriteEntries(append, playerDrawY, player.isSpriteVisible);
      for (const enemy of enemySprites) {
        const base = attempt.enemies.spriteOamOffset(enemy);
        const y = spriteBankY(enemy);
        if (base === void 0 || y === void 0 || castleEndTask === "bridgeCollapse" && !enemy.bowserPose) continue;
        const offscreenY = enemy.bowserPose ? bowserHalfOffscreenY(y, enemy.bowserPose, enemy.flipV) : enemy.bowserDisguise === void 0 ? y : enemy.y;
        const appendOwned = (offset, origin) => {
          if (linkedTileSurvives(enemy, offset)) append(offset, origin);
        };
        appendNormalEnemyEntries(appendOwned, base, enemy.x, y, laterEnemyWrites, offscreenY, enemy.bowserPose !== void 0);
      }
      for (const { oamOffset, y } of flagTiles) append(oamOffset, y);
      for (const { oamOffset, y } of castleFlagTiles) append(oamOffset, y);
      for (const { oamOffset, y, index } of explosionTiles) append(oamOffset, explosionTileY(y, index));
      for (const { kind, oamOffset, y } of fireballs) {
        if (kind === "fireball") append(oamOffset, y & 255);
      }
      for (const { oamOffset, y } of bubbles) append(oamOffset, y);
      if (block?.oamOffset !== void 0) {
        for (const { oamOffset, y } of composeSpriteQuad(block.x, block.y, block.oamOffset)) append(oamOffset, y);
      }
      for (const { oamOffset, y } of chunks) append(oamOffset, y);
      for (const { oamOffset, y } of powerUpTiles) append(oamOffset, y);
      for (const enemy of enemySprites) forEachFirebarTile(enemy, append);
      for (const enemy of enemySprites) {
        if (enemy.bowserFlame) forEachFlameTile(enemy, attempt.enemies.spriteOamOffset(enemy), append);
      }
      for (const enemy of enemySprites) {
        if (enemy.platformTiles === void 0) continue;
        for (const { oamOffset, y } of platformTiles(enemy, attempt.enemies.spriteOamOffset(enemy))) append(oamOffset, y);
      }
      for (const enemy of enemySprites) {
        if (enemy.vineHeight === void 0) continue;
        for (const { oamOffset, y } of vineTiles(enemy, attempt.enemies.spriteOamOffset(enemy))) append(oamOffset, y);
      }
      for (let i = 0; i < enemyScoreOffsets.length; i++) {
        appendSpritePairEntries(append, enemyScoreOffsets[i], enemyScoreSprites[i].y);
      }
      if (pickupScore) appendSpritePairEntries(append, pickupScore.oamOffset, pickupScore.y);
      if (castleEndTask === void 0) {
        for (const { oamOffset, y, spinFrame } of jumpingCoinSprites) {
          appendSpritePairEntries(append, oamOffset, y, y + (spinFrame === void 0 ? 0 : 8));
        }
        const appendHammer = (offset, y) => {
          if (!flagOverwrites(offset)) append(offset, y);
        };
        for (const hammer of hammerSprites) {
          const [firstY, secondY] = hammerTileYs(hammer.y, hammer.pose);
          appendSpritePairEntries(appendHammer, hammer.oamOffset, firstY, secondY);
        }
      }
      const admitted = evaluatePackedSpriteScanlines(
        this.scanlineOffsets,
        this.scanlineYs,
        this.scanlineEntryCount,
        maxSpritesPerScanline,
        this.admittedScanlines
      );
      const tileScanlines = (offset) => offset === void 0 ? void 0 : admitted[offset >> 2];
      const pairScanlines = (offset) => offset === void 0 ? void 0 : [admitted[offset >> 2], admitted[offset + 4 >> 2]];
      if (castleEndTask === void 0) {
        for (const tile of flagTiles) layers.push({
          oamOffset: tile.oamOffset,
          paint: () => renderFlagpoleTile(ctx, tile, palettes, admitted[tile.oamOffset >> 2])
        });
        for (const tile of castleFlagTiles) layers.push({
          oamOffset: tile.oamOffset,
          paint: () => renderCastleFlagTile(ctx, tile, palettes, occludeWinningSprite, admitted[tile.oamOffset >> 2])
        });
        for (const { x, y, frame, index, oamOffset } of explosionTiles) layers.push({
          oamOffset,
          paint: () => renderExplosionTile(ctx, x, y, frame, palettes, index, admitted[oamOffset >> 2])
        });
        for (const fireball of fireballs) {
          const { oamOffset } = fireball;
          if (fireball.kind === "explosion" && oamOffset !== void 0) continue;
          layers.push({
            oamOffset,
            paint: () => renderFireball(ctx, fireball, fireballDraw.scrollX, palettes, tileScanlines(oamOffset))
          });
        }
        for (const bubble of bubbles) layers.push({
          oamOffset: bubble.oamOffset,
          paint: () => renderAirBubble(ctx, bubble.x, bubble.y, palettes, tileScanlines(bubble.oamOffset))
        });
        for (const hammer of hammerSprites) {
          const offset = hammer.oamOffset;
          const tiles = offset === void 0 ? 3 : Number(!flagOverwrites(offset)) | Number(!flagOverwrites(offset + 4)) << 1;
          if (tiles !== 0) layers.push({
            oamOffset: offset === void 0 || (tiles & 1) !== 0 ? offset : offset + 4,
            paint: () => renderHammer(ctx, hammer.x, hammer.y, palettes, hammer.pose, tiles, pairScanlines(offset))
          });
        }
      }
      for (const enemy of enemySprites) {
        if (castleEndTask === "bridgeCollapse" && !enemy.bowserPose) continue;
        if (enemy.firebar) {
          const { alternate } = enemy.firebar;
          forEachFirebarTile(enemy, (oamOffset, y, x) => layers.push({
            oamOffset,
            paint: () => renderFireballTile(ctx, x, y, palettes, alternate, enemy.flipH, tileScanlines(oamOffset))
          }));
          continue;
        }
        const offset = attempt.enemies.spriteOamOffset(enemy);
        if (enemy.bowserFlame) {
          forEachFlameTile(enemy, offset, (oamOffset, y, segment) => layers.push({
            oamOffset,
            paint: () => renderBowserFlameTile(ctx, enemy.x, y, palettes, segment, enemy.flipV, tileScanlines(oamOffset))
          }));
        } else if (enemy.platformTiles !== void 0) {
          const cloud = enemy.platformTiles !== 3 && area.header.cloudTypeOverride !== 0;
          for (const { x, y, oamOffset } of platformTiles(enemy, offset)) layers.push({
            oamOffset,
            paint: () => renderPlatformTile(ctx, x, y, palettes, cloud, tileScanlines(oamOffset))
          });
        } else if (enemy.vineHeight !== void 0) {
          for (const { x, y, index, oamOffset } of vineTiles(enemy, offset)) layers.push({
            oamOffset,
            paint: () => renderVineTile(ctx, x, y, index, palettes, occludeWinningSprite, tileScanlines(oamOffset))
          });
        } else if (offset === void 0) {
          layers.push({ paint: () => paintEnemySprite(ctx, enemy, palettes, occludeWinningSprite) });
        } else {
          const bankY = spriteBankY(enemy);
          const occluded = bankY === void 0 ? void 0 : (x, y) => {
            const relativeY = enemy.bowserPose ? y - bankY & 255 : y - bankY;
            const entry = (offset >> 2) + 2 * (relativeY >> 3) + Number(x >= enemy.x + 8);
            return y < 0 || (admitted[entry] & 1 << (relativeY & 7)) === 0 || !linkedTileSurvives(enemy, entry * 4);
          };
          queueSpriteRows(layers, offset, laterEnemyWrites, (rows) => paintEnemySprite(ctx, enemy, palettes, occludeWinningSprite, rows, occluded));
        }
      }
      if (castleEndTask === void 0) {
        for (let i = 0; i < enemyScoreOffsets.length; i++) {
          const popup = enemyScoreSprites[i];
          const oamOffset = enemyScoreOffsets[i];
          layers.push({ oamOffset, paint: () => renderScorePopup(ctx, popup, palettes, pairScanlines(oamOffset)) });
        }
        if (powerUp) {
          const { x, y, flowerPalette, starPalette, behindBackground, extraLife, oamOffset } = powerUp;
          const occluded = behindBackground ? occludeWinningSprite : void 0;
          const scanlines = oamOffset === void 0 ? void 0 : this.powerUpScanlines;
          if (scanlines) {
            scanlines.fill(0);
            for (const tile of powerUpTiles) {
              if (tile.oamOffset !== void 0) scanlines[tile.index] = admitted[tile.oamOffset >> 2];
            }
          }
          const paint = (rows) => {
            if (flowerPalette !== void 0) renderFireFlower(ctx, x, y, palettes, flowerPalette, occluded, rows, scanlines);
            else if (starPalette !== void 0) renderPowerUpStar(ctx, x, y, palettes, starPalette, occluded, rows, scanlines);
            else renderMushroom(ctx, x, y, palettes, extraLife === true, occluded, rows, scanlines);
          };
          if (oamOffset === void 0) layers.push({ paint });
          else queueSpriteRows(layers, oamOffset, powerUpReplacedPairs, paint, 2);
        }
        if (pickupScore) layers.push({
          oamOffset: pickupScore.oamOffset,
          paint: () => renderScorePopup(ctx, pickupScore, palettes, pairScanlines(pickupScore.oamOffset))
        });
        if (block) {
          const base = block.oamOffset;
          const rows = base === void 0 ? void 0 : admitted.subarray(base >> 2, (base >> 2) + 4);
          layers.push({
            oamOffset: base,
            paint: () => renderBlockBounce(ctx, block.x, block.y, palettes, block.used, area.areaType === AreaType.Ground, rows)
          });
        }
        for (const chunk of chunks) {
          layers.push({
            oamOffset: chunk.oamOffset,
            paint: () => renderBrickChunk(
              ctx,
              chunk.screenX,
              chunk.y,
              palettes,
              chunk.flipH,
              chunk.flipV,
              chunk.endOfLevel,
              tileScanlines(chunk.oamOffset)
            )
          });
        }
        for (const coin of jumpingCoinSprites) {
          layers.push({
            oamOffset: coin.oamOffset,
            paint: () => renderJumpingCoin(ctx, coin.x, coin.y, palettes, coin.spinFrame, pairScanlines(coin.oamOffset))
          });
        }
      }
      paintSpriteLayers(layers);
      layers.length = 0;
      const spriteY = playerDrawY + SMALL_PLAYER_SPRITE_Y_OFFSET;
      if (player.isSpriteVisible) {
        const size = player.sizePose;
        const playerPalettes = player.usesFieryPalette ? fieryPalettes : game.isLuigi ? luigiPalettes : palettes;
        const occluded = playerBehindBackground ? occludeWinningSprite : void 0;
        if (player.isDying) {
          renderMarioKilled(ctx, spriteX, spriteY, playerPalettes, playerPalette, occluded);
        } else if (player.shrinkSwimPose !== void 0) {
          renderSwimmingMario(
            ctx,
            spriteX,
            playerDrawY,
            playerPalettes,
            player.shrinkSwimPose === "big",
            0,
            void 0,
            player.spriteFlipH,
            playerPalette,
            0,
            occluded
          );
        } else if (size === "intermediate") {
          renderBigMario(ctx, spriteX, playerDrawY, playerPalettes, size, player.spriteFlipH, playerPalette, 0, occluded);
        } else if (player.swimFrame !== void 0) {
          renderSwimmingMario(
            ctx,
            spriteX,
            playerDrawY,
            playerPalettes,
            size === "big",
            player.swimFrame,
            player.swimKickColumn,
            player.spriteFlipH,
            playerPalette,
            player.throwingRows,
            occluded
          );
        } else if (size === "big") {
          renderBigMario(
            ctx,
            spriteX,
            playerDrawY,
            playerPalettes,
            player.bigPose,
            player.spriteFlipH,
            playerPalette,
            player.throwingRows,
            occluded
          );
        } else {
          renderSmallMario(ctx, spriteX, spriteY, playerPalettes, player.pose, player.spriteFlipH, playerPalette, occluded, player.throwingRows);
        }
      }
    }
  };
  function paintEnemySprite(ctx, enemy, palettes, occludeWinningSprite, oamRows = 7, occluded) {
    if (enemy.bowserPose) {
      renderBowserHalf(ctx, enemy.x, enemy.y, palettes, enemy.bowserPose, enemy.flipH, enemy.flipV, oamRows, occluded);
    } else if (enemy.bowserDisguise !== void 0) {
      renderBowserDisguise(ctx, enemy.x, enemy.y, palettes, enemy.bowserDisguise, enemy.flipH, oamRows, occluded);
    } else if (enemy.podoboo) {
      renderPodoboo(ctx, enemy.x, enemy.y, palettes, enemy.flipV, oamRows, occluded);
    } else if (enemy.bulletBill) {
      const behind = enemy.bulletBill.behindBackground;
      renderBulletBill(
        ctx,
        enemy.x,
        enemy.y,
        palettes,
        enemy.flipH,
        behind ? (x, y) => occluded?.(x, y) === true || occludeWinningSprite(x, y) : occluded,
        oamRows
      );
    } else if (enemy.fishFrame !== void 0) {
      renderCheepCheep(ctx, enemy.x, enemy.y, palettes, enemy.fishFrame, enemy.flipH, enemy.flipV, enemy.greyFish, oamRows, occluded);
    } else if (enemy.bloober) {
      renderBloober(ctx, enemy.x, enemy.y, palettes, enemy.bloober === "extended", enemy.flipV, oamRows, occluded);
    } else if (enemy.lakitu) {
      renderLakitu(ctx, enemy.x, enemy.y, palettes, enemy.lakitu === "ducked", enemy.flipH, enemy.flipV, oamRows, occluded);
    } else if (enemy.spiny) {
      renderSpiny(ctx, enemy.x, enemy.y, palettes, enemy.spiny.egg, enemy.spiny.alternate, enemy.flipH, enemy.flipV, oamRows, occluded);
    } else if (enemy.dummy) {
      renderDummyEnemy(
        ctx,
        enemy.x,
        enemy.y,
        palettes,
        enemy.dummy,
        enemy.flipH,
        enemy.flipV === true,
        oamRows,
        (x, y) => occluded?.(x, y) === true || occludeWinningSprite(x, y)
      );
    } else if (enemy.hammerBro) {
      renderHammerBro(ctx, enemy.x, enemy.y, palettes, enemy.hammerBro, enemy.flipH, oamRows, occluded);
    } else if (enemy.castleRescue) {
      renderCastleRescue(ctx, enemy.x, enemy.y, palettes, enemy.castleRescue, oamRows, occluded);
    } else if (enemy.jumpspringFrame !== void 0) {
      renderJumpspring(ctx, enemy.x, enemy.y, palettes, enemy.jumpspringFrame, oamRows, occluded);
    } else if (enemy.piranhaFrame !== void 0) {
      renderPiranhaPlant(
        ctx,
        enemy.x,
        enemy.y,
        palettes,
        enemy.piranhaFrame,
        (x, y) => occluded?.(x, y) === true || occludeWinningSprite(x, y),
        enemy.flipV,
        oamRows
      );
    } else if (enemy.koopa) {
      renderKoopa(ctx, enemy.x, enemy.y, palettes, enemy.koopa, enemy.flipH, enemy.red, enemy.buzzy, oamRows, occluded);
    } else if (enemy.flattened) {
      renderFlattenedGoomba(ctx, enemy.x, enemy.y, palettes, oamRows, occluded);
    } else {
      renderEnemySprite(ctx, enemy.x, enemy.y, palettes, GoombaPose, 3, enemy.flipH, enemy.flipV, oamRows, occluded);
    }
  }

  // src/frameSink.ts
  var VERTEX_SHADER = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_position.x * 0.5 + 0.5, 1.0 - (a_position.y * 0.5 + 0.5));
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;
  var FRAGMENT_SHADER = `
precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_texture;
void main() {
  gl_FragColor = texture2D(u_texture, v_uv);
}
`;
  var QUAD_VERTICES = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
  function compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    if (shader === null) throw new Error("WebGL shader creation failed");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(`WebGL shader compile failed: ${log}`);
    }
    return shader;
  }
  function linkProgram(gl, vertex, fragment) {
    const program = gl.createProgram();
    if (program === null) throw new Error("WebGL program creation failed");
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(program);
      gl.deleteProgram(program);
      throw new Error(`WebGL program link failed: ${log}`);
    }
    return program;
  }
  var WebglFrameSink = class {
    constructor(canvas2, gl) {
      this.disposed = false;
      const context = gl ?? canvas2.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false });
      if (context === null) throw new Error("WebGL is not available");
      this.gl = context;
      this.program = linkProgram(
        context,
        compileShader(context, context.VERTEX_SHADER, VERTEX_SHADER),
        compileShader(context, context.FRAGMENT_SHADER, FRAGMENT_SHADER)
      );
      this.positionLocation = context.getAttribLocation(this.program, "a_position");
      this.textureLocation = context.getUniformLocation(this.program, "u_texture");
      this.texture = context.createTexture();
      if (this.texture === null) throw new Error("WebGL texture creation failed");
      context.bindTexture(context.TEXTURE_2D, this.texture);
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MIN_FILTER, context.NEAREST);
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MAG_FILTER, context.NEAREST);
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_S, context.CLAMP_TO_EDGE);
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_T, context.CLAMP_TO_EDGE);
      context.texImage2D(context.TEXTURE_2D, 0, context.RGBA, CANVAS_WIDTH, CANVAS_HEIGHT, 0, context.RGBA, context.UNSIGNED_BYTE, null);
      this.buffer = context.createBuffer();
      if (this.buffer === null) throw new Error("WebGL buffer creation failed");
      context.bindBuffer(context.ARRAY_BUFFER, this.buffer);
      context.bufferData(context.ARRAY_BUFFER, QUAD_VERTICES, context.STATIC_DRAW);
    }
    present(pixels32) {
      if (this.disposed) throw new Error("WebGL frame sink has been disposed");
      const gl = this.gl;
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(pixels32.buffer, pixels32.byteOffset, pixels32.byteLength));
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.useProgram(this.program);
      gl.uniform1i(this.textureLocation, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
      gl.enableVertexAttribArray(this.positionLocation);
      gl.vertexAttribPointer(this.positionLocation, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    dispose() {
      if (this.disposed) return;
      this.disposed = true;
      const gl = this.gl;
      gl.deleteTexture(this.texture);
      gl.deleteBuffer(this.buffer);
      gl.deleteProgram(this.program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
  var Canvas2dFrameSink = class {
    constructor(canvas2, ctx) {
      const context = ctx ?? canvas2.getContext("2d");
      if (context === null) throw new Error("Canvas 2D context is not available");
      this.ctx = context;
      this.image = context.createImageData(CANVAS_WIDTH, CANVAS_HEIGHT);
      this.pixels32 = new Uint32Array(this.image.data.buffer, this.image.data.byteOffset, CANVAS_WIDTH * CANVAS_HEIGHT);
    }
    present(pixels32) {
      this.pixels32.set(pixels32);
      this.ctx.putImageData(this.image, 0, 0);
    }
    dispose() {
    }
  };
  function createFrameSink(canvas2) {
    try {
      return new WebglFrameSink(canvas2);
    } catch {
      return new Canvas2dFrameSink(canvas2);
    }
  }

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
  var VINE_GROW_DIVIDERS = [
    ...POWER_UP_REVEAL_DIVIDERS,
    320,
    void 0,
    226,
    213,
    302,
    void 0,
    213,
    201,
    285,
    void 0,
    201,
    190,
    269,
    void 0,
    190,
    179
  ];
  function growItemProgram([divider, ...notes]) {
    return {
      divider,
      counter: (notes.length + 1) * 2,
      phases: [
        { frame: 0, control: 157, sweep: 127 },
        // The secondary counter starts at one, so only the first entry lasts one tick.
        ...notes.flatMap((divider2, index) => divider2 === void 0 ? [] : [{ frame: index * 2 + 1, divider: divider2 }, { frame: index * 2 + 2, divider: divider2 }])
      ]
    };
  }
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
    [Sfx_BowserFall]: {
      divider: 380,
      counter: 56,
      phases: [{ frame: 0, control: 159, sweep: 196 }, { frame: 48, sweep: 164, divider: 761 }]
    },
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
    [Sfx_GrowPowerUp]: growItemProgram(POWER_UP_REVEAL_DIVIDERS),
    [Sfx_GrowVine]: growItemProgram(VINE_GROW_DIVIDERS),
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
  function synthesizeSquareOneCue(cue, sampleRate, pitchFactor = 1) {
    return synthesizePulse(SQUARE_ONE_PROGRAMS[cue], sampleRate, 1, [], pitchFactor);
  }
  function synthesizeSquareTwoCue(cue, sampleRate, pitchFactor = 1) {
    return synthesizePulse(SQUARE_TWO_PROGRAMS[cue], sampleRate, 2, [], pitchFactor);
  }
  function synthesizePulse({ divider, counter, phases }, sampleRate, channel, controlWrites = [], pitchFactor = 1) {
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
      pulsePhase = (pulsePhase + pitchFactor * CPU_RATE / (16 * (period + 1) * sampleRate)) % 1;
    }
    return samples;
  }
  var NOISE_PERIODS = [4, 8, 16, 32, 64, 96, 128, 160, 202, 254, 380, 508, 762, 1016, 2034, 4068];
  var SHATTER_PERIOD_INDEX = new Uint8Array(16);
  var SHATTER_VOLUME = new Uint8Array(16);
  var SHATTER_TICKS = 31;
  var BOWSER_FLAME_VOLUME = new Uint8Array(32);
  var BOWSER_FLAME_TICKS = 63;
  function synthesizeNoise(sampleRate, seconds, firstSample, initialPeriod, periodAt, volumeAt, pitchFactor = 1) {
    const samples = new Float32Array(Math.round(seconds * sampleRate));
    let shiftRegister = 1;
    let cyclesUntilShift = initialPeriod;
    for (let i = firstSample; i < samples.length; i++) {
      const fade = Math.min(1, (samples.length - i - 1) / (sampleRate * 2e-3));
      samples[i] = ((shiftRegister & 1) === 0 ? 1 : -1) * volumeAt(i) / 15 * 0.1 * fade;
      cyclesUntilShift -= pitchFactor * CPU_RATE / sampleRate;
      const period = periodAt(i);
      while (cyclesUntilShift <= 0) {
        const feedback = (shiftRegister ^ shiftRegister >> 1) & 1;
        shiftRegister = shiftRegister >> 1 | feedback << 14;
        cyclesUntilShift += period;
      }
    }
    return samples;
  }
  function synthesizeBrickShatter(sampleRate, pitchFactor = 1) {
    const tableIndex = (sample) => 32 - Math.floor(sample * NTSC_FRAME_RATE / sampleRate) >> 1;
    return synthesizeNoise(
      sampleRate,
      SHATTER_TICKS * FRAME_SECONDS,
      Math.ceil(sampleRate / NTSC_FRAME_RATE),
      NOISE_PERIODS[SHATTER_PERIOD_INDEX[15]],
      (sample) => NOISE_PERIODS[SHATTER_PERIOD_INDEX[tableIndex(sample)]],
      (sample) => SHATTER_VOLUME[tableIndex(sample)],
      pitchFactor
    );
  }
  function synthesizeBowserFlame(sampleRate, pitchFactor = 1) {
    const period = NOISE_PERIODS[15];
    return synthesizeNoise(sampleRate, BOWSER_FLAME_TICKS * FRAME_SECONDS, 0, period, () => period, (sample) => {
      const counter = 64 - Math.floor(sample * NTSC_FRAME_RATE / sampleRate);
      return BOWSER_FLAME_VOLUME[(counter >> 1) - 1];
    }, pitchFactor);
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
    area: new Uint8Array(9),
    waterEvent: new Uint8Array(41),
    castleClear: new Uint8Array(5),
    hardware: Uint8Array.of(130)
  };
  function loadAudioTablesData(prgRom) {
    SHATTER_PERIOD_INDEX.set(prgRom.subarray(30251, 30267));
    const envBlock = prgRom.subarray(32662, 32746);
    MUSIC_CONTROLS.castleClear.set(envBlock.slice(0, 5).reverse());
    MUSIC_CONTROLS.area.set(envBlock.slice(4, 13).reverse());
    MUSIC_CONTROLS.waterEvent.set(envBlock.slice(12, 53).reverse());
    for (let i = 0; i < 32; i++) BOWSER_FLAME_VOLUME[i] = envBlock[52 + i] & 15;
    SHATTER_VOLUME.set(BOWSER_FLAME_VOLUME.subarray(0, 16));
  }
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
        ...Array.from(controls.subarray(1, ticks), (control, index) => ({ frame: index + 1, control }))
      ]
    };
  }
  function synthesizeTriangleNote(divider, ticks, control, sampleRate, pitchFactor = 1) {
    const seconds = ticks * FRAME_SECONDS;
    const gate = (control & 128) !== 0 ? seconds : (control & 127) / QUARTER_FRAME_RATE;
    const samples = new Float32Array(Math.round(Math.min(seconds, gate) * sampleRate));
    const phaseStep = pitchFactor * CPU_RATE / ((divider + 1) * sampleRate);
    for (let i = 0; i < samples.length; i++) {
      const step = Math.floor(i * phaseStep) & 31;
      const level = step < 16 ? 15 - step : step - 16;
      const fade = Math.min(1, (samples.length - i - 1) / (sampleRate * 2e-3));
      samples[i] = (level / 7.5 - 1) * 0.1 * fade;
    }
    return samples;
  }
  function getAudioContextConstructor() {
    const g = globalThis;
    return g.AudioContext ?? g.webkitAudioContext;
  }
  function createInteractiveAudioContext(AudioContextCtor) {
    try {
      return new AudioContextCtor({ latencyHint: "interactive" });
    } catch {
      return new AudioContextCtor();
    }
  }
  var GameAudio = class {
    constructor(musicTracks, eventTracks) {
      this.musicTracks = musicTracks;
      this.eventTracks = eventTracks;
      this.areaEnvelope = "area";
      this.eventEnvelope = "waterEvent";
      this.musicLengthOffset = 0;
      this.paused = false;
      this.queuedPause = false;
      this.resumeTicks = 0;
      this.deferMusicWrites = false;
      this.nextAudioTick = 0;
      this.playbackSpeed = 1;
      this.squareTwoLockedUntil = 0;
      this.squareOne = { buffers: /* @__PURE__ */ new Map(), playingMusic: false, effectUntil: 0 };
      this.squareTwo = { buffers: /* @__PURE__ */ new Map(), playingMusic: false, effectUntil: 0 };
      this.triangle = { buffers: /* @__PURE__ */ new Map() };
      this.noise = { buffers: /* @__PURE__ */ new Map(), playingMusic: false, effectUntil: 0 };
    }
    // Buffers are synthesized at this pitch factor (1 / speed) so that
    // resampling them at playbackSpeed restores normal pitch instead of
    // squealing, while their wall-clock duration stays 1/speed of 1x.
    get pitchFactor() {
      return 1 / this.playbackSpeed;
    }
    get eventMusicActive() {
      return this.eventMusic !== void 0;
    }
    get isRunning() {
      return this.context?.state === "running";
    }
    setPlaybackSpeed(speed) {
      if (!Number.isFinite(speed) || speed <= 0) return;
      if (speed === this.playbackSpeed) return;
      this.playbackSpeed = speed;
      if (this.nextAudioTick <= (this.context?.currentTime ?? 0)) this.nextAudioTick = 0;
    }
    activate() {
      const AudioContextCtor = getAudioContextConstructor();
      if (!AudioContextCtor) return Promise.resolve();
      const context = this.context ??= createInteractiveAudioContext(AudioContextCtor);
      if (context.state === "running") return Promise.resolve();
      try {
        const silent = context.createBuffer(1, 1, context.sampleRate || 22050);
        const source = context.createBufferSource();
        source.buffer = silent;
        source.connect(context.destination);
        source.start(0);
      } catch {
      }
      if (typeof context.resume === "function") {
        return context.resume().catch(() => {
        });
      }
      return Promise.resolve();
    }
    /**
     * Bounds `nextAudioTick` to `context.currentTime` once per animation frame so
     * CoreAudio startup stalls or clock skew on Mobile Safari cannot accumulate
     * multi-second scheduling latency.
     */
    syncRealtimeClock() {
      const context = this.context;
      if (!context || context.state !== "running") {
        this.nextAudioTick = 0;
        return;
      }
      const now = context.currentTime;
      const frameSeconds = FRAME_SECONDS / this.playbackSpeed;
      const maxLead = frameSeconds * 2.5;
      if (this.nextAudioTick > now + maxLead) {
        const rebased = now + frameSeconds;
        const shift = this.nextAudioTick - rebased;
        this.nextAudioTick = rebased;
        if (this.squareOne.effectUntil > now) this.squareOne.effectUntil = Math.max(now, this.squareOne.effectUntil - shift);
        if (this.squareTwo.effectUntil > now) this.squareTwo.effectUntil = Math.max(now, this.squareTwo.effectUntil - shift);
        if (this.squareTwoLockedUntil > now) this.squareTwoLockedUntil = Math.max(now, this.squareTwoLockedUntil - shift);
        if (this.noise.effectUntil > now) this.noise.effectUntil = Math.max(now, this.noise.effectUntil - shift);
        if (this.squareOnePlayback) this.squareOnePlayback.start -= shift;
      }
    }
    transferAudioContextFrom(previous) {
      const context = previous.context;
      if (!context) return;
      const now = context.currentTime;
      stopVoice(previous.triangle, now);
      for (const voice of [previous.squareOne, previous.squareTwo, previous.noise]) {
        stopVoice(voice, now);
        voice.playingMusic = false;
        voice.effectUntil = 0;
      }
      previous.squareOnePlayback = void 0;
      previous.squareTwoLockedUntil = 0;
      previous.context = void 0;
      this.context = context;
      this.nextAudioTick = 0;
      this.playbackSpeed = previous.playbackSpeed;
      this.squareTwoLockedUntil = 0;
      this.squareOnePlayback = void 0;
    }
    step(cues, musicArea, gamePaused = false) {
      const musicEnabled = this.musicTracks !== void 0 || this.eventTracks !== void 0;
      const paused = this.queuedPause;
      this.queuedPause = gamePaused;
      const pauseChanged = this.paused !== paused;
      const pauseAudio = paused || pauseChanged || this.resumeTicks > 0;
      const context = this.context?.state === "running" ? this.context : void 0;
      if (!context) this.nextAudioTick = 0;
      const now = context?.currentTime ?? 0;
      const frameSeconds = FRAME_SECONDS / this.playbackSpeed;
      const start = this.nextAudioTick > now ? this.nextAudioTick : now + frameSeconds;
      if (context) this.nextAudioTick = start + frameSeconds;
      const queueSound = cues?.queueForNextSoundPass === true;
      const queueMusic = queueSound && (cues.areaMusic !== void 0 || cues.eventMusic !== void 0);
      const deferEffects = queueSound || this.queuedEffects !== void 0;
      const effects = deferEffects ? this.queuedEffects : cues;
      const hasNewEffects = cues?.squareOne !== void 0 || cues?.squareTwo !== void 0 || cues?.noise !== void 0;
      this.queuedEffects = deferEffects && hasNewEffects ? cues : void 0;
      const areaChanged = musicEnabled && !queueMusic && !cues?.holdAreaMusic && musicArea !== this.musicArea;
      const areaRevealed = this.musicTracks !== void 0 && musicArea !== void 0 && areaChanged;
      if (pauseAudio) {
        this.queuedAreaMusic = cues?.areaMusic ?? (areaRevealed ? musicArea.musicTrack : this.queuedAreaMusic);
        this.queuedEventMusic = cues?.eventMusic ?? this.queuedEventMusic;
        if (areaRevealed) this.musicArea = musicArea;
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
            this.playVoice(context, start, this.squareOne, "pause", (_, rate) => synthesizePulse(PAUSE_PROGRAM, rate, 1, [], this.pitchFactor));
          }
          this.squareTwoLockedUntil = 0;
          this.squareOnePlayback = void 0;
        } else if (this.resumeTicks > 0) {
          if (--this.resumeTicks === 0) this.deferMusicWrites = true;
        }
        return;
      }
      const initializingArea = cues?.areaMusic === Silence;
      const deferMusic = this.deferMusicWrites || initializingArea || queueMusic;
      const queuedReveal = areaRevealed && (deferMusic || musicArea.awaitingEntranceSetup) ? musicArea.musicTrack : void 0;
      const selectAreaNow = areaChanged && queuedReveal === void 0 && !initializingArea;
      const requestedArea = deferMusic ? this.queuedAreaMusic : cues?.areaMusic;
      const event = deferMusic ? this.queuedEventMusic : cues?.eventMusic;
      this.queuedAreaMusic = deferMusic ? cues?.areaMusic ?? queuedReveal : queuedReveal;
      this.queuedEventMusic = deferMusic ? cues?.eventMusic : void 0;
      this.deferMusicWrites = this.queuedAreaMusic !== void 0 || this.queuedEventMusic !== void 0;
      const areaRequested = requestedArea === Silence ? musicEnabled : requestedArea !== void 0 && this.musicTracks !== void 0 && (requestedArea !== StarPowerMusic || this.musicTracks[requestedArea] !== void 0);
      const eventData = event === void 0 || event === Silence ? void 0 : this.eventTracks?.[event];
      const eventRequested = musicEnabled && (event === Silence || eventData !== void 0);
      if (!queueMusic && (event !== Silence || musicArea === void 0 || !selectAreaNow)) this.musicArea = musicArea;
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
      } else if (selectAreaNow || areaRequested) {
        const track = areaRequested ? requestedArea : musicArea?.musicTrack;
        const data = track === void 0 || track === Silence ? void 0 : this.musicTracks?.[track];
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
      if (!context || !effects && !musicEnabled) return;
      if (selectAreaNow || areaRequested || eventRequested || notes?.sectionStarted || sequence?.finished) {
        stopMusic(this.squareOne, start);
        stopMusic(this.squareTwo, start);
        stopVoice(this.triangle, start);
        stopMusic(this.noise, start);
      }
      const squareOneEffect = effects?.squareOne;
      if (squareOneEffect !== void 0) {
        this.playSquareOneEffect(context, start, squareOneEffect);
      }
      const effect = effects?.squareTwo;
      if (effect !== void 0 && start >= this.squareTwoLockedUntil - 1e-9) {
        this.playVoice(context, start, this.squareTwo, effect, (_, rate) => synthesizeSquareTwoCue(effect, rate, this.pitchFactor));
        this.squareTwo.playingMusic = false;
        this.squareTwo.effectUntil = start + (SQUARE_TWO_PROGRAMS[effect].counter - 1) * frameSeconds;
        if (effect === Sfx_ExtraLife) {
          this.squareTwoLockedUntil = this.squareTwo.effectUntil + frameSeconds;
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
        else this.playVoice(context, start, this.triangle, `${divider}:${ticks}:${linearControl}`, (_, rate) => synthesizeTriangleNote(divider, ticks, linearControl, rate, this.pitchFactor));
      }
      if (effects?.noise !== void 0) {
        const flame = effects.noise === Sfx_BowserFlame;
        this.playVoice(context, start, this.noise, effects.noise, (_, rate) => (flame ? synthesizeBowserFlame : synthesizeBrickShatter)(rate, this.pitchFactor));
        this.noise.playingMusic = false;
        this.noise.effectUntil = start + (flame ? BOWSER_FLAME_TICKS : SHATTER_TICKS) * frameSeconds;
      }
      if (notes?.noise && start >= this.noise.effectUntil - 1e-9) {
        const { beat, ticks } = notes.noise;
        if (beat === "rest") stopMusic(this.noise, start);
        else {
          const period = NOISE_PERIODS[beat === "strong" ? 12 : 3];
          const seconds = Math.min(ticks * FRAME_SECONDS, (beat === "long" ? 10 : 2) * 2 / QUARTER_FRAME_RATE);
          this.playVoice(context, start, this.noise, `${beat}:${ticks}`, (_, rate) => synthesizeNoise(rate, seconds, 0, period, () => period, () => 12, this.pitchFactor));
          this.noise.playingMusic = true;
        }
      }
    }
    playSquareOneEffect(context, start, cue) {
      const program = SQUARE_ONE_PROGRAMS[cue];
      const previous = this.squareOnePlayback;
      const elapsed = previous ? (start - previous.start) * NTSC_FRAME_RATE * this.playbackSpeed : 0;
      if (cue === Sfx_PipeDown_Injury && this.squareOne.source && previous && elapsed < previous.program.counter - 1 - 1e-9) {
        const [initial, ...phases] = previous.program.phases;
        const continued = {
          start: previous.start,
          program: {
            divider: previous.program.divider,
            counter: elapsed + program.counter,
            phases: [
              initial,
              ...phases.filter((phase) => phase.frame < elapsed - 1e-9),
              ...program.phases.slice(1).map((phase) => ({ ...phase, frame: phase.frame + elapsed }))
            ]
          },
          controlWrites: previous.controlWrites
        };
        this.squareOnePlayback = continued;
        this.renderSquareOneRemainder(context, start, continued);
      } else {
        this.playVoice(context, start, this.squareOne, cue, (_, rate) => synthesizeSquareOneCue(cue, rate, this.pitchFactor));
        this.squareOnePlayback = { program, start, controlWrites: [] };
      }
      this.squareOne.playingMusic = false;
      this.squareOne.effectUntil = start + (program.counter - 1) * (FRAME_SECONDS / this.playbackSpeed);
    }
    writeSquareOneEffectControl(context, start, sweep) {
      const playback = this.squareOnePlayback;
      if (!playback) return;
      playback.controlWrites.push({ frame: (start - playback.start) * NTSC_FRAME_RATE * this.playbackSpeed, control: 131, sweep });
      this.renderSquareOneRemainder(context, start, playback);
    }
    renderSquareOneRemainder(context, start, playback) {
      const waveform = synthesizePulse(playback.program, context.sampleRate, 1, playback.controlWrites, this.pitchFactor);
      const buffer = context.createBuffer(1, Math.max(1, waveform.length), context.sampleRate);
      buffer.getChannelData(0).set(waveform);
      const offset = Math.max(0, (start - playback.start) * this.playbackSpeed);
      if (offset >= buffer.duration) return;
      this.startVoice(context, start, this.squareOne, buffer, offset);
    }
    playMusicNote(context, start, voice, note, channel, sweep, envelope) {
      if (!note || start < voice.effectUntil - 1e-9) return;
      const { divider, ticks } = note;
      if (divider === null) {
        stopMusic(voice, start);
        return;
      }
      const program = musicPulseProgram(divider, ticks, sweep, envelope);
      this.playVoice(context, start, voice, `${divider}:${ticks}:${sweep}:${envelope}`, (_, rate) => synthesizePulse(program, rate, channel, [], this.pitchFactor));
      if (channel === 1) this.squareOnePlayback = { program, start, controlWrites: [] };
      voice.playingMusic = true;
    }
    playVoice(context, start, voice, cue, synthesize) {
      const key = `${cue}@${this.playbackSpeed}`;
      let buffer = voice.buffers.get(key);
      if (!buffer) {
        const waveform = synthesize(cue, context.sampleRate);
        buffer = context.createBuffer(1, Math.max(1, waveform.length), context.sampleRate);
        buffer.getChannelData(0).set(waveform);
        voice.buffers.set(key, buffer);
      }
      this.startVoice(context, start, voice, buffer);
    }
    startVoice(context, start, voice, buffer, offset = 0) {
      try {
        voice.source?.stop(start);
      } catch {
      }
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = this.playbackSpeed;
      source.connect(context.destination);
      source.onended = () => {
        source.disconnect();
        if (voice.source === source) voice.source = void 0;
      };
      source.start(start, offset);
      voice.source = source;
    }
  };

  // src/movieHeaders.ts
  function getMovieHeaderValue(header, key) {
    const target = key.toLowerCase();
    for (const [k, v] of Object.entries(header)) {
      if (k.toLowerCase() === target) return v;
    }
    return void 0;
  }
  function getMovieHeaderInt(header, key) {
    const value = getMovieHeaderValue(header, key);
    if (value === void 0) return void 0;
    const parsed = Number.parseInt(value, 10);
    return Number.isNaN(parsed) ? void 0 : parsed;
  }
  function isTruthyMovieHeaderFlag(header, key) {
    const value = getMovieHeaderValue(header, key);
    if (value === void 0) return false;
    const normalized = value.trim().toLowerCase();
    return normalized === "true" || normalized === "1";
  }

  // src/bk2.ts
  var BUTTON_BITS = {
    up: Up_Dir,
    down: Down_Dir,
    left: Left_Dir,
    right: Right_Dir,
    start: Start_Button,
    select: Select_Button,
    b: B_Button,
    a: A_Button
  };
  var DEFAULT_LOG_GROUPS = [
    [{ kind: "power" }, { kind: "reset" }],
    [
      { kind: "p1", bit: Up_Dir },
      { kind: "p1", bit: Down_Dir },
      { kind: "p1", bit: Left_Dir },
      { kind: "p1", bit: Right_Dir },
      { kind: "p1", bit: Start_Button },
      { kind: "p1", bit: Select_Button },
      { kind: "p1", bit: B_Button },
      { kind: "p1", bit: A_Button }
    ],
    [
      { kind: "p2", bit: Up_Dir },
      { kind: "p2", bit: Down_Dir },
      { kind: "p2", bit: Left_Dir },
      { kind: "p2", bit: Right_Dir },
      { kind: "p2", bit: Start_Button },
      { kind: "p2", bit: Select_Button },
      { kind: "p2", bit: B_Button },
      { kind: "p2", bit: A_Button }
    ]
  ];
  function mapLogKey(rawKey) {
    const key = rawKey.trim().toLowerCase();
    if (key === "power") return { kind: "power" };
    if (key === "reset") return { kind: "reset" };
    const playerMatch = /^p([12])\s+(.+)$/.exec(key);
    if (playerMatch) {
      const bit2 = BUTTON_BITS[playerMatch[2]];
      if (bit2 !== void 0) {
        return { kind: playerMatch[1] === "1" ? "p1" : "p2", bit: bit2 };
      }
      return { kind: "ignore" };
    }
    const bit = BUTTON_BITS[key];
    if (bit !== void 0) return { kind: "p1", bit };
    return { kind: "ignore" };
  }
  function parseLogKeyGroups(logKeyLine) {
    const spec = logKeyLine.slice(logKeyLine.indexOf(":") + 1).trim();
    const rawGroups = spec.split("#").filter((group) => group.length > 0);
    return rawGroups.map(
      (group) => group.split("|").map((name) => name.trim()).filter((name) => name.length > 0).map(mapLogKey)
    );
  }
  function parseBk2Header(text) {
    const header = {};
    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) continue;
      const match = /^(\S+)\s+(.*)$/.exec(line);
      if (match) header[match[1]] = match[2].trim();
    }
    return header;
  }
  function assertSupportedBk2Header(header) {
    if (isTruthyMovieHeaderFlag(header, "StartsFromSavestate")) {
      throw new Error("BK2 movies that start from a savestate are not supported.");
    }
    if (isTruthyMovieHeaderFlag(header, "StartsFromSaveRam")) {
      throw new Error("BK2 movies that start from save RAM are not supported.");
    }
  }
  function parseBk2InputLog(text) {
    let groups = DEFAULT_LOG_GROUPS;
    const frames = [];
    let inInputSection = false;
    let sawInputMarker = false;
    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line === "[Input]") {
        inInputSection = true;
        sawInputMarker = true;
        continue;
      }
      if (line === "[/Input]") {
        if (sawInputMarker) break;
        continue;
      }
      if (line.startsWith("LogKey:")) {
        const parsed = parseLogKeyGroups(line);
        if (parsed.length > 0) groups = parsed;
        continue;
      }
      if (sawInputMarker && !inInputSection) continue;
      if (!line.startsWith("|")) continue;
      const inner = line.endsWith("|") ? line.slice(1, -1) : line.slice(1);
      const columns = inner.split("|");
      let buttons = 0;
      let buttons2 = 0;
      let power = false;
      let reset = false;
      const groupCount = Math.min(columns.length, groups.length);
      for (let g = 0; g < groupCount; g++) {
        const col = columns[g];
        const actions = groups[g];
        const len = Math.min(col.length, actions.length);
        for (let i = 0; i < len; i++) {
          const ch = col[i];
          if (ch === "." || ch === " ") continue;
          const action = actions[i];
          if (action.kind === "power") power = true;
          else if (action.kind === "reset") reset = true;
          else if (action.kind === "p1") buttons |= action.bit;
          else if (action.kind === "p2") buttons2 |= action.bit;
        }
      }
      frames.push({ buttons, buttons2, power, reset });
    }
    if (frames.length === 0) {
      throw new Error("BK2 input log contains no input frames.");
    }
    return frames;
  }
  async function inflateRaw(compressed) {
    const stream = new DecompressionStream("deflate-raw");
    const writer = stream.writable.getWriter();
    const copy = new Uint8Array(compressed.byteLength);
    copy.set(compressed);
    const writePromise = writer.write(copy).then(() => writer.close());
    const reader = stream.readable.getReader();
    const chunks = [];
    let totalLength = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        totalLength += value.byteLength;
      }
      await writePromise;
    } finally {
      reader.releaseLock();
    }
    const output = new Uint8Array(totalLength);
    let offset = 0;
    for (const chunk of chunks) {
      output.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return output;
  }
  function isZipArchive(bytes) {
    return bytes.byteLength >= 4 && bytes[0] === 80 && bytes[1] === 75 && (bytes[2] === 3 && bytes[3] === 4 || bytes[2] === 5 && bytes[3] === 6);
  }
  function findEndOfCentralDirectory(bytes) {
    const minOffset = Math.max(0, bytes.byteLength - 65557);
    for (let offset = bytes.byteLength - 22; offset >= minOffset; offset--) {
      if (bytes[offset] === 80 && bytes[offset + 1] === 75 && bytes[offset + 2] === 5 && bytes[offset + 3] === 6) {
        return offset;
      }
    }
    return -1;
  }
  async function extractZipEntries(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const eocdOffset = findEndOfCentralDirectory(bytes);
    if (eocdOffset < 0) {
      throw new Error("Invalid BK2 archive: missing ZIP central directory.");
    }
    const entryCount = view.getUint16(eocdOffset + 10, true);
    const cdSize = view.getUint32(eocdOffset + 12, true);
    const cdOffset = view.getUint32(eocdOffset + 16, true);
    if (cdOffset + cdSize > bytes.byteLength) {
      throw new Error("Invalid BK2 archive: ZIP central directory is truncated.");
    }
    const decoder = new TextDecoder("utf-8");
    const entries = /* @__PURE__ */ new Map();
    let cursor = cdOffset;
    for (let i = 0; i < entryCount; i++) {
      if (cursor + 46 > bytes.byteLength || view.getUint32(cursor, true) !== 33639248) {
        throw new Error("Invalid BK2 archive: corrupt ZIP central directory entry.");
      }
      const method = view.getUint16(cursor + 10, true);
      const compressedSize = view.getUint32(cursor + 20, true);
      const nameLen = view.getUint16(cursor + 28, true);
      const extraLen = view.getUint16(cursor + 30, true);
      const commentLen = view.getUint16(cursor + 32, true);
      const localHeaderOffset = view.getUint32(cursor + 42, true);
      const name = decoder.decode(bytes.subarray(cursor + 46, cursor + 46 + nameLen));
      cursor += 46 + nameLen + extraLen + commentLen;
      const normalizedName = name.replace(/^\.\//, "").toLowerCase();
      if (normalizedName !== "input log.txt" && normalizedName !== "header.txt") continue;
      if (localHeaderOffset + 30 > bytes.byteLength || view.getUint32(localHeaderOffset, true) !== 67324752) {
        throw new Error(`Invalid BK2 archive: corrupt local file header for "${name}".`);
      }
      const localNameLen = view.getUint16(localHeaderOffset + 26, true);
      const localExtraLen = view.getUint16(localHeaderOffset + 28, true);
      const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
      const dataEnd = dataStart + compressedSize;
      if (dataEnd > bytes.byteLength) {
        throw new Error(`Invalid BK2 archive: truncated file data for "${name}".`);
      }
      const payload = bytes.subarray(dataStart, dataEnd);
      if (method === 0) {
        entries.set(normalizedName, payload);
      } else if (method === 8) {
        entries.set(normalizedName, await inflateRaw(payload));
      } else {
        throw new Error(`Unsupported ZIP compression method (${method}) for "${name}".`);
      }
    }
    return entries;
  }
  async function parseBk2File(bytes) {
    const decoder = new TextDecoder("utf-8");
    if (isZipArchive(bytes)) {
      const entries = await extractZipEntries(bytes);
      const inputLogBytes = entries.get("input log.txt");
      if (!inputLogBytes) {
        throw new Error('Invalid BK2 archive: missing "Input Log.txt".');
      }
      const headerBytes = entries.get("header.txt");
      const header = headerBytes ? parseBk2Header(decoder.decode(headerBytes)) : {};
      assertSupportedBk2Header(header);
      return {
        frames: parseBk2InputLog(decoder.decode(inputLogBytes)),
        header
      };
    }
    const text = decoder.decode(bytes);
    if (!text.includes("LogKey:") && !text.includes("[Input]")) {
      throw new Error("Invalid BK2 file: expected a BizHawk .bk2 archive or Input Log.txt.");
    }
    return {
      frames: parseBk2InputLog(text),
      header: {}
    };
  }

  // src/fm2.ts
  var FM2_GAMEPAD_BITS = [
    Right_Dir,
    Left_Dir,
    Down_Dir,
    Up_Dir,
    Start_Button,
    Select_Button,
    B_Button,
    A_Button
  ];
  var SI_GAMEPAD = 1;
  var SI_ZAPPER = 2;
  function parseFm2GamepadText(column) {
    let buttons = 0;
    const len = Math.min(column.length, FM2_GAMEPAD_BITS.length);
    for (let i = 0; i < len; i++) {
      const ch = column[i];
      if (ch !== "." && ch !== " ") buttons |= FM2_GAMEPAD_BITS[i];
    }
    return buttons;
  }
  function decodeFm2BinaryGamepad(byte) {
    let buttons = 0;
    if (byte & 1) buttons |= A_Button;
    if (byte & 2) buttons |= B_Button;
    if (byte & 4) buttons |= Select_Button;
    if (byte & 8) buttons |= Start_Button;
    if (byte & 16) buttons |= Up_Dir;
    if (byte & 32) buttons |= Down_Dir;
    if (byte & 64) buttons |= Left_Dir;
    if (byte & 128) buttons |= Right_Dir;
    return buttons;
  }
  function findInputLogOffset(bytes) {
    let offset = 0;
    if (bytes.byteLength >= 3 && bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191) {
      offset = 3;
    }
    while (offset < bytes.byteLength) {
      if (bytes[offset] === 124) return offset;
      const nl = bytes.indexOf(10, offset);
      if (nl < 0) return -1;
      offset = nl + 1;
    }
    return -1;
  }
  function parseFm2Header(text) {
    const header = {};
    for (const rawLine of text.split(/\r?\n/)) {
      if (rawLine.startsWith("|")) break;
      const line = rawLine.trim();
      if (!line) continue;
      const match = /^(\S+)(?:\s+(.*))?$/.exec(line);
      if (match) header[match[1]] = (match[2] ?? "").trim();
    }
    return header;
  }
  function assertSupportedFm2Header(header) {
    const savestate = getMovieHeaderValue(header, "savestate");
    const startsFromSavestate = getMovieHeaderValue(header, "startsFromSavestate");
    if (savestate !== void 0 && savestate.length > 0 || startsFromSavestate === "1") {
      throw new Error("FM2 movies that start from a savestate are not supported.");
    }
  }
  function parseFm2Text(text) {
    const header = parseFm2Header(text);
    assertSupportedFm2Header(header);
    const fourscore = getMovieHeaderInt(header, "fourscore") === 1;
    const port0 = getMovieHeaderInt(header, "port0") ?? SI_GAMEPAD;
    const port1 = getMovieHeaderInt(header, "port1") ?? SI_GAMEPAD;
    const maxFrames = getMovieHeaderInt(header, "length");
    const p1Enabled = fourscore || port0 === SI_GAMEPAD;
    const p2Enabled = fourscore || port1 === SI_GAMEPAD;
    const frames = [];
    for (const rawLine of text.split(/\r?\n/)) {
      if (maxFrames !== void 0 && maxFrames >= 0 && frames.length >= maxFrames) break;
      const line = rawLine.replace(/\r$/, "");
      if (!line.startsWith("|")) continue;
      const trimmedEnd = line.trimEnd();
      const inner = trimmedEnd.endsWith("|") ? trimmedEnd.slice(1, -1) : line.slice(1);
      const columns = inner.split("|");
      if (columns.length < 2) continue;
      const command = Number.parseInt(columns[0].trim(), 10);
      if (Number.isNaN(command)) continue;
      const reset = (command & 1) !== 0;
      const power = (command & 2) !== 0;
      const buttons = p1Enabled && columns[1] !== void 0 ? parseFm2GamepadText(columns[1]) : 0;
      const buttons2 = p2Enabled && columns[2] !== void 0 ? parseFm2GamepadText(columns[2]) : 0;
      frames.push({ buttons, buttons2, power, reset });
    }
    if (frames.length === 0) {
      throw new Error("FM2 file contains no input frames.");
    }
    return { frames, header };
  }
  function portBinarySize(portType) {
    if (portType === SI_GAMEPAD) return 1;
    if (portType === SI_ZAPPER) return 12;
    return 0;
  }
  function parseFm2Binary(bytes, inputOffset, header) {
    const fourscore = getMovieHeaderInt(header, "fourscore") === 1;
    const port0 = getMovieHeaderInt(header, "port0") ?? SI_GAMEPAD;
    const port1 = getMovieHeaderInt(header, "port1") ?? SI_GAMEPAD;
    const maxFrames = getMovieHeaderInt(header, "length");
    const recordSize = fourscore ? 1 + 4 : 1 + portBinarySize(port0) + portBinarySize(port1);
    const dataStart = inputOffset + 1;
    const availableRecords = Math.floor(Math.max(0, bytes.byteLength - dataStart) / recordSize);
    const frameCount = maxFrames !== void 0 && maxFrames >= 0 ? Math.min(availableRecords, maxFrames) : availableRecords;
    const frames = [];
    let cursor = dataStart;
    for (let i = 0; i < frameCount; i++) {
      const command = bytes[cursor++];
      const reset = (command & 1) !== 0;
      const power = (command & 2) !== 0;
      let buttons = 0;
      let buttons2 = 0;
      if (fourscore) {
        buttons = decodeFm2BinaryGamepad(bytes[cursor]);
        buttons2 = decodeFm2BinaryGamepad(bytes[cursor + 1]);
        cursor += 4;
      } else {
        if (port0 === SI_GAMEPAD) buttons = decodeFm2BinaryGamepad(bytes[cursor]);
        cursor += portBinarySize(port0);
        if (port1 === SI_GAMEPAD) buttons2 = decodeFm2BinaryGamepad(bytes[cursor]);
        cursor += portBinarySize(port1);
      }
      frames.push({ buttons, buttons2, power, reset });
    }
    if (frames.length === 0) {
      throw new Error("FM2 file contains no input frames.");
    }
    return { frames, header };
  }
  var FM2_HEADER_KEYS = /* @__PURE__ */ new Set([
    "version",
    "emuversion",
    "rerecordcount",
    "palflag",
    "romfilename",
    "romchecksum",
    "guid",
    "fourscore",
    "port0",
    "port1",
    "port2"
  ]);
  function isFm2Content(bytes) {
    const inputOffset = findInputLogOffset(bytes);
    if (inputOffset < 0) return false;
    const decoder = new TextDecoder("utf-8");
    const headerText = decoder.decode(bytes.subarray(0, inputOffset));
    const header = parseFm2Header(headerText);
    for (const key of Object.keys(header)) {
      if (FM2_HEADER_KEYS.has(key.toLowerCase())) return true;
    }
    const lineEnd = bytes.indexOf(10, inputOffset);
    const firstFrameLine = decoder.decode(
      bytes.subarray(inputOffset, lineEnd < 0 ? Math.min(bytes.byteLength, inputOffset + 128) : lineEnd)
    );
    return /^\|\s*\d+\|/.test(firstFrameLine);
  }
  function parseFm2File(bytes) {
    const inputOffset = findInputLogOffset(bytes);
    if (inputOffset < 0) {
      throw new Error("Invalid FM2 file: missing input log.");
    }
    const decoder = new TextDecoder("utf-8");
    const header = parseFm2Header(decoder.decode(bytes.subarray(0, inputOffset)));
    assertSupportedFm2Header(header);
    if (getMovieHeaderInt(header, "binary") === 1) {
      return parseFm2Binary(bytes, inputOffset, header);
    }
    return parseFm2Text(decoder.decode(bytes));
  }

  // src/movie.ts
  var POWER_ON_BOOT_FRAMES = 7;
  function movieBootFrames(header) {
    const core = getMovieHeaderValue(header, "core")?.trim().toLowerCase();
    const newPpu = getMovieHeaderValue(header, "newppu")?.trim();
    const hasVersion = getMovieHeaderValue(header, "version") !== void 0;
    const hasMovieVersion = getMovieHeaderValue(header, "movieversion") !== void 0;
    if (core === "quicknes") {
      return POWER_ON_BOOT_FRAMES - 1;
    }
    if (newPpu === "0" || hasVersion && !hasMovieVersion && newPpu !== "1") {
      return POWER_ON_BOOT_FRAMES + 1;
    }
    return POWER_ON_BOOT_FRAMES;
  }
  var MoviePlayer = class {
    constructor(movie, options = {}) {
      this.frameIndex = 0;
      this.movie = movie;
      this.bootFrames = options.bootFrames !== void 0 ? Math.max(0, Math.floor(options.bootFrames)) : movieBootFrames(movie.header);
      this.areaInitLagFrames = options.areaInitLagFrames !== void 0 ? Math.max(0, Math.floor(options.areaInitLagFrames)) : 1;
      this.lagFramesRemaining = this.bootFrames;
    }
    get resolvedBootFrames() {
      return this.bootFrames;
    }
    get resolvedAreaInitLagFrames() {
      return this.areaInitLagFrames;
    }
    get finished() {
      return this.frameIndex >= this.movie.frames.length;
    }
    step(game, audio, callbacks) {
      if (this.finished) return void 0;
      const frame = this.movie.frames[this.frameIndex++];
      if (frame.power) {
        callbacks?.onPower?.();
        this.lagFramesRemaining = Math.max(0, this.bootFrames - 1);
        return { frame, ranNmi: false };
      }
      if (this.lagFramesRemaining > 0) {
        this.lagFramesRemaining--;
        return { frame, ranNmi: false };
      }
      if (frame.reset) {
        game.reset();
        callbacks?.onReset?.();
      }
      if (audio) {
        game.stepWithAudio(frame.buttons, audio, frame.buttons2);
      } else {
        game.step(frame.buttons, false, frame.buttons2);
      }
      if ((game.initializedAreaOnLastStep || game.nmiOverranOnLastStep) && this.areaInitLagFrames > 0) {
        this.lagFramesRemaining = this.areaInitLagFrames;
      }
      return { frame, ranNmi: true };
    }
  };
  async function parseMovieFile(bytes, fileName) {
    if (isZipArchive(bytes)) {
      return parseBk2File(bytes);
    }
    const lowerName = fileName?.toLowerCase() ?? "";
    if (lowerName.endsWith(".fm2")) {
      return parseFm2File(bytes);
    }
    if (lowerName.endsWith(".bk2")) {
      return parseBk2File(bytes);
    }
    const text = new TextDecoder("utf-8").decode(bytes);
    if (text.includes("LogKey:") || text.includes("[Input]")) {
      return parseBk2File(bytes);
    }
    if (isFm2Content(bytes)) {
      return parseFm2File(bytes);
    }
    throw new Error("Unsupported movie file: expected a .bk2, .fm2, or Input Log.txt file.");
  }

  // src/airBubbles.ts
  var BUBBLE_INACTIVE_Y = 248;
  var bubbleRise = [255, 80];
  var bubbleDelays = [64, 32];
  var AirBubbles = class {
    constructor(randomLowBit, entrance) {
      this.randomLowBit = randomLowBit;
      this.slots = Array.from({ length: 3 }, () => ({ x: 0, y: 0, fraction: 0 }));
      this.visible = [];
      this.timer = 4;
      this.firstPass = true;
      this.positionBubble(this.slots[0], entrance);
      this.moveBubble(this.slots[0], 249);
    }
    get sprites() {
      return this.visible;
    }
    step(player, scrollX, timersRunning, spriteOffsets) {
      if (!this.firstPass && timersRunning && this.timer > 0) this.timer--;
      this.firstPass = false;
      this.visible.length = 0;
      for (let slot = this.slots.length - 1; slot >= 0; slot--) {
        const bubble = this.slots[slot];
        const random = this.randomLowBit(slot + 1);
        if (bubble.y === BUBBLE_INACTIVE_Y) {
          if (this.timer !== 0) continue;
          this.positionBubble(bubble, player);
          this.timer = bubbleDelays[random];
        }
        this.moveBubble(bubble, bubbleRise[random]);
        const x = bubble.x - scrollX;
        if (player.y >= 0 && player.y < 256 && bubble.y < 240 && x > 0 && x <= 255) {
          const sprite = { x, y: bubble.y };
          if (spriteOffsets) sprite.oamOffset = spriteOffsets[slot];
          this.visible.push(sprite);
        }
      }
    }
    positionBubble(bubble, player) {
      bubble.x = player.x + (player.facingLeft ? 0 : 9);
      bubble.y = player.y + 8 & 255;
    }
    moveBubble(bubble, rise) {
      const fraction = bubble.fraction - rise;
      bubble.fraction = fraction & 255;
      const y = bubble.y + (fraction >> 8) & 255;
      bubble.y = y < 32 ? BUBBLE_INACTIVE_Y : y;
    }
  };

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
    get hasPendingVramUpdates() {
      return this.vramBuffer.length !== 0;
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
      this.preloadSetsRemaining = 12;
    }
    get lastStepTask() {
      return this._lastStepTask;
    }
    preload() {
      while (this.queuePreloadSet()) this.upload();
    }
    queuePreloadSet() {
      if (this.preloadSetsRemaining === 0) return false;
      if (this.tasks.remainingTasks !== 0 || this.tasks.hasPendingVramUpdates) {
        throw new Error("Finish parser tasks and upload pending VRAM before queuing the next preload set");
      }
      while (this.tasks.step() !== 0) {
      }
      this.preloadSetsRemaining--;
      return true;
    }
    upload() {
      const updates = this.tasks.takeVramUpdates();
      if (updates[0] === 0) return false;
      this.nametable.applyVramUpdates(updates);
      return true;
    }
    step(scrollAmount, runParser = true) {
      this._lastStepTask = void 0;
      this.scrollSinceSet += scrollAmount;
      if (!runParser) return;
      if (this.tasks.remainingTasks === 0) {
        if (this.scrollSinceSet < 32) return;
        this.scrollSinceSet -= 32;
      }
      this._lastStepTask = this.tasks.step();
    }
  };

  // src/nmiEstimate.ts
  var DEFAULT_NMI_ESTIMATE_PARAMS = {
    budget: 23810,
    playerCrouchNoScroll: 2965,
    playerNoScrollLockedOrStill: 2971,
    playerGrounded: 3223,
    playerAirborne: 3117,
    hitShattered: 1583,
    hitShatteredWithCoin: 2955,
    hitBumped: 1034,
    coinCollected: 809,
    fireballNonFiery: 28,
    fireballBase: 99,
    fireballSpawn: 112,
    fireballExplosionActive: 160,
    fireballExplosionDone: 106,
    fireballActive: 1251,
    fireballBounced: 62,
    fireballErased: 1125,
    fireballSpawnedExtra: 59,
    fireballHitExtra: 282,
    fireballHitCheckFallback: 432,
    fireballHitCheckBase: 173,
    fireballHitCheckPlatform: 62,
    fireballHitCheckFlattened: 37,
    fireballHitCheckMasked: 54,
    fireballHitCheckLeft: 31,
    fireballHitCheckRight: 68,
    fireballHitCheckOverlap: 99,
    airBubble: 573,
    enemyBase: 259,
    enemyEmptySlot: 217,
    enemyEmptySlotSpecial: 107,
    enemyEmptySlotNoLoad: 10,
    enemyBowserDisguise: 2237,
    enemyBowserEven: 3339,
    enemyBowserOdd: 2882,
    enemyBowserJump: 296,
    enemyBowserFlame: 1723,
    enemyFirebarOffscreen: 531,
    enemyFirebarLong: 5845,
    enemyFirebarShort: 3250,
    enemyFirebarBall: 20,
    enemyPipePlant: 1960,
    enemyPodobooHigh: 2202,
    enemyPodobooLow: 2250,
    enemyHammerBro: 2676,
    enemyBulletBillCannon: 23,
    enemyBulletBill: 2286,
    enemyLakitu: 2687,
    enemySpiny: 2441,
    enemyBlooberCheep: 2054,
    enemyParatroopaOffscreen: 2366,
    enemyParatroopa: 2676,
    enemyBalanceLift: 2056,
    enemySmallLiftOnscreen: 1540,
    enemySmallLiftOffscreen: 1290,
    enemyPlatformOnscreen: 2008,
    enemyPlatformOffscreen: 1666,
    enemyJumpspring: 1398,
    enemyVineSpecial: 1789,
    enemyVine: 224,
    enemyRetainer: 1e3,
    enemyNoRun: 10,
    enemyCastleFlag: 610,
    enemyOrdinaryPowerUp: 1500,
    enemyNormalDefeatedOffscreen: 2085,
    enemyNormalDefeated: 2229,
    enemyNormalSliding: 2763,
    enemyNormalStunned: 2428,
    enemyNormalOffscreenFar: 2497,
    enemyNormalOffscreen: 2432,
    enemyNormalBase: 2695,
    enemyNormalPairOdd: 85,
    enemyNormalPairEven: 10,
    enemyFallback: 187,
    enemyScorePopup: 96,
    enemySpawned: 398,
    enemySpawnedPipePlant: 215,
    enemyPipePlantErased: 1840,
    enemyPipePlantDefeatedVisible: 1996,
    enemyPipePlantDefeatedHidden: 1232,
    enemyPipePlantVisibleOnscreen: 1987,
    enemyPipePlantVisibleOffscreen: 1845,
    enemyPipePlantHiddenOnscreen: 1269,
    enemyPipePlantHiddenOffscreen: 1093,
    enemyPipePlantEvenExtra: 138,
    enemyVineShort: 10,
    cannonBase: 152,
    cannonWater: 251,
    cannonBillLaunched: 2148,
    cannonBillUnlaunched: 2151,
    cannonBillErased: 617,
    cannonSpawn: 49,
    playerGfxThrowing: 1791,
    playerGfxNormal: 1333,
    blockBase: 108,
    blockActive: 976,
    blockActiveHas: 115,
    blockShattered: 1368,
    blockWroteTile: 277,
    miscBase: 146,
    miscHammerUnpositioned: 167,
    miscHammerOffscreen: 1091,
    miscHammerAirborneHit: 1197,
    miscHammerAirborne: 1081,
    miscHammerCharging: 917,
    miscCoinExpired: 58,
    miscCoin: 796,
    timerBase: 107,
    timerWrote: 532,
    colorWrote: 265,
    parserTask73: 2522,
    parserTask6215: 2110,
    parserTask4: 145,
    parserTask0: 651,
    parserPendingRemoval: 15,
    parserIdle: 61,
    slotFiveIdle: 157,
    slotFiveActiveBase: 1343,
    slotFiveActivePhase: 59,
    slotFiveFlower: 1372,
    slotFiveOther: 1796
  };
  function computeNmiEstimateBreakdown(input, params) {
    if (input.suppressed) {
      return {
        overran: false,
        total: 0,
        budget: params.budget,
        playerControl: 0,
        fireball: 0,
        enemy: 0,
        playerGfx: 0,
        block: 0,
        misc: 0,
        cannon: 0,
        timer: 0,
        parser: 0
      };
    }
    const hitCost = input.hitThisStep === "shattered" ? input.shatteredWithCoinAbove ? params.hitShatteredWithCoin : params.hitShattered : input.hitThisStep === "bumped" ? params.hitBumped : 0;
    const playerControl = (input.isCrouching && !input.scrolledThisStep ? params.playerCrouchNoScroll : !input.scrolledThisStep && (input.scrollLocked || input.playerXSpeed === 0) ? params.playerNoScrollLockedOrStill : input.playerState === 0 ? params.playerGrounded : params.playerAirborne) + hitCost + (input.collectedCoins ?? 0) * params.coinCollected;
    const f = input.fireball;
    const fireball = f.nonFiery ? params.fireballNonFiery : params.fireballBase + f.spawned * params.fireballSpawn + f.explosionActive * params.fireballExplosionActive + f.explosionDone * params.fireballExplosionDone + f.active * params.fireballActive + f.bounced * params.fireballBounced + f.erased * params.fireballErased + f.spawnedActive * params.fireballSpawnedExtra + f.hit * params.fireballHitExtra + f.hitCheckFallback * params.fireballHitCheckFallback + f.hitCheckRuns * params.fireballHitCheckBase + f.hitCheckPlatform * params.fireballHitCheckPlatform + f.hitCheckFlattened * params.fireballHitCheckFlattened + f.hitCheckMasked * params.fireballHitCheckMasked + f.hitCheckLeft * params.fireballHitCheckLeft + f.hitCheckRight * params.fireballHitCheckRight + f.hitCheckOverlap * params.fireballHitCheckOverlap + input.airBubbleSlots * params.airBubble;
    const e = input.enemy;
    const enemy = params.enemyBase + e.empty * params.enemyEmptySlot + e.emptySpecial * params.enemyEmptySlotSpecial + e.emptyNoLoad * params.enemyEmptySlotNoLoad + e.bowserDisguise * params.enemyBowserDisguise + e.bowserEven * params.enemyBowserEven + e.bowserOdd * params.enemyBowserOdd + e.bowserJump * params.enemyBowserJump + e.bowserFlame * params.enemyBowserFlame + e.firebarOffscreen * params.enemyFirebarOffscreen + e.firebarLong * params.enemyFirebarLong + e.firebarShort * params.enemyFirebarShort + e.firebarBalls * params.enemyFirebarBall + e.pipePlant * params.enemyPipePlant + e.podobooHigh * params.enemyPodobooHigh + e.podobooLow * params.enemyPodobooLow + e.hammerBro * params.enemyHammerBro + e.bulletBillCannon * params.enemyBulletBillCannon + e.bulletBill * params.enemyBulletBill + e.lakitu * params.enemyLakitu + e.spiny * params.enemySpiny + e.blooberCheep * params.enemyBlooberCheep + e.paratroopaOffscreen * params.enemyParatroopaOffscreen + e.paratroopa * params.enemyParatroopa + e.balanceLift * params.enemyBalanceLift + e.smallLiftOnscreen * params.enemySmallLiftOnscreen + e.smallLiftOffscreen * params.enemySmallLiftOffscreen + e.platformOnscreen * params.enemyPlatformOnscreen + e.platformOffscreen * params.enemyPlatformOffscreen + e.jumpspring * params.enemyJumpspring + e.vineSpecial * params.enemyVineSpecial + e.vine * params.enemyVine + e.retainer * params.enemyRetainer + e.noRun * params.enemyNoRun + e.castleFlag * params.enemyCastleFlag + e.ordinaryPowerUp * params.enemyOrdinaryPowerUp + e.normalDefeatedOffscreen * params.enemyNormalDefeatedOffscreen + e.normalDefeated * params.enemyNormalDefeated + e.normalSliding * params.enemyNormalSliding + e.normalStunned * params.enemyNormalStunned + e.normalOffscreenFar * params.enemyNormalOffscreenFar + e.normalOffscreen * params.enemyNormalOffscreen + e.normalBase * params.enemyNormalBase + e.normalPairOdd * params.enemyNormalPairOdd + e.normalPairEven * params.enemyNormalPairEven + e.fallback * params.enemyFallback + e.scorePopup * params.enemyScorePopup + e.spawned * params.enemySpawned + e.spawnedPipePlant * params.enemySpawnedPipePlant + e.pipePlantErased * params.enemyPipePlantErased + e.pipePlantDefeatedVisible * params.enemyPipePlantDefeatedVisible + e.pipePlantDefeatedHidden * params.enemyPipePlantDefeatedHidden + e.pipePlantVisibleOnscreen * params.enemyPipePlantVisibleOnscreen + e.pipePlantVisibleOffscreen * params.enemyPipePlantVisibleOffscreen + e.pipePlantHiddenOnscreen * params.enemyPipePlantHiddenOnscreen + e.pipePlantHiddenOffscreen * params.enemyPipePlantHiddenOffscreen + e.pipePlantEvenExtra * params.enemyPipePlantEvenExtra + e.vineShort * params.enemyVineShort + slotFivePowerUpCycles(input, params);
    const playerGfx = input.throwingRows !== 0 ? params.playerGfxThrowing : params.playerGfxNormal;
    const block = params.blockBase + (input.steppedActiveBlock ? params.blockActive + (input.hasActiveBlock ? params.blockActiveHas : 0) : 0) + input.steppedShatteredCount * params.blockShattered + (input.wroteBlockTileThisStep && input.hitThisStep === void 0 ? params.blockWroteTile : 0);
    const timer = params.timerBase + (input.timerWroteThisStep ? params.timerWrote : 0) + (input.colorWroteThisStep ? params.colorWrote : 0);
    const task = input.parserTask;
    const parser = task === 7 || task === 3 ? params.parserTask73 : task === 6 || task === 2 || task === 5 || task === 1 ? params.parserTask6215 : task === 4 ? params.parserTask4 : task === 0 ? params.parserTask0 : input.hasPendingRemoval ? params.parserPendingRemoval : params.parserIdle;
    const m = input.misc;
    const misc = params.miscBase + m.hammerUnpositioned * params.miscHammerUnpositioned + m.hammerOffscreen * params.miscHammerOffscreen + m.hammerAirborneHit * params.miscHammerAirborneHit + m.hammerAirborne * params.miscHammerAirborne + m.hammerCharging * params.miscHammerCharging + m.coinExpired * params.miscCoinExpired + m.coin * params.miscCoin;
    const c = input.cannon;
    const cannon = c.water ? params.cannonWater : params.cannonBase + c.billLaunched * params.cannonBillLaunched + c.billUnlaunched * params.cannonBillUnlaunched + c.billErased * params.cannonBillErased + c.spawned * params.cannonSpawn;
    const total = playerControl + fireball + enemy + playerGfx + block + misc + cannon + timer + parser;
    return {
      overran: total >= params.budget,
      total,
      budget: params.budget,
      playerControl,
      fireball,
      enemy,
      playerGfx,
      block,
      misc,
      cannon,
      timer,
      parser
    };
  }
  function slotFivePowerUpCycles(input, params) {
    const state = input.slotFiveState;
    if (state === void 0) return 0;
    if (state < 6) return params.slotFiveIdle;
    if (state < 128) {
      return params.slotFiveActiveBase + ((input.slotFivePhase & 3) === 0 ? params.slotFiveActivePhase : 0);
    }
    return input.slotFiveIsFlower ? params.slotFiveFlower : params.slotFiveOther;
  }

  // src/miscObjects.ts
  var JumpingCoin = class {
    constructor(x, y, residue) {
      this.x = x;
      this.y = y;
      this.ySpeed = -5;
      this.state = 1;
      this.yPositionFraction = residue.yPositionFraction;
      this.yMoveForce = residue.yMoveForce;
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
  function hasOffscreenBits(x, y, rightLimit) {
    return x <= 0 || x >= rightLimit || y < -7 || y >= 224;
  }
  function buildMiscCollisionBox(hammerX, hammerY, screenLeftX, refX) {
    let ulX = hammerX - screenLeftX & 255;
    let drX = ulX + 8 & 255;
    const midX = screenLeftX + 128 & 65535;
    if ((refX & 65535) < midX) {
      if (ulX >= 160) {
        if (drX >= 128) drX = 0;
        ulX = 0;
      }
    } else if (drX < 128) {
      if (ulX < 128) ulX = 255;
      drX = 255;
    }
    return { left: screenLeftX + ulX, right: screenLeftX + drX, top: hammerY, bottom: hammerY + 8 };
  }
  var Hammer = class {
    constructor(readOwner, residue) {
      this.readOwner = readOwner;
      this.residue = residue;
      this.state = 16;
      this.boxScreenLeftX = 0;
      this.positioned = false;
      this.y = 0;
      this.xSpeed = 0;
      this.ySpeed = 0;
      this.x = residue.x;
      this.xPositionFraction = residue.xPositionFraction;
      this.yPositionFraction = residue.yPositionFraction;
      this.yMoveForce = residue.yMoveForce;
    }
    step(frame, screenLeftX, offscreenBitsSet, refX, player, checkContact = (frame & 1) !== 0) {
      if (!player?.isFrozen) {
        if (this.state === 1) {
          imposeGravity(this, 16, 4);
          moveObjectHorizontally(this);
          if (checkContact && !offscreenBitsSet && this.collisionBox && player) {
            const box = this.collisionBox;
            const scroll = screenLeftX - this.boxScreenLeftX;
            const overlap = boxesOverlap(
              { ...box, left: box.left + scroll, right: box.right + scroll },
              player.collisionBoxForLateContact(screenLeftX),
              true
            );
            if (overlap) {
              if (!this.residue.collisionFlag) {
                this.residue.collisionFlag = true;
                this.xSpeed = -this.xSpeed;
                player.takeEnemyHit();
              }
            } else {
              this.residue.collisionFlag = false;
            }
          }
        } else {
          const owner = this.readOwner();
          if (this.state === 2) {
            if (owner.throwingHammer) owner.throwingHammer = false;
            this.xSpeed = owner.movingDirection === Right_Dir ? 16 : -16;
            this.ySpeed = -2;
          }
          this.state--;
          this.x = owner.x + 2;
          this.y = owner.y - 10 & 255;
          this.positioned = true;
        }
        this.residue.x = this.x;
        this.residue.xPositionFraction = this.xPositionFraction;
        this.residue.yPositionFraction = this.yPositionFraction;
        this.residue.yMoveForce = this.yMoveForce;
      }
      const x = this.x - screenLeftX;
      if (!this.positioned) return;
      if (hasOffscreenBits(x, this.y, 248)) return false;
      this.boxScreenLeftX = screenLeftX;
      this.collisionBox = buildMiscCollisionBox(this.x, this.y, screenLeftX, refX);
      return { x: this.x, y: this.y, pose: this.state === 1 && !player?.isFrozen ? frame >> 2 & 3 : 0 };
    }
  };
  var MiscObjects = class {
    constructor(_params = DEFAULT_NMI_ESTIMATE_PARAMS, blockSlotX = [0, 0, 0, 0], glitches = DEFAULT_GLITCH_TOGGLES) {
      this.blockSlotX = blockSlotX;
      this.glitches = glitches;
      this.slots = new Array(9).fill(void 0);
      this.hammerOwnerSlots = new Uint8Array(this.slots.length);
      this.lastCoinSlot = 0;
      this.slotResidue = Array.from({ length: 9 }, () => ({
        x: 0,
        xPositionFraction: 0,
        yPositionFraction: 0,
        yMoveForce: 0,
        collisionFlag: false
      }));
      this.offscreenBitsSet = false;
      this.visible = [];
      this.visibleHammers = [];
      this.stagedHammerOamWrites = [];
      this._estimateCounts = emptyMiscCounts();
    }
    /** Work counts for the last step; the engine prices them (see `nmiEstimate.ts`). */
    get estimateCounts() {
      return this._estimateCounts;
    }
    get sprites() {
      return this.visible;
    }
    get hammers() {
      return this.visibleHammers;
    }
    get hammerOamWrites() {
      return this.stagedHammerOamWrites;
    }
    readProbeSpillByte(address) {
      if (address >= 1710 && address <= 1718) return this.hammerOwnerSlots[address - 1710];
      if (address === 1719) return this.lastCoinSlot;
      if (address >= 1726 && address <= 1734) return Number(this.slotResidue[address - 1726].collisionFlag);
    }
    spawnCoin(blockX, blockY) {
      const free = this.slots.lastIndexOf(void 0);
      const slot = free >= 6 ? free : 8;
      this.lastCoinSlot = slot;
      const residue = this.slotResidue[slot];
      residue.x = blockX + 5;
      this.slots[slot] = new JumpingCoin(residue.x, blockY - 16, residue);
    }
    spawnHammer(owner, random, enemySlotOccupied, ownerSlot = 0) {
      const slot = random & 7 || random & 8;
      if (this.slots[slot] !== void 0 || enemySlotOccupied(4 + Math.floor(slot / 3))) return false;
      this.hammerOwnerSlots[slot] = ownerSlot;
      this.slots[slot] = new Hammer(typeof owner === "function" ? owner : () => owner, this.slotResidue[slot]);
      return true;
    }
    step(frame, scrollAmount, screenLeftX = 0, player, spriteBases) {
      this.visible.length = 0;
      this.visibleHammers.length = 0;
      this.stagedHammerOamWrites.length = 0;
      const counts = emptyMiscCounts();
      this._estimateCounts = counts;
      const oddFrame = (frame & 1) !== 0;
      for (let i = this.slots.length - 1; i >= 0; i--) {
        const object = this.slots[i];
        if (object === void 0) continue;
        const oamOffset = spriteBases === void 0 ? void 0 : spriteBases[Math.floor(i / 3)] + i % 3 * 8;
        if (object instanceof Hammer) {
          const airborne = object.state === 1;
          const checkContact = !this.glitches.alternatingFrameCollisions || oddFrame;
          const checkHit = airborne && oddFrame && !this.offscreenBitsSet && !player?.isFrozen;
          const refX = i < 4 ? this.blockSlotX[i] ?? 0 : this.slotResidue[i - 4].x;
          const sprite = object.step(frame, screenLeftX, this.offscreenBitsSet, refX, player, checkContact);
          if (sprite === void 0) counts.hammerUnpositioned++;
          else if (sprite === false) counts.hammerOffscreen++;
          else if (airborne) {
            if (checkHit) counts.hammerAirborneHit++;
            else counts.hammerAirborne++;
          } else counts.hammerCharging++;
          if (sprite !== void 0) this.offscreenBitsSet = hasOffscreenBits(object.x - screenLeftX, object.y, 232);
          if (sprite !== void 0 && oamOffset !== void 0) this.stagedHammerOamWrites.push(oamOffset);
          if (sprite === false) this.slots[i] = void 0;
          else if (sprite) {
            if (oamOffset !== void 0) sprite.oamOffset = oamOffset;
            this.visibleHammers.push(sprite);
          }
        } else {
          const alive = object.tick(frame, scrollAmount);
          const residue = this.slotResidue[i];
          residue.x = object.x;
          residue.yPositionFraction = object.yPositionFraction;
          residue.yMoveForce = object.yMoveForce;
          if (!alive) {
            this.slots[i] = void 0;
            counts.coinExpired++;
          } else {
            this.offscreenBitsSet = hasOffscreenBits(object.x - screenLeftX, object.y, 232);
            const sprite = { x: object.x, y: object.y, spinFrame: object.state === 1 ? frame >> 1 & 3 : void 0 };
            if (oamOffset !== void 0) sprite.oamOffset = oamOffset;
            this.visible.push(sprite);
            counts.coin++;
          }
        }
      }
    }
  };
  function emptyMiscCounts() {
    return {
      hammerUnpositioned: 0,
      hammerOffscreen: 0,
      hammerAirborneHit: 0,
      hammerAirborne: 0,
      hammerCharging: 0,
      coinExpired: 0,
      coin: 0
    };
  }

  // src/enemyActors/tablesAndBoxes.ts
  var ORDINARY_ENEMY_SLOTS = 5;
  var MASKED_ENEMY_BOX = { left: 255, right: 255, top: 255, bottom: 255 };
  var FIREWORKS_INTERVAL = 32;
  var CastleFlagSlot = /* @__PURE__ */ Symbol("CastleFlagSlot");
  var FireworkSlot = /* @__PURE__ */ Symbol("FireworkSlot");
  var OrdinaryPowerUpSlot = /* @__PURE__ */ Symbol("OrdinaryPowerUpSlot");
  var bowserPatrolRanges = new Uint8Array(4);
  var bowserFlameTimers = new Uint8Array(8);
  var bowserFlameHeights = new Uint8Array(4);
  var frenzyHeights = new Uint8Array(8);
  var flyingFishOffsets = new Uint8Array(16);
  var flyingFishSpeeds = new Uint8Array(12);
  var flyingFishDelays = new Uint8Array(4);
  var flyingFishForceThresholds = new Uint8Array(16);
  var bowserIdentities = [Goomba, GreenKoopa, BuzzyBeetle, Spiny, Lakitu, Bloober, HammerBro, Bowser];
  var bridgeCollapseData = new Uint8Array(15);
  var firebarOffsetsFlat = new Uint8Array(99);
  var firebarOffsets = Array.from({ length: 11 }, (_, row) => firebarOffsetsFlat.subarray(row * 9, (row + 1) * 9));
  var firebarMirror = new Uint8Array(4);
  function loadEnemyTablesData(prgRom) {
    flyingFishOffsets.set(prgRom.subarray(17544, 17560));
    flyingFishSpeeds.set(prgRom.subarray(17560, 17572));
    flyingFishDelays.set(prgRom.subarray(17572, 17576));
    bowserFlameHeights.set(prgRom.subarray(17821, 17825));
    frenzyHeights.set(prgRom.subarray(18066, 18074));
    firebarOffsetsFlat.set(prgRom.subarray(19655, 19754));
    firebarMirror.set(prgRom.subarray(19754, 19758));
    flyingFishForceThresholds.set(prgRom.subarray(20181, 20197));
    bridgeCollapseData.set(prgRom.subarray(20445, 20460));
    bowserPatrolRanges.set(prgRom.subarray(20577, 20581));
    bowserFlameTimers.set(prgRom.subarray(20945, 20953));
  }
  function savedEnemyBoxInView(screenX, y) {
    return screenX >= -7 && screenX <= 255 && y >= -15 && y < 240;
  }
  function nearFirebarPoint(a, b) {
    return Math.abs((a - b + 128 & 255) - 128) < 8;
  }
  function limitedLeftBound(screenLeftX) {
    const low = screenLeftX & 255;
    const page = screenLeftX >> 8;
    const added = low + 57;
    const sub = (added & 255) - 72 - (added > 255 ? 0 : 1);
    return page - (sub < 0 ? 1 : 0) << 8 | sub & 255;
  }
  function koopaBox(x, y) {
    return { left: x + 2, top: y + 9, right: x + 14, bottom: y + 21 };
  }
  function smallEnemyBox(x, y) {
    return { left: x + 3, top: y + 14, right: x + 13, bottom: y + 20 };
  }
  function flameBox(x, y) {
    return { left: x + 6, top: y + 4, right: x + 10, bottom: y + 8 };
  }
  function clipEnemyBox(box, screenLeftX) {
    const screenRightX = screenLeftX + 255;
    return {
      ...box,
      left: Math.min(Math.max(box.left, screenLeftX), screenRightX),
      right: Math.min(Math.max(box.right, screenLeftX), screenRightX)
    };
  }
  function retainedKoopaMotion(koopa) {
    const { xSpeed, ySpeed, xPositionFraction, yPositionFraction, yMoveForce, movingDirection, intervalTimer } = koopa;
    return { xSpeed, ySpeed, xPositionFraction, yPositionFraction, yMoveForce, movingDirection, intervalTimer };
  }
  function checkpointEnemyY(y) {
    return y & ~255 | y + 8 & 255;
  }
  var RETAINED_ENEMY_BOX_OFFSETS = [
    [2, 8, 14, 32],
    [3, 20, 13, 32],
    [2, 20, 14, 32],
    [2, 9, 14, 21],
    [0, 0, 24, 6],
    [0, 0, 32, 13],
    [0, 0, 48, 13],
    [0, 0, 8, 8],
    [6, 4, 10, 8],
    [3, 14, 13, 20],
    [0, 2, 16, 21],
    [4, 4, 12, 28]
  ];
  function retainedEnemyBox(x, y, control) {
    const [left, top, right, bottom] = RETAINED_ENEMY_BOX_OFFSETS[control];
    return { left: x + left, top: y + top, right: x + right, bottom: y + bottom };
  }
  function fireworkSpeeds({ frame, timer }) {
    return { xSpeed: frame < 128 ? frame : frame - 256, ySpeed: timer < 128 ? timer : timer - 256 };
  }
  function outsidePowerUpBounds(x, screenLeftX, koopa, retainRight = false) {
    const position = x & 65535;
    const left = screenLeftX - (koopa ? 73 : 72) & 65535;
    if ((position - left & 32768) !== 0) return true;
    if (retainRight) return false;
    const right = screenLeftX + 255 + 72 + Number(position >= left) & 65535;
    return (position - right & 32768) === 0;
  }
  function stunDemotionId(accumulator) {
    if (accumulator === 9 || accumulator >= PiranhaPlant && accumulator < Lakitu) {
      return (accumulator & 1) === 0 ? GreenKoopa : DemotedRedKoopa;
    }
  }

  // src/enemyActors/aquatic.ts
  var CheepCheepEnemy = class {
    constructor(x, y, xSpeed, ySpeed, fractions) {
      this.x = x;
      this.y = y;
      this.xSpeed = xSpeed;
      this.ySpeed = ySpeed;
      this.yMoveForce = 0;
      this.defeated = false;
      this.playerContact = false;
      this.screenX = 0;
      this.xPositionFraction = fractions?.xPositionFraction ?? 0;
      this.yPositionFraction = fractions?.yPositionFraction ?? 0;
    }
    defeat(speed) {
      this.defeated = true;
      this.y = this.y - 2 & 255;
      this.ySpeed = speed;
      if (speed === 0) this.yMoveForce = 0;
    }
  };
  var FlyingCheepCheepEnemy = class _FlyingCheepCheepEnemy extends CheepCheepEnemy {
    constructor(x, xSpeed, fractions) {
      super(x, 248, xSpeed, -5, fractions);
      this.enemyContacts = 0;
      this.boundBoxControl = 9;
    }
    static fromRejectedRequest(residue) {
      const fish = new _FlyingCheepCheepEnemy(residue.x ?? 0, residue.xSpeed ?? 0, residue);
      fish.y = checkpointEnemyY(residue.y ?? -256);
      fish.ySpeed = residue.ySpeed ?? 0;
      fish.yMoveForce = residue.yMoveForce ?? 0;
      fish.retainedDirection = residue.movingDirection ?? 0;
      fish.boundBoxControl = residue.boundBoxControl ?? 0;
      return fish;
    }
    box() {
      return retainedEnemyBox(this.x, this.y, this.boundBoxControl);
    }
    move() {
      if (this.defeated) {
        imposeGravity(this, 28, 3);
        return;
      }
      moveObjectHorizontally(this);
      imposeGravity(this, 13, 5);
      const difference = this.y - flyingFishForceThresholds[this.yMoveForce >> 4] + 128 & 255;
      if (Math.abs(difference - 128) < 8) this.yMoveForce = this.yMoveForce + 16 & 255;
    }
  };
  var SwimmingCheepCheepEnemy = class extends CheepCheepEnemy {
    constructor(x, y, id, slot, swimmingDown, fractions) {
      super(x, y, id === GreyCheepCheep ? -4 : -8, 0, fractions);
      this.id = id;
      this.slot = slot;
      this.swimmingDown = swimmingDown;
      this.originY = y;
      this.yMoveForce = y & 255;
    }
    move() {
      if (this.defeated) {
        imposeGravity(this, 15, 2);
        return;
      }
      moveObjectHorizontally(this);
      if (this.slot < 2) return;
      const fraction = this.yPositionFraction + (this.swimmingDown ? 32 : -32);
      this.y += fraction >> 8;
      this.yPositionFraction = fraction & 255;
      const difference = (this.y - this.originY + 128 & 255) - 128;
      if (Math.abs(difference) >= 15) this.swimmingDown = difference < 0;
    }
  };
  var BlooberEnemy = class {
    constructor(x, y, slot, fractions) {
      this.x = x;
      this.y = y;
      this.slot = slot;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.swimSpeed = 0;
      this.intervalTimer = 0;
      this.movingDirection = Left_Dir;
      this.defeated = false;
      this.playerContact = false;
      this.screenX = 0;
      this.xPositionFraction = fractions?.xPositionFraction ?? 0;
      this.yPositionFraction = fractions?.yPositionFraction ?? 0;
    }
    get xSpeed() {
      return this.swimSpeed;
    }
    get swimPhase() {
      return this.ySpeed;
    }
    get movingRight() {
      return this.movingDirection === Right_Dir;
    }
    move(frame, random, secondaryHardMode, player) {
      if (this.defeated) {
        imposeGravity(this, 15, 2);
        return;
      }
      if (player && (random & (secondaryHardMode ? 3 : 63)) === 0) {
        this.movingDirection = (this.slot & 1) !== 0 ? player.movingDirectionBits : this.x < player.x ? Right_Dir : Left_Dir;
      }
      if (this.swimPhase === 2) {
        if (this.intervalTimer === 0 && (!player || (this.y + 16 & 255) >= (player.y & 255))) {
          this.ySpeed = 0;
        } else if ((frame & 1) === 0) {
          this.y = this.y & ~255 | this.y + 1 & 255;
        }
      } else if ((frame & 7) === 0) {
        this.swimSpeed = this.yMoveForce += this.swimPhase === 0 ? 1 : -1;
        if (this.swimPhase === 0 && this.swimSpeed === 2) this.ySpeed = 1;
        else if (this.swimPhase === 1 && this.swimSpeed === 0) {
          this.ySpeed = 2;
          this.intervalTimer = 2;
        }
      }
      const y = this.y - this.yMoveForce & 255;
      if (y >= 32) this.y = this.y & ~255 | y;
      this.x += this.movingRight ? this.swimSpeed : -this.swimSpeed;
    }
  };

  // src/enemyActors/bowserAndFirebar.ts
  var FirebarEnemy = class {
    constructor(id, x, y, frontSlot, duplicateSlot, tail) {
      this.id = id;
      this.frontSlot = frontSlot;
      this.duplicateSlot = duplicateSlot;
      this.tail = tail;
      this.boundBoxControl = 3;
      this.spinState = 0;
      this.lastVisibleBalls = 0;
      const variant = id - FirstShortFirebar;
      this.x = x + 4;
      this.y = y + 4 & 255;
      this.spinSpeed = (variant & 1) === 0 ? 40 : 56;
      this.counterClockwise = (variant & 2) !== 0;
    }
    stepRotation(frozen) {
      if (!frozen) {
        const delta = this.counterClockwise ? -this.spinSpeed : this.spinSpeed;
        this.spinState = this.spinState + delta & 8191;
      }
      const angle = this.spinState >> 8;
      if (this.id === LongFirebar && (angle === 8 || angle === 24)) this.spinState += 256;
    }
    sprite(screenX, frame, spriteOffsets, tailSlot = this.duplicateSlot) {
      const x = screenX & 255;
      const angle = this.spinState >> 8;
      const horizontal = angle & 15;
      const vertical = angle + 8 & 15;
      const mirror = firebarMirror[angle >> 3];
      const segments = [];
      const pivotOamOffset = spriteOffsets?.[this.frontSlot];
      const duplicateOamOffset = tailSlot === void 0 ? void 0 : spriteOffsets?.[tailSlot];
      const segmentCount = this.id === LongFirebar ? 11 : 5;
      let visibleBalls = 0;
      for (let segment = 0; segment < segmentCount; segment++) {
        const offsets = firebarOffsets[segment];
        const dx = offsets[Math.min(horizontal, 16 - horizontal)];
        const dy = offsets[Math.min(vertical, 16 - vertical)];
        const segmentX = x + ((mirror & 1) !== 0 ? dx : -dx) & 255;
        const hidden = Math.abs(segmentX - x) >= 89;
        if (!hidden) visibleBalls++;
        if (hidden && this.id !== LongFirebar) continue;
        const y = hidden ? 248 : this.y + ((mirror & 2) !== 0 ? dy : -dy) & 255;
        const part = { x: segmentX, y };
        const base = segment < 5 ? pivotOamOffset : duplicateOamOffset;
        if (base !== void 0) part.oamOffset = base + 4 * (segment < 5 ? segment + 1 : segment - 5);
        segments.push(part);
      }
      this.lastVisibleBalls = visibleBalls;
      const firebar = { alternate: (frame & 4) !== 0, segments, ...pivotOamOffset === void 0 ? {} : { pivotOamOffset } };
      return { x, y: this.y, flipH: (frame & 8) !== 0, firebar };
    }
  };
  var OccupiedBowserRear = class {
    constructor(bowser, x, scorePopup) {
      this.bowser = bowser;
      this.x = x;
      this.scorePopup = scorePopup;
      this.defeated = false;
      this.movingDirection = Left_Dir;
      this.frameTimer = 0;
      this.screenX = 0;
      this.xSpeed = 0;
      this.xPositionFraction = 0;
      this.y = 0;
      this.ySpeed = 0;
      this.yPositionFraction = 0;
      this.yMoveForce = 0;
      this.playerContact = false;
    }
  };
  var BowserEnemy = class {
    constructor(frontSlot, rearSlot, x, y, health, residue) {
      this.frontSlot = frontSlot;
      this.rearSlot = rearSlot;
      this.x = x;
      this.y = y;
      this.bodyControls = 0;
      this.bridgeCollapseOffset = 0;
      this.fireBreathTimer = 223;
      this.flameRequested = false;
      this.movingDirection = 223;
      this.feetCounter = 32;
      this.frameTimer = 32;
      this.movementSpeed = 2;
      this.patrolRange = 0;
      this.defeated = false;
      this.halves = [
        { screenX: 0, y: 0, playerContact: false },
        { screenX: 0, y: 0, playerContact: false }
      ];
      this.originX = x;
      this.#health = health;
      this.hitPoints = 5;
      this.xSpeed = residue?.xSpeed ?? 0;
      this.xPositionFraction = residue?.xPositionFraction ?? 0;
      this.ySpeed = residue?.ySpeed ?? 0;
      this.yMoveForce = residue?.yMoveForce ?? 0;
      this.yPositionFraction = residue?.yPositionFraction ?? 0;
    }
    #health;
    get hitPoints() {
      return this.#health.hitPoints;
    }
    set hitPoints(value) {
      this.#health.hitPoints = value;
    }
    get bridgeFalling() {
      return this.bridgeCollapseOffset === bridgeCollapseData.length;
    }
    tickTimers() {
      if (this.frameTimer > 0) this.frameTimer--;
      if (this.fireBreathTimer > 0) this.fireBreathTimer--;
    }
    patrol(frame, randomByte, playerX, body = this) {
      if ((this.bodyControls & 128) !== 0) return;
      if (--this.feetCounter === 0) {
        this.feetCounter = 32;
        this.bodyControls ^= 1;
      }
      if ((frame & 15) === 0) body.movingDirection = Left_Dir;
      const x = body.x & 255;
      if (body.frameTimer !== 0 && playerX !== void 0 && playerX > body.x) {
        body.movingDirection = Right_Dir;
        this.movementSpeed = 2;
        body.frameTimer = this.fireBreathTimer = 32;
        if (x >= 200) return;
      }
      if ((frame & 3) !== 0) return;
      if (x === (this.originX & 255)) this.patrolRange = bowserPatrolRanges[randomByte & 3];
      body.x = body.x & ~255 | x + this.movementSpeed & 255;
      if (body.movingDirection === Right_Dir) return;
      const distance = (body.x - this.originX + 128 & 255) - 128;
      if (Math.abs(distance) >= this.patrolRange) this.movementSpeed = distance < 0 ? 1 : -1;
    }
    rearPosition(rearPageX = this.originX, rearPageY = 0, body = this) {
      const offset = (body.movingDirection & Right_Dir) !== 0 ? -16 : 16;
      return { x: rearPageX & ~255 | body.x + offset & 255, y: rearPageY | body.y + 8 & 255 };
    }
    sprite(half, x, y, body) {
      const drawY = body.defeated && half === 1 ? y - 16 : y;
      if (x < -7 || x > 255 || y < -7 || y >= 248 || drawY >= 240) return;
      const flipH = (body.movingDirection & Left_Dir) !== 0;
      const bowserPose = half === 0 ? (this.bodyControls & 128) !== 0 ? "frontOpen" : "front" : (this.bodyControls & 1) !== 0 ? "rearAlternate" : "rear";
      return body.defeated ? { x, y: drawY, flipH, flipV: true, bowserPose } : { x, y: drawY, flipH, bowserPose };
    }
    dropDisguise() {
      if (this.disguise === Bloober) imposeGravity(this, 15, 2);
      else imposeGravity(this, 61, 3);
    }
  };
  var BowserFlameEnemy = class {
    constructor(x, y, targetY, yMoveForce, travelXSpeed, residue, yPositionFraction = 0, boundBoxControl = 8) {
      this.x = x;
      this.y = y;
      this.targetY = targetY;
      this.yMoveForce = yMoveForce;
      this.travelXSpeed = travelXSpeed;
      this.yPositionFraction = yPositionFraction;
      this.boundBoxControl = boundBoxControl;
      this.xPositionFraction = 0;
      this.defeated = false;
      this.playerContact = false;
      this.screenX = 0;
      this.xSpeed = residue?.xSpeed ?? 0;
      this.ySpeed = residue?.ySpeed ?? 0;
      this.movingDirection = residue?.movingDirection ?? 0;
    }
    move() {
      moveObjectHorizontally(this, this.travelXSpeed);
      if (this.y !== this.targetY) this.y = this.y + this.yMoveForce & 255;
    }
    stun(playerX, ySpeed) {
      this.defeated = true;
      this.y = this.y & ~255 | this.y - 2 & 255;
      this.ySpeed = ySpeed;
      this.movingDirection = this.x >= playerX ? Right_Dir : Left_Dir;
      this.xSpeed = this.movingDirection === Right_Dir ? 16 : -16;
    }
    box(screenLeftX) {
      if (!savedEnemyBoxInView(this.x - screenLeftX, this.y)) return;
      return clipEnemyBox(retainedEnemyBox(this.x, this.y, this.boundBoxControl), screenLeftX);
    }
  };

  // src/enemyActors/normalAndWinged.ts
  var NormalEnemy = class _NormalEnemy {
    constructor(id, x, y, walkingSpeed, falling = id === RedKoopa, inheritedBoxControl) {
      this.id = id;
      this.x = x;
      this.y = y;
      this.walkingSpeed = walkingSpeed;
      this.falling = falling;
      this.inheritedBoxControl = inheritedBoxControl;
      this.xPositionFraction = 0;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.yPositionFraction = 0;
      this.intervalTimer = 0;
      this.state = "walking";
      this.shellChain = 0;
      this.slidingPose = "rightSideUp";
      this.retainedStateOne = false;
      this.playerContact = false;
      this.enemyContacts = 0;
      this.screenX = 0;
      this.xSpeed = -walkingSpeed;
    }
    static fromRetainedMotion(id, x, y, walkingSpeed, residue) {
      const enemy = new _NormalEnemy(id, x, y, walkingSpeed, false, residue?.boundBoxControl ?? 0);
      enemy.xSpeed = residue?.xSpeed ?? 0;
      enemy.xPositionFraction = residue?.xPositionFraction ?? 0;
      enemy.ySpeed = residue?.ySpeed ?? 0;
      enemy.yMoveForce = residue?.yMoveForce ?? 0;
      enemy.yPositionFraction = residue?.yPositionFraction ?? 0;
      enemy.retainedDirection = residue?.movingDirection ?? 0;
      return enemy;
    }
    static fromDemotedSpiny(id, spiny, walkingSpeed) {
      const enemy = new _NormalEnemy(id, spiny.x, spiny.y, walkingSpeed, true, spiny.boundBoxControl);
      enemy.state = "knocked";
      enemy.xSpeed = spiny.xSpeed;
      enemy.xPositionFraction = spiny.xPositionFraction;
      enemy.ySpeed = spiny.ySpeed;
      enemy.yMoveForce = spiny.yMoveForce;
      enemy.yPositionFraction = spiny.yPositionFraction;
      enemy.playerContact = spiny.playerContact;
      enemy.enemyContacts = spiny.enemyContacts;
      enemy.screenX = spiny.screenX;
      enemy.scorePopup = spiny.scorePopup;
      enemy.collisionBox = spiny.collisionBox;
      return enemy;
    }
    static fromSlotKoopa(retained, walkingSpeed) {
      const {
        id,
        x,
        y,
        xSpeed,
        ySpeed,
        xPositionFraction,
        yPositionFraction,
        yMoveForce,
        intervalTimer,
        playerContact,
        scorePopup,
        state
      } = retained;
      const pose = state & 31;
      const enemy = new _NormalEnemy(id, x, y, walkingSpeed, (state & 64) !== 0 || state === 1 || state === 2);
      Object.assign(enemy, { xSpeed, ySpeed, xPositionFraction, yPositionFraction, yMoveForce, intervalTimer, playerContact, scorePopup });
      enemy.retainedDirection = retained.movingDirection;
      enemy.retainedStateOne = state === 1;
      enemy.state = (state & 32) !== 0 ? "defeated" : (state & 128) !== 0 ? "sliding" : pose < 2 ? "walking" : pose === 2 ? "knocked" : pose === 4 ? "stunned" : "upsideDown";
      if (enemy.state === "sliding") enemy.slidingPose = pose < 2 ? "walking" : pose === 4 ? "rightSideUp" : "upsideDown";
      return enemy;
    }
    get retainedSlotKoopa() {
      const { id, x, y, xSpeed, ySpeed, xPositionFraction, yPositionFraction, yMoveForce, intervalTimer, playerContact, scorePopup } = this;
      if (id !== GreenKoopa && id !== DemotedRedKoopa) return;
      const movingDirection = this.retainedDirection ?? (xSpeed < 0 ? Left_Dir : Right_Dir);
      const state = this.state === "walking" ? Number(this.falling) : this.state === "sliding" ? (this.falling ? 192 : 128) | (this.slidingPose === "walking" ? 0 : this.slidingPose === "upsideDown" ? 2 : 4) : this.state === "knocked" ? 2 : this.state === "upsideDown" ? 3 : this.state === "stunned" ? 4 : 34;
      return { id, x, y, xSpeed, ySpeed, movingDirection, xPositionFraction, yPositionFraction, yMoveForce, intervalTimer, playerContact, scorePopup, state };
    }
    get boundBoxControl() {
      return this.inheritedBoxControl ?? (this.id === Goomba ? 9 : 3);
    }
    box() {
      return retainedEnemyBox(this.x, this.y, this.boundBoxControl);
    }
    get restingShell() {
      return this.state === "stunned" || this.state === "upsideDown";
    }
    get flattened() {
      return this.id === Goomba && this.state === "stunned";
    }
    clearForBottomMask() {
      this.id = GreenKoopa;
      this.state = "walking";
      this.falling = this.retainedStateOne = false;
      this.intervalTimer = this.shellChain = 0;
      this.scorePopup = void 0;
    }
    sprite(screenLeftX, frame, frozen) {
      const x = this.x - screenLeftX;
      if (this.id === DummyEnemy) {
        const defeated = this.state === "defeated";
        return {
          x,
          y: this.y,
          flipH: ((this.retainedDirection ?? 0) & Left_Dir) !== 0,
          flipV: defeated ? true : void 0,
          dummy: !defeated && !frozen && (frame & 8) === 0 ? "alternate" : "base"
        };
      }
      if (this.id !== Goomba) {
        const buzzy = this.id === BuzzyBeetle;
        const red = this.id === RedKoopa || this.id === DemotedRedKoopa;
        const color = buzzy ? { buzzy: true } : red ? { red: true } : void 0;
        const alternate = !frozen && (frame & 8) === 0;
        if (this.state === "defeated" || this.state === "knocked" || this.state === "upsideDown" || this.state === "sliding" && this.slidingPose === "upsideDown") {
          const waking2 = !buzzy && this.state !== "defeated" && this.state !== "sliding" && this.intervalTimer < 5 && alternate;
          return { x, y: this.y + (buzzy ? 9 : 8), flipH: false, koopa: waking2 ? "wakingUpsideDownShell" : "upsideDownShell", ...color };
        }
        if (this.state === "walking" || this.state === "sliding" && this.slidingPose === "walking") {
          const flipH = this.retainedDirection === void 0 ? this.xSpeed < 0 : this.retainedDirection === Left_Dir;
          return { x, y: this.y + (buzzy ? 8 : 0), flipH, koopa: alternate && this.state === "walking" ? "walk2" : "walk1", ...color };
        }
        const waking = !buzzy && this.state === "stunned" && this.intervalTimer < 5 && alternate;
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
    checkBackground(blocks, playerX, underwater = false) {
      if (this.id === DummyEnemy) return;
      if ((this.y + 62 & 255) < 68) return;
      const belowScreen = this.retainedDirection !== void 0 && this.y >= 256;
      const probeX = this.x + 8;
      const probeY = this.y + 24;
      const under = blocks.readProbeByteAtPixel(probeX, probeY);
      if (under === STRUCK_BLOCK_METATILE) {
        blocks.clearProbeByteAtPixel(probeX, probeY);
        this.hitFromBelow(playerX ?? this.x, underwater);
        return "struckBlock";
      }
      const penetration = (this.y & 15) - 8 & 255;
      if (!blocksEnemy(under) || penetration >= 5) {
        if (this.id === RedKoopa && this.state === "walking" && !this.falling) {
          this.turnAround();
          return;
        }
        this.falling = true;
        if (this.state === "upsideDown" || this.state === "stunned") this.state = "knocked";
      } else if (this.falling) {
        if (this.state === "walking" && this.id !== Goomba && playerX !== void 0 && (this.retainedStateOne ? this.retainedDirection === (playerX <= this.x ? Right_Dir : Left_Dir) : this.xSpeed < 0 !== playerX <= this.x)) this.turnAround();
        this.y = this.y & (belowScreen ? ~15 : 240) | 8;
        this.ySpeed = this.yMoveForce = 0;
        this.falling = false;
        this.retainedStateOne = false;
        if (this.state === "knocked") {
          this.state = "upsideDown";
          this.intervalTimer = 16;
        }
        return;
      }
      if (!this.restingShell && (belowScreen ? this.y & 255 : this.y) >= 32) {
        const useByteProbe = this.retainedStateOne || belowScreen;
        const direction = useByteProbe ? this.retainedDirection : this.xSpeed < 0 ? Left_Dir : Right_Dir;
        if (direction !== Left_Dir && direction !== Right_Dir) return;
        const sideX = this.x + (direction === Left_Dir ? 0 : 16);
        const side = useByteProbe ? blocks.readProbeByteAtPixel(sideX, this.y + 20) : blocks.getMetatileAtPixel(sideX, this.y + 20);
        if (blocksEnemy(side)) {
          this.turnAround();
          if (this.state === "sliding") return "shellBump";
        }
      }
    }
    move(frame) {
      if (this.id === DummyEnemy) return;
      if (this.falling || this.state === "defeated") imposeGravity(this, 61, 3);
      if (!this.restingShell) {
        const slowdown = this.state === "sliding" && this.falling ? this.xSpeed < 0 ? 24 : -24 : 0;
        moveObjectHorizontally(this, this.xSpeed + slowdown);
      } else if (this.id !== Goomba && this.intervalTimer === 0) {
        this.state = "walking";
        this.xSpeed = (frame & 1) === 0 ? this.walkingSpeed : -this.walkingSpeed;
        if (this.retainedDirection !== void 0) this.retainedDirection = this.xSpeed < 0 ? Left_Dir : Right_Dir;
      }
    }
    turnAround() {
      if (this.id === DummyEnemy) return;
      this.xSpeed = -this.xSpeed;
      if (this.retainedDirection !== void 0) this.retainedDirection ^= Left_Dir | Right_Dir;
    }
    kick(playerX) {
      this.slidingPose = this.state === "stunned" ? "rightSideUp" : "upsideDown";
      if (this.state === "knocked") this.falling = false;
      this.state = "sliding";
      this.xSpeed = playerX <= this.x ? 48 : -48;
      if (this.retainedDirection !== void 0) this.retainedDirection = this.xSpeed < 0 ? Left_Dir : Right_Dir;
    }
    stomp(revivalTimer) {
      this.retainedStateOne = false;
      this.falling = false;
      this.state = "stunned";
      this.intervalTimer = revivalTimer;
    }
    demoteDummy(playerX) {
      this.id = DemotedRedKoopa;
      this.xSpeed = this.x >= playerX ? 8 : -8;
      this.ySpeed = this.yMoveForce = 0;
      this.retainedDirection = void 0;
    }
    defeat(playerX, ySpeed = -3) {
      this.state = "defeated";
      this.retainedStateOne = false;
      this.launchFromBlock(playerX, ySpeed);
    }
    hitFromBelow(playerX, underwater) {
      this.retainedStateOne = false;
      if (this.id === Goomba) {
        this.defeat(playerX);
      } else if (this.state === "sliding") {
        this.slidingPose = "upsideDown";
      } else {
        this.state = "knocked";
        this.falling = true;
      }
      const retainedKoopa = this.retainedDirection !== void 0;
      this.id = stunDemotionId(this.screenX & 255) ?? this.id;
      this.launchFromBlock(playerX, retainedKoopa && underwater ? -1 : -3);
    }
    launchFromBlock(playerX, ySpeed = -3) {
      const raisedY = this.y - 2;
      this.y = this.retainedDirection === void 0 ? raisedY : this.y & ~255 | raisedY & 255;
      this.ySpeed = ySpeed;
      this.xSpeed = this.x >= playerX ? 16 : -16;
      if (this.retainedDirection !== void 0) this.retainedDirection = this.xSpeed < 0 ? Left_Dir : Right_Dir;
    }
  };
  var ParatroopaEnemy = class {
    constructor(koopaId, x, recordY) {
      this.koopaId = koopaId;
      this.x = x;
      this.boundBoxControl = 3;
      this.movingDirection = Left_Dir;
      this.xPositionFraction = 0;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.yPositionFraction = 0;
      this.playerContact = false;
      this.enemyContacts = 0;
      this.y = recordY + 8;
    }
    demote(screenX, walkingSpeed) {
      const koopa = new NormalEnemy(this.koopaId, this.x, this.y, walkingSpeed, false);
      koopa.screenX = screenX;
      koopa.collisionBox = this.collisionBox;
      koopa.playerContact = this.playerContact;
      koopa.enemyContacts = this.enemyContacts;
      koopa.xPositionFraction = this.xPositionFraction;
      koopa.yPositionFraction = this.yPositionFraction;
      return koopa;
    }
  };
  var RedParatroopaEnemy = class extends ParatroopaEnemy {
    constructor(x, recordY) {
      super(DemotedRedKoopa, x, recordY);
      this.originY = this.y;
      this.centerY = this.originY + (this.originY < 128 ? 48 : -32);
      this.xPositionFraction = this.originY & 255;
      this.xSpeed = signedByte(this.centerY);
    }
    move(frame) {
      moveVerticalPatrol(this, frame, this.originY, this.centerY, 3, 2);
    }
  };
  var BouncingParatroopaEnemy = class extends ParatroopaEnemy {
    constructor(x, recordY) {
      super(GreenKoopa, x, recordY);
      this.xSpeed = -8;
    }
    checkBackground(blocks) {
      if ((this.y + 62 & 255) < 68) return;
      if ((this.ySpeed + 2 & 255) >= 3 && blocksEnemy(blocks.readProbeByteAtPixel(this.x + 8, this.y + 24))) {
        this.y = this.y & 240 | 8;
        this.ySpeed = -3;
        this.yMoveForce = 0;
      }
      if (this.y >= 32) {
        const sideX = this.x + (this.movingDirection === Left_Dir ? 0 : 16);
        if (blocksEnemy(blocks.getMetatileAtPixel(sideX, this.y + 20))) this.turnAround();
      }
    }
    move() {
      imposeGravity(this, 28, 3);
      moveObjectHorizontally(this);
    }
    turnAround() {
      this.xSpeed = -this.xSpeed;
      this.movingDirection = this.movingDirection === Left_Dir ? Right_Dir : Left_Dir;
    }
  };
  var FlyingParatroopaEnemy = class extends ParatroopaEnemy {
    constructor(x, recordY) {
      super(GreenKoopa, x, recordY);
      this.primaryCounter = 0;
      this.secondaryCounter = 0;
      this.xSpeed = 0;
    }
    move(frame) {
      moveHorizontalPatrol(this, frame, 19);
      this.movingDirection = (this.primaryCounter & 2) !== 0 ? Right_Dir : Left_Dir;
      if ((frame & 3) === 0) this.y = this.y + ((frame & 64) !== 0 ? 1 : -1) & 255;
    }
  };

  // src/enemyActors/platformsAndVines.ts
  var BalanceLift = class {
    constructor(x, y, slot, partner, fractions) {
      this.x = x;
      this.y = y;
      this.slot = slot;
      this.partner = partner;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.falling = false;
      this.yPositionFraction = fractions?.yPositionFraction ?? 0;
    }
    stop() {
      this.ySpeed = this.yMoveForce = 0;
    }
  };
  var DroppingPlatform = class {
    constructor(x, y, boundBoxControl, fractions) {
      this.x = x;
      this.y = y;
      this.boundBoxControl = boundBoxControl;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.yPositionFraction = fractions?.yPositionFraction ?? 0;
    }
    move() {
      imposeGravity(this, 127, 2);
    }
  };
  var Vine = class {
    constructor(x, y, previous) {
      this.x = x;
      this.height = previous?.height ?? 0;
      this.startY = previous?.startY ?? y;
      this.growthOriginY = y + this.height;
      if (previous) this.tailSlot = previous.tailSlot ?? ORDINARY_ENEMY_SLOTS;
    }
    get y() {
      return this.growthOriginY - this.height & 255;
    }
    set y(y) {
      this.growthOriginY = (y & 255) + this.height;
    }
  };
  var Jumpspring = class {
    constructor(x, fixedY) {
      this.x = x;
      this.fixedY = fixedY;
      this.y = fixedY;
    }
    get xSpeed() {
      return signedByte(this.fixedY);
    }
  };
  var VerticalLift = class {
    constructor(up, x, y, boundBoxControl, fractions) {
      this.y = y;
      this.boundBoxControl = boundBoxControl;
      this.x = x + 12;
      this.ySpeed = up ? -1 : 0;
      this.yMoveForce = up ? 16 : 240;
      this.yPositionFraction = fractions?.yPositionFraction ?? 0;
    }
    move() {
      moveObjectVertically(this);
      this.y &= 255;
    }
  };
  var OscillatingPlatform = class {
    constructor(x, y, boundBoxControl, fractions) {
      this.x = x;
      this.y = y;
      this.boundBoxControl = boundBoxControl;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.topY = y < 128 ? y : -y & 255;
      this.centerY = y + (y < 128 ? 64 : -64);
      this.yPositionFraction = fractions?.yPositionFraction ?? 0;
    }
    get xPositionFraction() {
      return this.topY;
    }
    get xSpeed() {
      return signedByte(this.centerY);
    }
    move(frame) {
      moveVerticalPatrol(this, frame, this.topY, this.centerY, 5, 3);
    }
  };
  var HorizontalPlatform = class {
    constructor(x, y, boundBoxControl, fractions) {
      this.x = x;
      this.y = y;
      this.boundBoxControl = boundBoxControl;
      this.primaryCounter = 0;
      this.secondaryCounter = 0;
      this.xSpeed = 0;
      this.xPositionFraction = fractions?.xPositionFraction ?? 0;
    }
    move(frame) {
      moveHorizontalPatrol(this, frame, 14);
    }
  };
  var RightwardPlatform = class {
    constructor(x, y, boundBoxControl, fractions) {
      this.x = x;
      this.y = y;
      this.boundBoxControl = boundBoxControl;
      this.xSpeed = 0;
      this.xPositionFraction = fractions?.xPositionFraction ?? 0;
    }
    move() {
      moveObjectHorizontally(this);
    }
  };

  // src/enemyActors/rangedAndHazards.ts
  var PipePlant = class {
    constructor(x, downY) {
      this.x = x;
      this.downY = downY;
      this.ySpeed = 1;
      this.moving = false;
      this.frameTimer = 0;
      this.boundBoxControl = 9;
      this.defeated = false;
      this.defeatedYSpeed = 0;
      this.movingDirection = Left_Dir;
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
      return smallEnemyBox(this.x, this.y);
    }
  };
  var BulletBillEnemy = class {
    constructor(x, y, fromCannon) {
      this.x = x;
      this.y = y;
      this.fromCannon = fromCannon;
      this.xSpeed = 0;
      this.xPositionFraction = 0;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.yPositionFraction = 0;
      this.movingDirection = Left_Dir;
      this.frameTimer = 0;
      this.launched = false;
      this.defeated = false;
      this.playerContact = false;
      this.enemyContacts = 0;
      this.screenX = 0;
    }
    stun(playerX) {
      this.defeated = true;
      this.y = this.y - 2 & 255;
      this.ySpeed = -3;
      this.xSpeed = this.x >= playerX ? 16 : -16;
    }
    launch(playerX) {
      const delta = this.x - playerX;
      this.movingDirection = delta < 0 ? Right_Dir : Left_Dir;
      this.xSpeed = delta < 0 ? 24 : -24;
      if ((delta + 40 + Number(delta >= 0) & 255) < 80) return false;
      this.launched = true;
      this.frameTimer = 10;
      return true;
    }
  };
  var LakituEnemy = class {
    constructor(x, y, boundBoxControl) {
      this.x = x;
      this.y = y;
      this.boundBoxControl = boundBoxControl;
      this.xSpeed = 0;
      this.xPositionFraction = 0;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.yPositionFraction = 0;
      this.movingDirection = Left_Dir;
      this.retreating = false;
      this.defeated = false;
      this.playerContact = false;
      this.screenX = 0;
    }
    box() {
      return this.boundBoxControl === 8 ? flameBox(this.x, this.y) : koopaBox(this.x, this.y);
    }
    move(playerX, playerSpeed, scrollAmount) {
      if (this.defeated) {
        imposeGravity(this, 61, 3);
        return;
      }
      if (this.retreating) {
        this.movingDirection = Left_Dir;
        this.xSpeed = -16;
      } else {
        const delta = this.x - playerX;
        const distance = Math.min(Math.abs(delta) & 255, 60);
        const towardPlayer = delta < 0 ? Right_Dir : Left_Dir;
        if (distance === 60 && towardPlayer !== this.movingDirection) {
          if (this.movingDirection === Right_Dir && --this.xSpeed !== 0) {
            moveObjectHorizontally(this);
            return;
          }
          this.movingDirection = towardPlayer;
        }
        const scrolling = this.movingDirection === Right_Dir && playerSpeed !== 0 && scrollAmount !== 0;
        const base = !scrolling ? 21 : (playerSpeed & 255) >= 25 && scrollAmount >= 2 ? 64 : 48;
        const speed = base - 1 - (distance >> 2);
        this.xSpeed = this.movingDirection === Left_Dir ? -speed : speed;
      }
      moveObjectHorizontally(this);
    }
    defeat(playerX, water, stomped) {
      this.defeated = true;
      this.y = this.y & ~255 | this.y - 2 & 255;
      if (stomped) {
        this.xSpeed = this.ySpeed = this.yMoveForce = 0;
      } else {
        this.movingDirection = this.x >= playerX ? Right_Dir : Left_Dir;
        this.xSpeed = this.movingDirection === Right_Dir ? 16 : -16;
        this.ySpeed = water ? -1 : -3;
      }
    }
  };
  var SpinyEnemy = class _SpinyEnemy {
    constructor(x, y, boundBoxControl = 9) {
      this.x = x;
      this.y = y;
      this.boundBoxControl = boundBoxControl;
      this.xSpeed = 0;
      this.xPositionFraction = 0;
      this.ySpeed = -3;
      this.yMoveForce = 0;
      this.yPositionFraction = 0;
      this.state = "egg";
      this.movingDirection = Right_Dir;
      this.playerContact = false;
      this.enemyContacts = 0;
      this.screenX = 0;
    }
    static fromRecord(x, y, residue) {
      const enemy = new _SpinyEnemy(x, y + 8 & 255, residue?.boundBoxControl ?? 0);
      enemy.state = "walking";
      enemy.xSpeed = residue?.xSpeed ?? 0;
      enemy.xPositionFraction = residue?.xPositionFraction ?? 0;
      enemy.ySpeed = residue?.ySpeed ?? 0;
      enemy.yMoveForce = residue?.yMoveForce ?? 0;
      enemy.yPositionFraction = residue?.yPositionFraction ?? 0;
      enemy.movingDirection = residue?.movingDirection ?? 0;
      return enemy;
    }
    checkBackground(blocks, frame, playerX, water) {
      if (this.state !== "defeated" && this.y >= 37 && this.y < 194) {
        const column = this.x + 8 >> 4;
        const row = this.y + 24 - 32 >> 4;
        const under = blocks.getMetatile(column, row);
        if (under === STRUCK_BLOCK_METATILE) {
          blocks.setMetatile(column, row, 0);
          this.state = "stunned";
          this.launchFromBlock(playerX, water);
          return true;
        }
        const onFloor = blocksEnemy(under) && ((this.y & 15) - 8 & 255) < 5;
        if (onFloor && this.state !== "walking") {
          if (this.state === "stunned") {
            this.state = "recovering";
          } else {
            const faceLeft = (frame & 7) !== 0 && this.x >= playerX;
            this.state = "walking";
            this.movingDirection = faceLeft ? Left_Dir : Right_Dir;
            this.xSpeed = faceLeft ? -8 : 8;
          }
          this.y = this.y & ~15 | 8;
          this.ySpeed = this.yMoveForce = 0;
        } else {
          if (!onFloor && this.state === "walking") this.state = "falling";
          if (this.movingDirection === Left_Dir || this.movingDirection === Right_Dir) {
            const sideX = this.x + (this.movingDirection === Left_Dir ? 0 : 16);
            if (blocksEnemy(blocks.getMetatileAtPixel(sideX, this.y + 20))) this.turnAround();
          }
        }
      }
      return false;
    }
    move(frame, walkingSpeed) {
      if (this.state === "recovering") {
        this.state = "walking";
        this.movingDirection = (frame & 1) === 0 ? Right_Dir : Left_Dir;
        this.xSpeed = this.movingDirection === Right_Dir ? walkingSpeed : -walkingSpeed;
        return;
      }
      if (this.state !== "walking") imposeGravity(this, this.state === "egg" ? 32 : 61, 3);
      moveObjectHorizontally(this);
    }
    turnAround() {
      this.xSpeed = -this.xSpeed;
      this.movingDirection = this.movingDirection === Left_Dir ? Right_Dir : Left_Dir;
    }
    defeat(playerX, water) {
      this.state = "defeated";
      this.launchFromBlock(playerX, water);
    }
    launchFromBlock(playerX, water) {
      this.y = this.y & ~255 | this.y - 2 & 255;
      this.ySpeed = water ? -1 : -3;
      this.movingDirection = this.x >= playerX ? Right_Dir : Left_Dir;
      this.xSpeed = this.movingDirection === Right_Dir ? 16 : -16;
    }
  };
  var HammerBroEnemy = class {
    constructor(x, y, secondaryHardMode, fractions, jumpTimer = 0) {
      this.x = x;
      this.y = y;
      this.jumpTimer = jumpTimer;
      this.xSpeed = 0;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.throwTimer = 0;
      this.throwingHammer = false;
      this.frameTimer = 0;
      this.airborne = false;
      this.defeated = false;
      this.movingDirection = Left_Dir;
      this.playerContact = false;
      this.enemyContacts = 0;
      this.screenX = 0;
      this.intervalTimer = secondaryHardMode ? 80 : 128;
      this.xPositionFraction = fractions?.xPositionFraction ?? 0;
      this.yPositionFraction = fractions?.yPositionFraction ?? 0;
    }
    checkBackground(blocks, playerX, random) {
      if (this.defeated || this.y < 6 || this.y >= 194) return false;
      const under = blocks.readProbeByteAtPixel(this.x + 8, this.y + 24);
      if (under === STRUCK_BLOCK_METATILE) {
        this.defeat(playerX, -4);
        return true;
      }
      if (under === void 0 || under === 0 || this.frameTimer !== 0) {
        this.airborne = true;
        return false;
      }
      this.y = this.y & 240 | 8;
      this.ySpeed = this.yMoveForce = 0;
      this.airborne = false;
      const sideX = this.x + (this.movingDirection === Right_Dir ? 16 : 0);
      if (this.y >= 32 && blocksEnemy(blocks.getMetatileAtPixel(sideX, this.y + 20))) {
        this.startJump(-6, 32, random);
      }
      return false;
    }
    move(frame, playerX, random, nextRandom, secondaryHardMode, spawnHammer) {
      if (!this.defeated) {
        if (this.jumpTimer > 0) {
          this.jumpTimer--;
          if (spawnHammer) {
            if (this.throwTimer === 0) {
              this.throwTimer = secondaryHardMode ? 28 : 48;
              if (spawnHammer()) this.throwingHammer = true;
              else this.throwTimer--;
            } else {
              this.throwTimer--;
            }
          }
        } else if (!this.airborne) {
          const shortJump = this.y < 112 || this.y < 128 && (random & 1) !== 0;
          const longPass = secondaryHardMode && this.y < 112 && (nextRandom & 1) !== 0;
          this.startJump(shortJump ? -3 : -6, longPass ? 55 : 32, random);
        }
        this.movingDirection = this.x < playerX ? Right_Dir : Left_Dir;
        this.xSpeed = this.movingDirection === Left_Dir && this.intervalTimer === 0 ? -8 : (frame & 64) === 0 ? 4 : -4;
      }
      if (this.airborne || this.defeated) imposeGravity(this, 61, 3);
      moveObjectHorizontally(this);
    }
    defeat(playerX, speed, stomped = false) {
      this.defeated = true;
      this.y = this.y & ~255 | this.y - 2 & 255;
      this.ySpeed = speed;
      if (stomped) {
        this.xSpeed = this.yMoveForce = 0;
      } else {
        this.movingDirection = this.x >= playerX ? Right_Dir : Left_Dir;
        this.xSpeed = this.movingDirection === Right_Dir ? 16 : -16;
      }
    }
    startJump(speed, duration, random) {
      this.airborne = true;
      this.ySpeed = speed;
      this.frameTimer = duration;
      this.jumpTimer = random | 192;
    }
  };
  var PodobooEnemy = class {
    constructor(x, residue) {
      this.x = x;
      this.movingDirection = Left_Dir;
      this.y = 258;
      this.ySpeed = 0;
      this.yMoveForce = 0;
      this.intervalTimer = 1;
      this.defeated = false;
      this.playerContact = false;
      this.enemyContacts = 0;
      this.screenX = 0;
      this.xSpeed = residue?.xSpeed ?? 0;
      this.xPositionFraction = residue?.xPositionFraction ?? 0;
      this.yPositionFraction = residue?.yPositionFraction ?? 0;
    }
    defeat(playerX, speed) {
      this.defeated = true;
      this.y = this.y & ~255 | this.y - 2 & 255;
      this.ySpeed = speed;
      this.movingDirection = this.x >= playerX ? Right_Dir : Left_Dir;
      this.xSpeed = this.movingDirection === Right_Dir ? 16 : -16;
    }
    move(random) {
      if (this.intervalTimer === 0) {
        this.y = 258;
        this.movingDirection = Left_Dir;
        this.ySpeed = -7;
        this.yMoveForce = random | 128;
        this.intervalTimer = random & 15 | 6;
        this.defeated = false;
      }
      imposeGravity(this, 28, 3);
    }
    box(screenLeftX) {
      if (this.screenX < -7 || this.screenX > 255 || this.y < 0 || this.y >= 240 || this.defeated) return;
      return clipEnemyBox(smallEnemyBox(this.x, this.y), screenLeftX);
    }
  };
  var RetainerEnemy = class {
    constructor(x) {
      this.x = x;
      this.y = 184;
    }
  };
  var NoRunEnemy = class {
    constructor(id, x, y) {
      this.id = id;
      this.x = x;
      this.y = y;
    }
  };
  function isEnemyPairTarget(enemy) {
    return enemy instanceof NormalEnemy || enemy instanceof ParatroopaEnemy || enemy instanceof SpinyEnemy || enemy instanceof FlyingCheepCheepEnemy || enemy instanceof HammerBroEnemy || enemy instanceof PodobooEnemy || enemy instanceof BulletBillEnemy && !enemy.fromCannon;
  }
  function canCollideInEnemyPair(enemy) {
    if (enemy instanceof FlyingCheepCheepEnemy || enemy instanceof HammerBroEnemy || enemy instanceof PodobooEnemy || enemy instanceof BulletBillEnemy) {
      return !enemy.defeated && enemy.screenX <= 247;
    }
    return enemy instanceof ParatroopaEnemy || enemy.state !== "defeated";
  }

  // src/enemyActors/slotEstimate.ts
  function emptyCannonCounts() {
    return { water: false, billLaunched: 0, billUnlaunched: 0, billErased: 0, spawned: 0 };
  }
  function emptyEnemyCounts() {
    return {
      slots: 0,
      empty: 0,
      emptySpecial: 0,
      emptyNoLoad: 0,
      bowserDisguise: 0,
      bowserEven: 0,
      bowserOdd: 0,
      bowserJump: 0,
      bowserFlame: 0,
      firebarOffscreen: 0,
      firebarLong: 0,
      firebarShort: 0,
      firebarBalls: 0,
      pipePlant: 0,
      podobooHigh: 0,
      podobooLow: 0,
      hammerBro: 0,
      bulletBillCannon: 0,
      bulletBill: 0,
      lakitu: 0,
      spiny: 0,
      blooberCheep: 0,
      paratroopaOffscreen: 0,
      paratroopa: 0,
      balanceLift: 0,
      smallLiftOnscreen: 0,
      smallLiftOffscreen: 0,
      platformOnscreen: 0,
      platformOffscreen: 0,
      jumpspring: 0,
      vineSpecial: 0,
      vine: 0,
      retainer: 0,
      noRun: 0,
      castleFlag: 0,
      ordinaryPowerUp: 0,
      normalDefeatedOffscreen: 0,
      normalDefeated: 0,
      normalSliding: 0,
      normalStunned: 0,
      normalOffscreenFar: 0,
      normalOffscreen: 0,
      normalBase: 0,
      normalPairOdd: 0,
      normalPairEven: 0,
      fallback: 0,
      scorePopup: 0,
      spawned: 0,
      spawnedPipePlant: 0,
      pipePlantErased: 0,
      pipePlantDefeatedVisible: 0,
      pipePlantDefeatedHidden: 0,
      pipePlantVisibleOnscreen: 0,
      pipePlantVisibleOffscreen: 0,
      pipePlantHiddenOnscreen: 0,
      pipePlantHiddenOffscreen: 0,
      pipePlantEvenExtra: 0,
      vineShort: 0
    };
  }
  function estimateEnemySlotCounts(slots, slot, screenLeftX, evenContactFrame, canLoadEnemies, largePlatformBoxControl, counts) {
    const charge = (key) => {
      counts[key]++;
      return key === "pipePlant" || key === "vineSpecial" ? key : void 0;
    };
    counts.slots++;
    const enemy = slots[slot];
    if (enemy === void 0) {
      if (slot === ORDINARY_ENEMY_SLOTS) return charge("emptySpecial");
      return charge(canLoadEnemies ? "empty" : "emptyNoLoad");
    }
    if (enemy instanceof BowserEnemy) {
      if (slot !== enemy.frontSlot) return charge("emptyNoLoad");
      if (enemy.frameTimer === 0) counts.bowserJump++;
      return charge(enemy.disguise !== void 0 ? "bowserDisguise" : evenContactFrame ? "bowserEven" : "bowserOdd");
    }
    if (enemy instanceof OccupiedBowserRear) {
      if (enemy.frameTimer === 0) counts.bowserJump++;
      return charge(enemy.disguise !== void 0 ? "bowserDisguise" : evenContactFrame ? "bowserEven" : "bowserOdd");
    }
    if (enemy instanceof BowserFlameEnemy) return charge("bowserFlame");
    if (enemy instanceof FirebarEnemy) {
      if (slot === enemy.duplicateSlot) return charge("emptyNoLoad");
      const x = enemy.x - screenLeftX;
      if (x < 1 || x > 255) return charge("firebarOffscreen");
      return charge(enemy.id === LongFirebar ? "firebarLong" : "firebarShort");
    }
    if (enemy instanceof PipePlant) return charge("pipePlant");
    if (enemy instanceof PodobooEnemy) return charge(enemy.y >= 240 ? "podobooHigh" : "podobooLow");
    if (enemy instanceof HammerBroEnemy) {
      const relX = enemy.x - screenLeftX;
      if (enemy.defeated) return charge(relX < -7 || relX > 255 ? "normalDefeatedOffscreen" : "normalDefeated");
      if (!evenContactFrame && relX >= -7 && relX <= 255 && enemy.y >= 0 && enemy.y < 240) {
        counts.normalPairOdd += slots.slice(0, slot).filter((other) => other !== void 0 && !(other instanceof PipePlant) && !(other instanceof LakituEnemy)).length;
      }
      return charge("hammerBro");
    }
    if (enemy instanceof BulletBillEnemy) return charge(enemy.fromCannon ? "bulletBillCannon" : "bulletBill");
    if (enemy instanceof LakituEnemy) return charge("lakitu");
    if (enemy instanceof SpinyEnemy) return charge("spiny");
    if (enemy instanceof BlooberEnemy || enemy instanceof CheepCheepEnemy) return charge("blooberCheep");
    if (enemy instanceof ParatroopaEnemy) {
      return charge(enemy.x - screenLeftX > 255 ? "paratroopaOffscreen" : "paratroopa");
    }
    if (enemy instanceof BalanceLift) {
      if (!enemy.partner || slots[enemy.partner.slot] !== enemy.partner) {
        const width = largePlatformBoxControl === 5 ? 32 : 48;
        return charge(enemy.x < screenLeftX + 256 && enemy.x + width >= screenLeftX ? "platformOnscreen" : "platformOffscreen");
      }
      return charge("balanceLift");
    }
    if (enemy instanceof VerticalLift && enemy.boundBoxControl === 4) {
      const x = enemy.x - screenLeftX;
      return charge(x >= -7 && x <= 239 ? "smallLiftOnscreen" : "smallLiftOffscreen");
    }
    if (enemy instanceof VerticalLift || enemy instanceof OscillatingPlatform || enemy instanceof HorizontalPlatform || enemy instanceof DroppingPlatform || enemy instanceof RightwardPlatform) {
      const width = enemy.boundBoxControl === 5 ? 32 : 48;
      return charge(enemy.x < screenLeftX + 256 && enemy.x + width >= screenLeftX ? "platformOnscreen" : "platformOffscreen");
    }
    if (enemy instanceof Jumpspring) return charge("jumpspring");
    if (enemy instanceof Vine) return charge(slot === ORDINARY_ENEMY_SLOTS ? "vineSpecial" : "vine");
    if (enemy instanceof RetainerEnemy) return charge("retainer");
    if (enemy instanceof NoRunEnemy || enemy === WarpZoneObject) return charge("noRun");
    if (enemy === CastleFlagSlot || enemy === FireworkSlot) return charge("castleFlag");
    if (enemy === OrdinaryPowerUpSlot) return charge("ordinaryPowerUp");
    if (enemy instanceof NormalEnemy) {
      const relX = enemy.x - screenLeftX;
      const offscreen = relX < -7 || relX > 255;
      if (enemy.state === "defeated") return charge(offscreen ? "normalDefeatedOffscreen" : "normalDefeated");
      if (enemy.state === "sliding") return charge("normalSliding");
      if (enemy.state === "stunned") return charge("normalStunned");
      if (offscreen) return charge(relX < -16 ? "normalOffscreenFar" : "normalOffscreen");
      counts.normalBase++;
      if (!evenContactFrame) {
        counts.normalPairOdd += slots.slice(0, slot).filter((other) => other !== void 0 && !(other instanceof PipePlant) && !(other instanceof LakituEnemy)).length;
      } else counts.normalPairEven++;
      return;
    }
    counts.fallback++;
    return;
  }
  function accountPostStepSlotCounts(slot, preSlotEnemy, preSlotClass, prePlantVisible, post, screenLeftX, evenContactFrame, counts) {
    if (preSlotEnemy === void 0 && post !== void 0 && slot < ORDINARY_ENEMY_SLOTS) {
      if (post instanceof PipePlant) counts.spawnedPipePlant++;
      else counts.spawned++;
    } else if (preSlotEnemy instanceof PipePlant) {
      if (preSlotClass) counts[preSlotClass]--;
      if (post === void 0) counts.pipePlantErased++;
      else if (preSlotEnemy.defeated) {
        if (prePlantVisible) counts.pipePlantDefeatedVisible++;
        else counts.pipePlantDefeatedHidden++;
      } else if (prePlantVisible) {
        if (preSlotEnemy.x > screenLeftX - 16 && preSlotEnemy.x < screenLeftX + 256) counts.pipePlantVisibleOnscreen++;
        else counts.pipePlantVisibleOffscreen++;
        if (evenContactFrame) counts.pipePlantEvenExtra++;
      } else {
        if (preSlotEnemy.x > screenLeftX - 16 && preSlotEnemy.x < screenLeftX + 256) counts.pipePlantHiddenOnscreen++;
        else counts.pipePlantHiddenOffscreen++;
      }
    } else if (preSlotEnemy instanceof Vine && slot === ORDINARY_ENEMY_SLOTS) {
      if (preSlotClass) counts[preSlotClass]--;
      if (preSlotEnemy.height < 8) counts.vineShort++;
      else counts.vineSpecial++;
    }
    if (post && typeof post === "object" && "scorePopup" in post && post.scorePopup !== void 0 && !(post instanceof PipePlant)) {
      counts.scorePopup++;
    }
  }

  // src/enemyData.ts
  var EnemyDataStream = class {
    constructor(bytes) {
      this.bytes = bytes;
      this.offset = 0;
      this.page = 0;
      this.pageSelected = false;
    }
    rewind() {
      this.offset = this.page = 0;
      this.pageSelected = false;
    }
    /** ProcessEnemyData: process at most one eligible record for this free slot. */
    take(screenRightX, onFrenzyFallback, canSpawn, { specialSlot = false, secondaryHardMode = false, onLakituRejected, onPosition } = {}) {
      const extendedRight = screenRightX + 48 & ~15;
      for (; ; ) {
        const first = this.bytes[this.offset];
        if (first === 255) {
          onFrenzyFallback?.();
          return;
        }
        const row = first & 15;
        const length = row === 14 ? 3 : 2;
        if (this.offset + length > this.bytes.length) {
          throw new RangeError(`Truncated enemy stream at byte ${this.offset}`);
        }
        const second = this.bytes[this.offset + 1];
        const id = second & 63;
        if (specialSlot && row !== 14 && id !== PowerUpObject) return;
        const nextPage = !this.pageSelected && (second & 128) !== 0;
        if (row === 15 && !this.pageSelected && !nextPage) {
          this.page = second & 63;
          this.pageSelected = true;
          this.offset += 2;
          continue;
        }
        if (nextPage) {
          this.page = this.page + 1 & 255;
          this.pageSelected = true;
        }
        const x = this.page * 256 + (first & 240);
        const y = row << 4;
        onPosition?.(x, x >= screenRightX && x <= extendedRight ? y : void 0);
        if (x > extendedRight) {
          onFrenzyFallback?.();
          return;
        }
        const hardOnly = (second & 64) !== 0;
        if (row !== 14 && x >= screenRightX && canSpawn && !canSpawn(id, hardOnly)) return;
        const third = this.bytes[this.offset + 2];
        const rejectsLakitu = id === Lakitu && onLakituRejected !== void 0;
        if (row !== 14 && x >= screenRightX && (id === Stop_Frenzy || rejectsLakitu) && (!hardOnly || secondaryHardMode)) {
          if (rejectsLakitu) {
            onLakituRejected();
            return;
          }
        } else {
          this.offset += length;
          this.pageSelected = false;
        }
        if (row === 14) {
          return { kind: "entrance", x, areaPointer: second, world: third >> 5, page: third & 31 };
        }
        if (x < screenRightX) return;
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
        return { kind: "enemy", id, x, y, hardOnly };
      }
    }
  };

  // src/randomRegister.ts
  function createRandomRegister() {
    return Uint8Array.of(165, 0, 0, 0, 0, 0, 0);
  }
  function advanceRandomRegister(bytes) {
    let carry = (bytes[0] ^ bytes[1]) >> 1 & 1;
    for (let i = 0; i < bytes.length; i++) {
      const byte = bytes[i];
      bytes[i] = carry << 7 | byte >> 1;
      carry = byte & 1;
    }
  }

  // src/scorePopup.ts
  var EXTRA_LIFE_CODE = 11;
  var ENEMY_POINTS = [0, 100, 200, 400, 500, 800, 1e3, 2e3, 4e3, 5e3, 8e3];
  var KICK_POINTS = [10, 6, 4];
  var FloatingScore = class {
    constructor(x, y, scoreCode, onAward) {
      this.x = x;
      this.y = y;
      this.scoreCode = scoreCode;
      this.onAward = onAward;
      this.ticks = 48;
      this.y &= 255;
    }
    get awardCodeThisTick() {
      return this.ticks === 43 ? this.scoreCode : void 0;
    }
    setAwardHandler(onAward) {
      this.onAward = onAward;
    }
    step() {
      if (this.ticks === 0) return void 0;
      const award = this.awardCodeThisTick;
      if (award !== void 0) this.onAward?.(award);
      this.ticks--;
      const rising = this.y >= 24;
      if (rising) this.y--;
      return { x: this.x, y: this.y - (rising ? 8 : 9) & 255, scoreCode: this.scoreCode };
    }
  };

  // src/enemies.ts
  var EnemySystem = class {
    constructor(data, blocks, worldOrOptions = World1, queueSquareOneCue, areaType = AreaType.Ground, releaseWarpZoneLock, queueSquareTwoCue, secondaryHardMode = false, primaryHardMode = false, miscObjects, checkAreaLoop, vramBuffer1, sharedRandomRegister, specialSlotOccupied, onSpecialSlotClaim, externalSpecialSlotPosition, spawnStreamPowerUp, secondFireballY, rearmStreamPowerUp, dispatchOrdinaryPowerUp, releasePowerUpKoopa, onSpecialSlotErased, castleActors, takeSlotFivePickupScore, _estimateParams) {
      this.cannons = new Array(6).fill(void 0);
      this.cannonOffset = 0;
      this.slots = new Array(ORDINARY_ENEMY_SLOTS + 1).fill(void 0);
      this.output = [];
      this.spriteBaseOffsets = /* @__PURE__ */ new WeakMap();
      this.normalSpriteBankY = /* @__PURE__ */ new WeakMap();
      this.stagedSpecialBankWrites = [];
      this.stagedLinkedTileOwners = /* @__PURE__ */ new Map();
      this.ordinaryPowerUpDispatched = false;
      this.castleFlagDispatched = false;
      this.popupOutput = [];
      this.popupOffsets = /* @__PURE__ */ new WeakMap();
      this.bowserHealth = { hitPoints: 0 };
      this.retiredEnemyMotion = [];
      this.hammerBroJumpTimers = new Uint8Array(ORDINARY_ENEMY_SLOTS);
      this.streamPositions = [];
      this.savedFireballBoxes = new Array(ORDINARY_ENEMY_SLOTS).fill({ left: 0, right: 0, top: 0, bottom: 0 });
      this.fireballBoxMasked = new Uint8Array(ORDINARY_ENEMY_SLOTS);
      this.unreservedBowserRears = /* @__PURE__ */ new Map();
      this.unreservedFirebarTails = /* @__PURE__ */ new Map();
      this.inactiveFrenzySlots = /* @__PURE__ */ new Map();
      this.fallbackFrenzyIds = [];
      this.castleFlags = [];
      this.slotFiveCastleFlagScore = {};
      this.enemyGraphicsScratch = 0;
      this.enemyRelativeX = 0;
      this.pendingRopeWrites = [];
      this.frame = 0;
      this.lastScreenLeftX = 0;
      this.intervalControl = 0;
      this.stompTimer = 0;
      this.flameTimerIndex = 0;
      this.frenzyTimer = 0;
      this.fireworkRequested = false;
      this.lakituReappearCount = 0;
      this.frenzyHeightMask = 0;
      this.pendingFlame = false;
      this._score = 0;
      this._extraLives = 0;
      this._enemyCounts = emptyEnemyCounts();
      this._cannonCounts = emptyCannonCounts();
      this.creditPoints = (index) => {
        if (index < ENEMY_POINTS.length) {
          this._score += ENEMY_POINTS[index];
        } else {
          this._extraLives++;
        }
        this.vramBuffer1?.addScoreAndCoinWrite();
      };
      this.blocks = blocks;
      const opts = typeof worldOrOptions === "object" && worldOrOptions !== null ? worldOrOptions : {
        worldNumber: worldOrOptions,
        queueSquareOneCue,
        areaType,
        releaseWarpZoneLock,
        queueSquareTwoCue,
        secondaryHardMode,
        primaryHardMode,
        miscObjects,
        checkAreaLoop,
        vramBuffer1,
        sharedRandomRegister,
        specialSlotOccupied,
        onSpecialSlotClaim,
        externalSpecialSlotPosition,
        spawnStreamPowerUp,
        secondFireballY,
        rearmStreamPowerUp,
        dispatchOrdinaryPowerUp,
        releasePowerUpKoopa,
        onSpecialSlotErased,
        castleActors,
        takeSlotFivePickupScore
      };
      this.worldNumber = opts.worldNumber ?? World1;
      this.areaType = opts.areaType ?? AreaType.Ground;
      this.secondaryHardMode = opts.secondaryHardMode ?? false;
      this.primaryHardMode = opts.primaryHardMode ?? false;
      this.queueSquareOneCue = opts.queueSquareOneCue;
      this.queueSquareTwoCue = opts.queueSquareTwoCue;
      this.releaseWarpZoneLock = opts.releaseWarpZoneLock;
      this.miscObjects = opts.miscObjects;
      this.checkAreaLoop = opts.checkAreaLoop;
      this.vramBuffer1 = opts.vramBuffer1;
      this.sharedRandomRegister = opts.sharedRandomRegister;
      this.specialSlotOccupied = opts.specialSlotOccupied;
      this.onSpecialSlotClaim = opts.onSpecialSlotClaim;
      this.externalSpecialSlotPosition = opts.externalSpecialSlotPosition;
      this.spawnStreamPowerUp = opts.spawnStreamPowerUp;
      this.secondFireballY = opts.secondFireballY;
      this.rearmStreamPowerUp = opts.rearmStreamPowerUp;
      this.dispatchOrdinaryPowerUp = opts.dispatchOrdinaryPowerUp;
      this.releasePowerUpKoopa = opts.releasePowerUpKoopa;
      this.onSpecialSlotErased = opts.onSpecialSlotErased;
      this.castleActors = opts.castleActors;
      this.takeSlotFivePickupScore = opts.takeSlotFivePickupScore;
      this.glitches = opts.glitches ?? DEFAULT_GLITCH_TOGGLES;
      this.randomBits = this.sharedRandomRegister ?? createRandomRegister();
      this.stream = new EnemyDataStream(data);
      this.largePlatformBoxControl = this.areaType === AreaType.Castle || this.secondaryHardMode ? 5 : 6;
    }
    /** Work counts for the last enemy step; the engine prices them (see `nmiEstimate.ts`). */
    get enemyCounts() {
      return this._enemyCounts;
    }
    /** Work counts for the last `stepCannons`; the engine prices them (see `nmiEstimate.ts`). */
    get cannonCounts() {
      return this._cannonCounts;
    }
    checkFireballHit(x, y, screenLeftX, playerX) {
      const screenX = x - screenLeftX;
      const counts = {
        hitCheckRuns: 1,
        hitCheckPlatform: 0,
        hitCheckFlattened: 0,
        hitCheckMasked: 0,
        hitCheckLeft: 0,
        hitCheckRight: 0,
        hitCheckOverlap: 0
      };
      for (let slot = 0; slot < ORDINARY_ENEMY_SLOTS; slot++) {
        const enemy = this.slots[slot];
        if (enemy === void 0) continue;
        if (enemy instanceof NormalEnemy && enemy.state === "defeated") continue;
        if (enemy instanceof PipePlant && enemy.defeated) continue;
        if (enemy instanceof SpinyEnemy && enemy.state === "defeated") continue;
        if ((enemy instanceof HammerBroEnemy || enemy instanceof PodobooEnemy || enemy instanceof BulletBillEnemy || enemy instanceof CheepCheepEnemy || enemy instanceof BlooberEnemy || enemy instanceof LakituEnemy || enemy instanceof BowserFlameEnemy) && enemy.defeated) continue;
        if (enemy instanceof Vine || enemy instanceof Jumpspring || enemy instanceof RetainerEnemy) continue;
        if (enemy instanceof VerticalLift || enemy instanceof BalanceLift || enemy instanceof OscillatingPlatform || enemy instanceof HorizontalPlatform || enemy instanceof DroppingPlatform || enemy instanceof RightwardPlatform) {
          if (!(enemy instanceof VerticalLift && enemy.boundBoxControl === 4)) {
            counts.hitCheckPlatform++;
            continue;
          }
        }
        if (enemy instanceof NormalEnemy && enemy.flattened) {
          counts.hitCheckFlattened++;
          continue;
        }
        if (this.fireballBoxMasked[slot]) {
          counts.hitCheckMasked++;
          continue;
        }
        const box = this.savedFireballBoxes[slot];
        if (box.left > screenX + 8) counts.hitCheckLeft++;
        else if (box.right < screenX) counts.hitCheckRight++;
        else counts.hitCheckOverlap++;
      }
      return { hit: this.hitByFireball(x, y, screenLeftX, playerX), counts };
    }
    get sprites() {
      return this.output;
    }
    get lastEnemyRelativeX() {
      return this.enemyRelativeX;
    }
    recordPowerUpRelativeX(x) {
      if (x !== void 0) this.enemyRelativeX = x;
    }
    projectEnemyX(worldX, screenLeftX) {
      const x = worldX - screenLeftX;
      this.enemyRelativeX = x & 255;
      return x;
    }
    spriteOamOffset(sprite) {
      return this.spriteBaseOffsets.get(sprite);
    }
    normalSpriteOamY(sprite) {
      return this.normalSpriteBankY.get(sprite);
    }
    get specialBankWrites() {
      return this.stagedSpecialBankWrites;
    }
    get linkedTileOwners() {
      return this.stagedLinkedTileOwners;
    }
    get scorePopups() {
      return this.popupOutput;
    }
    scorePopupOamOffset(sprite) {
      return this.popupOffsets.get(sprite)?.oamOffset;
    }
    scorePopupSurvivesLinkedWrites(sprite) {
      const placement = this.popupOffsets.get(sprite);
      if (!placement) return true;
      const first = this.stagedLinkedTileOwners.get(placement.oamOffset);
      const second = this.stagedLinkedTileOwners.get(placement.oamOffset + 4);
      if (placement.linked) return first === sprite && second === sprite;
      return !(first && "vineHeight" in first || second && "vineHeight" in second);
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
      if (slot === -1 || slot >= ORDINARY_ENEMY_SLOTS) return false;
      const plant = new PipePlant(x, y);
      this.inheritReleasedDuplicateScore(slot, plant);
      this.slots[slot] = plant;
      return true;
    }
    spawnJumpspring({ x, y }) {
      const empty = this.slots.indexOf(void 0);
      const slot = empty === -1 ? ORDINARY_ENEMY_SLOTS : empty;
      const spring = new Jumpspring(x, y);
      if (slot === ORDINARY_ENEMY_SLOTS) {
        const tip = this.slots[slot];
        const inactiveFireworkPopup = this.displaceInactiveSlotFiveFirework();
        const inactiveBillPopup = this.displaceInactiveSlotFiveBill();
        const { koopa, fireworkMotion, bowserMotion, slotPopup } = this.displaceSpecialSlotActor(true);
        const motion = koopa ? retainedKoopaMotion(koopa) : bowserMotion ?? fireworkMotion;
        this.onSpecialSlotClaim?.(true, { ...motion, xSpeed: spring.xSpeed });
        const priorPopup = tip instanceof Vine || tip instanceof Jumpspring || tip instanceof NoRunEnemy || tip instanceof BulletBillEnemy || tip === FireworkSlot ? slotPopup : inactiveFireworkPopup;
        spring.scorePopup = priorPopup ?? inactiveBillPopup ?? this.displaceStoppedSlotFive() ?? this.takeSlotFivePickupScore?.();
        spring.scorePopup?.setAwardHandler(this.creditPoints);
      }
      this.slots[slot] = spring;
    }
    get slotFiveSpringOrVinePosition() {
      const tip = this.slots[ORDINARY_ENEMY_SLOTS];
      return tip instanceof Jumpspring || tip instanceof Vine ? tip : void 0;
    }
    displaceSpecialSlotActor(incrementsFlag = false) {
      const tip = this.slots[ORDINARY_ENEMY_SLOTS];
      const noRunSlot = tip instanceof NoRunEnemy;
      const koopa = tip instanceof NormalEnemy ? tip.retainedSlotKoopa : void 0;
      const burst = tip === FireworkSlot ? this.castleActors?.fireworkState(ORDINARY_ENEMY_SLOTS) : void 0;
      const releasedRear = tip === void 0 ? this.unreservedBowserRears.get(ORDINARY_ENEMY_SLOTS) : void 0;
      const motion = tip instanceof OccupiedBowserRear ? tip : releasedRear ? this.retiredEnemyMotion[ORDINARY_ENEMY_SLOTS] : void 0;
      const bowserMotion = motion ? {
        xSpeed: motion.xSpeed,
        ySpeed: motion.ySpeed,
        movingDirection: motion.movingDirection,
        xPositionFraction: motion.xPositionFraction,
        yPositionFraction: motion.yPositionFraction,
        yMoveForce: motion.yMoveForce,
        frameTimer: tip instanceof OccupiedBowserRear ? tip.frameTimer : void 0
      } : void 0;
      const duplicate = tip instanceof FirebarEnemy && tip.duplicateSlot === ORDINARY_ENEMY_SLOTS || tip instanceof BowserEnemy && tip.rearSlot === ORDINARY_ENEMY_SLOTS;
      const flag = this.specialSlotFlagOverride ?? (duplicate ? 128 | tip.frontSlot : tip !== void 0 || this.specialSlotOccupied?.() ? 1 : 0);
      const slotPopup = tip instanceof OccupiedBowserRear || tip instanceof Vine || tip instanceof Jumpspring || tip instanceof BulletBillEnemy || noRunSlot ? tip.scorePopup : tip === CastleFlagSlot ? this.slotFiveCastleFlagScore.scorePopup : tip === FireworkSlot ? this.inactiveFrenzySlots.get(ORDINARY_ENEMY_SLOTS)?.scorePopup : releasedRear?.scorePopup;
      if (tip instanceof NormalEnemy || tip instanceof Jumpspring || tip instanceof Vine || tip === CastleFlagSlot || tip instanceof OccupiedBowserRear || tip instanceof BulletBillEnemy || tip instanceof BowserFlameEnemy || tip instanceof FlyingCheepCheepEnemy || tip === FireworkSlot || noRunSlot || duplicate) {
        this.eraseSlot(ORDINARY_ENEMY_SLOTS, true);
      }
      this.specialSlotFlagOverride = incrementsFlag ? flag + 1 & 255 : void 0;
      this.retiredSlotFiveFirework = void 0;
      this.releasedSlotFiveSpring = void 0;
      if (releasedRear) this.unreservedBowserRears.delete(ORDINARY_ENEMY_SLOTS);
      return {
        koopa,
        fireworkMotion: burst && fireworkSpeeds(burst),
        bowserMotion,
        slotPopup,
        flagpolePopup: burst || noRunSlot || tip instanceof BulletBillEnemy ? slotPopup : void 0
      };
    }
    displaceStoppedSlotFive() {
      const stopped = this.inactiveFrenzySlots.get(ORDINARY_ENEMY_SLOTS);
      if (stopped?.id !== Stop_Frenzy) return;
      this.inactiveFrenzySlots.delete(ORDINARY_ENEMY_SLOTS);
      return stopped.scorePopup;
    }
    displaceInactiveSlotFiveBill() {
      const slot = ORDINARY_ENEMY_SLOTS;
      if (this.slots[slot] !== void 0 || this.fallbackFrenzyIds[slot] !== BBill_CCheep_Frenzy) return;
      const retained = this.inactiveFrenzySlots.get(slot);
      this.fallbackFrenzyIds[slot] = void 0;
      this.inactiveFrenzySlots.delete(slot);
      return retained?.scorePopup;
    }
    displaceInactiveSlotFiveFirework() {
      const slot = ORDINARY_ENEMY_SLOTS;
      if (this.slots[slot] !== void 0) return;
      const retained = this.inactiveFrenzySlots.get(slot);
      if (this.fallbackFrenzyIds[slot] !== Fireworks && !(this.retiredSlotFiveFirework && retained?.id === Fireworks)) return;
      this.fallbackFrenzyIds[slot] = void 0;
      this.retiredSlotFiveFirework = void 0;
      this.inactiveFrenzySlots.delete(slot);
      return retained?.scorePopup;
    }
    get castleFlagSlot() {
      const slot = this.slots.lastIndexOf(CastleFlagSlot);
      return slot === -1 ? void 0 : slot;
    }
    get castleFlag() {
      const slot = this.castleFlagSlot;
      return slot === void 0 ? void 0 : this.castleFlagAt(slot);
    }
    castleFlagAt(slot) {
      return this.slots[slot] === CastleFlagSlot ? this.castleFlags[slot] : void 0;
    }
    get castleFlagWorldX() {
      return this.castleFlag?.x;
    }
    tickOrdinaryCastleFlagIntervals() {
      for (let slot = 0; slot < ORDINARY_ENEMY_SLOTS; slot++) {
        const flag = this.castleFlagAt(slot);
        if (flag && flag.intervalTimer > 0) flag.intervalTimer--;
      }
    }
    reserveCastleFlagSlot(x) {
      const free = this.slots.indexOf(void 0);
      const slot = free === -1 ? ORDINARY_ENEMY_SLOTS : free;
      const previousOwner = this.slots[slot];
      const carriesPopup = previousOwner instanceof Vine || previousOwner instanceof Jumpspring || previousOwner instanceof OccupiedBowserRear;
      const previousFlag = this.castleFlagAt(slot);
      let state = previousFlag?.state ?? 0;
      if (slot === ORDINARY_ENEMY_SLOTS) {
        const inactiveFireworkPopup = this.displaceInactiveSlotFiveFirework();
        const inactiveBillPopup = this.displaceInactiveSlotFiveBill();
        const { koopa, bowserMotion, fireworkMotion, slotPopup } = this.displaceSpecialSlotActor();
        this.onSpecialSlotClaim?.(true, koopa ? retainedKoopaMotion(koopa) : bowserMotion ?? fireworkMotion);
        if (koopa) {
          state = koopa.state;
          this.slotFiveCastleFlagScore.scorePopup = koopa.scorePopup;
        } else {
          const popup = slotPopup ?? inactiveFireworkPopup ?? inactiveBillPopup ?? this.displaceStoppedSlotFive() ?? this.takeSlotFivePickupScore?.();
          popup?.setAwardHandler(this.creditPoints);
          this.slotFiveCastleFlagScore.scorePopup = popup;
          if (carriesPopup) previousOwner.scorePopup = void 0;
        }
      }
      this.slots[slot] = CastleFlagSlot;
      this.castleFlags[slot] = { x, state, intervalTimer: previousFlag?.intervalTimer ?? 0 };
      return slot;
    }
    reserveFireworkSlot() {
      const slot = this.slots.indexOf(void 0);
      if (slot === -1 || slot >= ORDINARY_ENEMY_SLOTS) return;
      this.slots[slot] = FireworkSlot;
      return slot;
    }
    releaseFireworkSlot(slot, burst) {
      if (!this.hasFireworkSlot(slot)) return;
      const spent = new NoRunEnemy(Fireworks, burst.x, burst.y);
      this.inheritReleasedDuplicateScore(slot, spent);
      this.slots[slot] = void 0;
      this.fallbackFrenzyIds[slot] = void 0;
      this.inactiveFrenzySlots.set(slot, spent);
      this.rememberFireworkMotion(slot, burst);
      this.saveStreamPosition(slot, burst.x, burst.y);
      if (slot === ORDINARY_ENEMY_SLOTS) {
        this.specialSlotFlagOverride = void 0;
        this.retiredSlotFiveFirework = burst;
      }
    }
    rememberFireworkMotion(slot, burst) {
      this.retiredEnemyMotion[slot] = {
        xPositionFraction: 0,
        yMoveForce: 0,
        yPositionFraction: 0,
        movingDirection: 0,
        boundBoxControl: 0,
        ...this.retiredEnemyMotion[slot],
        x: burst.x,
        y: burst.y,
        ...fireworkSpeeds(burst)
      };
    }
    hasFireworkSlot(slot) {
      return this.slots[slot] === FireworkSlot;
    }
    spawnVine(x, y) {
      const tip = this.slots[ORDINARY_ENEMY_SLOTS];
      const inactiveFireworkPopup = this.displaceInactiveSlotFiveFirework();
      const inactiveBillPopup = this.displaceInactiveSlotFiveBill();
      const inheritsSlotPopup = tip === FireworkSlot || tip instanceof NoRunEnemy || tip instanceof BulletBillEnemy;
      const displaced = inheritsSlotPopup || tip instanceof OccupiedBowserRear || tip instanceof NormalEnemy ? this.displaceSpecialSlotActor() : void 0;
      const koopa = displaced?.koopa;
      this.onSpecialSlotClaim?.(true, koopa ? retainedKoopaMotion(koopa) : displaced?.bowserMotion ?? displaced?.fireworkMotion);
      this.retiredSlotFiveFirework = void 0;
      this.releasedSlotFiveSpring = void 0;
      this.specialSlotFlagOverride = void 0;
      const vine = new Vine(x, y, this.vineHistory);
      const priorPopup = tip instanceof Vine ? tip.scorePopup : inheritsSlotPopup ? displaced?.slotPopup : koopa?.scorePopup;
      vine.scorePopup = priorPopup ?? inactiveFireworkPopup ?? inactiveBillPopup ?? this.displaceStoppedSlotFive() ?? this.takeSlotFivePickupScore?.();
      vine.scorePopup?.setAwardHandler(this.creditPoints);
      this.slots[ORDINARY_ENEMY_SLOTS] = this.vineHistory = vine;
    }
    get entranceVineReady() {
      return this.vineHistory?.height === 96;
    }
    get pipePlants() {
      return this.slots.filter((enemy) => enemy instanceof PipePlant);
    }
    clearPiranhaPlants() {
      for (let slot = 0; slot < ORDINARY_ENEMY_SLOTS; slot++) {
        if (this.slots[slot] instanceof PipePlant) this.eraseSlot(slot);
      }
    }
    get verticalLifts() {
      return this.slots.filter((enemy) => enemy instanceof VerticalLift && enemy.boundBoxControl !== 4);
    }
    get smallLifts() {
      return this.slots.filter((enemy) => enemy instanceof VerticalLift && enemy.boundBoxControl === 4);
    }
    get balanceLifts() {
      return this.slots.filter((enemy) => enemy instanceof BalanceLift);
    }
    get dropPlatforms() {
      return this.slots.filter((enemy) => enemy instanceof DroppingPlatform);
    }
    uploadPlatformRopes(nametable) {
      if (this.pendingRopeWrites.length === 0) return;
      nametable.applyVramUpdates(Uint8Array.of(...this.pendingRopeWrites, 0));
      this.pendingRopeWrites.length = 0;
    }
    get oscillatingPlatforms() {
      return this.slots.filter((enemy) => enemy instanceof OscillatingPlatform);
    }
    get horizontalPlatforms() {
      return this.slots.filter((enemy) => enemy instanceof HorizontalPlatform);
    }
    get rightwardPlatforms() {
      return this.slots.filter((enemy) => enemy instanceof RightwardPlatform);
    }
    get shortFirebars() {
      return this.slots.filter((enemy) => enemy instanceof FirebarEnemy && enemy.id !== LongFirebar);
    }
    get longFirebars() {
      return this.slots.filter((enemy, slot) => enemy instanceof FirebarEnemy && enemy.id === LongFirebar && enemy.frontSlot === slot);
    }
    get bowser() {
      return this.findBowser();
    }
    get bowserFlames() {
      return this.slots.filter((enemy) => enemy instanceof BowserFlameEnemy);
    }
    get podoboos() {
      return this.slots.filter((enemy) => enemy instanceof PodobooEnemy);
    }
    get hammerBros() {
      return this.slots.filter((enemy) => enemy instanceof HammerBroEnemy);
    }
    get cannonBills() {
      return this.slots.filter((enemy) => enemy instanceof BulletBillEnemy && enemy.fromCannon);
    }
    get frenzyBills() {
      return this.slots.filter((enemy) => enemy instanceof BulletBillEnemy && !enemy.fromCannon);
    }
    get flyingCheepCheeps() {
      return this.slots.filter((enemy) => enemy instanceof FlyingCheepCheepEnemy);
    }
    get swimmingCheepCheeps() {
      return this.slots.filter((enemy) => enemy instanceof SwimmingCheepCheepEnemy);
    }
    get bloobers() {
      return this.slots.filter((enemy) => enemy instanceof BlooberEnemy);
    }
    get lakitus() {
      return this.slots.filter((enemy) => enemy instanceof LakituEnemy);
    }
    get spinies() {
      return this.slots.filter((enemy) => enemy instanceof SpinyEnemy);
    }
    get areaFrenzyQueueByte() {
      return this.queuedAreaFrenzy ?? 0;
    }
    get activeFrenzyByte() {
      if (this.fireworkRequested) return Fireworks;
      if (this.pendingFlame) return BowserFlame;
      return this.areaFrenzy ?? 0;
    }
    get duplicateSlotByte() {
      const latest = this.latestLinkedEnemy;
      return (latest instanceof BowserEnemy ? latest.rearSlot : latest?.duplicateSlot) ?? 0;
    }
    queueAreaFrenzy(id) {
      for (let slot = ORDINARY_ENEMY_SLOTS - 1; slot >= 0; slot--) {
        if (this.frenzyIdAtSlot(slot) === id) {
          this.queuedAreaFrenzy = void 0;
          return;
        }
      }
      this.queuedAreaFrenzy = id;
    }
    frenzyIdAtSlot(slot) {
      const owner = this.slots[slot];
      const fallback = this.fallbackFrenzyIds[slot];
      if (owner === void 0) return fallback ?? this.inactiveFrenzySlots.get(slot)?.id;
      if (owner instanceof FlyingCheepCheepEnemy) return FlyCheepCheepFrenzy;
      if (owner instanceof NoRunEnemy) return owner.id;
      if (owner instanceof BowserEnemy && slot !== owner.frontSlot) {
        return fallback ?? owner.halves[1].retainedNoRunId;
      }
      if (owner instanceof FirebarEnemy && owner.duplicateSlot === slot && !owner.bowserRear) {
        return fallback ?? (owner.tail instanceof NoRunEnemy ? owner.tail.id : void 0);
      }
    }
    registerCannon(spawn) {
      this.cannons[this.cannonOffset] = { ...spawn, timer: this.cannons[this.cannonOffset]?.timer ?? 0 };
      this.cannonOffset = (this.cannonOffset + 1) % this.cannons.length;
    }
    clearCannonBills() {
      for (let slot = 0; slot < 3; slot++) {
        const enemy = this.slots[slot];
        if (enemy instanceof BulletBillEnemy && enemy.fromCannon) this.eraseSlot(slot);
      }
    }
    stepCannons(screenLeftX, player, timersRunning, playerControl, phase = this.frame, spriteOffsets) {
      const counts = emptyCannonCounts();
      this._cannonCounts = counts;
      if (this.areaType === AreaType.Water) {
        counts.water = true;
        return;
      }
      for (let slot = 2; slot >= 0; slot--) {
        const enemy = this.slots[slot];
        if (enemy instanceof BulletBillEnemy && enemy.fromCannon) {
          const prevLaunched = enemy.launched;
          this.stepCannonBill(enemy, slot, screenLeftX, player, timersRunning, playerControl, phase, spriteOffsets?.[slot]);
          if (this.slots[slot] !== enemy) counts.billErased++;
          else if (prevLaunched) counts.billLaunched++;
          else counts.billUnlaunched++;
        } else if (enemy === void 0) {
          const index = this.randomBits[slot + 1] & (this.secondaryHardMode ? 7 : 15);
          const cannon = this.cannons[index];
          if (!cannon || cannon.x < 256) continue;
          if (cannon.timer > 0) cannon.timer--;
          else if (!player.isFrozen) {
            cannon.timer = 14;
            this.spawnBill(slot, cannon.x, cannon.y - 8 & 255, "cannon");
            counts.spawned++;
          }
        }
      }
    }
    stepCannonBill(bill, slot, screenLeftX, player, timersRunning, playerControl, phase, oamOffset) {
      const x = bill.x - screenLeftX;
      if (x < -72 || x >= 255 + 72) {
        this.eraseSlot(slot);
        return;
      }
      if (timersRunning && bill.frameTimer > 0) bill.frameTimer--;
      if (!player.isFrozen) {
        if (!bill.launched) {
          if (x < -7 || x > 255 || !bill.launch(player.x)) {
            this.eraseSlot(slot);
            return;
          }
          this.queueSquareTwoCue?.(Sfx_Blast);
        }
        if (bill.defeated) imposeGravity(bill, 61, 3);
        moveObjectHorizontally(bill);
      }
      this.updateBillBox(bill, slot, screenLeftX);
      if (playerControl) this.checkBillContact(bill, player, phase);
      this.drawBill(bill, slot, oamOffset);
      if (bill.y >= 256) this.eraseSlot(slot);
    }
    updateBillBox(bill, slot, screenLeftX) {
      bill.screenX = this.projectEnemyX(bill.x, screenLeftX);
      this.saveFireballBox(slot, bill, screenLeftX, 9);
      bill.collisionBox = !bill.defeated && bill.screenX >= -7 && bill.screenX <= 255 && bill.y >= 0 && bill.y < 240 ? clipEnemyBox(smallEnemyBox(bill.x, bill.y), screenLeftX) : void 0;
    }
    checkBillContact(bill, player, phase) {
      const box = bill.collisionBox;
      if (box && !player.isFrozen && (!this.glitches.alternatingFrameCollisions || (phase & 1) === 0)) {
        if (!player.overlapsBox(box)) {
          bill.playerContact = false;
        } else if (player.isStarInvincible || !bill.playerContact) {
          bill.playerContact = true;
          if (player.isStarInvincible || player.ySpeed > 0 || player.y + 12 < bill.y || this.stompTimer !== 0) {
            if (player.isStarInvincible) {
              bill.stun(player.x);
              this.queuePoints(bill, 2);
              this.queueSquareOneCue?.(Sfx_EnemySmack);
            } else {
              this.queuePoints(bill, 2);
              bill.defeated = true;
              bill.y = bill.y - 2 & 255;
              bill.xSpeed = bill.ySpeed = bill.yMoveForce = 0;
              player.bounceFromStomp(-3);
            }
          } else {
            player.takeEnemyHit();
          }
        }
      }
    }
    drawBill(bill, slot, oamOffset) {
      this.enemyGraphicsScratch = BulletBill_FrenzyVar;
      const bankY = bill.fromCannon ? bill.y - 1 : bill.y;
      const draw = bill.screenX >= -7 && bill.screenX <= 255 && bill.y >= 0 && bankY < 240 ? {
        x: bill.screenX,
        y: bankY & 255,
        flipH: (bill.movingDirection & Left_Dir) !== 0,
        bulletBill: { behindBackground: bill.frameTimer > 0 }
      } : void 0;
      if (oamOffset !== void 0 && (this.sharedDuplicate?.slot === slot || bill.fromCannon && this.stagedSpecialBankWrites.includes(oamOffset))) this.writeLinkedBank(oamOffset, draw);
      if (draw) {
        this.normalSpriteBankY.set(draw, bankY);
        if (oamOffset !== void 0) this.spriteBaseOffsets.set(draw, oamOffset);
        this.output.push(draw);
      }
    }
    takeNoiseCue() {
      const cue = this.noiseCue;
      this.noiseCue = void 0;
      return cue;
    }
    get redParatroopas() {
      return this.slots.filter((enemy) => enemy instanceof RedParatroopaEnemy);
    }
    get bouncingParatroopas() {
      return this.slots.filter((enemy) => enemy instanceof BouncingParatroopaEnemy);
    }
    get flyingParatroopas() {
      return this.slots.filter((enemy) => enemy instanceof FlyingParatroopaEnemy);
    }
    hideSprites() {
      this.ordinaryPowerUpDispatched = false;
      this.castleFlagDispatched = false;
      this.output.length = 0;
      this.popupOutput.length = 0;
      this.stagedSpecialBankWrites.length = 0;
      this.stagedLinkedTileOwners.clear();
    }
    stepBridgeCollapse(screenLeftX, player, nmiFrame, spriteOffsets) {
      this._enemyCounts = emptyEnemyCounts();
      this.hideSprites();
      const bowser = this.findBowser();
      if (!bowser || bowser.defeated || bowser.bridgeFalling && (bowser.y & 255) >= 224) {
        this.clearOrdinaryEnemies();
        return "finished";
      }
      this.frame++;
      let eraseAddress;
      if (bowser.bridgeFalling) {
        imposeGravity(bowser, 15, 2);
      } else if (--bowser.feetCounter === 0) {
        bowser.feetCounter = 4;
        bowser.bodyControls ^= 1;
        eraseAddress = 8704 + bridgeCollapseData[bowser.bridgeCollapseOffset++];
        this.noiseCue = Sfx_BrickShatter;
        if (bowser.bridgeFalling) {
          bowser.ySpeed = bowser.yMoveForce = 0;
          this.queueSquareTwoCue?.(Sfx_BowserFall);
        } else {
          this.queueSquareTwoCue?.(Sfx_Blast);
        }
      }
      this.processBowserPair(bowser, screenLeftX, ((nmiFrame ?? this.frame) & 1) === 0 ? player : void 0, spriteOffsets);
      return eraseAddress;
    }
    findBowser() {
      return this.slots.find((enemy, slot) => enemy instanceof BowserEnemy && enemy.frontSlot === slot);
    }
    findDuplicateSlot(front) {
      const duplicate = this.slots.findIndex((enemy, slot) => slot !== front && enemy === void 0 && (slot !== ORDINARY_ENEMY_SLOTS || !this.externalSpecialSlotActive));
      return duplicate < 0 ? void 0 : duplicate;
    }
    get externalSpecialSlotActive() {
      return this.specialSlotFlagOverride !== 0 && this.specialSlotOccupied?.() === true;
    }
    get sharedDuplicate() {
      const latest = this.latestLinkedEnemy;
      if (!latest) return;
      const slot = latest instanceof BowserEnemy ? latest.rearSlot : latest.duplicateSlot;
      if (slot === void 0) return;
      const occupant = this.slots[slot];
      const stopped = occupant === void 0 ? this.inactiveFrenzySlots.get(slot) ?? (slot === ORDINARY_ENEMY_SLOTS ? this.releasedSlotFiveSpring : void 0) : void 0;
      const flag = this.castleFlagAt(slot);
      const external = occupant === CastleFlagSlot ? flag?.x === void 0 ? void 0 : { x: flag.x, y: flag.y ?? 144 } : occupant === FireworkSlot ? this.castleActors?.fireworkState(slot) : slot === ORDINARY_ENEMY_SLOTS ? this.externalSpecialSlotPosition?.() : void 0;
      const positioned = stopped ?? external ?? (occupant instanceof NormalEnemy || occupant instanceof PipePlant || occupant instanceof BowserFlameEnemy || occupant instanceof OccupiedBowserRear || occupant instanceof BulletBillEnemy || occupant instanceof CheepCheepEnemy || occupant instanceof SpinyEnemy || occupant instanceof LakituEnemy || occupant instanceof BlooberEnemy || occupant instanceof HammerBroEnemy || occupant instanceof PodobooEnemy || occupant instanceof ParatroopaEnemy || occupant instanceof RetainerEnemy || occupant instanceof NoRunEnemy || occupant instanceof VerticalLift || occupant instanceof BalanceLift || occupant instanceof OscillatingPlatform || occupant instanceof HorizontalPlatform || occupant instanceof DroppingPlatform || occupant instanceof RightwardPlatform || occupant instanceof Jumpspring || occupant instanceof Vine ? occupant : void 0);
      const firebarTail = occupant instanceof FirebarEnemy && occupant.duplicateSlot === slot && !occupant.bowserRear ? occupant.tail : void 0;
      const pageX = positioned?.x ?? this.retiredDuplicatePageX ?? (latest instanceof BowserEnemy ? latest.originX : latest.x);
      const pageY = (positioned?.y ?? firebarTail?.y ?? this.retiredDuplicatePageY ?? 0) & ~255;
      return { slot, pageX, pageY };
    }
    saveStreamPosition(slot, x, y) {
      this.streamPositions[slot] = { x, y: y ?? this.streamPositions[slot]?.y };
      if (this.sharedDuplicate?.slot === slot) {
        this.retiredDuplicatePageX = x & ~255;
        if (y !== void 0) this.retiredDuplicatePageY = y & ~255;
      }
      const stopped = this.inactiveFrenzySlots.get(slot);
      if (stopped) {
        stopped.x = x;
        if (y !== void 0) stopped.y = y;
      }
    }
    writeLinkedBank(base, sprite, tileCount = 6) {
      for (let index = 0; index < 6; index++) {
        this.stagedLinkedTileOwners.set(base + index * 4, index < tileCount ? sprite : void 0);
      }
    }
    saveFireballBox(slot, { x, y }, screenLeftX, control) {
      if (slot >= ORDINARY_ENEMY_SLOTS) return;
      const relativeX = x - screenLeftX;
      const masked = !savedEnemyBoxInView(relativeX, y);
      this.fireballBoxMasked[slot] = Number(masked);
      this.savedFireballBoxes[slot] = masked ? MASKED_ENEMY_BOX : clipEnemyBox(retainedEnemyBox(relativeX, y, control), 0);
    }
    saveLargePlatformFireballBox(slot, { x, y }, screenLeftX, control) {
      if (slot >= ORDINARY_ENEMY_SLOTS) return;
      const relativeX = x - screenLeftX;
      this.savedFireballBoxes[slot] = relativeX < -47 || relativeX > 255 ? MASKED_ENEMY_BOX : clipEnemyBox(retainedEnemyBox(relativeX, y & 255, control), 0);
    }
    saveSmallLiftFireballBox(slot, lift, screenLeftX, player) {
      if (slot >= ORDINARY_ENEMY_SLOTS) return;
      const relativeX = lift.x - screenLeftX;
      const masked = relativeX < -7 || relativeX > 255;
      this.fireballBoxMasked[slot] = Number(masked);
      const base = masked ? MASKED_ENEMY_BOX : clipEnemyBox(retainedEnemyBox(relativeX, lift.y, 4), 0);
      this.savedFireballBoxes[slot] = base;
      if (!player || player.isFrozen || !playerInVerticalContactRange(player.y) || masked || relativeX >= 240) return;
      const playerBox = clipEnemyBox(player.collisionBox, screenLeftX);
      playerBox.left -= screenLeftX;
      playerBox.right -= screenLeftX;
      if (base.top >= 32 && boxesOverlap(playerBox, base, true)) return;
      const second = { ...base, top: base.top + 128 & 255, bottom: base.bottom + 128 & 255 };
      if (second.top >= 32 && boxesOverlap(playerBox, second, true)) this.savedFireballBoxes[slot] = second;
    }
    hitByFireball(x, y, screenLeftX, playerX) {
      const screenX = x - screenLeftX;
      const screenShot = { left: screenX, top: y, right: screenX + 8, bottom: y + 8 };
      const hitsSavedBox = (slot) => !this.fireballBoxMasked[slot] && screenX > 0 && screenX < 248 && boxesOverlap(screenShot, this.savedFireballBoxes[slot], true);
      let hit = false;
      for (let slot = ORDINARY_ENEMY_SLOTS - 1; slot >= 0; slot--) {
        const enemy = this.slots[slot];
        if (enemy === FireworkSlot || enemy === CastleFlagSlot) {
          if (enemy === CastleFlagSlot && this.fallbackFrenzyIds[slot] === void 0 && (this.unreservedFirebarTails.get(slot)?.state === "defeated" || this.unreservedBowserRears.get(slot)?.defeated)) continue;
          if (!hitsSavedBox(slot)) continue;
          const objectX = enemy === CastleFlagSlot ? this.castleFlags[slot]?.x : this.castleActors?.fireworkState(slot)?.x;
          if (objectX === void 0) continue;
          this.projectEnemyX(objectX, screenLeftX);
          hit = true;
          continue;
        }
        if (enemy instanceof NoRunEnemy || enemy instanceof VerticalLift && enemy.boundBoxControl === 4) {
          if (hitsSavedBox(slot)) {
            this.projectEnemyX(enemy.x, screenLeftX);
            hit = true;
          }
          continue;
        }
        if (enemy instanceof OccupiedBowserRear || enemy instanceof FirebarEnemy && slot === enemy.duplicateSlot) {
          const rear = enemy instanceof OccupiedBowserRear ? enemy : enemy.bowserRear;
          if (rear?.collisionBox && !rear.defeated && hitsSavedBox(slot)) {
            if (enemy instanceof FirebarEnemy) this.hitFirebarDuplicate(enemy, rear, slot, screenLeftX, playerX);
            else {
              this.projectEnemyX(rear.x, screenLeftX);
              this.hitCopiedBowserRear(rear.bowser, rear, slot);
            }
            hit = true;
          } else if (!rear && enemy instanceof FirebarEnemy && enemy.tail && !(enemy.tail instanceof NormalEnemy && enemy.tail.state === "defeated") && hitsSavedBox(slot)) {
            this.hitFirebarDuplicate(enemy, enemy.tail, slot, screenLeftX, playerX);
            hit = true;
          }
          continue;
        }
        if (enemy instanceof FirebarEnemy) {
          if (hitsSavedBox(slot)) {
            this.projectEnemyX(enemy.x, screenLeftX);
            hit = true;
          }
          continue;
        }
        if (enemy instanceof BowserEnemy) {
          if (slot === enemy.frontSlot) {
            const front = enemy.halves[0];
            if (enemy.defeated || !front.collisionBox || !hitsSavedBox(slot)) continue;
            this.projectEnemyX(enemy.x, screenLeftX);
            front.y = enemy.y;
            this.hitBowser(enemy, front);
          } else {
            const rear = enemy.halves[1];
            if (rear.worldX === void 0 || rear.defeated || !rear.retainedNoRunId && !rear.collisionBox || !hitsSavedBox(slot)) continue;
            this.projectEnemyX(rear.worldX, screenLeftX);
            this.hitLinkedBowser(enemy, rear, slot);
          }
          hit = true;
          continue;
        }
        if (enemy instanceof BowserFlameEnemy) {
          if (!enemy.defeated && hitsSavedBox(slot)) {
            this.projectEnemyX(enemy.x, screenLeftX);
            hit = true;
          }
          continue;
        }
        if (!(enemy instanceof NormalEnemy || enemy instanceof PipePlant || enemy instanceof ParatroopaEnemy || enemy instanceof PodobooEnemy || enemy instanceof HammerBroEnemy || enemy instanceof BulletBillEnemy || enemy instanceof CheepCheepEnemy || enemy instanceof BlooberEnemy || enemy instanceof SpinyEnemy || enemy instanceof LakituEnemy) || !hitsSavedBox(slot)) continue;
        this.projectEnemyX(enemy.x, screenLeftX);
        if (enemy instanceof PipePlant || enemy instanceof PodobooEnemy || enemy instanceof BulletBillEnemy) {
          if (enemy.defeated) continue;
          if (enemy instanceof PipePlant) {
            enemy.screenX = enemy.x - screenLeftX;
            this.defeatPlant(enemy, playerX);
          }
        } else if (enemy instanceof ParatroopaEnemy) {
          this.slots[slot] = this.defeatParatroopa(enemy, enemy.x - screenLeftX, playerX);
        } else if (enemy instanceof HammerBroEnemy) {
          if (enemy.defeated) continue;
          enemy.screenX = enemy.x - screenLeftX;
          this.defeatHammerBro(enemy, playerX, this.areaType === AreaType.Water ? -1 : -3);
        } else if (enemy instanceof CheepCheepEnemy) {
          if (enemy.defeated) continue;
          enemy.screenX = enemy.x - screenLeftX;
          this.defeatFish(enemy, false, playerX);
        } else if (enemy instanceof BlooberEnemy) {
          if (enemy.defeated) continue;
          enemy.screenX = enemy.x - screenLeftX;
          this.defeatBloober(enemy, playerX, false);
        } else if (enemy instanceof SpinyEnemy) {
          if (enemy.state === "defeated") continue;
          enemy.screenX = enemy.x - screenLeftX;
          this.defeatAndAward(enemy, playerX);
        } else if (enemy instanceof LakituEnemy) {
          if (enemy.defeated) continue;
          enemy.screenX = enemy.x - screenLeftX;
          this.defeatLakitu(enemy, playerX);
        } else {
          if (enemy.state === "defeated" || enemy.flattened) continue;
          if (enemy.id !== BuzzyBeetle) {
            enemy.screenX = enemy.x - screenLeftX;
            this.defeatAndAward(enemy, playerX, enemy.screenX, enemy.id === DummyEnemy && this.areaType === AreaType.Water);
          }
        }
        hit = true;
      }
      return hit;
    }
    step(screenLeftX, areaTasksRemaining, areaPlayer, scriptedMovement = false, timersRunning = !areaPlayer?.isFrozen, playerSpriteX = (areaPlayer?.x ?? screenLeftX) - screenLeftX, sharedIntervalTick, scrollAmount = 0, nmiFrame, spriteOffsets, popupAlternateOffset, slotFiveTimerTicked = false) {
      return this.stepSlots(
        this.slots.length,
        screenLeftX,
        areaTasksRemaining,
        areaPlayer,
        scriptedMovement,
        timersRunning,
        playerSpriteX,
        sharedIntervalTick,
        scrollAmount,
        nmiFrame,
        spriteOffsets,
        popupAlternateOffset,
        slotFiveTimerTicked
      );
    }
    stepVictory(screenLeftX, areaTasksRemaining, player, playerSpriteX, nmiFrame, spriteOffsets) {
      this.stepSlots(1, screenLeftX, areaTasksRemaining, player, false, !player.isFrozen, playerSpriteX, void 0, 0, nmiFrame, spriteOffsets);
    }
    tickSpecialKoopaInterval() {
      const koopa = this.slots[ORDINARY_ENEMY_SLOTS];
      if (koopa instanceof NormalEnemy && koopa.intervalTimer > 0) koopa.intervalTimer--;
    }
    tickSlotFiveBowserFrameTimer() {
      const body = this.slots[ORDINARY_ENEMY_SLOTS];
      if (body instanceof OccupiedBowserRear && body.frameTimer > 0) body.frameTimer--;
    }
    stepSlots(slotLimit, screenLeftX, areaTasksRemaining, areaPlayer, scriptedMovement, timersRunning, playerSpriteX, sharedIntervalTick, scrollAmount = 0, nmiFrame, spriteOffsets, popupAlternateOffset, slotFiveTimerTicked = false) {
      this._enemyCounts = emptyEnemyCounts();
      const player = scriptedMovement ? void 0 : areaPlayer;
      let platformDisplacement = 0;
      this.lastScreenLeftX = screenLeftX;
      let screenRightX = screenLeftX + 255;
      const outsideOrdinaryBounds = (x, leftMargin = 72) => x < screenLeftX - leftMargin || x >= screenRightX + 72;
      this.frame++;
      const phase = nmiFrame ?? this.frame;
      const rawEvenFrame = (phase & 1) === 0;
      const evenContactFrame = !this.glitches.alternatingFrameCollisions || rawEvenFrame;
      const canLoadEnemies = (areaTasksRemaining & 7) !== 7;
      if (timersRunning && this.frenzyTimer > 0) this.frenzyTimer--;
      if (slotLimit > ORDINARY_ENEMY_SLOTS && timersRunning && !slotFiveTimerTicked) this.tickSlotFiveBowserFrameTimer();
      if (!this.sharedRandomRegister) advanceRandomRegister(this.randomBits);
      const intervalTick = timersRunning && --this.intervalControl < 0;
      if (intervalTick) this.intervalControl = 20;
      if (slotLimit > ORDINARY_ENEMY_SLOTS && sharedIntervalTick === void 0 && intervalTick) this.tickSpecialKoopaInterval();
      if (timersRunning && this.stompTimer > 0) this.stompTimer--;
      this.hideSprites();
      const finishSlot = (slot) => {
        const owner = this.slots[slot];
        if (owner !== void 0) this.streamPositions[slot] = void 0;
        const ownOffset = spriteOffsets?.[slot];
        if (owner instanceof NoRunEnemy) {
          this.inheritReleasedDuplicateScore(slot, owner);
          this.composeScorePopup(owner, popupAlternateOffset);
          return;
        }
        if (slot === ORDINARY_ENEMY_SLOTS && owner instanceof BulletBillEnemy && !owner.fromCannon) {
          if (this.inactiveFrenzySlots.get(slot)?.id === BBill_CCheep_Frenzy) this.inheritReleasedDuplicateScore(slot, owner);
          this.composeBillScore(slot, owner, ownOffset, popupAlternateOffset);
        }
        if (slot === ORDINARY_ENEMY_SLOTS && (owner instanceof Vine || owner instanceof Jumpspring)) {
          this.composeScorePopup(owner, popupAlternateOffset);
        }
        if (slot === ORDINARY_ENEMY_SLOTS && owner === CastleFlagSlot) {
          this.composeScorePopup(this.slotFiveCastleFlagScore, popupAlternateOffset);
        }
        if (slot < ORDINARY_ENEMY_SLOTS && owner instanceof NormalEnemy) {
          if (this.inheritReleasedDuplicateScore(slot, owner)) this.composeNormalEnemyScore(slot, owner, ownOffset, popupAlternateOffset);
          return;
        }
        if (slot < ORDINARY_ENEMY_SLOTS && owner instanceof SwimmingCheepCheepEnemy) {
          if (this.inheritReleasedDuplicateScore(slot, owner)) {
            this.composeScorePopup(owner, ownOffset, this.sharedDuplicate?.slot === slot);
          }
          return;
        }
        const alternateScoreOwner = owner === FireworkSlot || owner === CastleFlagSlot;
        const keepReleasedScore = owner === void 0 || alternateScoreOwner;
        const stopped = this.inactiveFrenzySlots.get(slot);
        if (stopped) {
          if (keepReleasedScore) this.composeScorePopup(stopped, popupAlternateOffset);
          else this.inactiveFrenzySlots.delete(slot);
        }
        const alternatePair = alternateScoreOwner || this.retainedFallbackId(slot) !== void 0;
        const tail = this.unreservedFirebarTails.get(slot);
        if (tail) {
          if (!keepReleasedScore) this.unreservedFirebarTails.delete(slot);
          else if (alternatePair) this.composeScorePopup(tail, popupAlternateOffset);
          else this.composeFirebarTailScore(tail, ownOffset, popupAlternateOffset);
        }
        const rear = this.unreservedBowserRears.get(slot);
        if (!rear) return;
        if (keepReleasedScore) {
          this.composeBowserScore(rear, alternatePair ? void 0 : rear.disguise, ownOffset, popupAlternateOffset, true);
        } else this.unreservedBowserRears.delete(slot);
      };
      const counts = this._enemyCounts;
      let preSlotEnemy;
      let prePlantVisible = false;
      let preSlotClass;
      const accountSlotCounts = (slot) => {
        accountPostStepSlotCounts(
          slot,
          preSlotEnemy,
          preSlotClass,
          prePlantVisible,
          this.slots[slot],
          screenLeftX,
          rawEvenFrame,
          counts
        );
        finishSlot(slot);
      };
      for (let slot = 0; slot < slotLimit; accountSlotCounts(slot++)) {
        preSlotEnemy = this.slots[slot];
        if (preSlotEnemy instanceof PipePlant) {
          const nextTimer = timersRunning && preSlotEnemy.frameTimer > 0 ? preSlotEnemy.frameTimer - 1 : preSlotEnemy.frameTimer;
          prePlantVisible = preSlotEnemy.ySpeed < 0 || nextTimer === 0;
        } else prePlantVisible = false;
        preSlotClass = estimateEnemySlotCounts(
          this.slots,
          slot,
          screenLeftX,
          rawEvenFrame,
          canLoadEnemies,
          this.largePlatformBoxControl,
          counts
        );
        const ownOffset = spriteOffsets?.[slot];
        const special = slot === ORDINARY_ENEMY_SLOTS;
        if (special && this.slots[slot] === void 0 && this.externalSpecialSlotActive && ((this.specialSlotFlagOverride ?? 0) & 128) === 0) {
          const retained = this.releasePowerUpKoopa?.();
          if (!retained) continue;
          const koopa = NormalEnemy.fromSlotKoopa(retained, this.normalWalkingSpeed);
          koopa.scorePopup?.setAwardHandler(this.creditPoints);
          this.slots[slot] = koopa;
        }
        const enemy = this.slots[slot];
        const specialFlag = slot === ORDINARY_ENEMY_SLOTS ? this.specialSlotFlagOverride ?? (enemy instanceof BowserEnemy ? 128 | enemy.frontSlot : void 0) : void 0;
        if (specialFlag !== void 0 && (specialFlag & 128) !== 0) {
          const link = specialFlag & 15;
          const rear = enemy instanceof BowserEnemy ? enemy.halves[1] : void 0;
          if (link !== slot && link < this.slots.length && this.slots[link] === void 0) {
            if (rear) this.releaseBowserRear(slot, rear);
            else if (enemy instanceof Jumpspring) {
              this.releasedSlotFiveSpring = enemy;
              this.slots[slot] = void 0;
              this.specialSlotFlagOverride = void 0;
            } else if (enemy === void 0 && this.externalSpecialSlotActive) {
              this.specialSlotFlagOverride = 0;
            } else this.eraseSlot(slot);
          } else if (rear) this.composeBowserScore(rear, void 0, ownOffset, popupAlternateOffset);
          continue;
        }
        if (enemy === void 0 && canLoadEnemies) {
          const newScreenLeft = this.checkAreaLoop?.();
          if (newScreenLeft !== void 0) {
            this.stream.rewind();
            this.clearOrdinaryEnemies();
            this.hideSprites();
            screenLeftX = this.lastScreenLeftX = newScreenLeft;
            screenRightX = screenLeftX + 255;
          }
        }
        if (enemy instanceof BowserEnemy) {
          if (slot !== enemy.frontSlot) {
            const rear = enemy.halves[1];
            if (this.slots[enemy.frontSlot] === void 0) {
              this.releaseBowserRear(slot, rear);
            } else {
              this.composeBowserScore(rear, rear.disguise, ownOffset, popupAlternateOffset, true);
            }
            continue;
          }
          if (enemy.disguise !== void 0) {
            this.enemyGraphicsScratch = enemy.disguise;
            const x = this.projectEnemyX(enemy.x, screenLeftX);
            if (enemy.y >= 256 || outsideOrdinaryBounds(enemy.x) || enemy.disguise === HammerBro && x < -16) {
              this.eraseSlot(enemy.frontSlot);
              continue;
            }
            if (x > -16 && x < 256 && enemy.y < 240) {
              const draw = { x, y: enemy.y, flipH: (enemy.movingDirection & Left_Dir) !== 0, bowserDisguise: enemy.disguise };
              if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
              this.output.push(draw);
            }
            if (!areaPlayer?.isFrozen) enemy.dropDisguise();
          } else {
            if (enemy.defeated) {
              if ((enemy.y & 255) >= 224) {
                this.clearOrdinaryEnemies();
                continue;
              }
              imposeGravity(enemy, 15, 2);
            } else {
              if (timersRunning) enemy.tickTimers();
              if (!areaPlayer?.isFrozen) {
                this.moveBowserBody(enemy, enemy, slot, phase, areaPlayer?.x);
              }
              this.updateBowserBreath(enemy);
            }
            this.processBowserPair(enemy, screenLeftX, evenContactFrame ? player : void 0, spriteOffsets);
          }
          this.composeBowserScore(enemy.halves[0], enemy.disguise, ownOffset, popupAlternateOffset);
          continue;
        }
        if (enemy instanceof FirebarEnemy && slot === enemy.duplicateSlot) {
          const rear = enemy.bowserRear;
          if (this.slots[enemy.frontSlot] === void 0) {
            const fallbackId = this.fallbackFrenzyIds[slot];
            this.eraseSlot(slot);
            this.fallbackFrenzyIds[slot] = fallbackId;
            if (rear) this.unreservedBowserRears.set(slot, rear);
            else if (enemy.tail instanceof NoRunEnemy) this.inactiveFrenzySlots.set(slot, enemy.tail);
            else if (enemy.tail) this.unreservedFirebarTails.set(slot, enemy.tail);
          } else if (rear) this.composeBowserScore(rear, rear.disguise, ownOffset, popupAlternateOffset, true);
          else if (enemy.tail) this.composeFirebarTailScore(enemy.tail, ownOffset, popupAlternateOffset);
          continue;
        }
        if (enemy instanceof OccupiedBowserRear) {
          if (enemy.disguise !== void 0) {
            this.enemyGraphicsScratch = enemy.disguise;
            const x = this.projectEnemyX(enemy.x, screenLeftX);
            if (enemy.y >= 256 || outsideOrdinaryBounds(enemy.x) || enemy.disguise === HammerBro && x < -16) {
              this.eraseSlot(slot);
              continue;
            }
            const draw = x > -16 && x < 256 && enemy.y < 240 ? { x, y: enemy.y, flipH: (enemy.movingDirection & Left_Dir) !== 0, bowserDisguise: enemy.disguise } : void 0;
            if (ownOffset !== void 0) this.writeLinkedBank(ownOffset, draw);
            if (draw) {
              if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
              this.output.push(draw);
            }
            if (!areaPlayer?.isFrozen) {
              const slow = enemy.disguise === Bloober;
              imposeGravity(enemy, slow ? 15 : 61, slow ? 2 : 3);
            }
          } else {
            const bowser = enemy.bowser;
            if (enemy.defeated) {
              if ((enemy.y & 255) >= 224) {
                this.clearOrdinaryEnemies();
                if (slot === ORDINARY_ENEMY_SLOTS) this.composeBowserScore(enemy, void 0, ownOffset, popupAlternateOffset);
                continue;
              }
              imposeGravity(enemy, 15, 2);
            } else {
              if (!special && timersRunning && enemy.frameTimer > 0) enemy.frameTimer--;
              if (!areaPlayer?.isFrozen) {
                this.moveBowserBody(bowser, enemy, slot, phase, areaPlayer?.x);
              }
              this.updateBowserBreath(bowser);
            }
            this.processBowserPair(bowser, screenLeftX, evenContactFrame ? player : void 0, spriteOffsets, { slot, body: enemy });
          }
          this.composeBowserScore(enemy, enemy.disguise, ownOffset, popupAlternateOffset, true);
          continue;
        }
        if (enemy instanceof Jumpspring) {
          const x = this.projectEnemyX(enemy.x, screenLeftX);
          const sprite = areaPlayer?.stepJumpspring(enemy.y, enemy.fixedY, timersRunning);
          if (sprite) enemy.y = sprite.y;
          this.enemyGraphicsScratch = 24 + (sprite?.frame ?? 0);
          if (slot === ORDINARY_ENEMY_SLOTS && ownOffset !== void 0) this.stagedSpecialBankWrites.push(ownOffset);
          if (x >= -7 && x <= 255) {
            const draw = { x, y: enemy.y, flipH: false, jumpspringFrame: sprite?.frame ?? 0 };
            this.normalSpriteBankY.set(draw, draw.y);
            if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
            this.output.push(draw);
          }
          if (x < -72) this.eraseSlot(slot);
          continue;
        }
        if (enemy instanceof Vine) {
          if (slot !== ORDINARY_ENEMY_SLOTS) continue;
          const linked = enemy.tailSlot !== void 0;
          if (enemy.height < (linked ? 96 : 48) && (phase & 2) !== 0) enemy.height++;
          if (enemy.height < 8) continue;
          const x = this.projectEnemyX(enemy.x, screenLeftX);
          const y = enemy.y;
          const sprite = { x, y, flipH: false, vineHeight: enemy.height, ...linked ? { linkedVine: true } : {} };
          if ((enemy.startY - y & 255) !== enemy.height) sprite.vineStartY = enemy.startY;
          if (ownOffset !== void 0) this.spriteBaseOffsets.set(sprite, ownOffset);
          const tailOffset = enemy.tailSlot === void 0 ? void 0 : spriteOffsets?.[enemy.tailSlot];
          if (tailOffset !== void 0) sprite.vineTailOamOffset = tailOffset;
          for (const base of [ownOffset, tailOffset]) {
            if (base === void 0) continue;
            this.stagedSpecialBankWrites.push(base);
            this.writeLinkedBank(base, sprite);
          }
          this.output.push(sprite);
          if (x <= 0 || x > 247) {
            if (enemy.tailSlot !== void 0 && enemy.tailSlot !== slot) this.eraseSlot(enemy.tailSlot);
            this.eraseSlot(slot);
            this.vineHistory = void 0;
            continue;
          }
          if (enemy.height >= 32) {
            const column = enemy.x + 4 >> 4;
            const row = (y + 16 & 255) - 32 >> 4;
            if (row >= 0 && row < 13 && this.blocks.getMetatile(column, row) === 0) {
              this.blocks.setMetatile(column, row, VINE_METATILE);
            }
          }
          continue;
        }
        if (enemy instanceof NoRunEnemy) continue;
        if (enemy === OrdinaryPowerUpSlot) {
          this.ordinaryPowerUpDispatched = true;
          const tip = this.slots[ORDINARY_ENEMY_SLOTS];
          const koopa = tip instanceof NormalEnemy ? tip.retainedSlotKoopa : void 0;
          if (koopa) this.slots[ORDINARY_ENEMY_SLOTS] = void 0;
          const hazard = tip instanceof Jumpspring ? "spring" : tip instanceof Vine ? "vine" : tip === CastleFlagSlot ? "castleFlag" : tip === FireworkSlot ? "firework" : void 0;
          const contact = tip === void 0 || koopa ? "koopa" : hazard;
          const result = this.dispatchOrdinaryPowerUp?.(
            phase,
            screenLeftX,
            spriteOffsets?.[ORDINARY_ENEMY_SLOTS],
            contact,
            this.stompTimer,
            this.primaryHardMode ? 11 : 16,
            player !== void 0,
            koopa
          );
          if (result === "stomp") this.stompTimer++;
          const scoreOwner = tip instanceof Jumpspring || tip instanceof Vine ? tip : tip === CastleFlagSlot ? this.slotFiveCastleFlagScore : tip === FireworkSlot ? this.inactiveFrenzySlots.get(ORDINARY_ENEMY_SLOTS) : void 0;
          if (typeof result === "object" && "replacementPopup" in result) {
            if (tip instanceof Jumpspring && result.spring) {
              tip.fixedY = result.spring.xSpeed & 255;
              tip.x = result.spring.x;
              tip.y = result.spring.y;
            }
            if (tip instanceof Vine && result.vine) {
              tip.x = result.vine.x;
              tip.y = result.vine.y;
            }
            const flag = this.castleFlags[ORDINARY_ENEMY_SLOTS];
            if (tip === CastleFlagSlot && flag && result.castleFlagX !== void 0) flag.x = result.castleFlagX;
            if (scoreOwner && result.replacementPopup) {
              scoreOwner.scorePopup = result.replacementPopup;
              scoreOwner.scorePopup.setAwardHandler(this.creditPoints);
            }
          } else if (typeof result === "object" && contact !== void 0) {
            this.eraseSlot(ORDINARY_ENEMY_SLOTS);
            const retired = this.retiredEnemyMotion[ORDINARY_ENEMY_SLOTS];
            if (result.retiredFireworkMotion && retired) {
              Object.assign(retired, result.retiredFireworkMotion, { boundBoxControl: 3 });
            } else {
              this.retiredEnemyMotion[ORDINARY_ENEMY_SLOTS] = void 0;
            }
          } else if (result === "smack" && tip === FireworkSlot && scoreOwner?.scorePopup) {
            scoreOwner.scorePopup = this.takeSlotFivePickupScore?.();
            scoreOwner.scorePopup?.setAwardHandler(this.creditPoints);
          }
          if (scoreOwner && this.slots[ORDINARY_ENEMY_SLOTS] === tip) {
            this.composeScorePopup(scoreOwner, popupAlternateOffset);
          }
          break;
        }
        if (enemy === CastleFlagSlot) {
          this.castleFlagDispatched = true;
          this.pendingFlame = false;
          this.areaFrenzy = void 0;
          this.fireworkRequested = this.castleActors?.flag(slot, phase) ?? false;
          continue;
        }
        if (enemy === FireworkSlot) {
          this.castleActors?.firework(slot, screenLeftX);
          continue;
        }
        if (special && !(enemy instanceof NormalEnemy || enemy instanceof BulletBillEnemy || enemy instanceof BowserFlameEnemy || enemy instanceof FlyingCheepCheepEnemy)) {
          if (enemy === void 0 && canLoadEnemies && !this.loadQueuedFrenzy(slot, screenRightX, areaPlayer)) {
            const record = this.stream.take(
              screenRightX,
              () => this.spawnFrenzyFallback(slot, screenRightX, areaPlayer),
              void 0,
              { specialSlot: true, secondaryHardMode: this.secondaryHardMode, onPosition: (x, y) => this.saveStreamPosition(slot, x, y) }
            );
            if (record?.kind === "entrance") {
              if (record.world === this.worldNumber) this.currentEntrance = record;
            } else if (record?.kind === "enemy" && record.id === PowerUpObject && (!record.hardOnly || this.secondaryHardMode)) {
              this.spawnStreamPowerUp?.(record.x, record.y, areaPlayer?.hasPowerUp ?? false);
            }
          }
          continue;
        }
        if (enemy instanceof LakituEnemy) {
          this.enemyGraphicsScratch = Lakitu;
          const x = enemy.screenX = this.projectEnemyX(enemy.x, screenLeftX);
          let draw;
          if (x >= -7 && x <= 255 && enemy.y < 240) {
            draw = {
              x,
              y: enemy.y,
              flipH: enemy.movingDirection === Left_Dir,
              ...enemy.defeated ? { flipV: true } : {},
              lakitu: !enemy.defeated && this.frenzyTimer < 16 ? "ducked" : "raised"
            };
            this.normalSpriteBankY.set(draw, draw.y);
            if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
            this.output.push(draw);
          }
          if (ownOffset !== void 0 && this.sharedDuplicate?.slot === slot) this.writeLinkedBank(ownOffset, draw);
          this.saveFireballBox(slot, enemy, screenLeftX, enemy.boundBoxControl);
          if (enemy.y >= 256) {
            this.eraseSlot(slot);
            continue;
          }
          const box = enemy.collisionBox = !enemy.defeated && x >= -7 && x <= 255 && enemy.y >= 0 && enemy.y < 240 ? clipEnemyBox(enemy.box(), screenLeftX) : void 0;
          if (box && player && !player.isFrozen && evenContactFrame) {
            if (!player.overlapsBox(box)) enemy.playerContact = false;
            else if (player.isStarInvincible) this.defeatLakitu(enemy, player.x);
            else if (!enemy.playerContact) {
              enemy.playerContact = true;
              if (this.areaType !== AreaType.Water && this.qualifiesForStomp(player, enemy.y)) {
                this.queuePoints(enemy, 5);
                enemy.defeat(player.x, false, true);
                player.bounceFromStomp(-3);
              } else player.takeEnemyHit();
            }
          }
          if (!areaPlayer?.isFrozen) {
            if (!enemy.defeated) {
              this.fireworkRequested = false;
              this.pendingFlame = false;
              this.areaFrenzy = enemy.retreating ? void 0 : Spiny;
            }
            enemy.move(areaPlayer?.x ?? screenLeftX, areaPlayer?.xSpeed ?? 0, scrollAmount);
          }
          if (outsideOrdinaryBounds(enemy.x)) this.eraseSlot(slot);
          else this.composeScorePopup(enemy, popupAlternateOffset);
          continue;
        }
        if (enemy instanceof SpinyEnemy) {
          this.enemyGraphicsScratch = Spiny;
          const x = enemy.screenX = this.projectEnemyX(enemy.x, screenLeftX);
          const frozen = areaPlayer?.isFrozen ?? false;
          const egg = enemy.state === "egg";
          const defeated = enemy.state === "defeated";
          const linked = ownOffset !== void 0 && this.sharedDuplicate?.slot === slot;
          let draw;
          if (x >= -7 && x <= 255 && enemy.y < 240) {
            draw = {
              x,
              y: enemy.y + 8,
              flipH: egg || enemy.movingDirection === Left_Dir,
              flipV: defeated ? true : void 0,
              spiny: { egg, alternate: !defeated && !frozen && (phase & 8) === 0 }
            };
            this.normalSpriteBankY.set(draw, enemy.y);
            if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
            this.output.push(draw);
          }
          if (linked) this.writeLinkedBank(ownOffset, draw);
          this.saveFireballBox(slot, enemy, screenLeftX, enemy.boundBoxControl);
          if (enemy.y >= 256) {
            this.eraseSlot(slot);
            continue;
          }
          const box = enemy.collisionBox = !defeated && x >= -7 && x <= 255 && enemy.y >= 0 && enemy.y < 240 ? clipEnemyBox(retainedEnemyBox(enemy.x, enemy.y, enemy.boundBoxControl), screenLeftX) : void 0;
          if (!frozen) {
            let active = enemy;
            if (enemy.checkBackground(this.blocks, phase, areaPlayer?.x ?? enemy.x, this.areaType === AreaType.Water)) {
              this.queuePoints(enemy, 1, enemy.y + 2);
              const demotedId = stunDemotionId(enemy.screenX & 255);
              if (demotedId !== void 0) {
                const koopa = NormalEnemy.fromDemotedSpiny(demotedId, enemy, this.normalWalkingSpeed);
                this.slots[slot] = koopa;
                active = koopa;
              }
            }
            if (box) {
              this.checkEnemyContacts(slot, active, box, areaPlayer?.x, phase);
              if (evenContactFrame && player) {
                if (active instanceof NormalEnemy) this.checkPlayerContact(active, box, player, false);
                else this.checkSpinyContact(active, box, player);
              }
            }
            if (!areaPlayer?.isFrozen) {
              if (active instanceof NormalEnemy) active.move(phase);
              else active.move(phase, this.normalWalkingSpeed);
            }
            if (active instanceof NormalEnemy) {
              if (outsideOrdinaryBounds(active.x, 73)) this.eraseSlot(slot);
              else this.composeNormalEnemyScore(slot, active, ownOffset, popupAlternateOffset);
              continue;
            }
          }
          if (outsideOrdinaryBounds(enemy.x)) this.eraseSlot(slot);
          else this.composeScorePopup(enemy, ownOffset, linked);
          continue;
        }
        if (enemy instanceof BlooberEnemy) {
          this.enemyGraphicsScratch = Bloober;
          if ((sharedIntervalTick ?? (timersRunning && intervalTick)) && enemy.intervalTimer > 0) enemy.intervalTimer--;
          const x = enemy.screenX = this.projectEnemyX(enemy.x, screenLeftX);
          const linked = ownOffset !== void 0 && this.sharedDuplicate?.slot === slot;
          let draw;
          if (x >= -7 && x <= 255 && enemy.y >= -7 && enemy.y < 240) {
            const raised = enemy.intervalTimer !== 1 && enemy.intervalTimer < 5;
            const extended = raised && !enemy.defeated && !areaPlayer?.isFrozen;
            draw = {
              x,
              y: enemy.y + (raised ? 3 : 0),
              flipH: false,
              flipV: enemy.defeated ? true : void 0,
              bloober: extended ? "extended" : "compact"
            };
            this.normalSpriteBankY.set(draw, draw.y);
            if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
            this.output.push(draw);
          }
          if (linked) this.writeLinkedBank(ownOffset, draw);
          this.saveFireballBox(slot, enemy, screenLeftX, 9);
          if (enemy.y >= 256) {
            this.eraseSlot(slot);
            continue;
          }
          const box = enemy.collisionBox = !enemy.defeated && x >= -7 && x <= 255 && enemy.y >= -15 && enemy.y < 240 ? clipEnemyBox(smallEnemyBox(enemy.x, enemy.y), screenLeftX) : void 0;
          if (box && player && !player.isFrozen && evenContactFrame) {
            if (!player.overlapsBox(box)) enemy.playerContact = false;
            else if (player.isStarInvincible) this.defeatBloober(enemy, player.x, false);
            else if (!enemy.playerContact) {
              enemy.playerContact = true;
              if (this.areaType !== AreaType.Water && this.qualifiesForStomp(player, enemy.y)) {
                this.defeatBloober(enemy, player.x, true);
                player.bounceFromStomp(-3);
              } else player.takeEnemyHit();
            }
          }
          if (!areaPlayer?.isFrozen) enemy.move(phase, this.randomBits[slot + 1], this.secondaryHardMode, areaPlayer);
          if (outsideOrdinaryBounds(enemy.x, 73)) this.eraseSlot(slot);
          else this.composeScorePopup(enemy, enemy.defeated ? ownOffset : popupAlternateOffset, enemy.defeated && linked);
          continue;
        }
        if (enemy instanceof CheepCheepEnemy) {
          this.enemyGraphicsScratch = enemy instanceof SwimmingCheepCheepEnemy ? enemy.id : FlyingCheepCheep;
          const x = enemy.screenX = this.projectEnemyX(enemy.x, screenLeftX);
          const visible = x >= -7 && x <= 255 && enemy.y >= 0 && enemy.y < 240;
          const linked = ownOffset !== void 0 && this.sharedDuplicate?.slot === slot;
          const swimming = enemy instanceof SwimmingCheepCheepEnemy;
          let draw;
          if (visible) {
            const alternate = !enemy.defeated && !areaPlayer?.isFrozen && (phase & 8) === 0;
            const flipH = enemy instanceof FlyingCheepCheepEnemy && enemy.retainedDirection !== void 0 ? (enemy.retainedDirection & Left_Dir) !== 0 : enemy.xSpeed < 0;
            draw = {
              x,
              y: enemy.y + 8,
              flipH,
              flipV: enemy.defeated ? true : void 0,
              fishFrame: alternate ? 1 : 0,
              ...swimming && enemy.id === GreyCheepCheep ? { greyFish: true } : {}
            };
            this.normalSpriteBankY.set(draw, enemy.y);
            if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
            this.output.push(draw);
          }
          if (linked) this.writeLinkedBank(ownOffset, draw);
          this.saveFireballBox(slot, enemy, screenLeftX, enemy instanceof FlyingCheepCheepEnemy ? enemy.boundBoxControl : 9);
          if (enemy.y >= 256) {
            if (enemy.y < 512 && !areaPlayer?.isFrozen) moveObjectHorizontally(enemy);
            this.eraseSlot(slot);
            continue;
          }
          enemy.collisionBox = !enemy.defeated && x >= -7 && x <= 255 && enemy.y >= 0 && enemy.y < 240 ? clipEnemyBox(enemy instanceof FlyingCheepCheepEnemy ? enemy.box() : smallEnemyBox(enemy.x, enemy.y), screenLeftX) : void 0;
          const box = enemy.collisionBox;
          if (box && enemy instanceof FlyingCheepCheepEnemy && !areaPlayer?.isFrozen) {
            this.checkEnemyContacts(slot, enemy, box, areaPlayer?.x, phase);
          }
          if (box && player && !player.isFrozen && evenContactFrame) {
            if (!player.overlapsBox(box)) {
              enemy.playerContact = false;
            } else if (player.isStarInvincible) {
              this.defeatFish(enemy, false, player.x);
            } else if (!enemy.playerContact) {
              enemy.playerContact = true;
              if (this.areaType !== AreaType.Water && (player.ySpeed > 0 || player.y + 12 < enemy.y || this.stompTimer !== 0)) {
                this.defeatFish(enemy, true, player.x);
                player.bounceFromStomp(-3);
              } else {
                player.takeEnemyHit();
              }
            }
          }
          if (!areaPlayer?.isFrozen) enemy.move();
          if (swimming && outsideOrdinaryBounds(enemy.x, 73)) this.eraseSlot(slot);
          else this.composeScorePopup(enemy, swimming ? ownOffset : popupAlternateOffset, swimming && linked);
          continue;
        }
        if (enemy instanceof BulletBillEnemy) {
          if (enemy.fromCannon) {
            this.composeScorePopup(enemy, popupAlternateOffset);
            continue;
          }
          this.updateBillBox(enemy, slot, screenLeftX);
          this.drawBill(enemy, slot, ownOffset);
          if (enemy.y >= 256) {
            this.eraseSlot(slot);
            continue;
          }
          const box = enemy.collisionBox;
          if (box && !areaPlayer?.isFrozen) this.checkEnemyContacts(slot, enemy, box, areaPlayer?.x, phase);
          if (player) this.checkBillContact(enemy, player, phase);
          if (!areaPlayer?.isFrozen) {
            if (enemy.defeated) imposeGravity(enemy, 28, 3);
            else {
              enemy.xSpeed = -24;
              moveObjectHorizontally(enemy);
            }
          }
          if (outsideOrdinaryBounds(enemy.x, 73)) this.eraseSlot(slot);
          else if (!special) this.composeBillScore(slot, enemy, ownOffset, popupAlternateOffset);
          continue;
        }
        if (enemy instanceof RetainerEnemy) {
          this.enemyGraphicsScratch = 21;
          const x = this.projectEnemyX(enemy.x, screenLeftX);
          let draw;
          if (x >= -7 && x <= 255) {
            draw = { x, y: enemy.y, flipH: false, castleRescue: this.worldNumber >= World8 ? "princess" : "retainer" };
            this.normalSpriteBankY.set(draw, draw.y);
            if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
            this.output.push(draw);
          }
          if (ownOffset !== void 0 && this.sharedDuplicate?.slot === slot) this.writeLinkedBank(ownOffset, draw);
          continue;
        }
        if (enemy instanceof HammerBroEnemy) {
          this.enemyGraphicsScratch = HammerBro;
          const x = enemy.screenX = this.projectEnemyX(enemy.x, screenLeftX);
          if (timersRunning && enemy.frameTimer > 0) enemy.frameTimer--;
          if ((sharedIntervalTick ?? (timersRunning && intervalTick)) && enemy.intervalTimer > 0) enemy.intervalTimer--;
          let draw;
          if (x >= -7 && x <= 255 && enemy.y >= 0 && enemy.y < 240) {
            const alternate = (phase & 8) === 0 && !areaPlayer?.isFrozen;
            const hammerBro = enemy.defeated ? "defeated" : enemy.throwingHammer ? alternate ? "throw2" : "throw1" : alternate ? "walk2" : "walk1";
            draw = { x, y: enemy.y, flipH: enemy.movingDirection === Left_Dir, hammerBro };
            this.normalSpriteBankY.set(draw, draw.y);
            if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
            this.output.push(draw);
          }
          if (ownOffset !== void 0 && this.sharedDuplicate?.slot === slot) this.writeLinkedBank(ownOffset, draw);
          this.saveFireballBox(slot, enemy, screenLeftX, 11);
          if (enemy.y >= 256) {
            this.eraseSlot(slot);
            continue;
          }
          enemy.collisionBox = !enemy.defeated && x >= -7 && x <= 255 && enemy.y >= 0 && enemy.y < 240 ? clipEnemyBox({ left: enemy.x + 4, right: enemy.x + 12, top: enemy.y + 4, bottom: enemy.y + 28 }, screenLeftX) : void 0;
          const playerX = areaPlayer?.x ?? screenLeftX;
          const random = this.randomBits[slot + 1];
          if (enemy.checkBackground(this.blocks, playerX, random)) {
            this.queuePoints(enemy, 6);
            this.queueSquareOneCue?.(Sfx_EnemySmack);
          }
          const box = enemy.collisionBox;
          if (box && !enemy.defeated && !areaPlayer?.isFrozen) {
            this.checkEnemyContacts(slot, enemy, box, areaPlayer?.x, phase);
          }
          if (box && !enemy.defeated && player && !player.isFrozen && evenContactFrame) {
            if (!player.overlapsBox(box)) {
              enemy.playerContact = false;
            } else if (player.isStarInvincible) {
              this.defeatHammerBro(enemy, player.x, this.areaType === AreaType.Water ? -1 : -3);
            } else if (!enemy.playerContact) {
              enemy.playerContact = true;
              if (this.areaType !== AreaType.Water && (player.ySpeed > 0 || this.stompTimer !== 0)) {
                this.queuePoints(enemy, 6);
                enemy.defeat(player.x, 0, true);
                player.bounceFromStomp(-3);
              } else {
                player.takeEnemyHit();
              }
            }
          }
          if (!areaPlayer?.isFrozen) {
            const spawnHammer = this.miscObjects && x >= 1 && x <= 247 ? () => this.spawnHammer(slot, enemy) : void 0;
            enemy.move(phase, playerX, random, this.randomBits[slot + 2], this.secondaryHardMode, spawnHammer);
          }
          if (enemy.x < limitedLeftBound(screenLeftX) || enemy.x >= screenRightX + 72) this.eraseSlot(slot);
          else this.composeScorePopup(enemy, popupAlternateOffset);
          continue;
        }
        if (enemy instanceof PodobooEnemy) {
          this.enemyGraphicsScratch = Podoboo;
          if ((sharedIntervalTick ?? (timersRunning && intervalTick)) && enemy.intervalTimer > 0) enemy.intervalTimer--;
          const x = enemy.screenX = this.projectEnemyX(enemy.x, screenLeftX);
          let draw;
          if (x >= -7 && x <= 255 && enemy.y >= 0 && enemy.y < 240) {
            draw = { x, y: enemy.y + 8, flipH: false, flipV: enemy.defeated || enemy.ySpeed >= 0 ? true : void 0, podoboo: true };
            this.normalSpriteBankY.set(draw, enemy.y);
            if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
            this.output.push(draw);
          }
          if (ownOffset !== void 0 && this.sharedDuplicate?.slot === slot) this.writeLinkedBank(ownOffset, draw);
          this.saveFireballBox(slot, enemy, screenLeftX, 9);
          const box = enemy.collisionBox = enemy.box(screenLeftX);
          if (box && !areaPlayer?.isFrozen) this.checkEnemyContacts(slot, enemy, box, areaPlayer?.x, phase);
          if (box && player && !player.isFrozen && evenContactFrame) {
            this.checkHazardContact(enemy, player, player.overlapsBox(box));
          }
          if (!areaPlayer?.isFrozen) enemy.move(this.randomBits[slot + 1]);
          if (outsideOrdinaryBounds(enemy.x, 73)) this.eraseSlot(slot);
          else this.composeScorePopup(enemy, popupAlternateOffset);
          continue;
        }
        if (enemy instanceof BowserFlameEnemy) {
          if (!areaPlayer?.isFrozen) enemy.move();
          const x = this.projectEnemyX(enemy.x, screenLeftX);
          enemy.screenX = x;
          if (!enemy.defeated) {
            const draw = x > -24 && x <= 255 && enemy.y < 240 ? { x, y: enemy.y, flipH: false, flipV: (phase & 2) !== 0 ? true : void 0, bowserFlame: true } : void 0;
            if (ownOffset !== void 0 && this.sharedDuplicate?.slot === slot) {
              for (let offset = 0; offset < 12; offset += 4) this.stagedLinkedTileOwners.set(ownOffset + offset, draw);
              if (x <= -24 || x >= 232) this.stagedLinkedTileOwners.set(ownOffset + 12, void 0);
            }
            if (draw) {
              if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
              this.output.push(draw);
            }
          }
          this.saveFireballBox(slot, enemy, screenLeftX, enemy.boundBoxControl);
          enemy.collisionBox = enemy.defeated ? void 0 : enemy.box(screenLeftX);
          const box = enemy.collisionBox;
          if (box && player && !player.isFrozen && evenContactFrame && playerInVerticalContactRange(player.y)) {
            this.checkHazardContact(enemy, player, boxesOverlap(box, player.collisionBoxForLateContact(screenLeftX), true));
          }
          if (outsideOrdinaryBounds(enemy.x)) this.eraseSlot(slot);
          else this.composeScorePopup(enemy, popupAlternateOffset);
          continue;
        }
        if (enemy === WarpZoneObject) {
          if (this.releaseWarpZoneLock?.()) this.eraseSlot(slot);
          continue;
        }
        if (enemy instanceof FirebarEnemy) {
          const x = enemy.x - screenLeftX;
          if (x >= 1 && x <= 255) {
            this.projectEnemyX(enemy.x, screenLeftX);
            enemy.stepRotation(areaPlayer?.isFrozen ?? false);
            this.enemyGraphicsScratch = enemy.spinState >> 8;
            const tailSlot = enemy.id === LongFirebar ? this.sharedDuplicate?.slot ?? enemy.duplicateSlot : void 0;
            const sprite = enemy.sprite(x, phase, spriteOffsets, tailSlot);
            counts.firebarBalls += enemy.lastVisibleBalls;
            const { pivotOamOffset, segments } = sprite.firebar;
            if (pivotOamOffset !== void 0) this.stagedLinkedTileOwners.set(pivotOamOffset, sprite);
            for (const { oamOffset } of segments) {
              if (oamOffset !== void 0) this.stagedLinkedTileOwners.set(oamOffset, sprite);
            }
            this.output.push(sprite);
            if (areaPlayer?.canTakeEnemyHit && areaPlayer.y >= 0 && areaPlayer.y < 256) {
              const playerX = playerSpriteX + 4;
              const y = areaPlayer.y;
              const tall = areaPlayer.isBig && !areaPlayer.isCrouching;
              const hits = (point) => point.x < 240 && nearFirebarPoint(playerX, point.x) && (nearFirebarPoint(y + 24, point.y) || tall && (nearFirebarPoint(y, point.y) || nearFirebarPoint(y + 12, point.y)));
              if (hits(sprite) || sprite.firebar.segments.some(hits)) areaPlayer.takeEnemyHit();
            }
          }
          if (outsideOrdinaryBounds(enemy.x)) this.eraseSlot(slot);
          continue;
        }
        if (enemy instanceof BalanceLift) {
          this.saveLargePlatformFireballBox(slot, enemy, screenLeftX, this.largePlatformBoxControl);
          const linked = ownOffset !== void 0 && this.sharedDuplicate?.slot === slot;
          if (enemy.y >= 512) {
            this.projectEnemyX(enemy.x, screenLeftX);
            if (linked) this.writeLinkedBank(ownOffset);
            this.eraseSlot(slot);
            continue;
          }
          const hiddenBeforeMove = enemy.y < 0 || enemy.y >= 248;
          if (!areaPlayer?.isFrozen) this.moveBalancePair(enemy, screenLeftX, player);
          this.drawPlatform(enemy, screenLeftX, this.largePlatformBoxControl === 5 ? 4 : 6, hiddenBeforeMove, ownOffset, linked);
          const award = enemy.scorePopup?.awardCodeThisTick;
          if (award !== void 0) this.creditPoints(award);
          this.composeScorePopup(enemy, popupAlternateOffset);
          if (outsideOrdinaryBounds(enemy.x)) this.eraseSlot(slot);
          continue;
        }
        if (enemy instanceof VerticalLift && enemy.boundBoxControl === 4) {
          this.saveSmallLiftFireballBox(slot, enemy, screenLeftX, areaPlayer);
          const linked = ownOffset !== void 0 && this.sharedDuplicate?.slot === slot;
          this.stepSmallLift(enemy, screenLeftX, areaPlayer?.isFrozen ?? false, player, ownOffset, linked);
          if (outsideOrdinaryBounds(enemy.x)) this.eraseSlot(slot);
          continue;
        }
        if (enemy instanceof VerticalLift || enemy instanceof OscillatingPlatform || enemy instanceof HorizontalPlatform || enemy instanceof DroppingPlatform || enemy instanceof RightwardPlatform) {
          this.saveLargePlatformFireballBox(slot, enemy, screenLeftX, enemy.boundBoxControl);
          const hiddenBeforeMove = enemy.y <= -8 || enemy.y >= 248;
          const platformTiles = enemy.boundBoxControl === 5 ? 4 : 6;
          if (!areaPlayer?.isFrozen) {
            const previousX = enemy.x;
            const landed = player && this.landsOnPlatform(enemy, player, screenLeftX, platformTiles);
            if (!(enemy instanceof DroppingPlatform) || landed) enemy.move(phase);
            if (landed && enemy.y >= 0 && enemy.y < 256) {
              if (enemy instanceof RightwardPlatform) enemy.xSpeed = 16;
              if (enemy instanceof HorizontalPlatform || enemy instanceof RightwardPlatform) {
                platformDisplacement = enemy.x - previousX;
                player.x += platformDisplacement;
              }
              player.landOnPlatform(enemy.y);
            }
          }
          const linked = ownOffset !== void 0 && this.sharedDuplicate?.slot === slot;
          this.drawPlatform(enemy, screenLeftX, platformTiles, hiddenBeforeMove, ownOffset, linked);
          if (outsideOrdinaryBounds(enemy.x)) this.eraseSlot(slot);
          continue;
        }
        if (enemy instanceof ParatroopaEnemy) {
          const bouncing = enemy instanceof BouncingParatroopaEnemy;
          this.enemyGraphicsScratch = bouncing ? GreenParatroopaJump : enemy instanceof RedParatroopaEnemy ? RedParatroopa : GreenParatroopaFly;
          const frozen = areaPlayer?.isFrozen ?? false;
          const x = this.projectEnemyX(enemy.x, screenLeftX);
          const linked = ownOffset !== void 0 && this.sharedDuplicate?.slot === slot;
          let draw;
          if (x > -16 && x < 256 && enemy.y > -24 && enemy.y < 240) {
            draw = {
              x,
              y: enemy.y,
              flipH: enemy.movingDirection === Left_Dir,
              ...enemy.koopaId === DemotedRedKoopa ? { red: true } : {},
              koopa: !frozen && (phase & 8) === 0 ? "wing2" : "wing1"
            };
            this.normalSpriteBankY.set(draw, draw.y);
            if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
            this.output.push(draw);
          }
          if (linked) this.writeLinkedBank(ownOffset, draw);
          this.saveFireballBox(slot, enemy, screenLeftX, enemy.boundBoxControl);
          if (bouncing && enemy.y >= 256) {
            if (enemy.y < 512 && !frozen) moveObjectHorizontally(enemy);
            this.eraseSlot(slot);
            continue;
          }
          enemy.collisionBox = x >= -7 && x <= 255 && enemy.y >= 0 && enemy.y < 240 ? clipEnemyBox(koopaBox(enemy.x, enemy.y), screenLeftX) : void 0;
          if (bouncing && !frozen) enemy.checkBackground(this.blocks);
          let koopa;
          if (!frozen && enemy.collisionBox) {
            koopa = this.checkEnemyContacts(slot, enemy, enemy.collisionBox, areaPlayer?.x, phase);
            if (!koopa && evenContactFrame && player) {
              koopa = this.checkParatroopaContact(enemy, enemy.collisionBox, x, player);
            }
          }
          if (koopa) {
            this.slots[slot] = koopa;
            koopa.move(phase);
            const ownScorePair = koopa.state !== "walking";
            this.composeScorePopup(koopa, ownScorePair ? ownOffset : popupAlternateOffset, linked && ownScorePair);
          } else if (!areaPlayer?.isFrozen) {
            enemy.move(phase);
          }
          if (outsideOrdinaryBounds(koopa?.x ?? enemy.x, koopa ? 73 : 72)) this.eraseSlot(slot);
          continue;
        }
        if (enemy instanceof PipePlant) {
          if (timersRunning && enemy.frameTimer > 0) enemy.frameTimer--;
          const x = this.projectEnemyX(enemy.x, screenLeftX);
          enemy.screenX = x;
          const linked = ownOffset !== void 0 && this.sharedDuplicate?.slot === slot;
          if (enemy.defeated || enemy.ySpeed < 0 || enemy.frameTimer === 0) {
            this.enemyGraphicsScratch = PiranhaPlant;
            const draw = x > -16 && x < 256 ? {
              x,
              y: enemy.y,
              flipH: false,
              flipV: enemy.defeated ? true : void 0,
              piranhaFrame: !enemy.defeated && !areaPlayer?.isFrozen && (phase & 8) === 0 ? 1 : 0
            } : void 0;
            if (linked) this.writeLinkedBank(ownOffset, draw);
            if (draw) {
              this.normalSpriteBankY.set(draw, draw.y);
              if (ownOffset !== void 0) this.spriteBaseOffsets.set(draw, ownOffset);
              this.output.push(draw);
            }
          }
          this.saveFireballBox(slot, enemy, screenLeftX, enemy.boundBoxControl);
          enemy.collisionBox = !enemy.defeated && x >= -7 && x <= 255 && enemy.y < 240 ? clipEnemyBox(enemy.box(), screenLeftX) : void 0;
          if (enemy.collisionBox && player && !player.isFrozen && evenContactFrame) {
            this.checkHazardContact(enemy, player, player.overlapsBox(enemy.collisionBox));
          }
          if (!enemy.defeated && areaPlayer) enemy.step(phase, areaPlayer);
          if (enemy.x < limitedLeftBound(screenLeftX)) this.eraseSlot(slot);
          else this.composeScorePopup(enemy, ownOffset, linked);
          continue;
        }
        if (enemy !== void 0) {
          if (!special) this.inheritReleasedDuplicateScore(slot, enemy);
          const freezeSource = special ? areaPlayer : player;
          this.enemyGraphicsScratch = enemy.id;
          if (!special && (sharedIntervalTick ?? intervalTick) && enemy.intervalTimer > 0) enemy.intervalTimer--;
          const sprite = enemy.sprite(screenLeftX, phase, freezeSource?.isFrozen ?? false);
          this.enemyRelativeX = sprite.x & 255;
          enemy.screenX = sprite.x;
          const visible = sprite.x > -16 && sprite.x < 256 && sprite.y < 240;
          const linked = ownOffset !== void 0 && this.sharedDuplicate?.slot === slot;
          if (linked) {
            this.writeLinkedBank(ownOffset, visible ? sprite : void 0);
          }
          if (visible) {
            this.output.push(sprite);
            if (ownOffset !== void 0) {
              this.spriteBaseOffsets.set(sprite, ownOffset);
              const firstVisibleRow = sprite.flattened ? 2 : sprite.dummy || sprite.koopa?.startsWith("walk") && !sprite.buzzy ? 0 : 1;
              this.normalSpriteBankY.set(sprite, sprite.y - firstVisibleRow * 8);
            }
          }
          this.saveFireballBox(slot, enemy, screenLeftX, enemy.boundBoxControl);
          const erasedByBottomMask = enemy.y >= 256 && enemy.y < 512;
          if (erasedByBottomMask) enemy.clearForBottomMask();
          const boxInView = sprite.x >= -7 && sprite.x <= 255 && enemy.y >= -15 && enemy.y < 240;
          enemy.collisionBox = enemy.state !== "defeated" && boxInView ? clipEnemyBox(enemy.box(), screenLeftX) : void 0;
          if (special || !freezeSource?.isFrozen) {
            const beforeTerrainY = enemy.y;
            const backgroundHit = enemy.state !== "defeated" ? enemy.checkBackground(this.blocks, areaPlayer?.x, special && this.areaType === AreaType.Water) : void 0;
            if (backgroundHit === "struckBlock") {
              if (enemy.id === Goomba) this.queueSquareOneCue?.(Sfx_EnemySmack);
              if (special) this.queuePoints(enemy, 1, beforeTerrainY, this.enemyRelativeX);
              else this.queuePoints(enemy, 1, enemy.y + 2);
            } else if (backgroundHit === "shellBump" && slot < ORDINARY_ENEMY_SLOTS) {
              this.queueSquareOneCue?.(Sfx_Bump);
            }
            if (enemy.state !== "defeated" && enemy.collisionBox !== void 0) {
              this.checkEnemyContacts(slot, enemy, enemy.collisionBox, freezeSource?.x, phase);
              if (evenContactFrame && player && !player.isFrozen && (!enemy.flattened || player.isStarInvincible)) {
                this.checkPlayerContact(enemy, enemy.collisionBox, player, special);
              }
            }
            if (!freezeSource?.isFrozen) enemy.move(phase);
          }
          const outsideBounds = special || enemy.id === DummyEnemy ? outsidePowerUpBounds(enemy.x, screenLeftX, special) : outsideOrdinaryBounds(enemy.x, enemy.id < PiranhaPlant ? 73 : 72);
          if (erasedByBottomMask || !player?.isFrozen && enemy.id === Goomba && enemy.restingShell && enemy.intervalTimer === 14 || outsideBounds) {
            this.eraseSlot(slot);
          } else this.composeNormalEnemyScore(slot, enemy, ownOffset, popupAlternateOffset);
        } else if (canLoadEnemies) {
          this.spawnFromStreamSlot(slot, screenRightX, areaPlayer);
        }
      }
      return platformDisplacement;
    }
    spawnFromStreamSlot(slot, screenRightX, areaPlayer) {
      if (this.loadQueuedFrenzy(slot, screenRightX, areaPlayer)) return;
      let duplicateSlot;
      const record = this.stream.take(screenRightX, () => this.spawnFrenzyFallback(slot, screenRightX, areaPlayer), (id2, hardOnly) => {
        if (hardOnly && !this.secondaryHardMode) return true;
        if (id2 !== LongFirebar && (id2 !== Bowser || this.bowser)) return true;
        duplicateSlot = this.findDuplicateSlot(slot);
        return duplicateSlot !== void 0;
      }, {
        secondaryHardMode: this.secondaryHardMode,
        onPosition: (x, y) => this.saveStreamPosition(slot, x, y),
        onLakituRejected: this.hasFrenzyRequest ? () => {
          this.fireballBoxMasked[slot] = 1;
          this.eraseSlot(slot);
        } : void 0
      });
      if (record === void 0) return;
      if (record.kind === "entrance") {
        if (record.world === this.worldNumber) this.currentEntrance = record;
        return;
      }
      if (record.hardOnly && !this.secondaryHardMode) return;
      this.fallbackFrenzyIds[slot] = void 0;
      if (record.kind === "enemy") {
        if (record.id < BowserFlame) this.fireballBoxMasked[slot] = 1;
        switch (record.id) {
          case Fireworks: {
            this.pendingFlame = false;
            this.areaFrenzy = void 0;
            this.fireworkRequested = true;
            this.slots[slot] = FireworkSlot;
            if (!this.tryInitializeFirework(slot)) {
              const { xSpeed = 0, ySpeed = 0 } = this.retiredEnemyMotion[slot] ?? {};
              this.castleActors?.retainStreamFirework(slot, record, { frame: xSpeed & 255, timer: ySpeed & 255 });
            }
            return;
          }
          case PowerUpObject: {
            this.slots[slot] = OrdinaryPowerUpSlot;
            this.specialSlotFlagOverride = 1;
            if (this.slots[ORDINARY_ENEMY_SLOTS] === void 0 && this.releasedSlotFiveSpring) {
              this.slots[ORDINARY_ENEMY_SLOTS] = this.releasedSlotFiveSpring;
              this.releasedSlotFiveSpring = void 0;
            }
            const tip = this.slots[ORDINARY_ENEMY_SLOTS];
            const firework = tip === FireworkSlot || tip === void 0 && this.retiredSlotFiveFirework ? this.castleActors?.rearmSlotFiveFirework(this.retiredSlotFiveFirework) : void 0;
            if (firework) {
              this.slots[ORDINARY_ENEMY_SLOTS] = FireworkSlot;
              this.retiredSlotFiveFirework = void 0;
            }
            const flag = this.castleFlagAt(ORDINARY_ENEMY_SLOTS);
            const position = tip instanceof Jumpspring || tip instanceof Vine ? { x: tip.x, y: tip.y, live: true } : firework ?? (typeof tip === "object" && "x" in tip && "y" in tip ? tip : flag?.x !== void 0 ? { x: flag.x, y: flag.y ?? 144, live: true } : this.retiredEnemyMotion[ORDINARY_ENEMY_SLOTS]);
            const koopa = tip instanceof NormalEnemy ? tip.retainedSlotKoopa : void 0;
            if (koopa) this.slots[ORDINARY_ENEMY_SLOTS] = void 0;
            this.rearmStreamPowerUp?.(areaPlayer?.hasPowerUp ?? false, position, koopa);
            this.queueSquareTwoCue?.(Sfx_GrowPowerUp);
            return;
          }
          case Lakitu:
            this.spawnLakitu(slot, record.x, record.y + 8, 3);
            return;
          case DummyEnemy:
            this.slots[slot] = NormalEnemy.fromRetainedMotion(
              DummyEnemy,
              record.x,
              record.y + 8 & 255,
              this.normalWalkingSpeed,
              this.retiredEnemyMotion[slot]
            );
            return;
          case 25:
          case 26:
            this.slots[slot] = new NoRunEnemy(record.id, record.x, record.y);
            return;
          case RightMovingPlatform:
            this.slots[slot] = new RightwardPlatform(record.x, record.y, this.largePlatformBoxControl, this.retiredEnemyMotion[slot]);
            return;
          case DropPlatform:
            this.slots[slot] = new DroppingPlatform(record.x, record.y, this.largePlatformBoxControl, this.retiredEnemyMotion[slot]);
            return;
          case BalancePlatform: {
            const pending = this.unpairedBalanceLift;
            const partner = pending && this.slots[pending.slot] === pending ? pending : void 0;
            const lift = new BalanceLift(
              record.x + (this.secondaryHardMode ? 8 : 0),
              record.y - 2 & 255,
              slot,
              partner,
              this.retiredEnemyMotion[slot]
            );
            this.slots[slot] = lift;
            this.unpairedBalanceLift = partner ? void 0 : lift;
            return;
          }
          case Bloober:
            this.slots[slot] = new BlooberEnemy(record.x, record.y + 8, slot, this.retiredEnemyMotion[slot]);
            return;
          case GreyCheepCheep:
          case RedCheepCheep:
            this.slots[slot] = new SwimmingCheepCheepEnemy(
              record.x,
              record.y + 8,
              record.id,
              slot,
              (this.randomBits[slot] & 16) !== 0,
              this.retiredEnemyMotion[slot]
            );
            return;
          case Spiny:
          case BBill_CCheep_Frenzy:
          case FlyCheepCheepFrenzy:
          case Stop_Frenzy:
            this.initializeFrenzyRequest(record.id, slot, screenRightX, areaPlayer, record);
            return;
          case BulletBill_FrenzyVar:
            this.spawnBill(slot, record.x, record.y + 8, "direct");
            return;
          case HammerBro:
            this.slots[slot] = new HammerBroEnemy(
              record.x,
              record.y + 8,
              this.secondaryHardMode,
              this.retiredEnemyMotion[slot],
              this.hammerBroJumpTimers[slot]
            );
            return;
          case Podoboo:
            this.slots[slot] = new PodobooEnemy(record.x, this.retiredEnemyMotion[slot]);
            return;
          case RetainerObject:
            this.slots[slot] = new RetainerEnemy(record.x);
            return;
          case BowserFlame:
            this.fireworkRequested = false;
            this.areaFrenzy = void 0;
            this.pendingFlame = true;
            this.spawnBowserFlame(slot, screenRightX, record);
            return;
          case Bowser:
          case LongFirebar: {
            if (record.id === Bowser && this.bowser) return;
            if (duplicateSlot === void 0) throw new Error("Linked enemy admitted without a duplicate slot");
            const linked = record.id === Bowser ? this.createBowser(slot, duplicateSlot, record.x, record.y) : this.createLongFirebar(slot, duplicateSlot, record.x, record.y);
            this.latestLinkedEnemy = linked;
            this.retiredDuplicatePageX = void 0;
            this.retiredDuplicatePageY = void 0;
            if (duplicateSlot === ORDINARY_ENEMY_SLOTS && this.specialSlotFlagOverride === 0) {
              this.specialSlotFlagOverride = 128 | slot;
            }
            this.slots[slot] = this.slots[duplicateSlot] = linked;
            return;
          }
          case WarpZoneObject:
            this.slots[slot] = WarpZoneObject;
            return;
          case VerticalMovingPlatform:
            this.slots[slot] = new OscillatingPlatform(record.x, record.y, this.largePlatformBoxControl, this.retiredEnemyMotion[slot]);
            return;
          case HorizontalMovingPlatform:
            this.slots[slot] = new HorizontalPlatform(record.x, record.y, this.largePlatformBoxControl, this.retiredEnemyMotion[slot]);
            return;
          case LargeLiftUp:
          case LargeLiftDown:
            this.slots[slot] = new VerticalLift(
              record.id === LargeLiftUp,
              record.x,
              record.y,
              this.largePlatformBoxControl,
              this.retiredEnemyMotion[slot]
            );
            return;
          case SmallLiftUp:
          case SmallLiftDown:
            this.slots[slot] = new VerticalLift(record.id === SmallLiftUp, record.x, record.y, 4, this.retiredEnemyMotion[slot]);
            return;
          case RedParatroopa: {
            const troopa = new RedParatroopaEnemy(record.x, record.y);
            const residue = this.retiredEnemyMotion[slot];
            if (residue) troopa.yPositionFraction = residue.yPositionFraction;
            this.slots[slot] = troopa;
            return;
          }
          case GreenParatroopaJump: {
            const troopa = new BouncingParatroopaEnemy(record.x, record.y);
            const residue = this.retiredEnemyMotion[slot];
            if (residue) {
              troopa.xPositionFraction = residue.xPositionFraction;
              troopa.yPositionFraction = residue.yPositionFraction;
              troopa.ySpeed = residue.ySpeed;
              troopa.yMoveForce = residue.yMoveForce;
            }
            this.slots[slot] = troopa;
            return;
          }
          case GreenParatroopaFly: {
            const troopa = new FlyingParatroopaEnemy(record.x, record.y);
            const residue = this.retiredEnemyMotion[slot];
            if (residue) {
              troopa.xPositionFraction = residue.xPositionFraction;
              troopa.yPositionFraction = residue.yPositionFraction;
            }
            this.slots[slot] = troopa;
            return;
          }
        }
        if (record.id >= FirstShortFirebar && record.id <= LastShortFirebar) {
          const bar = new FirebarEnemy(record.id, record.x, record.y, slot);
          const residue = this.retiredEnemyMotion[slot];
          if (residue) bar.spinState = (residue.ySpeed & 31) << 8;
          this.slots[slot] = bar;
          return;
        }
      }
      const id = record.id === Goomba && this.primaryHardMode ? BuzzyBeetle : record.id;
      if (id !== Goomba && id !== GreenKoopa && id !== RedKoopa && id !== BuzzyBeetle) return;
      if (record.kind === "enemy") {
        const spawned = new NormalEnemy(id, record.x, record.y + 8, this.normalWalkingSpeed);
        const residue = this.retiredEnemyMotion[slot];
        if (residue) {
          spawned.xPositionFraction = residue.xPositionFraction;
          spawned.yPositionFraction = residue.yPositionFraction;
        }
        this.slots[slot] = spawned;
      } else {
        let count = 0;
        for (let i = 0; i < ORDINARY_ENEMY_SLOTS && count < record.count; i++) {
          if (this.slots[i] !== void 0) continue;
          this.fireballBoxMasked[i] = 1;
          const spawned = new NormalEnemy(id, screenRightX + count * 24, record.y + 8, this.normalWalkingSpeed);
          const residue = this.retiredEnemyMotion[i];
          if (residue) {
            spawned.xPositionFraction = residue.xPositionFraction;
            spawned.yPositionFraction = residue.yPositionFraction;
          }
          this.slots[i] = spawned;
          count++;
        }
      }
    }
    get normalWalkingSpeed() {
      return this.primaryHardMode ? 12 : 8;
    }
    get hasFrenzyRequest() {
      return this.activeFrenzyByte !== 0;
    }
    clearFrenzyBuffer() {
      this.fireworkRequested = false;
      this.areaFrenzy = void 0;
      this.pendingFlame = false;
    }
    createLongFirebar(slot, duplicateSlot, x, y) {
      const rear = this.takeReleasedBowserRear(duplicateSlot, x, y);
      const tail = rear ? void 0 : this.takeRetainedNoRunTail(duplicateSlot, x, y) ?? this.unreservedFirebarTails.get(duplicateSlot) ?? NormalEnemy.fromRetainedMotion(GreenKoopa, x, y, this.normalWalkingSpeed, this.retiredEnemyMotion[duplicateSlot]);
      if (tail) {
        tail.x = x;
        tail.y = y;
      }
      this.unreservedFirebarTails.delete(duplicateSlot);
      const bar = new FirebarEnemy(LongFirebar, x, y, slot, duplicateSlot, tail);
      const residue = this.retiredEnemyMotion[slot];
      if (residue) bar.spinState = (residue.ySpeed & 31) << 8;
      bar.bowserRear = rear;
      return bar;
    }
    createBowser(slot, duplicateSlot, x, y) {
      this.bowserFrontSlot = slot;
      const bowser = new BowserEnemy(slot, duplicateSlot, x, y, this.bowserHealth, this.retiredEnemyMotion[slot]);
      const rear = this.takeReleasedBowserRear(duplicateSlot, x, y);
      if (rear) {
        bowser.halves[1] = rear;
        return bowser;
      }
      const tail = this.takeRetainedNoRunTail(duplicateSlot, x, y);
      if (tail) {
        tail.scorePopup?.setAwardHandler();
        Object.assign(bowser.halves[1], { retainedNoRunId: tail.id, worldX: x, y, scorePopup: tail.scorePopup });
      }
      return bowser;
    }
    takeReleasedBowserRear(slot, x, y) {
      if (this.retainedFallbackId(slot) !== void 0) return;
      const rear = this.unreservedBowserRears.get(slot);
      if (!rear?.bowser) return;
      this.unreservedBowserRears.delete(slot);
      rear.scorePopup?.setAwardHandler();
      const motion = this.retiredEnemyMotion[slot];
      if (motion) Object.assign(motion, { x, y });
      return { ...rear, bowser: rear.bowser, copiedSlot: slot, defeated: rear.defeated ?? false, worldX: x, x, y };
    }
    retainedFallbackId(slot) {
      const id = this.fallbackFrenzyIds[slot];
      return id === FlyCheepCheepFrenzy || id === BowserFlame || id === Fireworks || id === BBill_CCheep_Frenzy ? id : void 0;
    }
    takeRetainedNoRunTail(slot, x, y) {
      const id = this.retainedFallbackId(slot);
      if (id !== void 0) {
        this.fallbackFrenzyIds[slot] = void 0;
        const tail2 = new NoRunEnemy(id, x, y);
        this.inheritReleasedDuplicateScore(slot, tail2);
        return tail2;
      }
      const tail = this.inactiveFrenzySlots.get(slot);
      if (tail) {
        tail.x = x;
        tail.y = y;
        this.inactiveFrenzySlots.delete(slot);
      }
      return tail;
    }
    releaseBowserRear(slot, rear) {
      const duplicate = this.sharedDuplicate;
      if (duplicate?.slot === slot) {
        this.retiredDuplicatePageX = duplicate.pageX & ~255;
        this.retiredDuplicatePageY = duplicate.pageY;
      }
      this.slots[slot] = void 0;
      if (slot === ORDINARY_ENEMY_SLOTS) this.specialSlotFlagOverride = this.externalSpecialSlotActive ? 0 : void 0;
      if (!rear.retainedNoRunId) {
        this.unreservedBowserRears.set(slot, rear);
        return;
      }
      const stopped = new NoRunEnemy(rear.retainedNoRunId, rear.worldX ?? 0, rear.y);
      stopped.scorePopup = rear.scorePopup;
      stopped.scorePopup?.setAwardHandler(this.creditPoints);
      this.inactiveFrenzySlots.set(slot, stopped);
    }
    stepSmallLift(lift, screenLeftX, frozen, player, oamOffset, linked = false) {
      const x = this.projectEnemyX(lift.x, screenLeftX);
      const secondY = lift.y + 128 & 255;
      let riderOffset;
      if (!frozen && player && x >= -7 && x <= 239) {
        const left = Math.max(lift.x, screenLeftX);
        const right = Math.min(lift.x + 24, screenLeftX + 255);
        const contactAt = (y) => y < 32 ? "miss" : player.checkPlatformContact({ left, right, top: y, bottom: y + 6 });
        const first = contactAt(lift.y);
        if (first === "landing") riderOffset = 0;
        else if (first === "miss" && contactAt(secondY) === "landing") riderOffset = 128;
      }
      for (const [index, y] of [lift.y, secondY].entries()) {
        const base = oamOffset === void 0 ? void 0 : oamOffset + 12 * index;
        const deck = x > -16 && x < 256 && y >= 32 && y < 240 ? this.stagePlatformDeck(x, y, 3, base) : void 0;
        if (linked && base !== void 0) {
          for (let offset = 0; offset < 12; offset += 4) this.stagedLinkedTileOwners.set(base + offset, deck);
        }
      }
      if (!frozen) {
        lift.move();
        if (player && riderOffset !== void 0) player.landOnPlatform(lift.y + riderOffset & 255);
      }
    }
    landsOnPlatform(platform, player, screenLeftX, platformTiles) {
      const right = platform.x + platformTiles * 8;
      return platform.y >= 0 && platform.y < 256 && platform.x < screenLeftX + 256 && right >= screenLeftX && player.checkPlatformContact({
        left: Math.max(platform.x, screenLeftX),
        right: Math.min(right, screenLeftX + 255),
        top: platform.y,
        bottom: platform.y + 13
      }) === "landing";
    }
    drawPlatform(platform, screenLeftX, platformTiles, hiddenBeforeMove, oamOffset, linked) {
      const x = this.projectEnemyX(platform.x, screenLeftX);
      const deck = !hiddenBeforeMove && platform.y >= 0 && platform.y < 240 && x > -(platformTiles - 1) * 8 && x < 256 ? this.stagePlatformDeck(x, platform.y, platformTiles, oamOffset) : void 0;
      if (linked && oamOffset !== void 0) this.writeLinkedBank(oamOffset, deck, platformTiles);
    }
    stagePlatformDeck(x, y, platformTiles, oamOffset) {
      const sprite = { x, y, flipH: false, platformTiles };
      if (oamOffset !== void 0) this.spriteBaseOffsets.set(sprite, oamOffset);
      this.output.push(sprite);
      return sprite;
    }
    moveBalancePair(driver, screenLeftX, player) {
      const partner = driver.partner;
      if (!partner || this.slots[partner.slot] !== partner) return;
      const tiles = this.largePlatformBoxControl === 5 ? 4 : 6;
      let rider;
      if (player) {
        const savedPartnerBox = partner.slot > driver.slot ? this.savedFireballBoxes[partner.slot] : void 0;
        const partnerLanded = savedPartnerBox !== void 0 ? savedPartnerBox !== MASKED_ENEMY_BOX && partner.y >= 0 && partner.y < 256 && player.checkPlatformContact({
          left: savedPartnerBox.left + screenLeftX,
          right: savedPartnerBox.right + screenLeftX,
          top: savedPartnerBox.top,
          bottom: savedPartnerBox.bottom
        }) === "landing" : this.landsOnPlatform(partner, player, screenLeftX, tiles);
        if (partnerLanded) rider = partner;
        if (this.landsOnPlatform(driver, player, screenLeftX, tiles)) rider = driver;
        if (rider) player.state = PlayerState.Grounded;
      }
      if (driver.falling) {
        imposeGravity(driver, 32, 3);
        imposeGravity(partner, 32, 3);
      } else {
        const upper = (driver.y & 255) <= 45 ? driver : (partner.y & 255) <= 45 ? partner : void 0;
        if (upper) {
          if (player && rider && rider !== upper) {
            driver.falling = true;
            driver.scorePopup = new FloatingScore(player.x - screenLeftX, player.y, 6);
          } else {
            upper.y = upper.y & ~255 | 47;
          }
          driver.stop();
          partner.stop();
          return;
        }
        const oldY = driver.y;
        const force = driver.yMoveForce + 5;
        const nextSpeed = driver.ySpeed + (force >> 8);
        if (!rider && nextSpeed === 0 && (force & 255) < 11) {
          driver.stop();
          partner.stop();
        } else {
          const up = rider ? rider === partner : nextSpeed >= 0;
          imposeGravity(driver, 5, 3, up ? 10 : 0);
        }
        partner.y = partner.y & ~255 | partner.y + oldY - driver.y & 255;
        if ((driver.ySpeed !== 0 || driver.yMoveForce !== 0) && (this.vramBuffer1?.offset ?? 0) < 32) {
          this.queuePlatformRope(driver, driver.ySpeed >= 0);
          this.queuePlatformRope(partner, driver.ySpeed < 0);
          this.vramBuffer1?.addTilePairWrites();
        }
      }
      if (rider && player && rider.y >= 0 && rider.y < 256) player.landOnPlatform(rider.y);
    }
    queuePlatformRope(platform, extend) {
      const x = platform.x + (this.secondaryHardMode ? 8 : 24);
      const y = platform.y + (extend ? 0 : 8) & 255;
      let address = 8192 | (x & 256) << 2 | y >> 3 << 5 | (x & 240) >> 3;
      if ((platform.y & 255) >= 232) address &= ~64;
      this.pendingRopeWrites.push(address >> 8, address & 255, 2, extend ? 162 : 36, extend ? 163 : 36);
    }
    nextFlameDelay() {
      const delay = bowserFlameTimers[this.flameTimerIndex];
      this.flameTimerIndex = this.flameTimerIndex + 1 & 7;
      return delay - (this.secondaryHardMode ? 16 : 0);
    }
    initializeFrenzyRequest(id, slot, screenRightX, player, record) {
      if (slot === ORDINARY_ENEMY_SLOTS) this.replaceReleasedExternalSlot();
      this.fallbackFrenzyIds[slot] = void 0;
      if (slot === ORDINARY_ENEMY_SLOTS) {
        this.retiredSlotFiveFirework = void 0;
        this.releasedSlotFiveSpring = void 0;
      }
      this.fireworkRequested = false;
      this.pendingFlame = false;
      const residue = this.retiredEnemyMotion[slot];
      const scratch = record ?? this.streamPositions[slot];
      const x = scratch?.x ?? residue?.x;
      const y = scratch?.y ?? residue?.y;
      const spinyRecord = id === Spiny ? record : void 0;
      this.areaFrenzy = spinyRecord ? Spiny : id === FlyCheepCheepFrenzy || id === BBill_CCheep_Frenzy ? id : void 0;
      if (spinyRecord) {
        this.slots[slot] = SpinyEnemy.fromRecord(spinyRecord.x, spinyRecord.y, this.retiredEnemyMotion[slot]);
      }
      if (id === Stop_Frenzy) {
        for (const enemy of this.slots) {
          if (enemy instanceof LakituEnemy) enemy.retreating = true;
        }
        let stopped = this.inactiveFrenzySlots.get(slot);
        if (stopped?.id !== Stop_Frenzy) {
          const duplicate = record ? void 0 : this.sharedDuplicate;
          const stopX = scratch?.x ?? (duplicate?.slot === slot ? duplicate.pageX : x ?? 0);
          const stopY = duplicate?.slot === slot ? duplicate.pageY | (y ?? 0) & 255 : y ?? -256;
          stopped = new NoRunEnemy(Stop_Frenzy, stopX, stopY);
          this.inheritReleasedDuplicateScore(slot, stopped);
          this.inactiveFrenzySlots.set(slot, stopped);
        } else if (record) {
          stopped.x = record.x;
          stopped.y = record.y;
        }
        if (slot === ORDINARY_ENEMY_SLOTS && !stopped.scorePopup) {
          stopped.scorePopup = this.takeSlotFivePickupScore?.();
          stopped.scorePopup?.setAwardHandler(this.creditPoints);
        }
        return;
      }
      this.spawnAreaFrenzy(slot, screenRightX, player);
      if (id === BBill_CCheep_Frenzy && this.slots[slot] === void 0) {
        const reservation = new NoRunEnemy(id, x ?? 0, y ?? -256);
        if (slot === ORDINARY_ENEMY_SLOTS) {
          reservation.scorePopup = this.takeSlotFivePickupScore?.();
          reservation.scorePopup?.setAwardHandler(this.creditPoints);
        }
        this.slots[slot] = reservation;
      } else if (id === FlyCheepCheepFrenzy && this.slots[slot] === void 0) {
        this.slots[slot] = FlyingCheepCheepEnemy.fromRejectedRequest({ ...this.retiredEnemyMotion[slot], x, y });
      }
    }
    loadQueuedFrenzy(slot, screenRightX, player) {
      const id = this.queuedAreaFrenzy;
      if (id === void 0) return false;
      this.queuedAreaFrenzy = void 0;
      if (slot < ORDINARY_ENEMY_SLOTS && id < BowserFlame) this.fireballBoxMasked[slot] = 1;
      this.initializeFrenzyRequest(id, slot, screenRightX, player);
      return true;
    }
    tryInitializeFirework(slot) {
      if (this.frenzyTimer !== 0) return false;
      const burst = this.castleActors?.initializeFirework(slot);
      if (!burst) return false;
      this.slots[slot] = FireworkSlot;
      if (slot === ORDINARY_ENEMY_SLOTS) {
        this.retiredSlotFiveFirework = void 0;
        this.retainInactiveSlotFivePickupScore(Fireworks, burst);
      }
      this.frenzyTimer = FIREWORKS_INTERVAL;
      return true;
    }
    retainInactiveSlotFivePickupScore(id, position) {
      const popup = this.takeSlotFivePickupScore?.();
      if (!popup) return;
      const slot = ORDINARY_ENEMY_SLOTS;
      let scoreOwner = this.inactiveFrenzySlots.get(slot);
      if (!scoreOwner || position || id === BBill_CCheep_Frenzy && scoreOwner.id !== id) {
        const duplicate = position ? void 0 : this.sharedDuplicate;
        const saved = position ?? this.streamPositions[slot] ?? this.retiredEnemyMotion[slot];
        const x = saved?.x ?? (duplicate?.slot === slot ? duplicate.pageX : 0);
        const y = duplicate?.slot === slot ? duplicate.pageY | (saved?.y ?? 0) & 255 : saved?.y ?? -256;
        scoreOwner = new NoRunEnemy(id, x, y);
        this.inactiveFrenzySlots.set(slot, scoreOwner);
      }
      popup.setAwardHandler(this.creditPoints);
      scoreOwner.scorePopup = popup;
    }
    spawnFrenzyFallback(slot, screenRightX, player) {
      if (this.fireworkRequested && this.castleFlagSlot === void 0) this.fireworkRequested = false;
      if (slot === ORDINARY_ENEMY_SLOTS && this.hasFrenzyRequest) {
        this.releasedSlotFiveSpring = void 0;
        this.replaceReleasedExternalSlot();
      }
      if (this.fireworkRequested) {
        const launched = this.tryInitializeFirework(slot);
        this.fallbackFrenzyIds[slot] = launched ? void 0 : Fireworks;
        if (!launched && slot === ORDINARY_ENEMY_SLOTS) this.retainInactiveSlotFivePickupScore(Fireworks);
        return;
      }
      if (slot === ORDINARY_ENEMY_SLOTS && (this.pendingFlame || this.areaFrenzy !== void 0)) {
        this.retiredSlotFiveFirework = void 0;
      }
      if (this.pendingFlame) {
        this.spawnBowserFlame(slot, screenRightX);
        this.fallbackFrenzyIds[slot] = this.slots[slot] === void 0 ? BowserFlame : void 0;
      } else if (this.areaFrenzy !== void 0) {
        const id = this.areaFrenzy;
        if (id < BowserFlame) {
          const position = this.streamPositions[slot];
          const y = position?.y ?? this.retiredEnemyMotion[slot]?.y ?? -256;
          this.streamPositions[slot] = { ...position, y: checkpointEnemyY(y) };
          if (slot < ORDINARY_ENEMY_SLOTS) this.fireballBoxMasked[slot] = 1;
        }
        this.spawnAreaFrenzy(slot, screenRightX, player);
        this.fallbackFrenzyIds[slot] = this.slots[slot] === void 0 ? id : void 0;
        if (slot === ORDINARY_ENEMY_SLOTS && this.slots[slot] === void 0 && id === BBill_CCheep_Frenzy) {
          this.retainInactiveSlotFivePickupScore(id);
        }
      } else if (this.vineHistory && this.vineHistory.tailSlot === void 0) {
        this.fallbackFrenzyIds[slot] = void 0;
        if (slot === ORDINARY_ENEMY_SLOTS) {
          this.spawnVine(((this.secondFireballY?.() ?? 0) & 255) * 256 + this.enemyGraphicsScratch, 0);
        } else {
          this.vineHistory.tailSlot = slot;
          this.slots[slot] = this.vineHistory;
        }
        this.queueSquareTwoCue?.(Sfx_GrowVine);
      }
    }
    spawnAreaFrenzy(slot, screenRightX, player) {
      if (this.frenzyTimer !== 0) return;
      if (this.areaFrenzy === Spiny) {
        if (slot >= ORDINARY_ENEMY_SLOTS) return;
        this.frenzyTimer = 128;
        let highestFreeSlot = -1;
        for (let i = ORDINARY_ENEMY_SLOTS - 1; i >= 0; i--) {
          const lakitu = this.slots[i];
          if (lakitu === void 0 && highestFreeSlot === -1) highestFreeSlot = i;
          if (lakitu instanceof LakituEnemy) {
            if (player && (player.y & 255) >= 44 && !lakitu.defeated && !lakitu.retreating) {
              const reserved = this.slots[slot];
              const fractions = reserved instanceof SpinyEnemy ? reserved : this.retiredEnemyMotion[slot];
              const egg = new SpinyEnemy(lakitu.x, lakitu.y - 8 & 255);
              egg.xPositionFraction = fractions?.xPositionFraction ?? 0;
              egg.yPositionFraction = fractions?.yPositionFraction ?? 0;
              this.slots[slot] = egg;
            }
            return;
          }
        }
        if (++this.lakituReappearCount >= 7 && highestFreeSlot !== -1) {
          this.spawnLakitu(highestFreeSlot, screenRightX + 32, 32, 8);
        }
      } else if (this.areaFrenzy === BBill_CCheep_Frenzy) {
        if (this.areaType !== AreaType.Water) this.spawnFrenzyBill(slot, screenRightX);
        else if (slot < 3) {
          const seed = this.randomBits[slot];
          const red = (Number(seed >= 170) + Number(this.worldNumber !== World2) & 1) !== 0;
          this.slots[slot] = new SwimmingCheepCheepEnemy(
            screenRightX + 32,
            this.nextFrenzyHeight(slot),
            red ? RedCheepCheep : GreyCheepCheep,
            slot,
            (seed & 16) !== 0
          );
          this.frenzyTimer = 32;
        }
      } else if (this.areaFrenzy === FlyCheepCheepFrenzy) {
        const nextSeed = this.randomBits[slot + 1] & 3;
        this.frenzyTimer = flyingFishDelays[nextSeed];
        if (!player || slot >= (this.secondaryHardMode ? 4 : 3)) {
          this.retiredEnemyMotion[slot] = {
            x: 0,
            y: -256,
            xSpeed: 0,
            xPositionFraction: 0,
            yPositionFraction: 0,
            ...this.retiredEnemyMotion[slot],
            ySpeed: 0,
            yMoveForce: 0,
            movingDirection: Left_Dir,
            boundBoxControl: 9
          };
          return;
        }
        const playerSpeed = player.xSpeed & 255;
        const speedIndex = (this.randomBits[slot] & 3) + (playerSpeed === 0 ? 0 : playerSpeed < 25 ? 4 : 8);
        const positionIndex = playerSpeed === 0 && nextSeed !== 0 ? this.randomBits[slot + 2] & 15 : speedIndex;
        const sign = (positionIndex & 2) !== 0 ? 1 : -1;
        const x = player.x + sign * flyingFishOffsets[positionIndex];
        const xSpeed = (playerSpeed === 0 ? -sign : 1) * flyingFishSpeeds[speedIndex];
        this.slots[slot] = new FlyingCheepCheepEnemy(x, xSpeed, this.retiredEnemyMotion[slot]);
      }
    }
    spawnLakitu(slot, x, y, boundBoxControl) {
      this.lakituReappearCount = 0;
      const lakitu = new LakituEnemy(x, y, boundBoxControl);
      const residue = this.retiredEnemyMotion[slot];
      if (boundBoxControl === 3) lakitu.xPositionFraction = residue?.xPositionFraction ?? 0;
      lakitu.yPositionFraction = residue?.yPositionFraction ?? 0;
      this.slots[slot] = lakitu;
    }
    spawnFrenzyBill(slot, screenRightX) {
      if (this.frenzyTimer !== 0 || this.slots.some((enemy, slot2) => slot2 < ORDINARY_ENEMY_SLOTS && enemy instanceof BulletBillEnemy && !enemy.fromCannon)) return;
      this.spawnBill(slot, screenRightX + 32, this.nextFrenzyHeight(slot), "frenzy");
      this.frenzyTimer = 32;
      this.queueSquareTwoCue?.(Sfx_Blast);
    }
    spawnBill(slot, x, y, kind) {
      const bill = new BulletBillEnemy(x, y, kind === "cannon");
      if (slot === ORDINARY_ENEMY_SLOTS && kind === "frenzy") {
        bill.scorePopup = this.takeSlotFivePickupScore?.();
        bill.scorePopup?.setAwardHandler(this.creditPoints);
      }
      const residue = this.retiredEnemyMotion[slot];
      if (kind === "cannon") bill.movingDirection = residue?.movingDirection ?? 0;
      if (residue) {
        bill.xSpeed = residue.xSpeed;
        bill.ySpeed = residue.ySpeed;
        bill.yMoveForce = residue.yMoveForce;
        if (kind !== "frenzy") {
          bill.xPositionFraction = residue.xPositionFraction;
          bill.yPositionFraction = residue.yPositionFraction;
        }
      }
      this.slots[slot] = bill;
    }
    nextFrenzyHeight(slot) {
      if (this.frenzyHeightMask === 255) this.frenzyHeightMask = 0;
      let index = this.randomBits[slot] & 7;
      while ((this.frenzyHeightMask & 1 << index) !== 0) index = index + 1 & 7;
      this.frenzyHeightMask |= 1 << index;
      return frenzyHeights[index] + 8;
    }
    spawnHammer(enemySlot, owner) {
      return this.miscObjects?.spawnHammer(
        () => this.readHammerOwner(enemySlot, owner),
        this.randomBits[1],
        (slot) => this.slots[slot] !== void 0 || slot === ORDINARY_ENEMY_SLOTS && this.externalSpecialSlotActive,
        enemySlot
      ) ?? false;
    }
    replaceReleasedExternalSlot() {
      if (this.specialSlotFlagOverride !== 0) return;
      this.onSpecialSlotClaim?.(true);
      this.specialSlotFlagOverride = void 0;
    }
    readHammerOwner(slot, original) {
      const owner = this.slots[slot];
      const residue = this.retiredEnemyMotion[slot];
      const movingDirection = residue?.movingDirection ?? original.movingDirection;
      if (owner instanceof BowserEnemy && owner.frontSlot !== slot) {
        const rear = owner.halves[1];
        return { x: rear.worldX ?? owner.originX, y: rear.worldX === void 0 ? owner.y : rear.y, movingDirection };
      }
      if (owner instanceof FirebarEnemy && owner.duplicateSlot === slot) {
        const rear = owner.bowserRear ?? owner.tail;
        const tailKoopa = rear instanceof NormalEnemy ? rear.retainedSlotKoopa : void 0;
        if (rear) return { x: rear.x, y: rear.y, movingDirection: tailKoopa?.movingDirection ?? movingDirection };
      }
      if (typeof owner === "object" && "x" in owner && "y" in owner) {
        if ("movingDirection" in owner) return owner;
        if (owner instanceof NormalEnemy) {
          const direction = owner.retainedSlotKoopa?.movingDirection ?? (owner.xSpeed < 0 ? Left_Dir : Right_Dir);
          return { x: owner.x, y: owner.y, movingDirection: direction };
        }
        return { x: owner.x, y: owner.y, movingDirection };
      }
      const position = (slot === ORDINARY_ENEMY_SLOTS ? this.externalSpecialSlotPosition?.() : void 0) ?? this.inactiveFrenzySlots.get(slot) ?? this.streamPositions[slot];
      return { x: position?.x ?? residue?.x ?? original.x, y: position?.y ?? residue?.y ?? original.y, movingDirection };
    }
    moveBowserBody(bowser, body, slot, phase, playerX) {
      const random = this.randomBits[slot];
      bowser.patrol(phase, random, playerX, body);
      if (body.frameTimer === 1) {
        body.y = body.y & ~255 | body.y - 1 & 255;
        body.ySpeed = -2;
        body.yMoveForce = 0;
      } else if (body.frameTimer === 0) {
        imposeGravity(body, 15, 2);
        if (this.worldNumber >= World6 && (phase & 3) === 0) this.spawnHammer(slot, body);
        if ((body.y & 255) >= 128) body.frameTimer = bowserPatrolRanges[random & 3];
      }
    }
    updateBowserBreath(bowser) {
      this.clearFrenzyBuffer();
      bowser.flameRequested = false;
      if (bowser.fireBreathTimer !== 0 || this.worldNumber >= World6 && this.worldNumber !== World8) return;
      bowser.bodyControls ^= 128;
      if ((bowser.bodyControls & 128) !== 0) {
        bowser.fireBreathTimer = 32;
      } else {
        bowser.fireBreathTimer = this.nextFlameDelay();
        bowser.flameRequested = true;
        this.pendingFlame = true;
      }
    }
    flameMouthPosition(spawnSlot) {
      const slot = this.bowserFrontSlot;
      if (slot === void 0 || slot === spawnSlot) return;
      const target = this.bowserIdAtSlot(slot);
      if (target instanceof BowserEnemy || target instanceof OccupiedBowserRear) return target;
      if (!target) return;
      const residue = this.retiredEnemyMotion[slot];
      if (!residue) return;
      const scratch = this.streamPositions[slot];
      return { x: scratch?.x ?? residue.x, y: scratch?.y ?? residue.y };
    }
    spawnBowserFlame(slot, screenRightX, record) {
      const travelXSpeed = this.secondaryHardMode ? -22 : -20;
      const residue = this.retiredEnemyMotion[slot];
      if (this.frenzyTimer !== 0) {
        if (record) {
          const targetIndex2 = residue?.yPositionFraction ?? 0;
          const flame = new BowserFlameEnemy(
            record.x,
            record.y,
            bowserFlameHeights[targetIndex2],
            residue?.yMoveForce ?? 0,
            travelXSpeed,
            residue,
            targetIndex2,
            residue?.boundBoxControl ?? 0
          );
          flame.xPositionFraction = residue?.xPositionFraction ?? 0;
          this.slots[slot] = flame;
        }
        return;
      }
      this.noiseCue = Sfx_BowserFlame;
      const targetIndex = this.randomBits[slot] & 3;
      const targetY = bowserFlameHeights[targetIndex];
      const mouth = this.flameMouthPosition(slot);
      if (mouth) {
        const x = mouth.x & ~255 | mouth.x - 14 & 255;
        const y = mouth.y + 8 & 255;
        this.slots[slot] = new BowserFlameEnemy(x, y, targetY, targetY < y ? 255 : 1, travelXSpeed, residue, targetIndex);
        this.pendingFlame = false;
      } else {
        this.frenzyTimer = this.nextFlameDelay() + 32;
        this.slots[slot] = new BowserFlameEnemy(screenRightX + 32, targetY, targetY, 0, travelXSpeed, residue, targetIndex);
      }
    }
    hitBowser(bowser, struck) {
      bowser.hitPoints = bowser.hitPoints - 1 & 255;
      if (bowser.hitPoints !== 0) return;
      const identity = bowserIdentities[this.worldNumber];
      if (identity !== Bowser) bowser.disguise = identity;
      bowser.defeated = true;
      bowser.xSpeed = 0;
      bowser.yMoveForce = 0;
      bowser.ySpeed = -2;
      bowser.flameRequested = false;
      this.queueBowserDefeatScore(struck);
    }
    hitFirebarDuplicate(bar, struck, slot, screenLeftX, playerX) {
      this.projectEnemyX(struck.x, screenLeftX);
      const previousScore = struck.scorePopup;
      if (this.hitBowserAtLink(bar.frontSlot, struck)) {
        if ((struck instanceof NormalEnemy || struck instanceof NoRunEnemy) && struck.scorePopup !== previousScore) {
          struck.scorePopup?.setAwardHandler(this.creditPoints);
        }
      } else if (struck instanceof NormalEnemy) {
        struck.screenX = this.enemyRelativeX;
        this.defeatAndAward(struck, playerX, struck.screenX, this.areaType === AreaType.Water);
      } else if (!(struck instanceof NoRunEnemy)) {
        this.hitCopiedBowserRear(struck.bowser, struck, slot);
      }
    }
    bowserIdAtSlot(slot) {
      const target = this.slots[slot];
      if (target instanceof BowserEnemy) {
        if (target.frontSlot === slot) return target.disguise === void 0 ? target : void 0;
        const rear2 = target.halves[1];
        return rear2.copiedSlot === slot && rear2.disguise === void 0 ? rear2 : void 0;
      }
      const rear = target instanceof OccupiedBowserRear ? target : target instanceof FirebarEnemy && target.duplicateSlot === slot ? target.bowserRear : target === void 0 && this.retainedFallbackId(slot) === void 0 ? this.unreservedBowserRears.get(slot) : void 0;
      return rear?.bowser && rear.disguise === void 0 ? rear : void 0;
    }
    hitBowserAtLink(slot, struck) {
      const target = this.bowserIdAtSlot(slot);
      if (target instanceof BowserEnemy) this.hitBowser(target, struck);
      else if (target?.bowser) this.hitCopiedBowserRear(target.bowser, target, slot, struck);
      else return false;
      return true;
    }
    hitLinkedBowser(owner, rear, slot) {
      if (!this.hitBowserAtLink(owner.frontSlot, rear) && !rear.retainedNoRunId) this.hitCopiedBowserRear(owner, rear, slot);
    }
    hitCopiedBowserRear(bowser, rear, slot, struck = rear) {
      bowser.hitPoints = bowser.hitPoints - 1 & 255;
      if (bowser.hitPoints !== 0) return;
      rear.defeated = true;
      const identity = bowserIdentities[this.worldNumber];
      rear.disguise = identity === Bowser ? void 0 : identity;
      const motion = rear instanceof OccupiedBowserRear ? rear : this.retiredEnemyMotion[slot];
      if (motion) {
        motion.xSpeed = 0;
        motion.ySpeed = -2;
        motion.yMoveForce = 0;
      }
      this.queueBowserDefeatScore(struck);
    }
    queueBowserDefeatScore(struck) {
      this.clearFrenzyBuffer();
      struck.scorePopup = new FloatingScore(this.enemyRelativeX, struck.y, 9);
      this.queueSquareOneCue?.(Sfx_EnemySmack);
      this.queueSquareTwoCue?.(Sfx_BowserFall);
    }
    processBowserPair(bowser, screenLeftX, player, spriteOffsets, extra) {
      const body = extra?.body ?? bowser;
      const front = extra?.slot ?? bowser.frontSlot;
      this.processBowserHalf(
        bowser,
        body,
        0,
        front,
        body,
        extra?.body ?? bowser.halves[0],
        screenLeftX,
        bowser.bridgeFalling,
        player,
        spriteOffsets?.[front]
      );
      const falling = bowser.bridgeFalling && this.slots[front] === body;
      const duplicate = this.sharedDuplicate;
      const rear = duplicate?.slot ?? bowser.rearSlot;
      this.fallbackFrenzyIds[rear] = void 0;
      const position = bowser.rearPosition(duplicate?.pageX, duplicate?.pageY, body);
      const reservation = this.slots[rear];
      const releasedSpring = rear === ORDINARY_ENEMY_SLOTS && reservation === void 0 ? this.releasedSlotFiveSpring : void 0;
      if (rear === ORDINARY_ENEMY_SLOTS) {
        this.releasedSlotFiveSpring = void 0;
        this.retiredSlotFiveFirework = void 0;
      }
      const liveFirework = reservation === FireworkSlot;
      const flagPopup = rear === ORDINARY_ENEMY_SLOTS && reservation === CastleFlagSlot ? this.slotFiveCastleFlagScore.scorePopup : void 0;
      const ordinaryCastleActor = rear < ORDINARY_ENEMY_SLOTS && (reservation === CastleFlagSlot || liveFirework);
      const specialTakeover = rear === ORDINARY_ENEMY_SLOTS && (releasedSpring !== void 0 || liveFirework || reservation instanceof NormalEnemy || reservation instanceof Jumpspring || reservation instanceof Vine || reservation === CastleFlagSlot || reservation instanceof BulletBillEnemy || reservation instanceof BowserFlameEnemy || reservation instanceof FlyingCheepCheepEnemy || reservation instanceof NoRunEnemy || this.specialSlotOccupied?.() === true);
      const specialFlag = releasedSpring ? 0 : this.specialSlotFlagOverride;
      const poleMotion = specialTakeover ? this.externalSpecialSlotPosition?.()?.motion : void 0;
      const keepSpringMotion = releasedSpring !== void 0 || reservation instanceof Jumpspring;
      const plainSpecialTakeover = specialTakeover && specialFlag !== 0 && (specialFlag === void 0 || (specialFlag & 128) === 0);
      const fireworkMotion = liveFirework && (ordinaryCastleActor || plainSpecialTakeover) ? this.castleActors?.replaceFireworkWithRear(rear) : void 0;
      let powerUp;
      let actorMotion;
      if (specialTakeover) {
        if (specialFlag === 0) this.retiredDuplicatePageX = position.x & ~255;
        const koopa = liveFirework ? void 0 : this.displaceSpecialSlotActor().koopa;
        const movingActor = reservation instanceof BowserFlameEnemy || reservation instanceof FlyingCheepCheepEnemy || reservation instanceof BulletBillEnemy && !reservation.fromCannon ? reservation : void 0;
        const motion = movingActor ?? (reservation instanceof NoRunEnemy && reservation.id === BBill_CCheep_Frenzy ? this.retiredEnemyMotion[rear] : void 0);
        if (motion) actorMotion = {
          xSpeed: motion.xSpeed,
          ySpeed: motion.ySpeed,
          yMoveForce: motion.yMoveForce,
          xPositionFraction: motion.xPositionFraction,
          yPositionFraction: motion.yPositionFraction,
          movingDirection: motion instanceof FlyingCheepCheepEnemy ? motion.retainedDirection : motion.movingDirection
        };
        const retainedMotion = koopa ? retainedKoopaMotion(koopa) : actorMotion;
        powerUp = this.onSpecialSlotClaim?.(specialFlag === 0 || poleMotion !== void 0 || keepSpringMotion || reservation instanceof Vine || reservation === CastleFlagSlot || retainedMotion !== void 0, retainedMotion);
        this.specialSlotFlagOverride = specialFlag === 0 ? void 0 : specialFlag;
      }
      const originalRear = bowser.halves[1];
      let contact = originalRear;
      let formerTail;
      if (reservation instanceof FirebarEnemy && reservation.duplicateSlot === rear) {
        if (!reservation.bowserRear && reservation.tail instanceof NormalEnemy) formerTail = reservation.tail;
        const redirected = reservation.bowserRear ??= { bowser, defeated: false, x: position.x, screenX: 0, y: 0, playerContact: false };
        if (reservation.tail?.scorePopup) {
          redirected.scorePopup = reservation.tail.scorePopup;
          redirected.scorePopup.setAwardHandler();
          reservation.tail.scorePopup = void 0;
        }
        redirected.bowser = bowser;
        redirected.defeated = body.defeated;
        redirected.x = position.x;
        redirected.disguise = void 0;
        contact = redirected;
      } else if (ordinaryCastleActor || plainSpecialTakeover || reservation instanceof OccupiedBowserRear || reservation instanceof NoRunEnemy || rear < ORDINARY_ENEMY_SLOTS && typeof reservation === "object" && !(reservation instanceof BowserEnemy || reservation instanceof FirebarEnemy || reservation instanceof Vine)) {
        const { x } = position;
        let copied;
        if (reservation instanceof OccupiedBowserRear) copied = reservation;
        else {
          if (reservation instanceof HammerBroEnemy) this.hammerBroJumpTimers[rear] = reservation.jumpTimer;
          const inheritCastleMotion = ordinaryCastleActor || liveFirework;
          const inherited = inheritCastleMotion ? this.retiredEnemyMotion[rear] : typeof reservation === "object" ? reservation : void 0;
          copied = new OccupiedBowserRear(bowser, x, flagPopup ?? (inherited && "scorePopup" in inherited ? inherited.scorePopup : void 0));
          if (inheritCastleMotion) this.inheritReleasedDuplicateScore(rear, copied);
          copied.scorePopup?.setAwardHandler();
          if (inherited && "frameTimer" in inherited) copied.frameTimer = inherited.frameTimer;
          if (inherited && "xSpeed" in inherited) copied.xSpeed = inherited.xSpeed;
          if (inherited && "xPositionFraction" in inherited) copied.xPositionFraction = inherited.xPositionFraction;
          if (inherited && "ySpeed" in inherited) copied.ySpeed = inherited.ySpeed;
          if (inherited && "yPositionFraction" in inherited) copied.yPositionFraction = inherited.yPositionFraction;
          if (inherited && "yMoveForce" in inherited) copied.yMoveForce = inherited.yMoveForce;
          if (fireworkMotion) Object.assign(copied, fireworkMotion);
        }
        Object.assign(copied, powerUp?.motion ?? actorMotion);
        if (powerUp) {
          copied.frameTimer = powerUp.frameTimer;
          if (powerUp.popup) {
            powerUp.popup.setAwardHandler();
            copied.scorePopup = powerUp.popup;
          }
        }
        copied.x = x;
        copied.bowser = bowser;
        copied.defeated = body.defeated;
        copied.disguise = void 0;
        copied.movingDirection = body.movingDirection;
        this.slots[rear] = copied;
        contact = copied;
      } else if (specialTakeover && specialFlag !== 0) {
        this.slots[rear] = bowser;
        this.retiredDuplicatePageX = position.x & ~255;
      } else if (reservation === void 0) {
        const unreserved = this.unreservedBowserRears.get(rear) ?? { screenX: 0, y: 0, playerContact: false };
        const stopped = this.inactiveFrenzySlots.get(rear);
        if (stopped) {
          unreserved.scorePopup ??= stopped.scorePopup;
          unreserved.scorePopup?.setAwardHandler();
          this.retiredDuplicatePageX = position.x & ~255;
          this.inactiveFrenzySlots.delete(rear);
        }
        if (rear === ORDINARY_ENEMY_SLOTS && !unreserved.scorePopup) {
          unreserved.scorePopup = this.takeSlotFivePickupScore?.();
          unreserved.scorePopup?.setAwardHandler();
        }
        unreserved.bowser = bowser;
        unreserved.defeated = body.defeated;
        unreserved.disguise = void 0;
        this.unreservedBowserRears.set(rear, unreserved);
        contact = unreserved;
      }
      if (contact === originalRear) {
        originalRear.bowser = bowser;
        originalRear.copiedSlot = rear;
        originalRear.defeated = body.defeated;
        originalRear.disguise = void 0;
        originalRear.worldX = position.x;
        delete originalRear.retainedNoRunId;
      }
      if (!(contact instanceof OccupiedBowserRear)) {
        const residue = formerTail ?? this.retiredEnemyMotion[rear];
        const sharedMotion = keepSpringMotion ? powerUp?.motion : poleMotion;
        this.retiredEnemyMotion[rear] = {
          ...position,
          xSpeed: sharedMotion?.xSpeed ?? releasedSpring?.xSpeed ?? residue?.xSpeed ?? 0,
          ySpeed: sharedMotion?.ySpeed ?? residue?.ySpeed ?? 0,
          yMoveForce: sharedMotion?.yMoveForce ?? residue?.yMoveForce ?? 0,
          xPositionFraction: sharedMotion?.xPositionFraction ?? residue?.xPositionFraction ?? 0,
          yPositionFraction: sharedMotion?.yPositionFraction ?? residue?.yPositionFraction ?? 0,
          movingDirection: body.movingDirection,
          boundBoxControl: body.defeated || falling ? residue?.boundBoxControl ?? 0 : 10
        };
        if (duplicate) this.retiredDuplicatePageY = duplicate.pageY;
        this.streamPositions[rear] = void 0;
      }
      this.processBowserHalf(bowser, body, 1, rear, position, contact, screenLeftX, falling, player, spriteOffsets?.[rear]);
    }
    processBowserHalf(bowser, body, half, slot, position, contact, screenLeftX, falling, player, oamOffset) {
      const { x, y } = position;
      this.enemyGraphicsScratch = 22 + half;
      contact.screenX = this.projectEnemyX(x, screenLeftX);
      contact.y = y;
      const sprite = bowser.sprite(half, contact.screenX, y, body);
      if (oamOffset !== void 0) {
        this.writeLinkedBank(oamOffset, sprite);
      }
      if (sprite) {
        this.normalSpriteBankY.set(sprite, sprite.y);
        if (oamOffset !== void 0) this.spriteBaseOffsets.set(sprite, oamOffset);
        this.output.push(sprite);
      }
      const erased = y >> 8 === 1;
      if (!erased && (body.defeated || falling)) return;
      this.saveFireballBox(slot, position, screenLeftX, 10);
      contact.collisionBox = void 0;
      if (erased) {
        contact.scorePopup = void 0;
        this.eraseSlot(slot);
        if (half === 0) body.defeated = false;
        const residue = this.retiredEnemyMotion[slot];
        if (residue) residue.boundBoxControl = 10;
        return;
      }
      if (!savedEnemyBoxInView(contact.screenX, y)) return;
      const box = contact.collisionBox = clipEnemyBox(retainedEnemyBox(x, y, 10), screenLeftX);
      if (!player || player.isFrozen || !playerInVerticalContactRange(player.y)) return;
      if (!boxesOverlap(box, player.collisionBoxForLateContact(screenLeftX), true)) {
        contact.playerContact = false;
      } else if (player.isStarInvincible) {
        const defeatedY = y & ~255 | y - 2 & 255;
        const struckBody = half === 0 ? body : contact instanceof OccupiedBowserRear ? contact : void 0;
        if (struckBody) struckBody.defeated = true;
        if (half === 1) {
          contact.defeated = true;
          contact.y = defeatedY;
        }
        const motion = struckBody ?? this.retiredEnemyMotion[slot];
        if (motion) {
          motion.y = defeatedY;
          motion.ySpeed = this.areaType === AreaType.Water ? -1 : -3;
          motion.movingDirection = x >= player.x ? Right_Dir : Left_Dir;
          motion.xSpeed = motion.movingDirection === Right_Dir ? 16 : -16;
        }
        contact.scorePopup = new FloatingScore(contact.screenX, defeatedY, 2);
        this.queueSquareOneCue?.(Sfx_EnemySmack);
      } else if (!contact.playerContact) {
        contact.playerContact = true;
        player.takeEnemyHit();
      }
    }
    checkParatroopaContact(enemy, box, screenX, player) {
      if (!player.overlapsBox(box)) {
        enemy.playerContact = false;
        return;
      }
      if (player.isStarInvincible) return this.defeatParatroopa(enemy, screenX, player.x);
      if (enemy.playerContact) return;
      enemy.playerContact = true;
      if (this.areaType === AreaType.Water || player.ySpeed <= 0 && player.y + 12 >= enemy.y && this.stompTimer === 0) {
        if (this.areaType !== AreaType.Water && enemy instanceof BouncingParatroopaEnemy && player.canTakeEnemyHit && player.x < enemy.x === (enemy.movingDirection === Right_Dir)) enemy.turnAround();
        player.takeEnemyHit();
        return;
      }
      const koopa = enemy.demote(screenX, this.normalWalkingSpeed);
      koopa.xSpeed = enemy.x >= player.x ? 8 : -8;
      this.queuePoints(koopa, 3);
      player.bounceFromStomp();
      return koopa;
    }
    stunParatroopa(enemy, screenX, playerX) {
      const koopa = enemy.demote(screenX, this.normalWalkingSpeed);
      koopa.yMoveForce = enemy.yMoveForce;
      koopa.defeat(playerX);
      if (this.areaType === AreaType.Water) koopa.ySpeed = -1;
      return koopa;
    }
    defeatParatroopa(enemy, screenX, playerX) {
      const koopa = this.stunParatroopa(enemy, screenX, playerX);
      this.queuePoints(koopa, 2);
      this.queueSquareOneCue?.(Sfx_EnemySmack);
      return koopa;
    }
    checkHazardContact(hazard, player, overlaps) {
      if (!overlaps) {
        hazard.playerContact = false;
      } else if (player.isStarInvincible) {
        if (hazard instanceof PipePlant) {
          this.defeatPlant(hazard, player.x);
        } else {
          if (hazard instanceof PodobooEnemy) {
            hazard.defeat(player.x, this.areaType === AreaType.Water ? -1 : -3);
          } else {
            hazard.stun(player.x, this.areaType === AreaType.Water ? -1 : -3);
          }
          this.queuePoints(hazard, 2);
          this.queueSquareOneCue?.(Sfx_EnemySmack);
        }
      } else if (!hazard.playerContact) {
        hazard.playerContact = true;
        player.takeEnemyHit();
      }
    }
    defeatPlant(plant, playerX) {
      plant.defeated = true;
      plant.y = plant.y + 23 & 255;
      const toRight = plant.x >= playerX;
      plant.ySpeed = toRight ? 16 : -16;
      plant.defeatedYSpeed = this.areaType === AreaType.Water ? -1 : -3;
      plant.movingDirection = toRight ? Right_Dir : Left_Dir;
      this.queuePoints(plant, 2);
      this.queueSquareOneCue?.(Sfx_EnemySmack);
    }
    defeatHammerBro(enemy, playerX, speed) {
      enemy.defeat(playerX, speed);
      this.queuePoints(enemy, 6);
      this.queueSquareOneCue?.(Sfx_EnemySmack);
    }
    defeatBloober(enemy, playerX, stomped) {
      if (stomped) this.queuePoints(enemy, 6);
      enemy.defeated = true;
      enemy.y = enemy.y - 2 & 255;
      enemy.ySpeed = stomped ? 0 : -1;
      if (stomped) {
        enemy.swimSpeed = enemy.yMoveForce = 0;
      } else {
        enemy.movingDirection = enemy.x >= playerX ? Right_Dir : Left_Dir;
        enemy.swimSpeed = enemy.movingDirection === Right_Dir ? 16 : -16;
        this.queuePoints(enemy, 2);
        this.queueSquareOneCue?.(Sfx_EnemySmack);
      }
    }
    defeatFish(enemy, stomped, playerX) {
      if (stomped) {
        this.queuePoints(enemy, 2);
        if (enemy instanceof FlyingCheepCheepEnemy && enemy.retainedDirection === void 0) {
          enemy.retainedDirection = enemy.xSpeed < 0 ? Left_Dir : Right_Dir;
        }
        enemy.xSpeed = 0;
        enemy.defeat(0);
      } else {
        const movingRight = enemy.x >= playerX;
        if (enemy instanceof FlyingCheepCheepEnemy) enemy.retainedDirection = movingRight ? Right_Dir : Left_Dir;
        enemy.xSpeed = movingRight ? 16 : -16;
        enemy.defeat(this.areaType === AreaType.Water ? -1 : -3);
        this.queuePoints(enemy, 2);
        this.queueSquareOneCue?.(Sfx_EnemySmack);
      }
    }
    checkEnemyContacts(slot, enemy, box, playerX, phase) {
      if (this.glitches.alternatingFrameCollisions && (phase & 1) === 0 || this.areaType === AreaType.Water) return;
      const mask = 128 >> slot;
      for (let otherSlot = slot - 1; otherSlot >= 0; otherSlot--) {
        const other = this.slots[otherSlot];
        if (!canCollideInEnemyPair(enemy)) break;
        if (!isEnemyPairTarget(other) || other.collisionBox === void 0 || !canCollideInEnemyPair(other)) continue;
        const otherBox = other.collisionBox;
        if (!boxesOverlap(box, otherBox)) {
          other.enemyContacts &= ~mask;
          continue;
        }
        const sliding = enemy instanceof NormalEnemy && enemy.state === "sliding";
        const otherSliding = other instanceof NormalEnemy && other.state === "sliding";
        if (!sliding && !otherSliding) {
          if ((other.enemyContacts & mask) !== 0) continue;
          other.enemyContacts |= mask;
        }
        if (enemy instanceof HammerBroEnemy && enemy.throwingHammer || !sliding && other instanceof HammerBroEnemy && other.throwingHammer) continue;
        if (sliding) {
          if (otherSliding) {
            this.defeatShellTarget(slot, enemy, playerX ?? other.x, 2);
          }
          this.defeatShellTarget(otherSlot, other, playerX ?? enemy.x, 4 + enemy.shellChain++, enemy.screenX);
        } else if (otherSliding) {
          const koopa = this.defeatShellTarget(slot, enemy, playerX ?? other.x, 4 + other.shellChain++);
          if (koopa) return koopa;
        } else {
          if (other instanceof NormalEnemy || other instanceof SpinyEnemy || other instanceof BouncingParatroopaEnemy) other.turnAround();
          if (enemy instanceof NormalEnemy || enemy instanceof SpinyEnemy || enemy instanceof BouncingParatroopaEnemy) enemy.turnAround();
        }
      }
    }
    defeatShellTarget(slot, enemy, playerX, scoreIndex, popupX) {
      if (enemy instanceof ParatroopaEnemy) {
        const koopa = this.stunParatroopa(enemy, enemy.x - this.lastScreenLeftX, playerX);
        this.slots[slot] = koopa;
        this.queuePoints(koopa, scoreIndex, void 0, popupX);
        this.queueSquareOneCue?.(Sfx_EnemySmack);
        return koopa;
      }
      if (enemy instanceof FlyingCheepCheepEnemy) {
        enemy.xSpeed = enemy.x >= playerX ? 16 : -16;
        enemy.defeat(-3);
      } else if (enemy instanceof HammerBroEnemy) {
        enemy.defeat(playerX, -3);
      } else if (enemy instanceof PodobooEnemy) {
        enemy.defeat(playerX, -3);
      } else if (enemy instanceof BulletBillEnemy) {
        enemy.stun(playerX);
      } else if (enemy instanceof SpinyEnemy) {
        enemy.defeat(playerX, false);
      } else {
        enemy.defeat(playerX);
      }
      this.queuePoints(enemy, scoreIndex, void 0, popupX);
      this.queueSquareOneCue?.(Sfx_EnemySmack);
    }
    clearFrenzyTimer() {
      this.frenzyTimer = 0;
    }
    clearOrdinaryEnemies() {
      this.clearFrenzyBuffer();
      for (let slot = ORDINARY_ENEMY_SLOTS - 1; slot >= 0; slot--) this.eraseSlot(slot);
    }
    eraseSlot(slot, replacing = false) {
      this.fallbackFrenzyIds[slot] = void 0;
      const owner = this.slots[slot];
      if (owner === FireworkSlot) {
        const burst = this.castleActors?.fireworkState(slot);
        if (burst) this.rememberFireworkMotion(slot, burst);
      }
      if (owner instanceof HammerBroEnemy) this.hammerBroJumpTimers[slot] = owner.jumpTimer;
      if (owner !== void 0) this.streamPositions[slot] = void 0;
      const linkedBowserRear = owner instanceof BowserEnemy && slot !== owner.frontSlot && owner.halves[1].worldX !== void 0 && !owner.halves[1].retainedNoRunId;
      const enemy = owner instanceof FirebarEnemy && owner.duplicateSlot === slot ? owner.bowserRear ? void 0 : owner.tail : linkedBowserRear ? void 0 : owner;
      const koopa = slot === ORDINARY_ENEMY_SLOTS && !replacing && owner instanceof NormalEnemy ? owner.retainedSlotKoopa : void 0;
      if (enemy instanceof NoRunEnemy) {
        this.retiredEnemyMotion[slot] = {
          xSpeed: 0,
          xPositionFraction: 0,
          ySpeed: 0,
          yMoveForce: 0,
          yPositionFraction: 0,
          movingDirection: 0,
          boundBoxControl: 0,
          ...this.retiredEnemyMotion[slot],
          x: enemy.x,
          y: enemy.y
        };
      } else if (typeof enemy === "object" && "x" in enemy && "y" in enemy) {
        const previous = this.retiredEnemyMotion[slot];
        const xSpeed = enemy instanceof FirebarEnemy ? signedByte(enemy.spinState & 255) : enemy instanceof PipePlant ? enemy.ySpeed : enemy instanceof HorizontalPlatform || enemy instanceof FlyingParatroopaEnemy ? enemy.secondaryCounter : "xSpeed" in enemy ? enemy.xSpeed : previous?.xSpeed ?? 0;
        const ySpeed = enemy instanceof FirebarEnemy ? enemy.spinState >> 8 & 31 : enemy instanceof PipePlant ? enemy.defeated ? enemy.defeatedYSpeed : Number(enemy.moving) : enemy instanceof HorizontalPlatform || enemy instanceof FlyingParatroopaEnemy ? enemy.primaryCounter : enemy instanceof RightwardPlatform ? 0 : "ySpeed" in enemy ? enemy.ySpeed : previous?.ySpeed ?? 0;
        const boundBoxControl = "boundBoxControl" in enemy ? enemy.boundBoxControl : enemy instanceof RetainerEnemy || enemy instanceof Vine ? 0 : enemy instanceof BowserEnemy || enemy instanceof OccupiedBowserRear ? 10 : enemy instanceof HammerBroEnemy ? 11 : 9;
        this.retiredEnemyMotion[slot] = {
          x: enemy.x,
          y: enemy.y,
          xSpeed,
          boundBoxControl,
          xPositionFraction: "xPositionFraction" in enemy ? enemy.xPositionFraction : previous?.xPositionFraction ?? 0,
          yPositionFraction: enemy instanceof PipePlant ? enemy.upY & 255 : "yPositionFraction" in enemy ? enemy.yPositionFraction : previous?.yPositionFraction ?? 0,
          ySpeed,
          yMoveForce: enemy instanceof PipePlant ? enemy.downY & 255 : enemy instanceof HorizontalPlatform || enemy instanceof RightwardPlatform ? 0 : "yMoveForce" in enemy ? enemy.yMoveForce : previous?.yMoveForce ?? 0,
          movingDirection: enemy instanceof FlyingCheepCheepEnemy && enemy.retainedDirection !== void 0 ? enemy.retainedDirection : koopa?.movingDirection ?? ("movingDirection" in enemy && enemy.movingDirection !== void 0 ? enemy.movingDirection : xSpeed < 0 ? Left_Dir : Right_Dir)
        };
      }
      const duplicate = this.sharedDuplicate;
      if (duplicate?.slot === slot) {
        this.retiredDuplicatePageX = duplicate.pageX & ~255;
        this.retiredDuplicatePageY = duplicate.pageY;
      }
      this.slots[slot] = void 0;
      if (owner === CastleFlagSlot) this.castleFlags[slot] = void 0;
      if (slot === ORDINARY_ENEMY_SLOTS) {
        if (owner === CastleFlagSlot) this.slotFiveCastleFlagScore.scorePopup = void 0;
        this.specialSlotFlagOverride = void 0;
        this.retiredSlotFiveFirework = void 0;
        this.releasedSlotFiveSpring = void 0;
        if (!replacing) {
          const motion = owner instanceof OccupiedBowserRear || linkedBowserRear ? this.retiredEnemyMotion[slot] : koopa;
          this.onSpecialSlotErased?.(motion);
        }
      }
      this.unreservedBowserRears.delete(slot);
      this.unreservedFirebarTails.delete(slot);
      this.inactiveFrenzySlots.delete(slot);
      const mask = 128 >> slot;
      for (let otherSlot = 0; otherSlot < slot; otherSlot++) {
        const other = this.slots[otherSlot];
        if (isEnemyPairTarget(other)) other.enemyContacts &= ~mask;
      }
    }
    checkPlayerContact(enemy, box, player, slotFive) {
      if (!player.overlapsBox(box)) {
        enemy.playerContact = false;
        return;
      }
      const popupX = slotFive ? this.enemyRelativeX : enemy.screenX;
      if (player.isStarInvincible) {
        this.defeatAndAward(enemy, player.x, popupX, (slotFive || enemy.id === DummyEnemy) && this.areaType === AreaType.Water);
        return;
      }
      if (enemy.playerContact) return;
      enemy.playerContact = true;
      if (this.areaType === AreaType.Water) {
        player.takeEnemyHit();
      } else if (enemy.restingShell || enemy.state === "knocked") {
        if (enemy.id === Goomba) return;
        enemy.kick(player.x);
        const scoreIndex = enemy.intervalTimer < 3 ? KICK_POINTS[enemy.intervalTimer] : 3 + player.stompChain;
        this.queuePoints(enemy, scoreIndex, enemy.y, popupX);
        this.queueSquareOneCue?.(Sfx_EnemySmack);
      } else if (enemy.id === DummyEnemy && this.qualifiesForStomp(player, enemy.y)) {
        enemy.demoteDummy(player.x);
        this.queuePoints(enemy, 3);
        player.bounceFromStomp();
      } else if (player.ySpeed > 0 || this.stompTimer !== 0) {
        enemy.stomp(this.primaryHardMode ? 11 : 16);
        player.bounceFromStomp();
        this.queuePoints(enemy, ++player.stompChain + this.stompTimer);
        this.stompTimer++;
      } else if (player.canTakeEnemyHit) {
        if (player.x < enemy.x === enemy.xSpeed > 0) enemy.turnAround();
        player.takeEnemyHit();
      }
    }
    checkSpinyContact(enemy, box, player) {
      if (!player.overlapsBox(box)) {
        enemy.playerContact = false;
      } else if (player.isStarInvincible) {
        this.defeatAndAward(enemy, player.x);
      } else if (!enemy.playerContact) {
        enemy.playerContact = true;
        if (!this.qualifiesForStomp(player, enemy.y) && player.canTakeEnemyHit && player.x < enemy.x === (enemy.movingDirection === Right_Dir)) enemy.turnAround();
        player.takeEnemyHit();
      }
    }
    qualifiesForStomp(player, enemyY) {
      return player.ySpeed > 0 || (player.y + 12 & 255) < (enemyY & 255) || this.stompTimer !== 0;
    }
    defeatLakitu(enemy, playerX) {
      enemy.defeat(playerX, this.areaType === AreaType.Water, false);
      this.queuePoints(enemy, 2);
      this.queueSquareOneCue?.(Sfx_EnemySmack);
    }
    defeatAndAward(enemy, playerX, popupX = enemy.screenX, underwater = false) {
      if (enemy instanceof SpinyEnemy) enemy.defeat(playerX, this.areaType === AreaType.Water);
      else enemy.defeat(playerX, underwater ? -1 : -3);
      this.queuePoints(enemy, enemy instanceof NormalEnemy && enemy.id === Goomba ? 1 : 2, enemy.y, popupX);
      this.queueSquareOneCue?.(Sfx_EnemySmack);
    }
    queuePoints(enemy, index, popupY = enemy.y, popupX = enemy.screenX) {
      enemy.scorePopup = new FloatingScore(popupX, popupY, Math.min(index, EXTRA_LIFE_CODE), this.creditPoints);
    }
    composeScorePopup(enemy, oamOffset, linked = false) {
      if (!enemy.scorePopup) return;
      const sprite = enemy.scorePopup.step();
      if (sprite) {
        if (oamOffset !== void 0) {
          this.popupOffsets.set(sprite, { oamOffset, linked });
          if (linked) {
            this.stagedLinkedTileOwners.set(oamOffset, sprite);
            this.stagedLinkedTileOwners.set(oamOffset + 4, sprite);
          }
        }
        this.popupOutput.push(sprite);
      } else enemy.scorePopup = void 0;
    }
    composeBowserScore(half, disguise, ownOffset, alternateOffset, linked = false) {
      const scoreCode = half.scorePopup?.awardCodeThisTick;
      if (scoreCode !== void 0) this.creditPoints(scoreCode);
      const ownPair = disguise === Goomba || disguise === GreenKoopa || disguise === BuzzyBeetle || disguise === Spiny || disguise === Bloober;
      this.composeScorePopup(half, ownPair ? ownOffset : alternateOffset, linked && ownPair);
    }
    composeBillScore(slot, bill, ownOffset, alternateOffset) {
      const linked = bill.defeated && ownOffset !== void 0 && this.sharedDuplicate?.slot === slot;
      this.composeScorePopup(bill, bill.defeated ? ownOffset : alternateOffset, linked);
    }
    composeFirebarTailScore(tail, ownOffset, alternateOffset) {
      const ownPair = tail instanceof NormalEnemy && tail.state === "defeated";
      this.composeScorePopup(tail, ownPair ? ownOffset : alternateOffset, ownPair);
    }
    inheritReleasedDuplicateScore(slot, enemy) {
      const tail = this.unreservedFirebarTails.get(slot);
      const rear = this.unreservedBowserRears.get(slot);
      const stopped = this.inactiveFrenzySlots.get(slot);
      const inherited = tail?.scorePopup ?? rear?.scorePopup ?? stopped?.scorePopup;
      if (tail) this.unreservedFirebarTails.delete(slot);
      if (rear) this.unreservedBowserRears.delete(slot);
      if (stopped) this.inactiveFrenzySlots.delete(slot);
      if (!inherited || enemy.scorePopup) return false;
      inherited.setAwardHandler(this.creditPoints);
      enemy.scorePopup = inherited;
      return true;
    }
    composeNormalEnemyScore(slot, enemy, ownOffset, alternateOffset) {
      const ownPair = enemy.state !== "walking" && enemy.id !== DummyEnemy;
      this.composeScorePopup(enemy, ownPair ? ownOffset : alternateOffset, ownPair && this.sharedDuplicate?.slot === slot);
    }
  };

  // src/powerUps.ts
  var PowerUp = class {
    // A separate enemy actor in slot five takes precedence over the local ID.
    constructor(x, y, kind, localId) {
      this.x = x;
      this.y = y;
      this.kind = kind;
      this.localId = localId;
      this.xSpeed = 0;
      this.movingDirection = 0;
      this.ySpeed = 0;
      this.xPositionFraction = 0;
      this.yPositionFraction = 0;
      this.yMoveForce = 0;
      this.intervalTimer = 0;
      this.state = 1;
      this.behindBackground = true;
      this.falling = false;
    }
    step(frame, blocks, frozen, playerX, underwater, aliasedKoopa, firework) {
      if (this.state < 128) {
        if ((frame & 3) === 0) {
          this.y = this.y & ~255 | this.y - 1 & 255;
          if (this.state++ >= 17) {
            this.state = 128;
            this.xSpeed = 16;
            if (firework) firework.frame = this.xSpeed;
            this.movingDirection = Right_Dir;
            this.behindBackground = false;
          }
        }
        return;
      }
      if (frozen || this.kind === "flower") return;
      if (firework) Object.assign(this, fireworkSpeeds(firework));
      if (this.kind === "star") {
        this.moveStar(blocks, firework !== void 0);
        if (firework) {
          firework.frame = this.xSpeed & 255;
          firework.timer = this.ySpeed & 255;
        }
        return;
      }
      const usesEnemyState = aliasedKoopa || firework !== void 0;
      const falling = usesEnemyState ? (this.state & 64) !== 0 : this.falling;
      if (falling) {
        imposeGravity(this, 61, 3);
        if (firework) firework.timer = this.ySpeed & 255;
      }
      const slowdown = usesEnemyState && falling ? this.xSpeed < 0 ? 24 : -24 : 0;
      moveObjectHorizontally(this, this.xSpeed + slowdown);
      if (firework) return;
      if (aliasedKoopa && (this.state & 32) !== 0) return;
      if ((this.y + 62 & 255) < 68) return;
      const probeX = this.x + 8;
      const probeY = this.y + 24;
      const under = blocks.readProbeByteAtPixel(probeX, probeY);
      if (under === STRUCK_BLOCK_METATILE) {
        const preStunY = this.y;
        blocks.clearProbeByteAtPixel(probeX, probeY);
        this.state = this.state & 240 | 2;
        this.y = aliasedKoopa ? this.y & ~255 | this.y - 2 & 255 : this.y - 2;
        this.ySpeed = underwater ? -1 : -3;
        this.moveAwayFrom(playerX ?? this.x, 16);
        return aliasedKoopa ? preStunY : void 0;
      }
      const penetration = (this.y & 15) - 8 & 255;
      if (!blocksEnemy(under) || penetration >= 5) {
        if (aliasedKoopa) this.state |= 64;
        else this.falling = true;
      } else if (falling) {
        this.y = this.y & 240 | 8;
        this.ySpeed = this.yMoveForce = 0;
        if (aliasedKoopa) this.state &= ~64;
        else this.falling = false;
        return;
      }
      this.reverseAtWall(blocks, aliasedKoopa);
    }
    moveStar(blocks, useDirectionByte) {
      imposeGravity(this, 28, 3);
      moveObjectHorizontally(this);
      if ((this.y + 62 & 255) >= 68 && (this.ySpeed + 2 & 255) >= 3 && blocksEnemy(blocks.readProbeByteAtPixel(this.x + 8, this.y + 24))) {
        this.y = this.y & 240 | 8;
        this.ySpeed = -3;
        this.yMoveForce = 0;
      }
      this.reverseAtWall(blocks, useDirectionByte);
    }
    reverseAtWall(blocks, useDirectionByte = false) {
      if ((this.y & 255) < 32) return;
      if (useDirectionByte && this.movingDirection !== Left_Dir && this.movingDirection !== Right_Dir) return;
      const left = useDirectionByte ? this.movingDirection === Left_Dir : this.xSpeed < 0;
      const sideX = this.x + (left ? 0 : 16);
      if (blocksEnemy(blocks.readProbeByteAtPixel(sideX, this.y + 20))) this.turnAround();
    }
    moveAwayFrom(playerX, speed) {
      this.movingDirection = playerX <= this.x ? Right_Dir : Left_Dir;
      this.xSpeed = this.movingDirection === Right_Dir ? speed : -speed;
    }
    turnAround() {
      this.xSpeed = -this.xSpeed;
      this.movingDirection ^= Left_Dir | Right_Dir;
    }
  };
  function copyMotion({ xSpeed, movingDirection, ySpeed, xPositionFraction, yPositionFraction, yMoveForce }) {
    return { xSpeed, movingDirection, ySpeed, xPositionFraction, yPositionFraction, yMoveForce };
  }
  var PowerUpSlot = class {
    constructor(blocks, underwater = false, claimSlot) {
      this.blocks = blocks;
      this.underwater = underwater;
      this.claimSlot = claimSlot;
      this.lastKind = "mushroom";
      this.retainedIntervalTimer = 0;
      this.frameTimer = 0;
      this.aliasPlayerContact = false;
      this.streamItemPending = false;
      this.popupUsesOwnPair = false;
    }
    get occupied() {
      return this.item !== void 0;
    }
    get worldX() {
      return this.item?.x;
    }
    get worldY() {
      return this.item?.y;
    }
    get state() {
      return this.item?.state;
    }
    get isFlower() {
      return this.item?.kind === "flower";
    }
    get motionSpeeds() {
      const item = this.item;
      return item && { xSpeed: item.xSpeed, ySpeed: item.ySpeed };
    }
    get displacedMotion() {
      return this.item === void 0 ? this.retainedMotion : void 0;
    }
    get yPositionFraction() {
      return this.item?.yPositionFraction ?? this.retainedMotion?.yPositionFraction ?? 0;
    }
    set yPositionFraction(fraction) {
      if (this.item) this.item.yPositionFraction = fraction;
      else (this.retainedMotion ??= {}).yPositionFraction = fraction;
    }
    get intervalTimer() {
      return this.item?.intervalTimer ?? this.retainedIntervalTimer;
    }
    set intervalTimer(ticks) {
      if (this.item) this.item.intervalTimer = ticks;
      else this.retainedIntervalTimer = ticks;
    }
    get enemyFrameTimer() {
      return this.frameTimer;
    }
    tickFrameTimer() {
      if (this.frameTimer > 0) this.frameTimer--;
    }
    spawn(blockX, blockY, kind = "mushroom") {
      this.initializeItem(blockX, blockY - 8 & 255, kind);
    }
    spawnFromStream(x, y, big) {
      this.initializeItem(x, y, this.streamKind(big));
      this.streamItemPending = true;
    }
    initializeItem(x, y, kind) {
      const koopa = this.claimSlot?.();
      const retained = koopa ?? this.item;
      const item = new PowerUp(x, y, kind, PowerUpObject);
      Object.assign(item, retained ? copyMotion(retained) : this.retainedMotion);
      item.intervalTimer = retained?.intervalTimer ?? this.retainedIntervalTimer;
      if (koopa) this.adoptSlotScore(koopa.scorePopup, true);
      this.item = item;
      this.retainedMotion = void 0;
      this.retainedIntervalTimer = 0;
      this.lastKind = kind;
      this.aliasPlayerContact = false;
      this.streamItemPending = false;
    }
    rearmFromOrdinarySlot(big, position, koopa) {
      this.restoreSlotItem(this.streamKind(big), position, koopa);
    }
    syncAliasedPosition({ x, y }) {
      if (this.item && this.item.localId !== PowerUpObject) {
        if (x !== void 0) this.item.x = x;
        this.item.y = y;
      }
    }
    resumeAliasedKoopa(koopa) {
      const item = this.restoreSlotItem(this.lastKind, koopa, koopa);
      item.state = koopa.state;
      item.behindBackground = false;
    }
    restoreSlotItem(kind, position, koopa) {
      const current = this.item;
      const { x, y } = position?.live ? position : current ?? koopa ?? position ?? this.lastPosition ?? { x: 0, y: -256 };
      const item = new PowerUp(x, y, kind, current?.localId ?? koopa?.id ?? GreenKoopa);
      const retained = current ?? koopa;
      Object.assign(item, retained ? copyMotion(retained) : this.retainedMotion);
      item.intervalTimer = current?.intervalTimer ?? koopa?.intervalTimer ?? this.retainedIntervalTimer;
      if (koopa) {
        this.aliasPlayerContact = koopa.playerContact;
        this.adoptSlotScore(koopa.scorePopup, true);
      }
      this.item = item;
      this.retainedMotion = void 0;
      this.retainedIntervalTimer = 0;
      this.lastKind = item.kind;
      this.streamItemPending = false;
      return item;
    }
    adoptSlotScore(popup, usesOwnPair) {
      this.popup = popup;
      this.popup?.setAwardHandler();
      this.popupUsesOwnPair = usesOwnPair;
    }
    takePendingScore() {
      const popup = this.popup;
      this.popup = void 0;
      return popup;
    }
    releaseKoopa() {
      const item = this.item;
      if (!item || item.localId === PowerUpObject) return;
      const retained = { ...item, id: item.localId, playerContact: this.aliasPlayerContact, scorePopup: this.popup };
      const frameTimer = this.frameTimer;
      this.displace();
      this.frameTimer = frameTimer;
      this.popup = void 0;
      return retained;
    }
    takeItemForBowserCopy() {
      const item = this.item;
      if (item?.localId !== PowerUpObject) return;
      const takeover = { motion: copyMotion(item), frameTimer: this.frameTimer, popup: this.popup };
      this.popup = void 0;
      this.scorePopup = void 0;
      return takeover;
    }
    streamKind(big) {
      return this.lastKind === "star" || this.lastKind === "extraLife" ? this.lastKind : big ? "flower" : "mushroom";
    }
    displace(preserveMotion = false) {
      if (this.item) this.lastPosition = { x: this.item.x, y: this.item.y };
      if (!preserveMotion) {
        this.retainedMotion = void 0;
        this.retainedIntervalTimer = 0;
        this.frameTimer = 0;
      } else if (this.item) {
        this.retainedMotion = copyMotion(this.item);
        this.retainedIntervalTimer = this.item.intervalTimer;
      }
      this.item = void 0;
      this.aliasPlayerContact = false;
      this.streamItemPending = false;
    }
    retainAfterEnemyErasure(motion) {
      this.intervalTimer = 0;
      this.frameTimer = 0;
      if (motion) {
        this.lastPosition = { x: motion.x, y: motion.y };
        this.retainedMotion = copyMotion(motion);
        this.popup = void 0;
      }
    }
    retainDisplacedMotion({ frameTimer, intervalTimer, ...motion }, popup) {
      this.displace(true);
      Object.assign(this.retainedMotion ??= {}, motion);
      if (frameTimer !== void 0) this.frameTimer = frameTimer;
      if (intervalTimer !== void 0) this.retainedIntervalTimer = intervalTimer;
      if (popup) this.adoptSlotScore(popup, false);
    }
    eraseItem() {
      this.displace(true);
      this.intervalTimer = 0;
      this.frameTimer = 0;
      this.popup = void 0;
    }
    step(frame, scrollX, frozen, playerX, oamOffset, throughAlias = false, aliasContact, previousEnemyRelativeX = 0, firework, deferTrim = false) {
      this.sprite = void 0;
      if (this.streamItemPending) {
        this.streamItemPending = false;
        return;
      }
      const item = this.item;
      if (item === void 0 || item.state === 0 || item.localId !== PowerUpObject && !throughAlias) return;
      const aliasedKoopa = item.localId !== PowerUpObject && aliasContact === "koopa";
      const struckBlockY = item.step(frame, this.blocks, frozen, playerX, this.underwater, aliasedKoopa, firework);
      if (item.state < 6) return;
      const relativeX = item.x - scrollX & 255;
      if (struckBlockY !== void 0) {
        this.popup = new FloatingScore(previousEnemyRelativeX, struckBlockY, 1);
        this.popupUsesOwnPair = true;
        item.localId = stunDemotionId(previousEnemyRelativeX) ?? item.localId;
      }
      this.sprite = { x: item.x, y: item.y + 8, behindBackground: item.behindBackground };
      if (oamOffset !== void 0) this.sprite.oamOffset = oamOffset;
      if (item.kind === "extraLife") this.sprite.extraLife = true;
      if (item.kind === "flower") this.sprite.flowerPalette = frame >> 1 & 3 | 1;
      if (item.kind === "star") this.sprite.starPalette = frame >> 1 & 3;
      if (!deferTrim) this.trimOffscreen(scrollX, aliasContact, firework);
      return relativeX;
    }
    trimOffscreen(scrollX, aliasContact, firework) {
      const item = this.item;
      if (item === void 0 || this.sprite === void 0) return;
      const aliasedKoopa = item.localId !== PowerUpObject && aliasContact === "koopa";
      const retainRight = aliasContact === "spring" || aliasContact === "castleFlag" || aliasContact === "flagpole";
      const outsideBounds = item.localId === PowerUpObject || aliasContact !== void 0 ? outsidePowerUpBounds(item.x, scrollX, aliasedKoopa, item.localId !== PowerUpObject && retainRight) : item.x < scrollX - 72 || item.x >= scrollX + 255 + 72;
      if (item.y >= 256 && item.y < 512 || outsideBounds) {
        if (firework) {
          firework.x = item.x;
          firework.y = item.y;
          Object.assign(item, fireworkSpeeds(firework));
        }
        this.eraseItem();
      }
    }
    collect(frame, scrollX, player) {
      const item = this.item;
      if (item?.localId !== PowerUpObject || this.sprite === void 0 || (frame & 1) !== 0 || player.isFrozen) return;
      const relativeX = item.x - scrollX;
      if (relativeX < -7 || relativeX > 255 || !player.overlapsBox({
        left: Math.max(scrollX, item.x + 2),
        top: item.y + 9,
        right: Math.min(scrollX + 255, item.x + 14),
        bottom: item.y + 21
      })) return;
      this.eraseItem();
      this.popup = new FloatingScore(relativeX & 255, item.y, item.kind === "extraLife" ? EXTRA_LIFE_CODE : 6);
      this.popupUsesOwnPair = false;
      if (item.kind === "extraLife") return "extraLife";
      if (item.kind === "star") {
        player.startStarInvincibility();
        return "star";
      }
      player.applyGrowthPowerUp();
      return "growth";
    }
    contactAliasedEnemy(frame, scrollX, player, contact, stompTimer, revivalTimer, playerScreenX) {
      const item = this.item;
      if (!item || item.localId === PowerUpObject || !this.sprite || (frame & 1) !== 0 || player.isFrozen || (item.state & 32) !== 0) return;
      const relativeX = item.x - scrollX;
      if (relativeX < -7 || relativeX > 255 || item.y < -15 || item.y >= 240) return;
      if (!player.overlapsBox({
        left: Math.max(scrollX, item.x + 2),
        top: item.y + 9,
        right: Math.min(scrollX + 255, item.x + 14),
        bottom: item.y + 21
      })) {
        this.aliasPlayerContact = false;
        return;
      }
      if (player.isStarInvincible) {
        item.state = item.state & 16 | 34;
        item.y = item.y & ~255 | item.y - 2 & 255;
        item.ySpeed = this.underwater ? -1 : -3;
        item.moveAwayFrom(player.x, 16);
        this.popup = new FloatingScore(relativeX, item.y, 2);
        this.popupUsesOwnPair = contact === "koopa";
        return "smack";
      }
      if (!this.aliasPlayerContact) {
        this.aliasPlayerContact = true;
        if (contact === "koopa" && !this.underwater) {
          if (item.state < 128 && (item.state & 7) >= 2) {
            item.state |= 128;
            item.moveAwayFrom(player.x, 48);
            const code = item.intervalTimer < 3 ? KICK_POINTS[item.intervalTimer] : 3 + player.stompChain;
            this.popup = new FloatingScore(relativeX, item.y, Math.min(code, EXTRA_LIFE_CODE));
            this.popupUsesOwnPair = true;
            return "smack";
          }
          if (player.ySpeed > 0 || stompTimer !== 0) {
            item.state = 4;
            item.intervalTimer = revivalTimer;
            this.popup = new FloatingScore(relativeX, item.y, Math.min(++player.stompChain + stompTimer, EXTRA_LIFE_CODE));
            this.popupUsesOwnPair = true;
            player.bounceFromStomp();
            return "stomp";
          }
          if (player.canTakeEnemyHit && (playerScreenX & 255) < (relativeX & 255) === (item.movingDirection === Right_Dir)) {
            item.turnAround();
          }
        }
        player.takeEnemyHit();
      }
    }
    stepScorePopup(oamOffset, ownOamOffset) {
      const award = this.popup?.awardCodeThisTick;
      this.scorePopup = this.popup?.step();
      if (this.scorePopup === void 0) this.popup = void 0;
      else {
        const item = this.item;
        const ownPair = this.popupUsesOwnPair && (!item || item.localId !== PowerUpObject && item.state >= 2);
        const offset = ownPair ? ownOamOffset : oamOffset;
        if (offset !== void 0) this.scorePopup.oamOffset = offset;
      }
      if (award !== void 0) {
        if (award === EXTRA_LIFE_CODE) return "extraLife";
        return award === 6 && !this.popupUsesOwnPair ? "points" : ENEMY_POINTS[award];
      }
    }
  };

  // src/blockObjects.ts
  function classifyBlockMetatile(metatile) {
    const coinBrick = metatile === GROUND_BRICK_COINS || metatile === ALT_BRICK_COINS;
    const coinBlock = metatile === QUESTION_COIN_METATILE || metatile === HIDDEN_COIN_METATILE || coinBrick;
    const growthBlock = metatile === QUESTION_MUSHROOM_METATILE || metatile === GROUND_BRICK_MUSHROOM || metatile === ALT_BRICK_MUSHROOM;
    const starBlock = metatile === GROUND_BRICK_STAR || metatile === ALT_BRICK_STAR;
    const vineBlock = metatile === GROUND_BRICK_VINE || metatile === ALT_BRICK_VINE;
    const extraLifeBlock = metatile === HIDDEN_1UP_METATILE || metatile === GROUND_BRICK_1UP || metatile === ALT_BRICK_1UP;
    const breakableBrick = metatile === BRICK_WITH_LINE_METATILE || metatile === BRICK_WITHOUT_LINE_METATILE;
    return { coinBrick, coinBlock, growthBlock, starBlock, vineBlock, extraLifeBlock, breakableBrick };
  }
  function reflectedChunkX(origin, left) {
    const difference = origin - left;
    const sum = (difference & 255) + origin + Number(difference >= 0);
    return sum + 6 + (sum >> 8) & 255;
  }
  var BrickChunkPair = class {
    constructor(x, y, ySpeed, yPositionFraction) {
      this.x = x;
      this.y = y;
      this.ySpeed = ySpeed;
      this.yPositionFraction = yPositionFraction;
      this.xSpeed = -16;
      this.xPositionFraction = 0;
      this.yMoveForce = 0;
    }
    step() {
      imposeGravity(this, 80, 8);
      moveObjectHorizontally(this);
    }
  };
  var ShatteredBrick = class {
    constructor(x, y, topFraction, bottomFraction) {
      this.x = x;
      this.top = new BrickChunkPair(x, y, -6, topFraction);
      this.bottom = new BrickChunkPair(x, y + 8, -4, bottomFraction);
    }
  };
  var BouncingBlock = class {
    constructor(replacement, slot, yPositionFraction) {
      this.replacement = replacement;
      this.slot = slot;
      this.yPositionFraction = yPositionFraction;
      this.ySpeed = -2;
      this.yMoveForce = 0;
      this.settled = false;
      this.x = replacement.column * 16;
      this.y = replacement.row * 16 + 32;
    }
  };
  var BlockObjects = class {
    constructor(blocks, world, spawnVineOrOptions, areaType = AreaType.Ground, vramBuffer1, claimPowerUpSlot, estimateParams = DEFAULT_NMI_ESTIMATE_PARAMS) {
      this.blocks = blocks;
      this.world = world;
      this.pendingTiles = [];
      this.replacements = [];
      this.shatteredBricks = [void 0, void 0];
      // SprObject_YMF_Dummy: bounce/upper pairs at slot, lower pairs at slot + 2.
      this.yPositionFractions = [0, 0, 0, 0];
      // Block_PageLoc/Block_X_Position: bounce/upper pairs at slot, lower pairs at slot + 2.
      this.blockSlotX = [0, 0, 0, 0];
      this.nextSlot = 0;
      this.nextChunks = [];
      this.visibleChunks = [];
      this.stagedOamGroups = [];
      this.cooldown = 0;
      this.intervalControl = 0;
      this.brickCoinTimer = 0;
      this.brickCoinTimerStarted = false;
      this._coins = 0;
      this._score = 0;
      this._wroteBlockTileThisStep = false;
      this._shatteredWithCoinAbove = false;
      this._collectedCoinsThisStep = 0;
      this._steppedActiveBlock = false;
      this._steppedShatteredCount = 0;
      if (typeof spawnVineOrOptions === "object" && spawnVineOrOptions !== null) {
        this.spawnVine = spawnVineOrOptions.spawnVine;
        this.areaType = spawnVineOrOptions.areaType ?? AreaType.Ground;
        this.vramBuffer1 = spawnVineOrOptions.vramBuffer1;
        this.miscObjects = new MiscObjects(
          spawnVineOrOptions.estimateParams ?? DEFAULT_NMI_ESTIMATE_PARAMS,
          this.blockSlotX,
          spawnVineOrOptions.glitches
        );
        this.powerUp = new PowerUpSlot(
          blocks,
          this.areaType === AreaType.Water,
          spawnVineOrOptions.claimPowerUpSlot
        );
      } else {
        this.spawnVine = spawnVineOrOptions;
        this.areaType = areaType;
        this.vramBuffer1 = vramBuffer1;
        this.miscObjects = new MiscObjects(estimateParams, this.blockSlotX);
        this.powerUp = new PowerUpSlot(blocks, areaType === AreaType.Water, claimPowerUpSlot);
      }
    }
    get coins() {
      return this._coins;
    }
    get score() {
      return this._score;
    }
    get hasPendingRemoval() {
      return this.pendingRemoval !== void 0;
    }
    get hasActiveBlock() {
      return this.active !== void 0;
    }
    get wroteBlockTileThisStep() {
      return this._wroteBlockTileThisStep;
    }
    get hitThisStep() {
      return this._hitThisStep;
    }
    get shatteredWithCoinAbove() {
      return this._shatteredWithCoinAbove;
    }
    get collectedCoinsThisStep() {
      return this._collectedCoinsThisStep;
    }
    get steppedActiveBlock() {
      return this._steppedActiveBlock;
    }
    get steppedShatteredCount() {
      return this._steppedShatteredCount;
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
    overwritesOamGroup(offset) {
      return this.stagedOamGroups.includes(offset);
    }
    get alternateOamSlot() {
      return this.nextSlot;
    }
    get brickCoinTimerFlag() {
      return Number(this.brickCoinTimerStarted);
    }
    resetBrickCoinTimerFlag() {
      this.brickCoinTimerStarted = false;
    }
    tryHit(column, row, metatile, big = false, powered = big) {
      if (this.cooldown !== 0 || this.active !== void 0) return;
      const slot = this.nextSlot;
      this.nextSlot ^= 1;
      const {
        coinBrick,
        coinBlock,
        growthBlock,
        starBlock,
        vineBlock,
        extraLifeBlock,
        breakableBrick
      } = classifyBlockMetatile(metatile);
      this.queueBlankMetatile(column, row);
      this._wroteBlockTileThisStep = true;
      this.blocks.setMetatile(column, row, STRUCK_BLOCK_METATILE);
      this.cooldown = 16;
      const x = column * 16;
      const y = row * 16 + 32;
      this.blockSlotX[slot] = x;
      const collectedCoinAbove = row > 0 && this.blocks.getMetatile(column, row - 1) === COIN_METATILE && this.tryCollectCoin(column, row - 1);
      if (collectedCoinAbove) {
        this.miscObjects.spawnCoin(x, y);
      }
      if (coinBrick && !this.brickCoinTimerStarted) {
        this.brickCoinTimer = 11;
        this.brickCoinTimerStarted = true;
      }
      const shattered = big && breakableBrick;
      const used = growthBlock || starBlock || vineBlock || extraLifeBlock || coinBlock && (!coinBrick || this.brickCoinTimer === 0);
      const replacement = {
        column,
        row,
        metatile: shattered ? 0 : used ? USED_BLOCK_METATILE : metatile,
        // A new hit overwrites the slot's destination, but a bump doesn't clear Block_RepFlag.
        pending: shattered || (this.replacements[slot]?.pending ?? false)
      };
      this.replacements[slot] = replacement;
      if (shattered) {
        this.blockSlotX[slot + 2] = x;
        this.shatteredBricks[slot] = new ShatteredBrick(x, y, this.yPositionFractions[slot], this.yPositionFractions[slot + 2]);
        this.noiseCue = Sfx_BrickShatter;
        this._score += 50;
        this.vramBuffer1?.addScoreAndCoinWrite();
        if (collectedCoinAbove) {
          this._shatteredWithCoinAbove = true;
          this._collectedCoinsThisStep--;
        }
        return this._hitThisStep = "shattered";
      }
      this.shatteredBricks[slot] = void 0;
      this.active = new BouncingBlock(replacement, slot, this.yPositionFractions[slot]);
      if (coinBlock) {
        this.miscObjects.spawnCoin(x, y);
        this.awardCoin();
        this._collectedCoinsThisStep++;
      } else if (vineBlock) {
        this.spawnVine?.(x, y);
        this.queueSquareTwoCue(Sfx_GrowVine);
      } else if (starBlock || growthBlock || extraLifeBlock) {
        this.powerUp.spawn(x, y, starBlock ? "star" : extraLifeBlock ? "extraLife" : powered ? "flower" : "mushroom");
        this.queueSquareTwoCue(Sfx_GrowPowerUp);
      }
      return this._hitThisStep = "bumped";
    }
    tryCollectCoin(column, row) {
      if (!isCoinMetatile(this.blocks.getMetatile(column, row))) return false;
      this.clearMetatile(column, row);
      this.awardCoin();
      this._collectedCoinsThisStep++;
      return true;
    }
    clearMetatile(column, row) {
      this.blocks.setMetatile(column, row, 0);
      this.pendingRemoval = { column, row, metatile: this.areaType === AreaType.Water ? WATER_BLANK_METATILE : 0 };
    }
    queueBlankMetatile(column, row) {
      this.queueBlockTile(column, row, 0);
    }
    queueBlockTile(column, row, metatile) {
      this.pendingTiles.push({ column, row, metatile });
      this.vramBuffer1?.addTilePairWrites();
    }
    awardCoin() {
      this.queueSquareTwoCue(Sfx_CoinGrab);
      this._coins++;
      this._score += 200;
      this.vramBuffer1?.addScoreAndCoinWrite();
    }
    upload(buffer) {
      if (buffer !== 1 && this.pendingRemoval) {
        this.uploadTile(this.pendingRemoval);
        this.pendingRemoval = void 0;
      }
      if (buffer !== 2) {
        for (const tile of this.pendingTiles) this.uploadTile(tile);
        this.pendingTiles.length = 0;
      }
      this.visibleSprite = this.nextSprite;
      this.visibleChunks = this.nextChunks;
    }
    uploadTile({ column, row, metatile }) {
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
    tickTimers(frozen, sharedIntervalTick) {
      this._wroteBlockTileThisStep = false;
      this._hitThisStep = void 0;
      this._shatteredWithCoinAbove = false;
      this._collectedCoinsThisStep = 0;
      if (frozen) return false;
      if (this.cooldown > 0) this.cooldown--;
      if (sharedIntervalTick === void 0) {
        if (--this.intervalControl >= 0) return false;
        this.intervalControl = INTERVAL_TIMER_RELOAD;
      } else if (!sharedIntervalTick) return false;
      if (this.brickCoinTimer > 0) this.brickCoinTimer--;
      return true;
    }
    step(frame, scrollX = 0, endOfLevel = false, spriteOffsets) {
      this.restorePendingBlock();
      this.stagedOamGroups.length = 0;
      this._steppedShatteredCount = Number(this.shatteredBricks[0] !== void 0) + Number(this.shatteredBricks[1] !== void 0);
      this.stepChunks(frame, scrollX, endOfLevel, spriteOffsets);
      this.nextSprite = void 0;
      const block = this.active;
      this._steppedActiveBlock = block !== void 0 && !block.settled;
      if (block === void 0) return;
      if (block.settled) {
        this.active = void 0;
        return;
      }
      imposeGravity(block, 80, 8);
      this.yPositionFractions[block.slot] = block.yPositionFraction;
      this.nextSprite = { x: block.x - scrollX, y: block.y, used: block.replacement.metatile === USED_BLOCK_METATILE };
      const offset = spriteOffsets?.[block.slot];
      if (offset !== void 0) {
        this.nextSprite.oamOffset = offset;
        this.stagedOamGroups.push(offset);
      }
      if ((block.y & 15) < 5) {
        block.settled = true;
        block.replacement.pending = true;
      }
    }
    restorePendingBlock() {
      if (this.pendingTiles.length !== 0 || this.vramBuffer1?.offset) return;
      const [first, second] = this.replacements;
      const replacement = second?.pending ? second : first;
      if (!replacement?.pending) return;
      const { column, row, metatile } = replacement;
      this.blocks.setMetatile(column, row, metatile);
      this.queueBlockTile(column, row, metatile);
      this._wroteBlockTileThisStep = true;
      replacement.pending = false;
    }
    stepChunks(frame, scrollX, endOfLevel, spriteOffsets) {
      this.nextChunks = [];
      const flipH = (frame & 4) !== 0;
      const flipV = (frame & 8) !== 0;
      for (let slot = 0; slot < this.shatteredBricks.length; slot++) {
        const brick = this.shatteredBricks[slot];
        if (brick === void 0) continue;
        const base = spriteOffsets?.[slot];
        if (base !== void 0) this.stagedOamGroups.push(base);
        brick.top.step();
        brick.bottom.step();
        this.blockSlotX[slot] = brick.top.x;
        this.blockSlotX[slot + 2] = brick.bottom.x;
        this.yPositionFractions[slot] = brick.top.yPositionFraction;
        this.yPositionFractions[slot + 2] = brick.bottom.yPositionFraction;
        const origin = brick.x - scrollX & 255;
        const topX = brick.top.x - scrollX;
        const topLeft = topX & 255;
        const showLeft = topX > 0 && topX <= 255;
        const showRight = (origin & 128) === 0 || topLeft < reflectedChunkX(origin, topLeft);
        const showTop = brick.top.y > -8 && brick.top.y < 248;
        const pushChunk = (screenX, y, offset) => {
          const sprite = { screenX, y, flipH, flipV, endOfLevel };
          if (base !== void 0) sprite.oamOffset = base + offset;
          this.nextChunks.push(sprite);
        };
        for (const [row, pair] of [brick.top, brick.bottom].entries()) {
          if (pair === brick.top && !showTop) continue;
          const left = pair.x - scrollX & 255;
          const y = pair.y & 255;
          if (showLeft) pushChunk(left, y, row * 8);
          if (showRight) pushChunk(reflectedChunkX(origin, left), y, row * 8 + 4);
        }
        if (brick.top.y < 0) continue;
        const bottomY = brick.bottom.y & 255;
        if (bottomY > 240) brick.bottom.y -= bottomY - 240;
        if ((brick.top.y & 255) >= 240) this.shatteredBricks[slot] = void 0;
      }
    }
  };

  // src/constants/victoryMessages.ts
  var MarioThanksMessage = new Uint8Array(20);
  var MushroomRetainerSaved = new Uint8Array(44);
  var PrincessSaved1 = new Uint8Array(23);
  var PrincessSaved2 = new Uint8Array(31);
  var WorldSelectMessage1 = new Uint8Array(17);
  var WorldSelectMessage2 = new Uint8Array(21);
  function loadVictoryMessages(prgRom) {
    MarioThanksMessage.set(prgRom.subarray(3412, 3432));
    MushroomRetainerSaved.set(prgRom.subarray(3452, 3496));
    PrincessSaved1.set(prgRom.subarray(3496, 3519));
    PrincessSaved2.set(prgRom.subarray(3519, 3550));
    WorldSelectMessage1.set(prgRom.subarray(3550, 3567));
    WorldSelectMessage2.set(prgRom.subarray(3567, 3588));
  }

  // src/fireballs.ts
  var launchSpeedsByFacing = [169 - 256, 64, -64, 134 - 256];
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
      this.bouncedOnLastStep = false;
      this.bouncing = false;
    }
    launch(player) {
      const xSpeed = launchSpeedsByFacing[player.facingBits];
      if (xSpeed === void 0) throw new RangeError(`Unsupported fireball facing byte: ${player.facingBits}`);
      this.state = 1;
      this.x = player.x + 4;
      this.y = player.y;
      this.xSpeed = xSpeed;
      this.ySpeed = 4;
    }
    step(blocks, scrollX, frame, player) {
      this.bouncedOnLastStep = false;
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
      const metatile = (y & 255) >= 24 ? blocks.readProbeByteAtPixel(x + 4, y + 8) : void 0;
      if (metatile !== void 0 && blocksEnemy(metatile)) {
        if (this.ySpeed < 0 || this.bouncing) {
          this.state = 128;
          player.queueSquareOneCue(Sfx_Bump);
        } else {
          this.ySpeed = -3;
          this.y &= ~7;
          this.bouncing = true;
          this.bouncedOnLastStep = true;
        }
      } else {
        this.bouncing = false;
      }
      if (screenX <= 0 || screenX >= 248 || y <= -8 || y >= 240) {
        this.state = 0;
        return;
      }
      return { kind: "fireball", x, y, alternate: (frame & 4) !== 0, flip: (frame & 8) !== 0 };
    }
  };
  var FireballSystem = class {
    constructor(blocks, enemies, initialSlotStates, _params = DEFAULT_NMI_ESTIMATE_PARAMS, glitches = DEFAULT_GLITCH_TOGGLES) {
      this.blocks = blocks;
      this.enemies = enemies;
      this.glitches = glitches;
      this.slots = [new Fireball(), new Fireball()];
      this.visible = [];
      this._spriteScrollX = 0;
      this._estimateCounts = emptyFireballCounts();
      this.counter = 0;
      this.previousBHeld = false;
      if (initialSlotStates) {
        for (let i = 0; i < 2; i++) {
          const state = initialSlotStates[i];
          if (state) {
            this.slots[i].xPositionFraction = state.xPositionFraction;
            this.slots[i].yPositionFraction = state.yPositionFraction;
            this.slots[i].yMoveForce = state.yMoveForce;
          }
        }
      }
    }
    getSlotStates() {
      return this.slots.map((s) => ({
        xPositionFraction: s.xPositionFraction,
        yPositionFraction: s.yPositionFraction,
        yMoveForce: s.yMoveForce
      }));
    }
    get counterByte() {
      return this.counter;
    }
    clearCounter() {
      this.counter = 0;
    }
    get sprites() {
      return this.visible;
    }
    get spriteScrollX() {
      return this._spriteScrollX;
    }
    get secondSlotY() {
      return this.slots[1].y;
    }
    /** Work counts for the last step; the engine prices them (see `nmiEstimate.ts`). */
    get estimateCounts() {
      return this._estimateCounts;
    }
    hideSprites() {
      this.visible.length = 0;
    }
    step(frame, scrollX, sampledButtons, player, spriteOffsets) {
      this._spriteScrollX = scrollX;
      let bPressed = false;
      if (sampledButtons !== void 0) {
        const bHeld = (sampledButtons & B_Button) !== 0;
        bPressed = bHeld && !this.previousBHeld;
        this.previousBHeld = bHeld;
      }
      this.hideSprites();
      const counts = emptyFireballCounts();
      this._estimateCounts = counts;
      if (!player.isFiery) {
        counts.nonFiery = true;
        return;
      }
      const nextSlot = this.counter & 1;
      const slot = this.slots[nextSlot];
      let spawnedSlot = -1;
      if (bPressed && !player.isFrozen && !player.isCrouching && player.state !== PlayerState.Climbing && player.y >= 0 && player.y < 256 && slot.state === 0) {
        spawnedSlot = nextSlot;
        slot.launch(player);
        player.startFireballThrow();
        this.counter = this.counter + 1 & 255;
        counts.spawned++;
      }
      const checkHit = !this.glitches.alternatingFrameCollisions || (frame & 1) === 0;
      for (const [index, fireball] of this.slots.entries()) {
        const prevState = fireball.state;
        const sprite = fireball.step(this.blocks, scrollX, frame, player);
        let hit = false;
        if (sprite?.kind === "fireball" && fireball.state === 1 && checkHit) {
          const result = this.enemies?.checkFireballHit?.(sprite.x, sprite.y, scrollX, player.x);
          if (result !== void 0) {
            hit = result.hit;
            counts.hitCheckRuns += result.counts.hitCheckRuns;
            counts.hitCheckPlatform += result.counts.hitCheckPlatform;
            counts.hitCheckFlattened += result.counts.hitCheckFlattened;
            counts.hitCheckMasked += result.counts.hitCheckMasked;
            counts.hitCheckLeft += result.counts.hitCheckLeft;
            counts.hitCheckRight += result.counts.hitCheckRight;
            counts.hitCheckOverlap += result.counts.hitCheckOverlap;
          } else if (this.enemies?.hitByFireball(sprite.x, sprite.y, scrollX, player.x)) {
            hit = true;
            counts.hitCheckFallback++;
          }
          if (hit) fireball.state = 128;
        }
        if (prevState >= 128) {
          if (fireball.state === 0) counts.explosionDone++;
          else counts.explosionActive++;
        } else if (prevState === 1) {
          if (fireball.state === 0) counts.erased++;
          else counts.active++;
          if (fireball.bouncedOnLastStep) counts.bounced++;
          if (index === spawnedSlot) counts.spawnedActive++;
          if (hit) counts.hit++;
        }
        if (sprite !== void 0) {
          if (spriteOffsets) sprite.oamOffset = spriteOffsets[sprite.kind][index];
          this.visible.push(sprite);
        }
      }
    }
  };
  function emptyFireballCounts() {
    return {
      nonFiery: false,
      spawned: 0,
      explosionActive: 0,
      explosionDone: 0,
      active: 0,
      bounced: 0,
      erased: 0,
      spawnedActive: 0,
      hit: 0,
      hitCheckRuns: 0,
      hitCheckPlatform: 0,
      hitCheckFlattened: 0,
      hitCheckMasked: 0,
      hitCheckLeft: 0,
      hitCheckRight: 0,
      hitCheckOverlap: 0,
      hitCheckFallback: 0
    };
  }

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
    sprite(scrollX, oamOffset) {
      return {
        x: this.x - 8 - scrollX,
        y: this.flagY,
        oamOffset,
        score: this.phase === "waiting" ? void 0 : { index: this.scoreIndex, y: this.scoreY }
      };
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
    step(playerY, yPositionFraction = this.flagFraction, allowBaseClipSkip = true) {
      if (this.phase !== "sliding") return yPositionFraction;
      if (this.flagY >= 170 || allowBaseClipSkip && playerY >= 162) {
        const index = this.scoreIndex;
        this.score = FlagpoleScoreMods[index] * 10 ** (6 - FlagpoleScoreDigits[index]);
        this.phase = "finished";
        return yPositionFraction;
      }
      const flagFraction = yPositionFraction + 255;
      this.flagFraction = flagFraction & 255;
      this.flagY += 1 + (flagFraction >> 8);
      const scoreFraction = this.scoreFraction - 255;
      this.scoreFraction = scoreFraction & 255;
      this.scoreY -= scoreFraction < 0 ? 2 : 1;
      return this.flagFraction;
    }
  };

  // src/vramBuffer1Budget.ts
  var VramBuffer1Budget = class {
    constructor() {
      this.offset = 0;
      this.hasScoreWrite = false;
      this.hasCoinWrite = false;
      this.hasTimerWrite = false;
    }
    clear() {
      this.offset = 0;
      this.hasScoreWrite = this.hasCoinWrite = this.hasTimerWrite = false;
      this.pendingPlayerPalette = void 0;
    }
    addTilePairWrites() {
      this.offset += 2 * (3 + 2);
    }
    addScoreAndCoinWrite() {
      this.offset += 3 + 6 + (3 + 2);
      this.hasScoreWrite = this.hasCoinWrite = true;
    }
    addScoreAndTimerWrite() {
      this.offset += 3 + 6 + (3 + 3);
      this.hasScoreWrite = this.hasTimerWrite = true;
    }
    addTimerWrite() {
      this.offset += 3 + 3;
      this.hasTimerWrite = true;
    }
    addPlayerPaletteWrite(fiery) {
      this.offset += 3 + 4;
      this.pendingPlayerPalette = fiery;
    }
    tryAddColorWrite() {
      if (this.offset >= 49) return false;
      this.offset += 3 + 4;
      return true;
    }
  };

  // src/areaAttempt.ts
  var SPRITE_SHUFFLE_AMOUNTS = [88, 72, 56];
  var GAME_TIMER_TICKS = 24;
  var AREA_MUSIC_TRACKS = [WaterMusic, GroundMusic, UndergroundMusic, CastleMusic];
  var ENTRANCE_Y = new Uint8Array(8);
  function loadWorldTablesData(prgRom) {
    ENTRANCE_Y.set(prgRom.subarray(4380, 4388));
  }
  var ENTRY_CONTROL_Y = 48;
  var PIPE_EMERGENCE_Y = 144;
  var VINE_ENTRANCE_STEP_OFF_Y = 153;
  var VINE_ENTRANCE_READY_X = 72;
  var CLOUD_EXIT_Y = 768;
  var WORLD_FOUR_CASTLE_LOOPS = [
    { page: 5, y: 64, offset: 18 },
    { page: 9, y: 176, offset: 54 }
  ];
  var WORLD_SEVEN_CASTLE_LOOPS = [
    { page: 4, y: 176, offset: 14 },
    { page: 5, y: 128, offset: 14 },
    { page: 6, y: 64, offset: 14 },
    { page: 8, y: 64, offset: 50 },
    { page: 9, y: 128, offset: 50 },
    { page: 10, y: 64, offset: 50 }
  ];
  var WORLD_EIGHT_CASTLE_LOOPS = [
    { page: 6, y: 240, offset: 10 },
    { page: 11, y: 240, offset: 38 },
    { page: 16, y: 240, offset: 64 }
  ];
  var FOREGROUND_PRIORITY_Y = 64;
  var VERTICAL_PIPE_TICKS = 48;
  var FIREWORKS_FRAME_TICKS = 8;
  var VICTORY_MESSAGE_BEAT = 256 / 4;
  var RETAINER_MESSAGE_BEATS = [MarioThanksMessage, void 0, MushroomRetainerSaved];
  var PRINCESS_MESSAGE_BEATS = [
    MarioThanksMessage,
    void 0,
    void 0,
    PrincessSaved1,
    PrincessSaved2,
    WorldSelectMessage1,
    WorldSelectMessage2
  ];
  var FIREWORKS_OFFSETS = [
    [0, 96],
    [48, 64],
    [96, 112],
    [96, 64],
    [0, 96],
    [32, 48]
  ];
  function snapshotPlayerArtwork({
    isDying,
    isSpriteVisible,
    sizePose,
    shrinkSwimPose,
    spriteFlipH,
    swimFrame,
    swimKickColumn,
    usesFieryPalette,
    throwingRows,
    bigPose,
    pose
  }) {
    return {
      isDying,
      isSpriteVisible,
      sizePose,
      shrinkSwimPose,
      spriteFlipH,
      swimFrame,
      swimKickColumn,
      usesFieryPalette,
      throwingRows,
      bigPose,
      pose
    };
  }
  var AreaAttempt = class {
    constructor(area, startPage, hidden1UpAvailable, worldNumber, areaNumber, randomRegister, {
      levelNumber = Level1,
      primaryHardMode = false,
      form = "small",
      big,
      arrival,
      previousTime,
      timerReloadRequested = true,
      retry = false,
      runStandingEntrance = retry,
      deferPreload = false,
      fireballSlotStates,
      estimateParams = DEFAULT_NMI_ESTIMATE_PARAMS,
      glitches = DEFAULT_GLITCH_TOGGLES
    } = {}) {
      this.area = area;
      this.worldNumber = worldNumber;
      this.world = new Nametable(2 * NAMETABLE_WIDTH_TILES);
      this.flagpoleOwnsSlot = false;
      this.castleFlagTask = "waiting";
      this.axeContactFrame = false;
      this.axeSpriteUploadEmpty = false;
      this.worldEndTimer = 0;
      this.areaEndDelayFrames = 0;
      this.worldEndDelayFrames = 0;
      this.castleScore = 0;
      this.fireworksRemaining = 0;
      this.powerUpScore = 0;
      this.powerUpLives = 0;
      this.uploadedScore = 0;
      this.uploadedCoins = 0;
      this.timedOut = false;
      this.lifeLossReady = false;
      this.playerPalette = 0;
      this.backgroundPalette3Color = ColorRotatePalette[0];
      this.backgroundPalette3Rotated = false;
      this.warpZoneControl = 0;
      this.entranceDropMoved = false;
      this.stagedCastleFlagDraws = /* @__PURE__ */ new Map();
      this.nextCastleFlagSprites = [];
      this.uploadedCastleFlagSprites = [];
      this.nextFireworkSprites = [];
      this.uploadedFireworkSprites = [];
      this.fireworks = /* @__PURE__ */ new Map();
      this.lifeLossCheckPending = false;
      this.victoryDestinationPage = 0;
      this.victoryScrollFraction = 0;
      this.victoryMessageTicks = 0;
      this.timerTicks = GAME_TIMER_TICKS;
      this.timerWroteThisStep = false;
      this.colorWroteThisStep = false;
      this.lastStepPhase = 0;
      this.scrolledThisStep = false;
      this.slotFiveIsFlower = false;
      this.pipeChangeTicks = 0;
      this.savedScrollDisplacement = 0;
      this.platformDisplacement = 0;
      this.flagpoleSoundPending = false;
      this.deathMusicRequested = false;
      this.queuedStarPalette = 0;
      this.enemyScoreSprites = [];
      this.jumpingCoinSprites = [];
      this.hammerSprites = [];
      this.hammerOamWrites = [];
      this.colorRotationIndex = 0;
      this.vramBuffer1 = new VramBuffer1Budget();
      this.whirlpools = [];
      this.whirlpoolOffset = 0;
      this.scrollLocked = false;
      this.multiLoopPasses = 0;
      this.multiLoopCorrect = 0;
      this.castleExitDrawHeld = false;
      this.fireballDraw = { sprites: [], scrollX: 0 };
      this.bubbleSprites = [];
      this.enemySprites = [];
      this.specialBankWrites = [];
      this.linkedTileOwners = /* @__PURE__ */ new Map();
      this.spriteGroupOffsets = Uint8Array.of(48, 72, 96, 120, 144, 168, 192, 216, 232, 36, 248, 252, 40, 44);
      this.enemySpriteOffsets = this.spriteGroupOffsets.subarray(0, 6);
      this.miscSpriteBases = this.spriteGroupOffsets.subarray(4, 7);
      this.blockSpriteOffsets = this.spriteGroupOffsets.subarray(7, 9);
      this.bubbleSpriteOffsets = this.spriteGroupOffsets.subarray(9, 12);
      this.fireballSpriteOffsets = {
        fireball: this.spriteGroupOffsets.subarray(12),
        explosion: this.blockSpriteOffsets
      };
      this.spriteShufflePhase = 0;
      this.estimateParams = estimateParams;
      this.glitches = glitches;
      this.primaryHardMode = primaryHardMode;
      this.secondaryHardMode = primaryHardMode || worldNumber > World5 || worldNumber === World5 && levelNumber >= Level3;
      this.entranceSetupPending = deferPreload;
      this.arrival = arrival;
      this.vineEntranceActive = arrival?.mode === "vine";
      const cloudReturn = arrival?.mode === "cloudReturn";
      const timerSetting = area.header.gameTimerSetting;
      const playerEntranceCtrl = retry && startPage !== 0 ? 2 : area.header.playerEntranceCtrl;
      const headerEntryY = ENTRANCE_Y[playerEntranceCtrl];
      const useAreaMusic = this.vineEntranceActive || arrival !== void 0 && "useAreaMusic" in arrival && arrival.useAreaMusic;
      this.musicTrack = !useAreaMusic && (playerEntranceCtrl === 6 || playerEntranceCtrl === 7) ? PipeIntroMusic : area.header.cloudTypeOverride ? CloudMusic : AREA_MUSIC_TRACKS[area.areaType];
      this.entranceRise = arrival?.mode === "rise";
      const startsBelow = this.entranceRise || this.vineEntranceActive;
      if (!startsBelow && playerEntranceCtrl >= 6) this.pipeIntroPhase = "approach";
      const entryY = startsBelow ? 240 : cloudReturn ? 0 : headerEntryY;
      if (runStandingEntrance && !arrival && playerEntranceCtrl < 6 && headerEntryY >= ENTRY_CONTROL_Y) {
        this.neutralEntrance = "standing";
      } else if (!startsBelow && (arrival !== void 0 || entryY < ENTRY_CONTROL_Y)) {
        this.neutralEntrance = "drop";
      }
      const reloadTimer = timerReloadRequested && timerSetting !== 0;
      this.timerReloadPending = timerReloadRequested && !reloadTimer;
      const carryTimer = !reloadTimer && previousTime !== void 0;
      const startsInEntrance = this.entranceActive;
      this.directPlayerDrawPending = !deferPreload && !startsInEntrance && area.areaType !== AreaType.Water;
      this.timeRemaining = reloadTimer ? GameTimerData[timerSetting] * 100 + Number(startsInEntrance) : previousTime;
      if (startsInEntrance || carryTimer) this.timerTicks = 0;
      else this.uploadedTime = this.timeRemaining;
      this.entranceBehindBackground = startsBelow || !cloudReturn && playerEntranceCtrl === 1;
      this.backgroundScrollX = this.scrollX = startPage * 256;
      this.spriteX = startsBelow ? 56 : arrival && !cloudReturn ? 24 : 40;
      this.player = new MarioPlayer(
        this.scrollX + this.spriteX,
        entryY,
        form,
        area.areaType === AreaType.Water,
        (fiery) => this.vramBuffer1.addPlayerPaletteWrite(fiery),
        big,
        this.glitches
      );
      this.parser = createAreaColumnParser(area.objectData, area.header, area.areaType, worldNumber, startPage, {
        areaNumber,
        hidden1UpAvailable,
        glitches: this.glitches,
        readProbeSpillByte: (address) => {
          switch (address) {
            case 1724:
              return this.blockObjects.brickCoinTimerFlag;
            case 1739:
              return this.enemies.activeFrenzyByte;
            case 1740:
              return Number(this.secondaryHardMode);
            case 1741:
              return this.enemies.areaFrenzyQueueByte;
            case 1742:
              return this.fireballs.counterByte;
            case 1743:
              return this.enemies.duplicateSlotByte;
            default:
              return this.blockObjects.miscObjects.readProbeSpillByte(address);
          }
        },
        clearProbeSpillByte: (address) => {
          if (address !== 1742) return false;
          this.fireballs.clearCounter();
          return true;
        },
        onCoinBrickParsed: () => this.blockObjects.resetBrickCoinTimerFlag(),
        onPiranhaPlantParsed: (spawn) => this.enemies.spawnPiranhaPlant(spawn),
        onCannonParsed: (spawn) => this.enemies.registerCannon(spawn),
        onJumpspringParsed: (spawn) => this.enemies.spawnJumpspring(spawn),
        onFlagpoleParsed: (column) => this.claimFlagpoleSlot(column),
        onCastleFlagParsed: () => {
          const column = this.parser.castleFlagColumn;
          this.enemies.reserveCastleFlagSlot(column === void 0 ? void 0 : column * 16);
          if (this.castleFlagTask === "flagRaised") this.castleFlagTask = "raiseFlag";
        },
        onWhirlpoolParsed: (bounds) => {
          this.whirlpools[this.whirlpoolOffset] = bounds;
          this.whirlpoolOffset = (this.whirlpoolOffset + 1) % 5;
        },
        onFrenzyParsed: (id) => this.enemies.queueAreaFrenzy(id),
        onScrollLockParsed: (warpZone) => {
          if (warpZone) {
            const group = worldNumber === World1 ? 4 : area.areaType === AreaType.Ground ? 6 : 5;
            this.warpZoneControl = group;
            this.warpZoneTextPending = group;
            this.enemies.clearPiranhaPlants();
          }
          this.scrollLocked = !this.scrollLocked;
        }
      });
      this.blockObjects = new BlockObjects(this.parser.blockBuffer, this.world, {
        spawnVine: (x, y) => this.enemies.spawnVine(x, y),
        areaType: area.areaType,
        vramBuffer1: this.vramBuffer1,
        claimPowerUpSlot: () => {
          const koopa = this.displaceSlotFiveForSetup();
          this.flagpoleOwnsSlot = false;
          return koopa;
        },
        estimateParams,
        glitches: this.glitches
      });
      this.tasks = new AreaParserTaskHandler(this.parser, startPage);
      this.columnStream = new AreaColumnStream(this.tasks, this.world);
      this.enemies = new EnemySystem(area.enemyData, this.parser.blockBuffer, {
        worldNumber,
        areaType: area.areaType,
        secondaryHardMode: this.secondaryHardMode,
        primaryHardMode: this.primaryHardMode,
        queueSquareOneCue: (cue) => this.player.queueSquareOneCue(cue),
        queueSquareTwoCue: (cue) => this.blockObjects.queueSquareTwoCue(cue),
        releaseWarpZoneLock: () => this.releaseWarpZoneLock(),
        miscObjects: this.blockObjects.miscObjects,
        checkAreaLoop: worldNumber === World4 || worldNumber === World7 || worldNumber === World8 ? () => this.checkCastleLoop() : void 0,
        vramBuffer1: this.vramBuffer1,
        sharedRandomRegister: randomRegister,
        specialSlotOccupied: () => this.blockObjects.powerUp.occupied || this.flagpoleOwnsSlot,
        onSpecialSlotClaim: (preservePowerUpMotion, retainedMotion) => {
          const powerUp = this.blockObjects.powerUp;
          const takeover = preservePowerUpMotion ? void 0 : powerUp.takeItemForBowserCopy();
          if (retainedMotion) powerUp.retainDisplacedMotion(retainedMotion);
          else powerUp.displace(preservePowerUpMotion);
          this.flagpoleOwnsSlot = false;
          if (preservePowerUpMotion && powerUp.displacedMotion) {
            return { motion: powerUp.displacedMotion, frameTimer: powerUp.enemyFrameTimer };
          }
          return takeover;
        },
        externalSpecialSlotPosition: () => {
          const powerUp = this.blockObjects.powerUp;
          const { worldX, worldY } = powerUp;
          if (worldX !== void 0 && worldY !== void 0) return { x: worldX, y: worldY };
          if (this.flagpoleOwnsSlot && this.flagpole) {
            return { x: this.flagpole.x - 8, y: this.flagpole.flagY, motion: powerUp.displacedMotion ?? {} };
          }
        },
        spawnStreamPowerUp: (x, y, big2) => {
          this.blockObjects.powerUp.spawnFromStream(x, y, big2);
          this.blockObjects.queueSquareTwoCue(Sfx_GrowPowerUp);
        },
        secondFireballY: () => this.fireballs.secondSlotY,
        rearmStreamPowerUp: (big2, position, koopa) => {
          const flag = this.flagpoleOwnsSlot ? this.flagpole : void 0;
          const powerUp = this.blockObjects.powerUp;
          powerUp.rearmFromOrdinarySlot(big2, flag ? { x: flag.x - 8, y: flag.flagY } : position, koopa);
          if (this.enemies.castleFlagSlot === 5) this.fireworksPattern = powerUp.state ?? this.fireworksPattern;
        },
        dispatchOrdinaryPowerUp: (phase, scrollX, oamOffset, contact, stompTimer, revivalTimer, playerControl, koopa) => {
          const powerUp = this.blockObjects.powerUp;
          if (koopa) powerUp.resumeAliasedKoopa(koopa);
          if (this.flagpoleOwnsSlot) contact = "flagpole";
          if (contact === "castleFlag") powerUp.syncAliasedPosition({ x: this.enemies.castleFlagWorldX, y: this.castleFlagY ?? 144 });
          const wasOccupied = powerUp.occupied;
          const burst = contact === "firework" ? this.fireworks.get(5) : void 0;
          const relativeX = powerUp.step(
            phase,
            scrollX,
            this.player.isFrozen,
            this.player.x,
            oamOffset,
            true,
            contact,
            this.enemies.lastEnemyRelativeX,
            burst,
            true
          );
          this.enemies.recordPowerUpRelativeX(relativeX);
          const result = contact && contact !== "flagpole" && playerControl ? powerUp.contactAliasedEnemy(phase, scrollX, this.player, contact, stompTimer, revivalTimer, this.spriteX) : void 0;
          if (burst) {
            const x = powerUp.worldX;
            const y = powerUp.worldY;
            if (x !== void 0 && y !== void 0) {
              burst.x = x;
              burst.y = y;
              const speeds = result === "smack" ? powerUp.motionSpeeds : void 0;
              if (speeds) {
                burst.frame = speeds.xSpeed & 255;
                burst.timer = speeds.ySpeed & 255;
              }
            }
          }
          if (result === "smack") this.player.queueSquareOneCue(Sfx_EnemySmack);
          powerUp.trimOffscreen(scrollX, contact, burst);
          if (wasOccupied && !powerUp.occupied) {
            this.flagpoleOwnsSlot = false;
            this.enemies.clearFrenzyTimer();
            return { retiredFireworkMotion: burst ? powerUp.displacedMotion : void 0 };
          }
          if (result === "stomp") return result;
          if (contact === "firework" && result === "smack") return result;
          if (contact === "castleFlag") {
            const y = powerUp.worldY;
            if (y !== void 0) this.castleFlagY = y;
            this.fireworksPattern = powerUp.state ?? this.fireworksPattern;
            return { castleFlagX: powerUp.worldX, replacementPopup: result === "smack" ? powerUp.takePendingScore() : void 0 };
          }
          if (contact === "spring" || contact === "vine") {
            const { worldX: x, worldY: y } = powerUp;
            if (x !== void 0 && y !== void 0) {
              const replacementPopup = result === "smack" ? powerUp.takePendingScore() : void 0;
              if (contact === "vine") return { vine: { x, y }, replacementPopup };
              const xSpeed = powerUp.motionSpeeds?.xSpeed;
              if (xSpeed !== void 0) return { spring: { x, y, xSpeed }, replacementPopup };
            }
          }
        },
        releasePowerUpKoopa: () => this.flagpoleOwnsSlot ? void 0 : this.blockObjects.powerUp.releaseKoopa(),
        onSpecialSlotErased: (motion) => {
          const powerUp = this.blockObjects.powerUp;
          if (this.flagpoleOwnsSlot) {
            this.flagpoleOwnsSlot = false;
            powerUp.takePendingScore();
          }
          powerUp.retainAfterEnemyErasure(motion);
        },
        castleActors: {
          flag: (slot, phase) => this.runCastleFlagTask(slot, phase),
          initializeFirework: (slot) => this.initializeFirework(slot),
          retainStreamFirework: (slot, position, counters) => this.retainStreamFirework(slot, position, counters),
          firework: (slot, screenLeftX) => this.runFirework(slot, screenLeftX),
          fireworkState: (slot) => this.fireworks.get(slot),
          replaceFireworkWithRear: (slot) => this.replaceFireworkWithRear(slot),
          rearmSlotFiveFirework: (retired) => {
            const burst = this.fireworks.get(5) ?? retired;
            if (burst) this.fireworks.set(5, burst);
            return burst;
          }
        },
        takeSlotFivePickupScore: () => this.blockObjects.powerUp.takePendingScore(),
        estimateParams,
        glitches: this.glitches
      });
      this.fireballs = new FireballSystem(this.parser.blockBuffer, this.enemies, fireballSlotStates, estimateParams, this.glitches);
      if (!deferPreload) {
        this.columnStream.preload();
        this.upload();
        if (this.flagpoleOwnsSlot) {
          this.flagpoleSprite = this.nextFlagpoleSprite = this.flagpole?.sprite(this.scrollX, this.enemySpriteOffsets[5]);
        }
      }
      if (area.areaType === AreaType.Water) {
        this.airBubbles = new AirBubbles((index) => randomRegister[index] & 1, this.player);
      }
    }
    get hidden1UpAvailable() {
      return this.parser.hidden1UpAvailable;
    }
    get backgroundColorCtrl() {
      return this.parser.backgroundColorCtrl;
    }
    get bowserPaletteLoaded() {
      return this.parser.bowserPaletteLoaded;
    }
    /**
     * Estimates whether this gameplay step exceeded the ~23,820-cycle NTSC post-Sprite-0 NMI budget
     * (29,780.5 CPU cycles/frame minus ~5,960 cycles for VBlank + Sprite-0 wait at scanline 31).
     * The per-subsystem constants live in `nmiEstimate.ts` and are tunable via
     * `AreaAttemptOptions.estimateParams`; the last breakdown is kept for diagnostics.
     */
    get estimatedNmiOverran() {
      const breakdown = computeNmiEstimateBreakdown({
        suppressed: this.castleEndTask !== void 0 || this.pipeTransitionComplete || this.cloudExitComplete || this.axeContactFrame || this.castleExitDrawHeld,
        isCrouching: this.player.isCrouching,
        scrolledThisStep: this.scrolledThisStep,
        scrollLocked: this.scrollLocked,
        playerXSpeed: this.player.xSpeed,
        playerState: this.player.state,
        hitThisStep: this.blockObjects.hitThisStep,
        shatteredWithCoinAbove: this.blockObjects.shatteredWithCoinAbove,
        collectedCoins: this.blockObjects.collectedCoinsThisStep,
        throwingRows: this.player.throwingRows,
        fireball: this.fireballs.estimateCounts,
        airBubbleSlots: this.airBubbles ? 3 : 0,
        enemy: this.enemies.enemyCounts,
        slotFiveState: this.slotFiveState,
        slotFiveIsFlower: this.slotFiveIsFlower,
        slotFivePhase: this.lastStepPhase,
        steppedActiveBlock: this.blockObjects.steppedActiveBlock,
        hasActiveBlock: this.blockObjects.hasActiveBlock,
        steppedShatteredCount: this.blockObjects.steppedShatteredCount,
        wroteBlockTileThisStep: this.blockObjects.wroteBlockTileThisStep,
        hasPendingRemoval: this.blockObjects.hasPendingRemoval,
        misc: this.blockObjects.miscObjects.estimateCounts,
        cannon: this.enemies.cannonCounts,
        timerWroteThisStep: this.timerWroteThisStep,
        colorWroteThisStep: this.colorWroteThisStep,
        parserTask: this.columnStream.lastStepTask
      }, this.estimateParams);
      this.lastEstimateBreakdown = breakdown;
      return breakdown.overran;
    }
    get awaitingEntranceSetup() {
      return this.entranceSetupPending;
    }
    get playerDrawY() {
      return this.preWhirlpoolY ?? this.player.y;
    }
    get playerArtwork() {
      return this.postDrawHitArtwork ?? this.player;
    }
    get playerSprite() {
      return this.uploadedPlayerDraw?.player ?? this.livePlayerSprite;
    }
    get spriteCastleEndTask() {
      return this.axeContactFrame ? void 0 : this.uploadedPlayerDraw?.victoryTask ?? this.castleEndTask;
    }
    get livePlayerSprite() {
      return {
        artwork: this.playerArtwork,
        x: this.spriteX,
        y: this.playerDrawY,
        behindBackground: this.playerBehindBackground,
        palette: this.playerPalette
      };
    }
    snapshotPlayerDraw() {
      const sprite = this.livePlayerSprite;
      return {
        player: { ...sprite, artwork: { ...snapshotPlayerArtwork(sprite.artwork), usesFieryPalette: this.player.usesFieryPalette } }
      };
    }
    stageTransitionContact(draw, upload = "player") {
      this.uploadedPlayerDraw ??= draw;
      this.entranceSpriteUploadPending = upload;
    }
    get time() {
      return this.entranceActive && !this.vineEntranceActive && this.arrival?.mode !== "cloudReturn" ? void 0 : this.timeRemaining;
    }
    get timerDigits() {
      return this.timeRemaining;
    }
    get hudTime() {
      return this.time === void 0 ? void 0 : this.uploadedTime;
    }
    get score() {
      return this.enemies.score + this.blockObjects.score + this.powerUpScore + (this.flagpole?.score ?? 0) + this.castleScore;
    }
    get entranceActive() {
      return this.neutralEntrance !== void 0 || this.entranceRise || this.pipeIntroPhase !== void 0 || this.vineEntranceActive;
    }
    get playerBehindBackground() {
      return this.entranceBehindBackground || this.castleEntered || this.verticalPipeTicks !== void 0 || this.sideExitPhase !== void 0 || this.pipeIntroPhase === "entering" || this.pipeIntroPhase === "complete";
    }
    get verticalPipeComplete() {
      return this.verticalPipeTicks === 0;
    }
    get pipeTransitionComplete() {
      return this.verticalPipeComplete || this.sideExitPhase === "complete" || this.pipeIntroPhase === "complete";
    }
    get cloudExitComplete() {
      return this.area.header.cloudTypeOverride !== 0 && this.player.y >= CLOUD_EXIT_Y && !this.player.isDying;
    }
    get castleEntered() {
      return this.castleFlagTask !== "waiting";
    }
    get hasPendingCastleExitUpload() {
      return this.blockObjects.hasPendingRemoval || this.vramBuffer1.offset !== 0;
    }
    isWorldEnding(buttons) {
      return this.castleEndTask === "endWorld" && this.worldEndTimer === 0 && this.worldEndDelayFrames === 0 && (this.worldNumber < World8 || (buttons & B_Button) !== 0);
    }
    get castleFlagSprite() {
      const x = this.enemies.castleFlagWorldX;
      if (this.parser.castleFlagColumn !== void 0 && x !== void 0 && this.castleFlagY !== void 0) {
        return { x, y: this.castleFlagY };
      }
      return void 0;
    }
    get castleFlagY() {
      return this.enemies.castleFlag?.y;
    }
    set castleFlagY(y) {
      const flag = this.enemies.castleFlag;
      if (flag) flag.y = y;
      if (this.castleFlagTask === "flagRaised" && ((y ?? 144) & 255) >= 114) this.castleFlagTask = "raiseFlag";
    }
    get nextCastleFlagSprite() {
      return this.nextCastleFlagSprites[this.nextCastleFlagSprites.length - 1];
    }
    get uploadedCastleFlagSprite() {
      return this.uploadedCastleFlagSprites[this.uploadedCastleFlagSprites.length - 1];
    }
    get fireworksPattern() {
      return this.enemies.castleFlag?.state ?? 0;
    }
    set fireworksPattern(state) {
      const flag = this.enemies.castleFlag;
      if (flag) flag.state = state;
    }
    get fireworkSprites() {
      return Array.from(this.fireworks.values()).filter((burst) => burst.drawn && burst.frame <= 4).map(({ x, y, frame }) => ({ x, y, frame }));
    }
    displaceSlotFiveForSetup(incrementsFlag = false) {
      const inactiveFireworkPopup = this.enemies.displaceInactiveSlotFiveFirework();
      const inactiveBillPopup = this.enemies.displaceInactiveSlotFiveBill();
      const { koopa, fireworkMotion, bowserMotion, slotPopup, flagpolePopup } = this.enemies.displaceSpecialSlotActor(incrementsFlag);
      const motion = bowserMotion ?? fireworkMotion;
      const popup = (incrementsFlag ? flagpolePopup : slotPopup) ?? inactiveFireworkPopup ?? inactiveBillPopup ?? this.enemies.displaceStoppedSlotFive();
      if (motion || popup) this.blockObjects.powerUp.retainDisplacedMotion(motion ?? {}, popup);
      else if (incrementsFlag) this.blockObjects.powerUp.displace(true);
      return koopa;
    }
    claimFlagpoleSlot(column) {
      this.displaceSlotFiveForSetup(true);
      this.flagpole ??= new Flagpole(column * 16);
      this.flagpoleOwnsSlot = true;
    }
    stepPreload() {
      this.columnStream.upload();
      if (this.columnStream.queuePreloadSet()) return true;
      this.upload();
      return false;
    }
    releaseWarpZoneLock() {
      const { y } = this.player;
      const yPage = (y >> 8) + 1 & 255;
      if (!this.scrollLocked || (y & 255 & yPage) !== 0) return false;
      this.scrollLocked = false;
      this.warpZoneControl = this.warpZoneControl + 1 & 255;
      return true;
    }
    upload() {
      if (!this.castleExitDrawHeld) this.backgroundScrollX = this.scrollX;
      this.axeSpriteUploadEmpty = this.axeContactFrame;
      if (!this.pipeTransitionComplete && !this.castleExitDrawHeld) {
        const sprites = this.fireballs.sprites.filter((sprite) => sprite.kind !== "explosion" || sprite.oamOffset === void 0 || !this.blockObjects.overwritesOamGroup(sprite.oamOffset));
        this.fireballDraw = { sprites, scrollX: this.fireballs.spriteScrollX };
      }
      this.bubbleSprites = this.airBubbles?.sprites.slice() ?? [];
      this.enemySprites = this.enemies.sprites.slice();
      this.specialBankWrites = this.enemies.specialBankWrites.slice();
      this.linkedTileOwners = new Map(this.enemies.linkedTileOwners);
      this.flagpoleSprite = this.nextFlagpoleSprite;
      this.uploadedCastleFlagSprites = this.nextCastleFlagSprites;
      this.uploadedFireworkSprites = this.nextFireworkSprites;
      const powerUp = this.blockObjects.powerUp.sprite;
      this.powerUpSprite = powerUp && { ...powerUp, x: powerUp.x - this.scrollX };
      this.jumpingCoinSprites = this.blockObjects.miscObjects.sprites.map((coin) => ({ ...coin, x: coin.x - this.scrollX }));
      this.hammerSprites = this.blockObjects.miscObjects.hammers.map((hammer) => ({ ...hammer, x: hammer.x - this.scrollX }));
      this.hammerOamWrites = this.blockObjects.miscObjects.hammerOamWrites.slice();
      this.uploadScoreSprites();
      const useBuffer2 = this.blockObjects.hasPendingRemoval || this.columnStream.upload();
      if (useBuffer2) {
        this.blockObjects.upload(2);
      }
      if (!useBuffer2 || !this.glitches.vramBufferContention) {
        this.enemies.uploadPlatformRopes(this.world);
        this.blockObjects.upload(1);
        if (this.vramBuffer1.hasScoreWrite) this.uploadedScore = this.score;
        if (this.vramBuffer1.hasCoinWrite) this.uploadedCoins = this.blockObjects.coins;
        if (this.vramBuffer1.hasTimerWrite) this.uploadedTime = this.timeRemaining;
        const { pendingPlayerPalette } = this.vramBuffer1;
        if (pendingPlayerPalette !== void 0) this.player.uploadPlayerPalette(pendingPlayerPalette);
        this.vramBuffer1.clear();
        if (this.pendingBackgroundColor !== void 0) {
          this.backgroundPalette3Color = this.pendingBackgroundColor;
          this.backgroundPalette3Rotated = true;
          this.pendingBackgroundColor = void 0;
        }
      }
      if (this.pendingVictoryMessage !== void 0) {
        this.world.applyVramUpdates(this.pendingVictoryMessage);
        this.pendingVictoryMessage = void 0;
      }
      if (this.warpZoneTextPending !== void 0) {
        writeWarpZone(this.world, this.warpZoneTextPending);
        this.warpZoneTextPending = void 0;
      }
      const retainTerminalUpload = this.player.vineAscentComplete || this.isWorldEnding(0);
      const terminal = this.pipeTransitionComplete || this.cloudExitComplete || retainTerminalUpload || this.castleExitDrawHeld;
      if (this.entranceSpriteUploadPending !== void 0 || !terminal && !this.directPlayerDrawPending) {
        const victory = this.entranceSpriteUploadPending === "victory";
        this.uploadedPlayerDraw = {
          ...this.snapshotPlayerDraw(),
          victoryTask: victory ? this.castleEndTask : void 0
        };
        if (retainTerminalUpload) this.entranceSpriteUploadPending = void 0;
      }
    }
    uploadScoreSprites() {
      const popups = this.enemies.scorePopups;
      const lastWrite = /* @__PURE__ */ new Map();
      for (const popup of popups) {
        const offset = this.enemies.scorePopupOamOffset(popup);
        if (offset !== void 0 && this.enemies.scorePopupSurvivesLinkedWrites(popup)) lastWrite.set(offset, popup);
      }
      const pickup = this.blockObjects.powerUp.scorePopup;
      if (pickup?.oamOffset !== void 0) lastWrite.set(pickup.oamOffset, pickup);
      const survives = (popup, offset) => offset === void 0 || lastWrite.get(offset) === popup && !this.blockObjects.overwritesOamGroup(offset) && !this.hammerOamWrites.includes(offset);
      this.enemyScoreSprites = popups.filter((popup) => survives(popup, this.enemies.scorePopupOamOffset(popup)));
      this.pickupScoreSprite = pickup && survives(pickup, pickup.oamOffset) ? pickup : void 0;
    }
    shuffleSpriteOffsets() {
      const amount = SPRITE_SHUFFLE_AMOUNTS[this.spriteShufflePhase];
      this.spriteShufflePhase = (this.spriteShufflePhase + 1) % SPRITE_SHUFFLE_AMOUNTS.length;
      for (let slot = 0; slot < this.spriteGroupOffsets.length; slot++) {
        const base = this.spriteGroupOffsets[slot];
        if (base < 40) continue;
        const offset = base + amount;
        this.spriteGroupOffsets[slot] = offset > 255 ? (offset & 255) + 40 : offset;
      }
    }
    step(buttons, intervalPhase, phase) {
      const transitionContactDraw = this.uploadedPlayerDraw === void 0 && !this.entranceActive && this.sideExitPhase === void 0 && this.verticalPipeTicks === void 0 && this.castleEndTask === void 0 ? this.snapshotPlayerDraw() : void 0;
      this.directPlayerDrawPending = false;
      const wasThrowing = this.playerArtwork.throwingRows !== 0;
      this.preWhirlpoolY = void 0;
      this.postDrawHitArtwork = void 0;
      this.timerWroteThisStep = false;
      this.colorWroteThisStep = false;
      this.lastStepPhase = phase;
      this.scrolledThisStep = false;
      this.slotFiveState = void 0;
      this.slotFiveIsFlower = false;
      this.player.setArtworkFrame(phase);
      const entranceSetup = this.entranceSetupPending;
      const previousUpload = this.entranceSpriteUploadPending;
      const pipeIntro = this.pipeIntroPhase === "complete" ? void 0 : this.pipeIntroPhase;
      const descendingPipe = this.verticalPipeTicks !== void 0;
      const climbingOut = this.player.vineAutoClimbing;
      const flagpole = this.flagpole;
      const flagpoleSequence = flagpole !== void 0 && flagpole.phase !== "waiting";
      const stagedTransition = previousUpload !== void 0 && (this.entranceRise || this.neutralEntrance !== void 0 || this.vineEntranceActive || pipeIntro !== void 0 || descendingPipe || this.sideExitPhase === "entering" || climbingOut || flagpoleSequence);
      const mushroomGrowth = this.player.isGrowingFromMushroom;
      const fireFlowerTransition = this.player.isChangingToFire;
      const transforming = mushroomGrowth || fireFlowerTransition;
      if (previousUpload !== "death" && previousUpload !== "injury" && !(previousUpload === "growth" && transforming)) {
        this.entranceSpriteUploadPending = entranceSetup ? "setup" : stagedTransition ? this.vineEntranceActive ? "vine" : "player" : previousUpload === "player" || previousUpload === "vine" || previousUpload === "growth" ? "firstControl" : void 0;
      }
      const wasInjuryBlinking = this.player.isInjuryBlinking;
      const injuryHoldsInput = this.player.injurySkipsNextInput;
      const deathHoldsInput = this.player.isDying;
      const timersRunning = this.player.timersRunOnNextTick;
      const intervalTick = timersRunning && intervalPhase === INTERVAL_TIMER_RELOAD;
      this.blockObjects.tickTimers(!timersRunning, intervalTick);
      const powerUp = this.blockObjects.powerUp;
      if (timersRunning) {
        this.enemies.tickSlotFiveBowserFrameTimer();
        powerUp.tickFrameTimer();
      }
      if (intervalTick) {
        this.enemies.tickOrdinaryCastleFlagIntervals();
        this.enemies.tickSpecialKoopaInterval();
        if (powerUp.intervalTimer > 0) powerUp.intervalTimer--;
        this.player.tickIntervalTimers();
      }
      if (timersRunning && this.areaEndDelayFrames > 0) this.areaEndDelayFrames--;
      if (previousUpload === "injury" && !this.player.isInjuryBlinking) this.entranceSpriteUploadPending = void 0;
      if (this.castleEndTask !== void 0) {
        if (intervalTick && this.worldEndTimer > 0) this.worldEndTimer--;
        if (timersRunning && this.worldEndDelayFrames > 0) this.worldEndDelayFrames--;
        return this.stepCastleEnd(buttons, phase);
      }
      if (timersRunning && this.timerTicks > 0) this.timerTicks--;
      const walkingToCastle = flagpole?.phase === "finished";
      const skipFlagpoleSlide = flagpole?.phase === "sliding" && !this.flagpoleOwnsSlot;
      if (skipFlagpoleSlide) flagpole.phase = "finished";
      if (this.flagpoleSoundPending) {
        this.flagpoleSoundPending = false;
        if (flagpole?.phase === "sliding" && this.flagpoleOwnsSlot) this.player.queueSquareOneCue(Sfx_Flagpole);
      }
      const pipeMotion = this.sideExitPhase === "entering" ? "exiting" : pipeIntro;
      const entranceMotion = entranceSetup || this.neutralEntrance !== void 0 || this.entranceRise || this.vineEntranceActive;
      const neutralEntranceReady = !entranceSetup && this.neutralEntrance !== void 0 && this.player.y >= ENTRY_CONTROL_Y;
      let entranceReadyWithBox = neutralEntranceReady && this.entranceDropMoved;
      const movingOnArrivalVine = this.vineEntranceActive && this.enemies.entranceVineReady;
      const ascendingArrivalVine = movingOnArrivalVine && this.player.y >= VINE_ENTRANCE_STEP_OFF_Y;
      const playerButtons = this.player.filterControllerButtons(
        movingOnArrivalVine ? ascendingArrivalVine ? Up_Dir : Right_Dir : entranceMotion || this.verticalPipeTicks !== void 0 ? 0 : flagpole?.phase === "sliding" ? flagpole.slideButtons(this.player.y) : walkingToCastle || pipeMotion ? Right_Dir : buttons
      );
      let eventMusic;
      let scrollAmount = 0;
      const scrollView = (displacement) => {
        scrollAmount = this.scrollFromPlayer(displacement);
        this.scrolledThisStep = scrollAmount !== 0;
        return { minX: this.scrollX, maxX: this.scrollX + 239 };
      };
      if (entranceSetup) {
        this.entranceSetupPending = false;
        if (this.vineEntranceActive) {
          this.player.beginVineEntrance();
          this.enemies.spawnVine(this.player.x + 8 & ~15, this.player.y);
          this.blockObjects.queueSquareTwoCue(Sfx_GrowVine);
        }
      } else if (this.entranceRise) {
        if (--this.player.y <= PIPE_EMERGENCE_Y) this.entranceRise = false;
      } else if (this.verticalPipeTicks !== void 0) {
        this.player.tickFrameWithoutMovement();
        this.player.y = this.player.y + 1 & 255;
        this.verticalPipeTicks--;
        scrollView();
      } else if (neutralEntranceReady) {
        this.neutralEntrance = void 0;
      } else if (!skipFlagpoleSlide && (!this.vineEntranceActive || movingOnArrivalVine)) {
        if (ascendingArrivalVine) {
          this.parser.blockBuffer.setMetatile(4, 11, VINE_ENTRY_FILL_METATILE);
        }
        this.player.step(this.parser.blockBuffer, playerButtons, scrollView, this.blockObjects, pipeMotion, ascendingArrivalVine, true);
        if (!climbingOut && this.player.vineAutoClimbing) this.stageTransitionContact(transitionContactDraw);
        if (this.neutralEntrance === "drop") this.entranceDropMoved = true;
        if (movingOnArrivalVine && (this.player.x & 255) >= VINE_ENTRANCE_READY_X) {
          this.vineEntranceActive = false;
          this.player.finishVineEntrance();
          entranceReadyWithBox = true;
        }
        if (this.tryHandleAxeContact()) {
          this.uploadedPlayerDraw ??= transitionContactDraw;
          this.entranceSpriteUploadPending = void 0;
          this.axeContactFrame = true;
          this.player.finishWalkAnimation();
          this.columnStream.step(scrollAmount, false);
          this.spriteX = this.player.x - this.scrollX;
          return;
        }
        const warpGroup = this.warpZoneControl === 0 ? 0 : (this.warpZoneControl & 3) + 4;
        if (!entranceMotion && !walkingToCastle && this.player.verticalPipeContact && (warpGroup === 0 || warpGroup === 4 || warpGroup === 5 || warpGroup === 6)) {
          const x = this.player.x & 255;
          const world = warpGroup === 0 ? void 0 : WarpZoneDestinations[warpGroup][x < 96 ? 0 : x < 160 ? 1 : 2];
          const isEarlyBlankWarp = this.glitches.minusWorld && warpGroup === 5 && this.warpZoneControl === 1 && this.worldNumber === World1;
          if (warpGroup === 0 || world !== void 0 || isEarlyBlankWarp) {
            this.warpDestinationWorld = world ?? (isEarlyBlankWarp ? MinusWorld : void 0);
            if (this.warpDestinationWorld !== void 0) eventMusic = Silence;
            this.verticalPipeTicks = VERTICAL_PIPE_TICKS;
            this.stageTransitionContact(transitionContactDraw);
            this.queuedStarPalette = 0;
            this.player.queueSquareOneCue(Sfx_PipeDown_Injury);
          }
        }
        if (!entranceMotion && !walkingToCastle && this.player.sidePipeContact) {
          if (!this.playerBehindBackground && this.queuedStarPalette === 0) this.player.queueSquareOneCue(Sfx_PipeDown_Injury);
          const countdown = (this.player.x & 15) === 0 ? void 0 : this.scrollX < 256 ? 160 : 52;
          if (this.verticalPipeTicks !== void 0) {
            if (countdown !== void 0) this.verticalPipeTicks = countdown;
          } else {
            if (pipeIntro) this.pipeIntroPhase = "entering";
            else {
              this.sideExitPhase = "entering";
              this.stageTransitionContact(transitionContactDraw);
            }
            if (countdown !== void 0) this.pipeChangeTicks = countdown;
          }
        }
      }
      if (!entranceMotion && this.player.y >= FOREGROUND_PRIORITY_Y && (!this.player.isDying || this.player.deathMovementActive)) this.entranceBehindBackground = false;
      if (pipeMotion === "entering" || pipeMotion === "exiting") {
        this.pipeChangeTicks = this.pipeChangeTicks - 1 & 255;
        if (this.pipeChangeTicks === 0) {
          if (pipeMotion === "exiting") this.sideExitPhase = "complete";
          else this.pipeIntroPhase = "complete";
        }
      }
      if (this.pipeTransitionComplete) {
        this.entranceSpriteUploadPending = void 0;
        this.spriteX = this.player.x - this.scrollX;
        this.fireballs.hideSprites();
        return this.pipeIntroPhase === "complete" ? { eventMusic: Silence } : void 0;
      }
      const contact = this.player.flagpoleContact;
      if (!skipFlagpoleSlide && this.verticalPipeTicks === void 0 && flagpole && contact !== void 0 && contact * 16 === flagpole.x) {
        if (flagpole.phase === "waiting") {
          this.scrollLocked = true;
          this.enemies.clearCannonBills();
          flagpole.grab(this.player.y);
          this.stageTransitionContact(transitionContactDraw);
          eventMusic = Silence;
          this.flagpoleSoundPending = true;
          this.player.grabFlagpole(flagpole.x, this.scrollX);
        } else if (flagpole.phase === "sliding" && this.player.state !== PlayerState.Climbing) {
          this.scrollLocked = true;
          this.player.grabFlagpole(flagpole.x, this.scrollX);
        } else if (walkingToCastle) {
          this.player.grabFlagpole(flagpole.x, this.scrollX, true);
        }
      }
      if (walkingToCastle) {
        if (this.player.y >= 174 && this.scrollLocked) {
          this.scrollLocked = false;
          eventMusic = EndOfLevelMusic;
        }
        if (this.player.rightBlocked) {
          if (!this.castleEntered) this.castleFlagTask = "selectFireworks";
          this.queuedStarPalette = 0;
        }
        if (this.castleFlagTask === "areaReady") {
          this.uploadedPlayerDraw ??= transitionContactDraw;
          this.entranceSpriteUploadPending = void 0;
          this.castleExitDrawHeld = true;
          this.spriteX = this.player.x - this.scrollX;
          this.fireballs.hideSprites();
          this.columnStream.step(scrollAmount, false);
          return;
        }
      }
      if (this.player.y >= 256 && (!deathHoldsInput || this.player.deathMovementActive)) {
        this.scrollLocked = true;
        this.lifeLossCheckPending = this.player.hasLostLife && !this.cloudExitComplete;
      }
      if (this.cloudExitComplete) {
        this.uploadedPlayerDraw ??= transitionContactDraw;
        this.entranceSpriteUploadPending = void 0;
        this.player.finishWalkAnimation();
        this.spriteX = this.player.x - this.scrollX;
        return;
      }
      const enteringPipe = this.verticalPipeTicks !== void 0 || this.sideExitPhase !== void 0;
      const actorButtons = enteringPipe || this.player.vineAutoClimbing ? 0 : playerButtons;
      const pipeContact = enteringPipe && !descendingPipe && pipeMotion !== "exiting";
      const throwButtons = pipeContact ? playerButtons : actorButtons;
      const holdsInput = entranceSetup || fireFlowerTransition || mushroomGrowth || descendingPipe || injuryHoldsInput || deathHoldsInput || skipFlagpoleSlide;
      const fireballButtons = holdsInput ? void 0 : throwButtons;
      this.fireballs.step(phase, this.scrollX, fireballButtons, this.player, this.fireballSpriteOffsets);
      this.player.finishWalkAnimation();
      this.airBubbles?.step(this.player, this.scrollX, timersRunning, this.bubbleSpriteOffsets);
      const scriptedMovement = walkingToCastle || skipFlagpoleSlide || pipeMotion !== void 0 || entranceMotion && !entranceReadyWithBox || enteringPipe || this.player.vineAutoClimbing || deathHoldsInput && timersRunning;
      const alternateOamOffset = this.blockSpriteOffsets[this.blockObjects.alternateOamSlot];
      this.stagedCastleFlagDraws.clear();
      this.nextFireworkSprites = [];
      const platformDisplacement = this.enemies.step(
        this.scrollX,
        this.tasks.remainingTasks,
        this.player,
        scriptedMovement,
        timersRunning,
        this.spriteX,
        intervalTick,
        scrollAmount,
        phase,
        this.enemySpriteOffsets,
        alternateOamOffset,
        true
      );
      if (!deathHoldsInput) this.platformDisplacement = platformDisplacement;
      if (descendingPipe || fireFlowerTransition) this.player.updatePoseWithoutMovement();
      if (this.player.isSpriteVisible) this.spriteX = this.player.x - this.scrollX;
      for (const slot of this.fireworks.keys()) {
        if (!this.enemies.hasFireworkSlot(slot)) this.fireworks.delete(slot);
      }
      this.nextCastleFlagSprites = [];
      for (const [slot, draw] of this.stagedCastleFlagDraws) {
        if (this.enemies.castleFlagAt(slot)) this.nextCastleFlagSprites.push(draw);
      }
      if (!this.enemies.ordinaryPowerUpDispatched) {
        const prePowerUpState = powerUp.state ?? 0;
        const position = this.enemies.slotFiveSpringOrVinePosition;
        if (position) powerUp.syncAliasedPosition(position);
        else if (this.enemies.castleFlagSlot === 5) {
          powerUp.syncAliasedPosition({ x: this.enemies.castleFlagWorldX, y: this.castleFlagY ?? 144 });
        }
        this.enemies.recordPowerUpRelativeX(
          powerUp.step(
            phase,
            this.scrollX,
            this.player.isFrozen,
            this.player.x,
            this.enemySpriteOffsets[5],
            false,
            void 0,
            0,
            void 0,
            true
          )
        );
        if (prePowerUpState !== 0) {
          this.slotFiveState = powerUp.state ?? 0;
          this.slotFiveIsFlower = powerUp.isFlower;
        }
      }
      const collected = scriptedMovement ? void 0 : powerUp.collect(phase, this.scrollX, this.player);
      if (collected !== void 0) {
        this.enemies.clearFrenzyTimer();
        this.blockObjects.queueSquareTwoCue(Sfx_PowerUpGrab);
      } else if (!this.enemies.ordinaryPowerUpDispatched) {
        const wasOccupied = powerUp.occupied;
        powerUp.trimOffscreen(this.scrollX);
        if (wasOccupied && !powerUp.occupied) this.enemies.clearFrenzyTimer();
      }
      const pickupAward = powerUp.stepScorePopup(alternateOamOffset, this.enemySpriteOffsets[5]);
      if (pickupAward !== void 0) {
        if (pickupAward === "points") this.powerUpScore += 1e3;
        else if (typeof pickupAward === "number") this.powerUpScore += pickupAward;
        else this.powerUpLives++;
        this.vramBuffer1.addScoreAndCoinWrite();
      }
      this.player.updateSwimAnimation(actorButtons);
      this.player.updateFireballThrow(throwButtons);
      const artworkBeforeLateHits = this.player.canTakeEnemyHit ? snapshotPlayerArtwork(this.player) : void 0;
      this.blockObjects.step(phase, this.scrollX, walkingToCastle, this.blockSpriteOffsets);
      this.blockObjects.miscObjects.step(phase, scrollAmount, this.scrollX, this.player, this.miscSpriteBases);
      this.enemies.stepCannons(this.scrollX, this.player, timersRunning, !scriptedMovement, phase, this.enemySpriteOffsets);
      if (this.player.isDying || this.player.isInjuryBlinking) this.postDrawHitArtwork = artworkBeforeLateHits;
      if (this.area.areaType === AreaType.Water) this.processWhirlpools(phase);
      if (flagpole && this.flagpoleOwnsSlot && this.player.state === PlayerState.Climbing) {
        const previousScore = flagpole.score;
        powerUp.yPositionFraction = flagpole.step(this.player.y, powerUp.yPositionFraction, this.glitches.flagpoleGlitch);
        if (flagpole.score !== previousScore) this.vramBuffer1.addScoreAndCoinWrite();
      }
      this.nextFlagpoleSprite = this.flagpoleOwnsSlot ? flagpole?.sprite(this.scrollX, this.enemySpriteOffsets[5]) : void 0;
      const fireFlowerEnding = fireFlowerTransition && !this.player.isChangingToFire;
      this.playerPalette = this.player.paletteWithStar(fireFlowerEnding ? 0 : this.queuedStarPalette);
      const timerMusic = this.runGameTimer();
      if (!deathHoldsInput && this.player.isDying) this.stageTransitionContact(transitionContactDraw, "death");
      else if (!wasInjuryBlinking && this.player.isInjuryBlinking) this.stageTransitionContact(transitionContactDraw, "injury");
      else if (!transforming && (this.player.isGrowingFromMushroom || this.player.isChangingToFire) && this.entranceSpriteUploadPending !== "injury") {
        this.stageTransitionContact(transitionContactDraw, "growth");
      }
      if (this.entranceSpriteUploadPending === void 0 && (wasThrowing || this.playerArtwork.throwingRows !== 0)) {
        this.stageTransitionContact(transitionContactDraw, "throw");
      }
      if ((phase & 7) === 0 && this.vramBuffer1.tryAddColorWrite()) {
        this.colorWroteThisStep = true;
        this.pendingBackgroundColor = ColorRotatePalette[this.colorRotationIndex];
        this.colorRotationIndex = (this.colorRotationIndex + 1) % ColorRotatePalette.length;
      }
      const areaMusic = collected === "star" ? StarPowerMusic : this.player.y < 256 && this.player.starIntervalsRemaining === 4 && intervalPhase === 0 ? this.musicTrack : void 0;
      if (!this.deathMusicRequested && (this.player.isDying || this.player.y >= 256 && !this.area.header.cloudTypeOverride)) {
        this.deathMusicRequested = true;
        eventMusic = DeathMusic;
      }
      this.queuedStarPalette = this.player.starPaletteForFrame(phase);
      this.columnStream.step(scrollAmount, !this.blockObjects.hasPendingRemoval);
      eventMusic ??= timerMusic;
      return areaMusic === void 0 && eventMusic === void 0 ? void 0 : { areaMusic, eventMusic };
    }
    checkCastleLoop() {
      if (!this.parser.loopCommand || this.parser.currentColumnPos !== 0) return;
      const multiLoop = this.worldNumber === World7;
      const checkpoints = multiLoop ? WORLD_SEVEN_CASTLE_LOOPS : this.worldNumber === World8 ? WORLD_EIGHT_CASTLE_LOOPS : WORLD_FOUR_CASTLE_LOOPS;
      const checkpoint = checkpoints.find((loop) => loop.page === this.parser.currentPageLoc);
      if (!checkpoint) return;
      this.parser.clearLoopCommand();
      const correct = (this.player.y & 255) === checkpoint.y && this.player.state === PlayerState.Grounded;
      if (multiLoop) {
        if (correct) this.multiLoopCorrect++;
        if (++this.multiLoopPasses < 3) return;
        const allCorrect = this.multiLoopCorrect === 3;
        this.multiLoopPasses = this.multiLoopCorrect = 0;
        if (allCorrect) return;
      } else if (correct) return;
      this.parser.rewindLoop(checkpoint.offset);
      this.player.x -= 1024;
      this.scrollX -= 1024;
      return this.scrollX;
    }
    processWhirlpools(phase) {
      const { x, y } = this.player;
      let center;
      for (let i = this.whirlpools.length - 1; i >= 0; i--) {
        const { left, length } = this.whirlpools[i];
        if ((left >> 8 & 255) !== 0 && x >= left && x <= left + length) {
          center = left + (length >> 1);
          break;
        }
      }
      if (this.player.applyWhirlpool(center, (phase & 1) !== 0)) this.preWhirlpoolY = y;
    }
    scrollFromPlayer(displacement = this.savedScrollDisplacement) {
      const combinedDisplacement = displacement + this.platformDisplacement;
      this.savedScrollDisplacement = combinedDisplacement;
      this.platformDisplacement = 0;
      if (this.scrollLocked) return 0;
      const amount = getScrollAmount(this.spriteX & 255, combinedDisplacement, this.player.sideCollisionTimer);
      this.scrollX += amount;
      return amount;
    }
    tryHandleAxeContact() {
      const contact = this.player.axeContact;
      if (!contact) return false;
      this.blockObjects.clearMetatile(contact.column, contact.row);
      this.castleEndTask = "bridgeCollapse";
      this.fireballs.hideSprites();
      return true;
    }
    stepCastleEnd(buttons, nmiFrame) {
      const walking = this.castleEndTask === "victoryWalk";
      this.entranceSpriteUploadPending = "victory";
      this.axeContactFrame = false;
      if (!walking) this.player.tickFrameWithoutMovement(true);
      let eventMusic;
      if (this.castleEndTask === "bridgeCollapse") {
        const result = this.enemies.stepBridgeCollapse(this.scrollX, this.player, nmiFrame, this.enemySpriteOffsets);
        if (result === "finished") {
          this.castleEndTask = "setupVictory";
          eventMusic = Silence;
        } else if (result !== void 0) {
          this.blockObjects.queueBlankMetatile((result & 31) >> 1, result - 8320 >> 6);
        }
      } else if (this.castleEndTask === "setupVictory") {
        this.victoryDestinationPage = (this.scrollX + 255 >> 8) + 1;
        this.castleEndTask = "victoryWalk";
        eventMusic = EndOfCastleMusic;
      } else if (walking) {
        this.stepVictoryWalk();
      } else if (this.castleEndTask === "victoryMessages") {
        eventMusic = this.stepVictoryMessages();
      }
      if (this.isWorldEnding(buttons)) {
        this.enemies.hideSprites();
      } else if (this.castleEndTask !== "bridgeCollapse") {
        this.enemies.stepVictory(this.scrollX, this.tasks.remainingTasks, this.player, this.spriteX, nmiFrame, this.enemySpriteOffsets);
      }
      this.player.updateVictoryArtwork(walking);
      if (this.player.isSpriteVisible) this.spriteX = this.player.x - this.scrollX;
      this.playerPalette = this.queuedStarPalette;
      return eventMusic === void 0 ? void 0 : { eventMusic };
    }
    stepVictoryWalk() {
      const destination = this.victoryDestinationPage;
      const walking = this.player.x >> 8 !== destination || (this.player.x & 255) < 96;
      const buttons = walking ? Right_Dir : 0;
      let playerScroll = 0;
      this.player.step(this.parser.blockBuffer, buttons, (displacement) => {
        playerScroll = this.scrollFromPlayer(displacement);
        return { minX: this.scrollX, maxX: this.scrollX + 239 };
      }, this.blockObjects, void 0, false, false, true);
      const touchedAxe = this.tryHandleAxeContact();
      let forcedScroll = 0;
      if (this.scrollX >> 8 !== destination) {
        const fraction = this.victoryScrollFraction + 128;
        forcedScroll = 1 + (fraction >> 8);
        this.victoryScrollFraction = fraction & 255;
        this.scrollX += forcedScroll;
        this.player.clampToViewport(this.scrollX, this.scrollX + 239, buttons);
      } else if (!walking && !touchedAxe) {
        this.castleEndTask = "victoryMessages";
      }
      this.columnStream.step(playerScroll + forcedScroll, forcedScroll !== 0 && !this.blockObjects.hasPendingRemoval);
    }
    stepVictoryMessages() {
      const finalWorld = this.worldNumber === World8;
      const ticks = this.victoryMessageTicks;
      const beat = Math.floor(ticks / VICTORY_MESSAGE_BEAT);
      let eventMusic;
      if (ticks % VICTORY_MESSAGE_BEAT === 0) {
        this.pendingVictoryMessage = (finalWorld ? PRINCESS_MESSAGE_BEATS : RETAINER_MESSAGE_BEATS)[beat];
        if (finalWorld && beat === 3) eventMusic = VictoryMusic;
      }
      if (!finalWorld && beat === 4 || ++this.victoryMessageTicks === 7 * VICTORY_MESSAGE_BEAT) {
        if (this.glitches.frameRule21) {
          this.worldEndTimer = 6;
        } else {
          this.worldEndTimer = 0;
          this.worldEndDelayFrames = 6 * (INTERVAL_TIMER_RELOAD + 1);
        }
        this.castleEndTask = "endWorld";
      }
      return eventMusic;
    }
    resolveMusicGates(eventMusicActive) {
      if (!eventMusicActive) {
        const exitSlot = this.castleExitCheckSlot;
        if (exitSlot !== void 0) {
          this.castleFlagTask = "areaReady";
          for (const [slot, draw] of this.stagedCastleFlagDraws) {
            if (slot > exitSlot) this.nextCastleFlagSprites = this.nextCastleFlagSprites.filter((sprite) => sprite !== draw);
          }
        }
        if (this.lifeLossCheckPending) this.lifeLossReady = true;
      }
      this.castleExitCheckSlot = void 0;
      this.lifeLossCheckPending = false;
    }
    runCastleFlagTask(slot, phase) {
      const flag = this.enemies.castleFlagAt(slot);
      if (this.parser.castleFlagColumn === void 0 || !flag) return false;
      if (this.castleFlagTask === "selectFireworks") {
        const lastDigit = (this.timeRemaining ?? 0) % 10;
        this.fireworksRemaining = lastDigit === 1 || lastDigit === 3 || lastDigit === 6 ? lastDigit : 0;
        flag.state = lastDigit === 1 ? 5 : lastDigit === 3 ? 3 : 0;
        this.castleFlagTask = "awardTime";
        return false;
      } else if (this.castleFlagTask === "awardTime") {
        if (this.timeRemaining === void 0 || this.timeRemaining === 0) {
          this.castleFlagTask = "raiseFlag";
        } else {
          if ((phase & 4) !== 0) this.blockObjects.queueSquareTwoCue(Sfx_TimerTick);
          this.timeRemaining--;
          this.castleScore += 50;
          this.vramBuffer1.addScoreAndTimerWrite();
        }
        return false;
      }
      let requestFirework = false;
      if (this.castleFlagTask === "raiseFlag" || this.castleFlagTask === "flagRaised") {
        const y = flag.y ?? 144;
        if ((y & 255) >= 114) {
          flag.y = y - 1;
          this.castleFlagTask = "raiseFlag";
        } else if (this.fireworksRemaining > 0 && this.fireworksRemaining < 128) {
          this.castleFlagTask = "flagRaised";
          requestFirework = true;
        } else {
          this.castleFlagTask = "areaEndDelay";
          if (this.glitches.frameRule21) {
            if (slot === 5) this.blockObjects.powerUp.intervalTimer = 6;
            else flag.intervalTimer = 6;
          } else {
            if (slot === 5) this.blockObjects.powerUp.intervalTimer = 0;
            else flag.intervalTimer = 0;
            this.areaEndDelayFrames = 6 * (INTERVAL_TIMER_RELOAD + 1);
          }
        }
      } else if (this.castleFlagTask === "areaEndDelay") {
        const interval = slot === 5 ? this.blockObjects.powerUp.intervalTimer : flag.intervalTimer;
        if (interval === 0 && this.areaEndDelayFrames === 0) this.castleExitCheckSlot ??= slot;
      } else return false;
      if (flag.x !== void 0) {
        this.stagedCastleFlagDraws.set(slot, { x: flag.x - this.scrollX, y: flag.y ?? 144, oamOffset: this.enemySpriteOffsets[slot] });
      }
      return requestFirework;
    }
    initializeFirework(slot) {
      const flagX = this.enemies.castleFlagWorldX;
      if (this.parser.castleFlagColumn === void 0 || flagX === void 0) {
        console.warn(`Cannot initialize firework in slot ${slot}: missing castle flag`);
        return;
      }
      const remaining = this.fireworksRemaining - 1 & 255;
      const index = remaining + this.fireworksPattern & 255;
      const position = FIREWORKS_OFFSETS[index];
      if (!position) {
        if (this.warnedFireworksPositionIndex !== index) {
          console.warn(`Cannot initialize firework in slot ${slot}: invalid position index ${index}`);
          this.warnedFireworksPositionIndex = index;
        }
        return;
      }
      this.warnedFireworksPositionIndex = void 0;
      const [xOffset, y] = position;
      this.fireworksRemaining = remaining;
      const burst = { x: flagX - 48 + xOffset, y, frame: 0, timer: FIREWORKS_FRAME_TICKS };
      this.fireworks.set(slot, burst);
      return burst;
    }
    retainStreamFirework(slot, { x, y }, counters) {
      this.fireworks.set(slot, { x, y, ...counters });
    }
    replaceFireworkWithRear(slot) {
      const burst = this.fireworks.get(slot);
      if (!burst) return;
      const base = this.enemySpriteOffsets[slot];
      this.nextFireworkSprites = this.nextFireworkSprites.filter((sprite) => sprite.oamOffset !== base);
      const speeds = fireworkSpeeds(burst);
      return slot === 5 ? { ...speeds, frameTimer: this.blockObjects.powerUp.enemyFrameTimer } : speeds;
    }
    runFirework(slot, screenLeftX) {
      const burst = this.fireworks.get(slot);
      if (!burst) return;
      burst.timer = burst.timer - 1 & 255;
      if (burst.timer === 0) {
        burst.timer = FIREWORKS_FRAME_TICKS;
        burst.frame = burst.frame + 1 & 255;
        if (burst.frame >= 3) {
          this.enemies.releaseFireworkSlot(slot, burst);
          if (slot === 5) this.blockObjects.powerUp.retainDisplacedMotion(fireworkSpeeds(burst));
          this.fireworks.delete(slot);
          this.blockObjects.queueSquareTwoCue(Sfx_Blast);
          this.castleScore += 500;
          this.vramBuffer1.addScoreAndTimerWrite();
          return;
        }
      }
      const x = burst.x - screenLeftX;
      this.enemies.recordPowerUpRelativeX(x & 255);
      if (burst.frame > 4) {
        if (burst.warnedPose !== burst.frame) {
          console.warn(`Cannot draw inherited firework pose ${burst.frame} in slot ${slot}`);
          burst.warnedPose = burst.frame;
        }
        return;
      }
      burst.drawn = true;
      this.nextFireworkSprites.push({ x, y: burst.y, frame: burst.frame, oamOffset: this.enemySpriteOffsets[slot] });
    }
    runGameTimer() {
      if (this.entranceActive || this.verticalPipeTicks !== void 0 || this.sideExitPhase !== void 0 || this.timeRemaining === void 0 || this.timerTicks !== 0 || this.player.isDying || this.player.y >= 256 || this.player.vineAutoClimbing) return;
      if (this.flagpole && this.flagpole.phase !== "waiting") return;
      if (this.timeRemaining === 0) {
        this.postDrawHitArtwork = snapshotPlayerArtwork(this.player);
        this.player.dieFromTimeUp();
        this.timedOut = true;
      } else {
        const warning = this.timeRemaining === 100 ? TimeRunningOutMusic : void 0;
        this.timeRemaining--;
        this.timerTicks = GAME_TIMER_TICKS;
        this.timerWroteThisStep = true;
        this.vramBuffer1.addTimerWrite();
        return warning;
      }
    }
  };

  // src/demoScript.ts
  var DemoActionData = new Uint8Array(21);
  var DemoTimingData = new Uint8Array(22);
  function loadDemoScriptData(prgRom) {
    DemoActionData.set(prgRom.subarray(832, 853));
    DemoTimingData.set(prgRom.subarray(853, 875));
  }
  var DemoEngine = class {
    constructor() {
      this.action = 0;
      this.actionTimer = 0;
    }
    /** DemoEngine: advance one frame; returns the controller byte, or undefined when the demo is over. */
    step() {
      if (this.actionTimer !== 0) {
        this.actionTimer--;
        return DemoActionData[this.action - 1];
      }
      this.action++;
      this.actionTimer = DemoTimingData[this.action - 1];
      if (this.actionTimer === 0) return void 0;
      this.actionTimer--;
      return DemoActionData[this.action - 1];
    }
    get finished() {
      return this.action >= DemoActionData.length;
    }
  };

  // src/playerSave.ts
  function createPlayerSave(worldNumber, areaNumber) {
    return {
      lives: 3,
      halfwayPage: 0,
      levelNumber: 0,
      hidden1UpAvailable: true,
      coins: 0,
      score: 0,
      worldNumber,
      areaNumber
    };
  }
  function transposePlayers(numberOfPlayers, currentPlayer, onscreen, offscreen) {
    if (numberOfPlayers === 0 || (offscreen.lives & 128) !== 0) return { currentPlayer, swapped: false };
    const saved = { ...onscreen };
    Object.assign(onscreen, offscreen);
    Object.assign(offscreen, saved);
    return { currentPlayer: currentPlayer ^ 1, swapped: true };
  }

  // src/topScore.ts
  var TopScoreStore = class {
    constructor() {
      this.digits = new Uint8Array(6);
      this.warmBootSignature = false;
    }
    /** UpdateTopScore: keep the higher of the two players' scores. */
    update(marioScore, luigiScore) {
      if (marioScore > this.value) this.set(marioScore);
      if (luigiScore > this.value) this.set(luigiScore);
      this.warmBootSignature = true;
    }
    get value() {
      let tens = 0;
      for (const digit of this.digits) tens = tens * 10 + digit;
      return tens * 10;
    }
    get warmBootValid() {
      return this.warmBootSignature;
    }
    /** Reset: a warm boot preserves the top score only if every digit is 0-9 and the signature matches. */
    reset() {
      if (!this.warmBootSignature || this.digits.some((digit) => digit > 9)) this.digits.fill(0);
    }
    set(score) {
      const tens = Math.min(Math.floor(score / 10), 999999);
      const text = String(tens).padStart(6, "0");
      for (let i = 0; i < 6; i++) this.digits[i] = Number(text[i]);
    }
  };

  // src/worldOneGame.ts
  var INTERMISSION_INTERVALS = 7;
  var INTERMEDIATE_SETUP_TICKS = 7;
  var TIME_UP_SETUP_TICKS = 6;
  var POST_PRELOAD_SCREEN_TASKS = 4;
  var PAUSE_DEBOUNCE_TICKS = 43;
  var WORLD_SELECT_DEBOUNCE_TICKS = 16;
  var DEMO_TIMER_RELOAD = 24;
  var TITLE_SETUP_TICKS = 24;
  var GAME_OVER_SCREEN_TICKS = 18;
  var INTERMEDIATE_SCREEN_TICKS = 7;
  function formatRandomRegisterHex(bytes) {
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  function parseRandomRegisterHex(hex) {
    const cleaned = hex.trim().replace(/^0x/i, "").replace(/[\s_-]+/g, "");
    if (!/^[0-9a-f]{14}$/i.test(cleaned)) return void 0;
    const bytes = new Uint8Array(7);
    for (let i = 0; i < 7; i++) {
      bytes[i] = Number.parseInt(cleaned.slice(i * 2, i * 2 + 2), 16);
    }
    return bytes;
  }
  var WorldOneGame = class {
    constructor(initialArea, areaSources = availableAreaData, glitches) {
      this.initialArea = initialArea;
      this.areaSources = areaSources;
      this.lives = 3;
      this.levelNumber = Level1;
      this.screen = "playing";
      this.scoreBeforeAttempt = 0;
      this.coinsBeforeAttempt = 0;
      this.intermissionIntervals = 0;
      this.intermissionFrameDelay = 0;
      this.intervalControl = 0;
      this.frameCounter = 0;
      this.randomRegister = createRandomRegister();
      this.estimateParams = { ...DEFAULT_NMI_ESTIMATE_PARAMS };
      this.retryPage = 0;
      this.intermissionSetupTicks = 0;
      this.uploadedPlayfield = "full";
      this.areaInitializationSilencePending = false;
      this.areaInitializedSinceStep = false;
      this.nmiOverranSinceStep = false;
      this.postPreloadScreenTicks = 0;
      this.timeUpExitPending = false;
      this.gameOverSetupPending = false;
      this.joypadMenuMask = 0;
      this.pauseTimer = 0;
      this.pauseStartGuard = false;
      this._paused = false;
      this.castleExitUploadPending = false;
      this._worldSelectUnlocked = false;
      this._selectedWorld = World1;
      this._numberOfPlayers = OnePlayerGame;
      this.worldSelectTimer = 0;
      this.currentWorld = World1;
      this.areaNumber = 0;
      this._currentPlayer = 0;
      this.onscreenSave = createPlayerSave(World1, 0);
      this.offscreenSave = createPlayerSave(World1, 0);
      this.topScoreStore = new TopScoreStore();
      this.demoTimer = DEMO_TIMER_RELOAD;
      this.demoActive = false;
      this.titleSetupTicks = 0;
      this.gameOverScreenTimer = 0;
      this.intermediateScreenTimer = 0;
      this.continueWorld = World1;
      this.swappedForRetry = false;
      this.titleColorRotationIndex = 0;
      this._titlePalette3Color = ColorRotatePalette[0];
      this.fireballSlotStates = [
        { xPositionFraction: 0, yPositionFraction: 0, yMoveForce: 0 },
        { xPositionFraction: 0, yPositionFraction: 0, yMoveForce: 0 }
      ];
      this.glitches = createGlitchToggles(glitches);
      this.checkpointArea = initialArea;
      this.attempt = new AreaAttempt(
        initialArea,
        0,
        true,
        this.worldNumber,
        this.areaNumber,
        this.randomRegister,
        { estimateParams: this.estimateParams, glitches: this.glitches }
      );
    }
    setGlitches(patch) {
      Object.assign(this.glitches, patch);
    }
    /**
     * Replaces the NMI cycle-estimate parameters. The live attempt picks them
     * up immediately: subsystems report work counts and the attempt prices
     * them at evaluation time, so no subsystem state needs rebuilding.
     */
    setEstimateParams(params) {
      this.estimateParams = params;
      this.attempt.estimateParams = params;
    }
    /** Reset: warm boot preserves the top score; everything else restarts at the title screen. */
    reset() {
      this.topScoreStore.reset();
      this._worldSelectUnlocked = false;
      this._selectedWorld = World1;
      this.worldSelectTimer = 0;
      this.gameOverScreenTimer = 0;
      this.intermediateScreenTimer = 0;
      this.continueWorld = World1;
      this.resetTitle();
    }
    get worldNumber() {
      return this.currentWorld;
    }
    get currentAreaNumber() {
      return this.areaNumber;
    }
    get worldSelectUnlocked() {
      return this._worldSelectUnlocked;
    }
    get selectedWorld() {
      return this._selectedWorld;
    }
    get numberOfPlayers() {
      return this._numberOfPlayers;
    }
    /** Top score shown on the title screen (UpdateTopScore, run every NMI). */
    get topScore() {
      return this.topScoreStore.value;
    }
    get currentPlayer() {
      return this._currentPlayer;
    }
    get isLuigi() {
      return this._currentPlayer === 1;
    }
    get demoTimerRemaining() {
      return this.demoTimer;
    }
    get inDemo() {
      return this.demoActive;
    }
    get continueWorldNumber() {
      return this.continueWorld;
    }
    get onscreenPlayerSave() {
      return this.onscreenSave;
    }
    get offscreenPlayerSave() {
      return this.offscreenSave;
    }
    get score() {
      return this.swappedForRetry ? this.scoreBeforeAttempt : this.scoreBeforeAttempt + this.attempt.score;
    }
    get coins() {
      return this.swappedForRetry ? this.coinsBeforeAttempt % 100 : (this.coinsBeforeAttempt + this.attempt.blockObjects.coins) % 100;
    }
    get time() {
      return this.screen === "playing" ? this.attempt.time : void 0;
    }
    get hudScore() {
      if (this.demoActive) return 0;
      if (this.swappedForRetry) return this.scoreBeforeAttempt;
      if (this.visibleIntermissionCard !== void 0) return this.score;
      return this.scoreBeforeAttempt + this.attempt.uploadedScore;
    }
    get hudCoins() {
      if (this.demoActive) return 0;
      if (this.swappedForRetry) return this.coinsBeforeAttempt % 100;
      if (this.visibleIntermissionCard !== void 0) return this.coins;
      return (this.coinsBeforeAttempt + this.attempt.uploadedCoins) % 100;
    }
    /** Player name for 2-player TIME UP / GAME OVER cards (`CheckPlayerName`). */
    get intermissionPlayerName() {
      if (this._numberOfPlayers === OnePlayerGame) return void 0;
      const isTimeUpSwap = this.visibleIntermissionCard === "timeUp" && this.swappedForRetry;
      const player = isTimeUpSwap ? this._currentPlayer ^ 1 : this._currentPlayer;
      return player === 1 ? "LUIGI" : "MARIO";
    }
    get hudTime() {
      return this.screen === "playing" ? this.attempt.hudTime : void 0;
    }
    get displayHud() {
      return this.outgoingPlayfieldDisplay?.hud ?? {
        score: this.hudScore,
        coins: this.hudCoins,
        time: this.hudTime,
        worldNumber: this.screen === "title" ? this._selectedWorld : this.worldNumber,
        levelNumber: this.screen === "title" ? Level1 : this.levelNumber,
        playerName: this.isLuigi ? "LUIGI" : "MARIO"
      };
    }
    isDisplayHudEqual(values) {
      const outgoing = this.outgoingPlayfieldDisplay?.hud;
      if (outgoing !== void 0) {
        return values.score === outgoing.score && values.coins === outgoing.coins && values.time === outgoing.time && values.worldNumber === outgoing.worldNumber && values.levelNumber === outgoing.levelNumber && values.playerName === outgoing.playerName;
      }
      const worldNumber = this.screen === "title" ? this._selectedWorld : this.worldNumber;
      const levelNumber = this.screen === "title" ? Level1 : this.levelNumber;
      const playerName = this.isLuigi ? "LUIGI" : "MARIO";
      return values.score === this.hudScore && values.coins === this.hudCoins && values.time === this.hudTime && values.worldNumber === worldNumber && values.levelNumber === levelNumber && values.playerName === playerName;
    }
    get titlePalette3Color() {
      return this._titlePalette3Color;
    }
    get nextArea() {
      return this.pendingArea;
    }
    get paused() {
      return this._paused;
    }
    get preparingIntermission() {
      return this.intermissionSetupTicks > 0;
    }
    get preloadingArea() {
      return this.areaPreload === "loading";
    }
    get visibleIntermissionCard() {
      return this.readyIntermissionCard === void 0 ? void 0 : this.uploadedIntermissionCard;
    }
    get visibleIntermissionPlayer() {
      const card = this.visibleIntermissionCard;
      return !this.preloadingArea && (card === "retry" || card === "areaIntro");
    }
    get visiblePlayfield() {
      if (this.outgoingPlayfieldDisplay) return "full";
      if (this.screen === "title" && this.demoActive) return "full";
      return this.screen === "playing" ? this.uploadedPlayfield : void 0;
    }
    get playfieldAttempt() {
      return this.outgoingPlayfieldDisplay?.attempt ?? this.attempt;
    }
    get readyIntermissionCard() {
      const { screen } = this;
      if (this.preparingIntermission || screen === "playing" || screen === "title" || screen === "areaTransition") return;
      return screen;
    }
    step(buttons = 0, eventMusicActive = false, buttons2 = 0) {
      const cues = this.advance(buttons, buttons2);
      this.attempt.resolveMusicGates(eventMusicActive);
      return cues;
    }
    stepWithAudio(buttons, audio, buttons2 = 0) {
      const cues = this.advance(buttons, buttons2);
      audio.step(cues, this.screen === "playing" ? this.attempt : void 0, this.paused);
      this.attempt.resolveMusicGates(audio.eventMusicActive);
      return cues;
    }
    get initializedAreaOnLastStep() {
      return this.areaInitializedSinceStep;
    }
    get nmiOverranOnLastStep() {
      return this.nmiOverranSinceStep;
    }
    get frameCounterValue() {
      return this.frameCounter;
    }
    get intervalControlValue() {
      return this.intervalControl;
    }
    get randomRegisterHex() {
      return formatRandomRegisterHex(this.randomRegister);
    }
    /** Sets post-InitializeGame title state right before the first ScreenRoutines NMI on hardware power-on. */
    preparePowerOnTitle(options = {}) {
      this.screen = "title";
      const ic = options.intervalControl ?? INTERVAL_TIMER_RELOAD;
      this.intervalControl = Math.max(0, Math.min(INTERVAL_TIMER_RELOAD, Math.floor(ic)));
      this.frameCounter = (options.frameCounter ?? 0) & 255;
      const seed = createRandomRegister();
      if (options.prngSeed) {
        seed.set(options.prngSeed.subarray(0, seed.length));
      }
      this.randomRegister.set(seed);
      const shifts = Math.max(0, Math.floor(options.prngInitialShifts ?? 1));
      for (let i = 0; i < shifts; i++) {
        advanceRandomRegister(this.randomRegister);
      }
      this.titleSetupTicks = Math.max(0, Math.floor(options.titleSetupTicks ?? TITLE_SETUP_TICKS));
      this.joypadMenuMask = 0;
      this.demoTimer = DEMO_TIMER_RELOAD;
      this.demoEngine = void 0;
      this.demoActive = false;
      this.worldSelectTimer = 0;
      this.titleColorRotationIndex = 0;
      this._titlePalette3Color = ColorRotatePalette[0];
      this._worldSelectUnlocked = options.worldSelectUnlocked === true;
      this.areaInitializedSinceStep = false;
      this.nmiOverranSinceStep = false;
    }
    advance(buttons, buttons2 = 0) {
      this.areaInitializedSinceStep = false;
      this.nmiOverranSinceStep = false;
      const cues = this.advanceGameplay(buttons, buttons2);
      if (this.screen === "playing" && !this._paused && !this.areaInitializedSinceStep && this.glitches.nmiLagFrames) {
        this.nmiOverranSinceStep = this.attempt.estimatedNmiOverran;
      }
      if (!cues) return;
      if (cues.squareOne !== void 0 || cues.squareTwo !== void 0 || cues.noise !== void 0 || cues.eventMusic !== void 0 || cues.areaMusic !== void 0 && cues.areaMusic !== Silence) {
        return { ...cues, queueForNextSoundPass: true };
      }
      return cues;
    }
    advanceGameplay(buttons, buttons2 = 0) {
      let pad1OrTitle = this.screen === "title" ? buttons | buttons2 : buttons;
      if (this.outgoingPlayfieldDisplay) {
        if (this.outgoingPlayfieldDisplay.uploadPending) {
          this.outgoingPlayfieldDisplay.attempt.upload();
          this.outgoingPlayfieldDisplay.uploadPending = false;
        } else {
          this.outgoingPlayfieldDisplay = void 0;
        }
      }
      this.uploadedIntermissionCard = this.preloadingArea ? void 0 : this.readyIntermissionCard;
      this.uploadedPlayfield = this.screen !== "playing" ? void 0 : this.attempt.awaitingEntranceSetup ? "background" : "full";
      const menuButtons = pad1OrTitle & (Start_Button | Select_Button);
      if ((menuButtons & this.joypadMenuMask) !== 0) pad1OrTitle &= ~menuButtons;
      else this.joypadMenuMask = menuButtons;
      const pressedStart = (pad1OrTitle & Start_Button) !== 0;
      buttons = this.screen === "title" ? pad1OrTitle : this._currentPlayer === 1 ? buttons2 : pad1OrTitle;
      if (!this.demoActive) {
        const marioScore = this._currentPlayer === 0 ? this.score : this.offscreenSave.score;
        const luigiScore = this._currentPlayer === 1 ? this.score : this.offscreenSave.score;
        this.topScoreStore.update(marioScore, luigiScore);
      }
      if (this.screen === "playing") {
        this.attempt.upload();
        if (!this.pendingArea && !this.attempt.pipeTransitionComplete && !this.attempt.cloudExitComplete) {
          if (this.pauseTimer > 0) this.pauseTimer--;
          else if (!pressedStart) this.pauseStartGuard = false;
          else if (!this.pauseStartGuard) {
            this._paused = !this._paused;
            this.pauseTimer = PAUSE_DEBOUNCE_TICKS;
            this.pauseStartGuard = true;
          }
        }
      }
      const paused = this.screen === "playing" && this._paused;
      const finalLifeScreen = this.lives === 0 && (this.screen === "timeUp" || this.screen === "gameOver");
      const timersRunning = this.screen === "playing" ? this.attempt.player.timersRunOnNextTick : !finalLifeScreen || this.attempt.player.tickDeathTimer() === 0;
      const intervalEdge = !paused && timersRunning && --this.intervalControl < 0;
      if (!paused && timersRunning && this.intermissionFrameDelay > 0) this.intermissionFrameDelay--;
      if (intervalEdge) {
        this.intervalControl = INTERVAL_TIMER_RELOAD;
        if (this.intermissionIntervals > 0) this.intermissionIntervals--;
        if (this.demoTimer > 0) this.demoTimer--;
        if (this.gameOverScreenTimer > 0) this.gameOverScreenTimer--;
        if (this.intermediateScreenTimer > 0) this.intermediateScreenTimer--;
      } else if (!paused && !pressedStart && this.screen === "gameOver" && this.gameOverScreenTimer > 0 && !this.preparingIntermission && this.attempt.player.deathHoldActive) {
        if (--this.intervalControl < 0) {
          this.intervalControl = INTERVAL_TIMER_RELOAD;
          this.gameOverScreenTimer--;
        }
      }
      if (this.screen === "gameOver" && this.gameOverScreenTimer === 0 && !this.preparingIntermission && !this.gameOverSetupPending) {
        this.terminateGame(false);
        return { eventMusic: Silence };
      }
      if (!paused) this.frameCounter = this.frameCounter + 1 & 255;
      advanceRandomRegister(this.randomRegister);
      if (paused) return void 0;
      if (this.screen === "playing") this.attempt.shuffleSpriteOffsets();
      const setupGameOver = this.gameOverSetupPending;
      this.gameOverSetupPending = false;
      if (this.preparingIntermission) {
        if (--this.intermissionSetupTicks === 0) {
          if (this.screen === "areaTransition") this.areaPreload = "pending";
          else if (this.screen !== "gameOver") this.startIntermissionDelay();
          else this.gameOverScreenTimer = GAME_OVER_SCREEN_TICKS;
        }
        if (this.areaInitializationSilencePending) {
          this.areaInitializationSilencePending = false;
          return this.initializeAreaTiming();
        }
      } else if (this.screen === "title") {
        if (this.worldSelectTimer > 0) this.worldSelectTimer--;
        if (this.titleSetupTicks > 0) {
          this.titleSetupTicks--;
          return void 0;
        }
        if ((this.frameCounter & 7) === 0) {
          this._titlePalette3Color = ColorRotatePalette[this.titleColorRotationIndex];
          this.titleColorRotationIndex = (this.titleColorRotationIndex + 1) % ColorRotatePalette.length;
        }
        if (this.demoActive) {
          if ((buttons & (Start_Button | Select_Button | B_Button)) !== 0) {
            this.resetTitle();
          } else {
            const demoButtons = this.demoEngine?.step();
            if (demoButtons === void 0) this.resetTitle();
            else this.stepDemo(demoButtons);
          }
        } else if (this.pendingArea) {
          this.loadRequestedArea(this.pendingArea, true);
        } else if (pressedStart && (buttons === Start_Button || buttons === (A_Button | Start_Button))) {
          if (this.demoTimer === 0) this.resetTitle();
          else this.startFromTitle(buttons === (A_Button | Start_Button));
        } else if (this.demoTimer === 0) {
          this.demoEngine = new DemoEngine();
          this.demoActive = true;
          renderTitleScreen(this.attempt.world, this._numberOfPlayers, this.topScore, this.attempt.world);
          const demoButtons = this.demoEngine.step();
          if (demoButtons === void 0) this.resetTitle();
          else this.stepDemo(demoButtons);
        } else if (this.worldSelectUnlocked && buttons === B_Button && this.worldSelectTimer === 0) {
          this._selectedWorld = this._selectedWorld + 1 & World8;
          this.worldSelectTimer = WORLD_SELECT_DEBOUNCE_TICKS;
        } else if (buttons === Select_Button && this.worldSelectTimer === 0) {
          this.demoTimer = DEMO_TIMER_RELOAD;
          this._numberOfPlayers = this._numberOfPlayers === OnePlayerGame ? TwoPlayerGame : OnePlayerGame;
          this.worldSelectTimer = WORLD_SELECT_DEBOUNCE_TICKS;
        }
      } else if (this.screen === "gameOver") {
        if (pressedStart && !this.preparingIntermission) {
          this.terminateGame(true);
          return { eventMusic: Silence };
        } else if (this.gameOverScreenTimer === 0) {
          this.terminateGame(false);
          return { eventMusic: Silence };
        }
      } else if (this.screen === "retry" || this.screen === "areaIntro") {
        if (this.intermediateScreenTimer === 0 && this.intermissionIntervals === 0 && this.intermissionFrameDelay === 0) this.stepAreaPreload();
      } else if (this.screen === "areaTransition") {
        if (this.intermissionIntervals === 0 && this.intermissionFrameDelay === 0) this.stepAreaPreload();
      } else if (this.screen === "timeUp") {
        if (this.timeUpExitPending) {
          this.timeUpExitPending = false;
          this.screen = this.lives > 0 ? "retry" : "gameOver";
          if (this.screen === "retry") {
            this.startIntermissionDelay(true);
          } else {
            this.intermissionIntervals = 0;
            this.intermissionFrameDelay = 0;
            this.gameOverScreenTimer = GAME_OVER_SCREEN_TICKS;
          }
        } else if (this.intermissionIntervals === 0 && this.intermissionFrameDelay === 0) {
          this.startIntermissionDelay();
          this.timeUpExitPending = true;
        }
      } else if (this.attempt.castleFlagTask === "areaReady") {
        const firstRequest = this.pendingArea === void 0;
        const finalWalk = firstRequest && this.attempt.flagpole?.phase === "finished";
        const cues = finalWalk ? this.stepAttempt(buttons) : void 0;
        const outgoing = finalWalk ? { attempt: this.attempt, hud: this.displayHud, uploadPending: false } : void 0;
        const armHidden1Up = this.levelNumber === Level3 && (this.attempt.blockObjects.coins & 255) >= Hidden1UpCoinAmts[this.worldNumber];
        const request = this.requestArea(this.areaNumber + 1, this.levelNumber + 1);
        const uploadedOnThisTick = this.castleExitUploadPending;
        this.castleExitUploadPending = firstRequest && this.attempt.hasPendingCastleExitUpload;
        if (!this.castleExitUploadPending && this.loadRequestedArea(request, true, armHidden1Up)) {
          this.outgoingPlayfieldDisplay = outgoing;
          if (uploadedOnThisTick) {
            this.intermissionSetupTicks--;
            return this.initializeAreaTiming();
          }
          this.areaInitializationSilencePending = true;
        }
        if (firstRequest) return { ...cues, eventMusic: Silence };
      } else if (this.attempt.pipeTransitionComplete) {
        const firstRequest = this.pendingArea === void 0;
        const introComplete = this.attempt.pipeIntroPhase === "complete";
        const warpWorld = !introComplete && this.attempt.verticalPipeComplete ? this.attempt.warpDestinationWorld : void 0;
        const warp = warpWorld !== void 0;
        const request = warp ? this.requestArea(0, Level1, warpWorld) : introComplete ? this.requestArea(this.areaNumber + 1, this.levelNumber) : this.requestEntranceDestination(this.attempt.sideExitPhase === "complete" ? "pipeExit" : "pipe");
        if (this.loadRequestedArea(request, warp, warp)) {
          if (firstRequest) {
            this.intermissionSetupTicks--;
          }
          return this.initializeAreaTiming();
        }
      } else if (this.attempt.player.vineAscentComplete || this.attempt.cloudExitComplete) {
        const firstRequest = this.pendingArea === void 0;
        const cloudReturn = this.attempt.cloudExitComplete;
        const request = this.requestEntranceDestination(cloudReturn ? "cloudReturn" : "vine");
        if (this.loadRequestedArea(request, false)) {
          if (cloudReturn) {
            if (firstRequest) this.intermissionSetupTicks--;
            return this.initializeAreaTiming();
          }
          this.areaInitializationSilencePending = true;
          return { holdAreaMusic: true };
        }
      } else if (this.attempt.lifeLossReady) {
        if (this.demoActive) {
          this.resetTitle();
          return void 0;
        }
        this.outgoingPlayfieldDisplay = { attempt: this.attempt, hud: this.displayHud, uploadPending: false };
        this.lives--;
        if (this.lives > 0) {
          const halfwayPage = getHalfwayPage(this.worldNumber, this.levelNumber);
          this.retryPage = this.attempt.scrollX >= halfwayPage * 256 ? halfwayPage : 0;
          this.areaInitializationSilencePending = true;
          this.syncSave(this.onscreenSave);
          const { swapped, currentPlayer } = transposePlayers(
            this._numberOfPlayers,
            this._currentPlayer,
            this.onscreenSave,
            this.offscreenSave
          );
          this._currentPlayer = currentPlayer;
          if (swapped) {
            this.restoreOnscreenSave();
          }
        } else {
          this.attempt.player.tickDeathTimer();
        }
        this.gameOverSetupPending = this.lives === 0;
        this.screen = this.attempt.timedOut ? "timeUp" : this.lives > 0 ? "retry" : "gameOver";
        if (this.screen === "retry") this.intermediateScreenTimer = INTERMEDIATE_SCREEN_TICKS;
        if (!this.preparingIntermission) {
          this.intermissionSetupTicks = this.screen === "timeUp" ? TIME_UP_SETUP_TICKS : INTERMEDIATE_SETUP_TICKS;
          this.intermissionIntervals = 0;
          this.intermissionFrameDelay = 0;
        }
        return { eventMusic: Silence };
      } else {
        const waitingForNextWorld = this.pendingArea !== void 0 && this.attempt.isWorldEnding(buttons);
        let cues = waitingForNextWorld ? void 0 : this.stepAttempt(buttons);
        if (this.attempt.isWorldEnding(buttons)) {
          const outgoing = { attempt: this.attempt, hud: this.displayHud, uploadPending: true };
          if (this.worldNumber < World8) {
            if (this.loadRequestedArea(this.requestArea(0, Level1, this.worldNumber + 1), true)) {
              this.outgoingPlayfieldDisplay = outgoing;
              this.areaInitializationSilencePending = true;
              cues = { ...cues, holdAreaMusic: true };
            }
          } else {
            this.outgoingPlayfieldDisplay = outgoing;
            this._worldSelectUnlocked = true;
            this.lives = 0;
            this.showWorldSelect();
            this.worldSelectTimer = WORLD_SELECT_DEBOUNCE_TICKS;
            cues = { ...cues, eventMusic: Silence };
          }
        }
        return cues;
      }
      return setupGameOver ? { eventMusic: GameOverMusic } : void 0;
    }
    initializeAreaTiming() {
      this.frameCounter = 0;
      this.joypadMenuMask = 0;
      this.areaInitializedSinceStep = true;
      return { areaMusic: Silence };
    }
    stepAreaPreload() {
      if (this.areaPreload === void 0) {
        this.areaPreload = "pending";
        return;
      }
      if (this.areaPreload === "pending") {
        if (this.screen === "retry") {
          const swapped = this.swappedForRetry;
          this.swappedForRetry = false;
          if (!swapped) {
            this.scoreBeforeAttempt = this.score;
            this.coinsBeforeAttempt = this.coins;
            this.syncSave(this.onscreenSave);
          }
          const hidden1Up = swapped ? this.onscreenSave.hidden1UpAvailable : this.attempt.hidden1UpAvailable;
          this.startAttempt(this.checkpointArea, this.retryPage, hidden1Up, {
            retry: true,
            previousTime: this.attempt.timerDigits,
            deferPreload: true
          });
        }
        this.areaPreload = "loading";
      }
      if (this.postPreloadScreenTicks > 0) {
        if (--this.postPreloadScreenTicks !== 0) return;
        this.areaPreload = void 0;
        this.screen = "playing";
      } else if (!this.attempt.stepPreload()) {
        this.postPreloadScreenTicks = POST_PRELOAD_SCREEN_TASKS;
      }
    }
    stepAttempt(buttons) {
      const previousExtraLives = this.attempt.enemies.extraLives + this.attempt.powerUpLives;
      const previousCoins = this.coins;
      const music = this.attempt.step(buttons, this.intervalControl, this.frameCounter);
      const awardedLives = this.attempt.enemies.extraLives + this.attempt.powerUpLives - previousExtraLives + Number(this.coins < previousCoins);
      this.lives += awardedLives;
      this.onscreenSave.lives = this.lives;
      if (awardedLives > 0) this.attempt.blockObjects.queueSquareTwoCue(Sfx_ExtraLife);
      const squareOne = this.attempt.player.takeSquareOneCue();
      const squareTwo = this.attempt.blockObjects.takeSquareTwoCue();
      const brickNoise = this.attempt.blockObjects.takeNoiseCue();
      const enemyNoise = this.attempt.enemies.takeNoiseCue();
      const noise = brickNoise ?? enemyNoise;
      return squareOne === void 0 && squareTwo === void 0 && noise === void 0 && music === void 0 ? void 0 : { squareOne, squareTwo, noise, ...music };
    }
    showWorldSelect() {
      this._selectedWorld = World1;
      this._numberOfPlayers = OnePlayerGame;
      this.demoTimer = DEMO_TIMER_RELOAD;
      this.worldSelectTimer = 0;
      this.pendingArea = void 0;
      this.screen = "title";
    }
    /** ResetTitle: rebuild the title screen after the demo ends or a start arrives too late. */
    resetTitle() {
      this.demoTimer = DEMO_TIMER_RELOAD;
      this.demoEngine = void 0;
      this.demoActive = false;
      this.titleSetupTicks = 0;
      this.swappedForRetry = false;
      this._numberOfPlayers = OnePlayerGame;
      this._currentPlayer = 0;
      this.onscreenSave = createPlayerSave(World1, 0);
      this.offscreenSave = createPlayerSave(World1, 0);
      this.lives = 3;
      this.levelNumber = Level1;
      this.currentWorld = World1;
      this.areaNumber = 0;
      this.checkpointArea = this.initialArea;
      this.scoreBeforeAttempt = 0;
      this.coinsBeforeAttempt = 0;
      this.pendingArea = void 0;
      this.areaPreload = void 0;
      this.postPreloadScreenTicks = 0;
      this.intermissionIntervals = 0;
      this.intermissionFrameDelay = 0;
      this.intermissionSetupTicks = 0;
      this.uploadedIntermissionCard = void 0;
      this.outgoingPlayfieldDisplay = void 0;
      this.areaInitializationSilencePending = false;
      this.timeUpExitPending = false;
      this.gameOverSetupPending = false;
      this.joypadMenuMask = 0;
      this.pauseTimer = 0;
      this.pauseStartGuard = false;
      this._paused = false;
      this.frameCounter = 0;
      this.intervalControl = 0;
      this.attempt = new AreaAttempt(
        this.initialArea,
        0,
        true,
        this.worldNumber,
        this.areaNumber,
        this.randomRegister,
        { estimateParams: this.estimateParams, glitches: this.glitches }
      );
      this.screen = "title";
      this.uploadedPlayfield = void 0;
    }
    /** ChkContinue / GoContinue: Start begins World 1; A+Start continues at ContinueWorld. */
    startFromTitle(continueShortcut) {
      const world = continueShortcut ? this.continueWorld : this.selectedWorld;
      this._currentPlayer = 0;
      this.onscreenSave = createPlayerSave(world, 0);
      this.offscreenSave = createPlayerSave(world, 0);
      this.demoTimer = 0;
      this.demoEngine = void 0;
      this.demoActive = false;
      this.loadRequestedArea(this.requestArea(0, Level1, world), true);
    }
    /** DemoGameCoreRoutine: run the playing dispatch with scripted input. */
    stepDemo(buttons) {
      this.attempt.upload();
      this.attempt.shuffleSpriteOffsets();
      if (this.attempt.lifeLossReady) {
        this.resetTitle();
        return;
      }
      this.stepAttempt(buttons);
      if (this.attempt.lifeLossReady) this.resetTitle();
    }
    /** TerminateGame: swap to the other player, or save ContinueWorld and return to the title. */
    terminateGame(fromStart) {
      const deadWorld = this.currentWorld;
      this.syncSave(this.onscreenSave);
      this.onscreenSave.lives = 255;
      const { swapped, currentPlayer } = transposePlayers(
        this._numberOfPlayers,
        this._currentPlayer,
        this.onscreenSave,
        this.offscreenSave
      );
      this._currentPlayer = currentPlayer;
      if (swapped) {
        this.restoreOnscreenSave();
        this.pauseTimer = 0;
        this.pauseStartGuard = false;
        this.frameCounter = 0;
        this.screen = "retry";
        this.intermediateScreenTimer = INTERMEDIATE_SCREEN_TICKS;
        this.intermissionSetupTicks = INTERMEDIATE_SETUP_TICKS;
        this.intermissionIntervals = 0;
        this.intermissionFrameDelay = 0;
        this.areaInitializationSilencePending = true;
        return;
      }
      this.continueWorld = deadWorld;
      if (this.worldSelectUnlocked) {
        this.showWorldSelect();
        return;
      }
      if (fromStart && this._numberOfPlayers === OnePlayerGame) {
        this.currentWorld = World1;
        this.levelNumber = Level1;
        this.areaNumber = 0;
        this.lives = 3;
        this.scoreBeforeAttempt = 0;
        this.coinsBeforeAttempt = 0;
        this.startAttempt(this.initialArea, 0, true);
        this.frameCounter = 0;
        this.screen = "playing";
        this.uploadedPlayfield = "full";
        return;
      }
      this.resetTitle();
    }
    restoreOnscreenSave() {
      this.swappedForRetry = true;
      this.lives = this.onscreenSave.lives;
      this.currentWorld = this.onscreenSave.worldNumber;
      this.levelNumber = this.onscreenSave.levelNumber;
      this.areaNumber = this.onscreenSave.areaNumber;
      this.checkpointArea = this.resolveSavedArea(this.currentWorld, this.areaNumber);
      this.scoreBeforeAttempt = this.onscreenSave.score;
      this.coinsBeforeAttempt = this.onscreenSave.coins;
      this.retryPage = this.onscreenSave.halfwayPage;
    }
    resolveSavedArea(worldNumber, areaNumber) {
      const pointer = findAreaPointer(worldNumber, areaNumber);
      return hasAreaData(pointer, this.areaSources) ? getAreaDataAddrs(pointer, this.areaSources) : this.initialArea;
    }
    syncSave(save) {
      save.lives = this.lives;
      save.halfwayPage = this.retryPage;
      save.levelNumber = this.levelNumber;
      save.worldNumber = this.currentWorld;
      save.areaNumber = this.areaNumber;
      save.coins = this.coins;
      save.score = this.score;
      save.hidden1UpAvailable = this.attempt.hidden1UpAvailable;
    }
    loadRequestedArea(request, showLivesCard, armHidden1Up = false) {
      if (!hasAreaData(request.areaPointer, this.areaSources)) return false;
      const nextArea = getAreaDataAddrs(request.areaPointer, this.areaSources);
      const newGame = this.screen === "title";
      const fromEntrance = request.entrancePage !== void 0;
      const displayLivesCard = !fromEntrance && (showLivesCard || nextArea.areaType === AreaType.Castle);
      const riseFromPipe = request.pipeExit === true || this.attempt.area.areaType === AreaType.Castle;
      const attempt = new AreaAttempt(
        nextArea,
        request.entrancePage ?? 0,
        newGame || armHidden1Up || this.attempt.hidden1UpAvailable,
        request.worldNumber,
        request.areaNumber,
        this.randomRegister,
        {
          levelNumber: request.levelNumber,
          primaryHardMode: newGame ? this.worldSelectUnlocked : this.attempt.primaryHardMode,
          form: newGame ? "small" : this.attempt.player.form,
          big: newGame ? false : this.glitches.smallFireMario ? this.attempt.player.isBig : this.attempt.player.form !== "small",
          previousTime: newGame ? void 0 : this.attempt.timerDigits,
          timerReloadRequested: !fromEntrance || this.attempt.timerReloadPending,
          runStandingEntrance: true,
          deferPreload: true,
          estimateParams: this.estimateParams,
          glitches: this.glitches,
          arrival: request.vineEntrance ? { mode: "vine" } : request.cloudReturn ? { mode: "cloudReturn" } : fromEntrance ? {
            mode: riseFromPipe ? "rise" : "drop",
            useAreaMusic: riseFromPipe
          } : void 0
        }
      );
      this.scoreBeforeAttempt = newGame ? 0 : this.score;
      this.coinsBeforeAttempt = newGame ? 0 : this.coins;
      if (newGame) {
        this.lives = 3;
        this.pauseTimer = 0;
        this.pauseStartGuard = false;
        this.areaInitializationSilencePending = true;
        this.onscreenSave = createPlayerSave(request.worldNumber, request.areaNumber);
        this.offscreenSave = createPlayerSave(request.worldNumber, request.areaNumber);
        this._currentPlayer = 0;
        this.demoTimer = 0;
        this.demoEngine = void 0;
        this.demoActive = false;
      }
      this.currentWorld = request.worldNumber;
      this.levelNumber = request.levelNumber;
      this.areaNumber = request.areaNumber;
      if (!fromEntrance) this.checkpointArea = nextArea;
      this.attempt = attempt;
      this.pendingArea = void 0;
      this.screen = displayLivesCard ? "areaIntro" : "areaTransition";
      this.intermissionSetupTicks = INTERMEDIATE_SETUP_TICKS;
      this.intermissionIntervals = 0;
      this.intermissionFrameDelay = 0;
      return true;
    }
    startIntermissionDelay(withIntermediateScreen = false) {
      if (this.glitches.frameRule21) {
        this.intermissionIntervals = INTERMISSION_INTERVALS;
        this.intermissionFrameDelay = 0;
        if (withIntermediateScreen) this.intermediateScreenTimer = INTERMEDIATE_SCREEN_TICKS;
      } else {
        this.intermissionIntervals = 0;
        this.intermediateScreenTimer = 0;
        this.intermissionFrameDelay = INTERMISSION_INTERVALS * (INTERVAL_TIMER_RELOAD + 1);
      }
    }
    requestArea(areaNumber, levelNumber, worldNumber = this.worldNumber) {
      return this.pendingArea ??= { worldNumber, levelNumber, areaNumber, areaPointer: findAreaPointer(worldNumber, areaNumber) };
    }
    requestEntranceDestination(kind) {
      if (this.pendingArea) return this.pendingArea;
      const entrance = this.attempt.enemies.entrance ?? (kind === "pipeExit" && this.worldNumber === MinusWorld ? { world: MinusWorld, areaPointer: this.attempt.area.areaPointer, page: 0 } : void 0);
      if (!entrance) {
        const transition = kind === "vine" ? "Vine" : kind === "cloudReturn" ? "Cloud return" : "Pipe";
        throw new RangeError(`${transition} transition has no active destination in the enemy stream`);
      }
      const request = {
        worldNumber: entrance.world,
        levelNumber: this.levelNumber,
        areaNumber: this.areaNumber,
        areaPointer: entrance.areaPointer,
        entrancePage: entrance.page
      };
      if (kind === "pipeExit") request.pipeExit = true;
      else if (kind === "vine") request.vineEntrance = true;
      else if (kind === "cloudReturn") request.cloudReturn = true;
      return this.pendingArea = request;
    }
    startAttempt(area, page, hidden1UpAvailable, options = {}) {
      this.fireballSlotStates = this.attempt.fireballs.getSlotStates();
      this.attempt = new AreaAttempt(area, page, hidden1UpAvailable, this.worldNumber, this.areaNumber, this.randomRegister, {
        levelNumber: this.levelNumber,
        primaryHardMode: this.attempt.primaryHardMode,
        fireballSlotStates: this.fireballSlotStates,
        estimateParams: this.estimateParams,
        glitches: this.glitches,
        ...options
      });
    }
  };

  // src/quicksave.ts
  var QUICKSAVE_SLOT_COUNT = 9;
  var STORAGE_KEY_PREFIX = "smb-quicksave-slot-";
  function serializeBootOptions(options) {
    if (!options) return void 0;
    const out = {};
    if (options.intervalControl !== void 0) out.intervalControl = options.intervalControl;
    if (options.frameCounter !== void 0) out.frameCounter = options.frameCounter;
    if (options.prngSeed !== void 0) out.prngSeedHex = formatRandomRegisterHex(options.prngSeed);
    if (options.prngInitialShifts !== void 0) out.prngInitialShifts = options.prngInitialShifts;
    if (options.titleSetupTicks !== void 0) out.titleSetupTicks = options.titleSetupTicks;
    if (options.worldSelectUnlocked !== void 0) out.worldSelectUnlocked = options.worldSelectUnlocked;
    return Object.keys(out).length > 0 ? out : void 0;
  }
  function deserializeBootOptions(serialized) {
    if (!serialized) return void 0;
    const out = {};
    if (serialized.intervalControl !== void 0) out.intervalControl = serialized.intervalControl;
    if (serialized.frameCounter !== void 0) out.frameCounter = serialized.frameCounter;
    if (serialized.prngSeedHex !== void 0) {
      const parsed = parseRandomRegisterHex(serialized.prngSeedHex);
      if (parsed) out.prngSeed = parsed;
    }
    if (serialized.prngInitialShifts !== void 0) out.prngInitialShifts = serialized.prngInitialShifts;
    if (serialized.titleSetupTicks !== void 0) out.titleSetupTicks = serialized.titleSetupTicks;
    if (serialized.worldSelectUnlocked !== void 0) out.worldSelectUnlocked = serialized.worldSelectUnlocked;
    return out;
  }
  function parseSerializedBootOptions(raw) {
    if (!raw || typeof raw !== "object") return void 0;
    const record = raw;
    const out = {};
    if (typeof record.intervalControl === "number" && Number.isFinite(record.intervalControl)) {
      out.intervalControl = Math.floor(record.intervalControl);
    }
    if (typeof record.frameCounter === "number" && Number.isFinite(record.frameCounter)) {
      out.frameCounter = Math.floor(record.frameCounter);
    }
    if (typeof record.prngSeedHex === "string" && parseRandomRegisterHex(record.prngSeedHex)) {
      out.prngSeedHex = record.prngSeedHex.trim().toLowerCase();
    }
    if (typeof record.prngInitialShifts === "number" && Number.isFinite(record.prngInitialShifts)) {
      out.prngInitialShifts = Math.floor(record.prngInitialShifts);
    }
    if (typeof record.titleSetupTicks === "number" && Number.isFinite(record.titleSetupTicks)) {
      out.titleSetupTicks = Math.floor(record.titleSetupTicks);
    }
    if (typeof record.worldSelectUnlocked === "boolean") {
      out.worldSelectUnlocked = record.worldSelectUnlocked;
    }
    return Object.keys(out).length > 0 ? out : void 0;
  }
  function quicksaveStorageKey(slot) {
    if (!Number.isInteger(slot) || slot < 1 || slot > QUICKSAVE_SLOT_COUNT) {
      throw new RangeError(`Quicksave slot must be an integer between 1 and ${QUICKSAVE_SLOT_COUNT}.`);
    }
    return `${STORAGE_KEY_PREFIX}${slot}`;
  }
  var InputHistory = class {
    constructor() {
      this.entries = [];
      this.totalFrames = 0;
      this.powerOnBoot = false;
    }
    get frameCount() {
      return this.totalFrames;
    }
    recordFrame(buttons, buttons2 = 0) {
      const mask = buttons & 255 | (buttons2 & 255) << 8;
      const last = this.entries[this.entries.length - 1];
      if (last !== void 0 && last !== "R" && last[0] === mask) {
        last[1]++;
      } else {
        this.entries.push([mask, 1]);
      }
      this.totalFrames++;
    }
    recordReset() {
      if (this.entries[this.entries.length - 1] !== "R") {
        this.entries.push("R");
      }
    }
    clear(powerOnBoot = false, bootOptions) {
      this.entries = [];
      this.totalFrames = 0;
      this.powerOnBoot = powerOnBoot;
      this.bootOptions = powerOnBoot ? serializeBootOptions(bootOptions) : void 0;
    }
    cloneEntries() {
      return this.entries.map((entry) => entry === "R" ? "R" : [entry[0], entry[1]]);
    }
    restore(entries, powerOnBoot = false, bootOptions) {
      this.entries = entries.map((entry) => entry === "R" ? "R" : [entry[0], entry[1]]);
      let frames = 0;
      for (const entry of this.entries) {
        if (entry !== "R") frames += entry[1];
      }
      this.totalFrames = frames;
      this.powerOnBoot = powerOnBoot;
      this.bootOptions = powerOnBoot ? bootOptions : void 0;
    }
  };
  function parseQuicksaveData(raw) {
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new Error("Corrupt quicksave data.");
    }
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Corrupt quicksave data.");
    }
    const record = parsed;
    if (record.version !== 1 || !Array.isArray(record.entries)) {
      throw new Error("Unsupported quicksave format.");
    }
    let totalFrames = 0;
    const entries = [];
    for (const item of record.entries) {
      if (item === "R") {
        entries.push("R");
        continue;
      }
      if (Array.isArray(item) && item.length === 2 && Number.isInteger(item[0]) && item[0] >= 0 && item[0] <= 65535 && Number.isInteger(item[1]) && item[1] > 0) {
        entries.push([item[0], item[1]]);
        totalFrames += item[1];
        continue;
      }
      throw new Error("Corrupt quicksave input history.");
    }
    const bootOptions = parseSerializedBootOptions(record.bootOptions);
    return {
      version: 1,
      frames: totalFrames,
      savedAt: typeof record.savedAt === "number" ? record.savedAt : 0,
      world: typeof record.world === "number" ? record.world : 0,
      level: typeof record.level === "number" ? record.level : 0,
      ...record.powerOnBoot === true ? { powerOnBoot: true } : {},
      ...bootOptions ? { bootOptions } : {},
      entries
    };
  }
  function saveQuicksaveSlot(slot, history, meta, storage = window.localStorage) {
    const data = {
      version: 1,
      frames: history.frameCount,
      savedAt: Date.now(),
      world: meta.world,
      level: meta.level,
      ...history.powerOnBoot ? { powerOnBoot: true } : {},
      ...history.powerOnBoot && history.bootOptions ? { bootOptions: history.bootOptions } : {},
      entries: history.cloneEntries()
    };
    storage.setItem(quicksaveStorageKey(slot), JSON.stringify(data));
    return data;
  }
  function loadQuicksaveSlot(slot, storage = window.localStorage) {
    const raw = storage.getItem(quicksaveStorageKey(slot));
    if (raw === null) return void 0;
    return parseQuicksaveData(raw);
  }
  function replayQuicksave(data, titleArea, areaTracks, eventTracks, glitches) {
    const game = new WorldOneGame(titleArea, void 0, glitches);
    if (data.powerOnBoot) game.preparePowerOnTitle(deserializeBootOptions(data.bootOptions));
    else game.screen = "title";
    const audio = new GameAudio(areaTracks, eventTracks);
    for (const entry of data.entries) {
      if (entry === "R") {
        game.reset();
        continue;
      }
      const [mask, count] = entry;
      const buttons = mask & 255;
      const buttons2 = mask >> 8 & 255;
      for (let i = 0; i < count; i++) {
        game.stepWithAudio(buttons, audio, buttons2);
      }
    }
    return { game, audio };
  }

  // src/ipsPatch.ts
  var IPS_HEADER_SIZE = 5;
  var IPS_EOF_SIZE = 3;
  var IPS_OFFSET_SIZE = 3;
  var IPS_SIZE_SIZE = 2;
  var IPS_RLE_COUNT_SIZE = 2;
  var IPS_RLE_VALUE_SIZE = 1;
  function isIpsContent(bytes) {
    return bytes.length >= IPS_HEADER_SIZE && bytes[0] === 80 && bytes[1] === 65 && bytes[2] === 84 && bytes[3] === 67 && bytes[4] === 72;
  }
  function readBigEndian(bytes, offset, size) {
    let value = 0;
    for (let i = 0; i < size; i++) value = value << 8 | bytes[offset + i];
    return value;
  }
  function requireBytes(bytes, offset, size, what) {
    if (offset + size > bytes.length) {
      throw new Error(`Truncated IPS patch: expected ${what} at offset ${offset}, but the patch ends at ${bytes.length}.`);
    }
  }
  function requireRomRange(rom, offset, length) {
    if (offset + length > rom.length) {
      throw new Error(
        `IPS patch record at offset ${offset} writes ${length} byte(s) past the end of the ${rom.length}-byte ROM.`
      );
    }
  }
  function applyIpsPatch(romBytes, patchBytes) {
    if (!isIpsContent(patchBytes)) {
      throw new Error("Invalid IPS patch: missing PATCH header.");
    }
    const patched = romBytes.slice();
    let pos = IPS_HEADER_SIZE;
    while (true) {
      if (pos + IPS_EOF_SIZE <= patchBytes.length && patchBytes[pos] === 69 && patchBytes[pos + 1] === 79 && patchBytes[pos + 2] === 70) {
        return patched;
      }
      requireBytes(patchBytes, pos, IPS_OFFSET_SIZE + IPS_SIZE_SIZE, "record header");
      const offset = readBigEndian(patchBytes, pos, IPS_OFFSET_SIZE);
      pos += IPS_OFFSET_SIZE;
      const size = readBigEndian(patchBytes, pos, IPS_SIZE_SIZE);
      pos += IPS_SIZE_SIZE;
      if (size === 0) {
        requireBytes(patchBytes, pos, IPS_RLE_COUNT_SIZE + IPS_RLE_VALUE_SIZE, "RLE record");
        const count = readBigEndian(patchBytes, pos, IPS_RLE_COUNT_SIZE);
        pos += IPS_RLE_COUNT_SIZE;
        const value = patchBytes[pos];
        pos += IPS_RLE_VALUE_SIZE;
        requireRomRange(patched, offset, count);
        patched.fill(value, offset, offset + count);
      } else {
        requireBytes(patchBytes, pos, size, "record data");
        requireRomRange(patched, offset, size);
        patched.set(patchBytes.subarray(pos, pos + size), offset);
        pos += size;
      }
    }
  }

  // src/romLoader.ts
  var INES_HEADER_SIZE = 16;
  var INES_TRAINER_SIZE = 512;
  var PRG_BANK_SIZE = 16384;
  var EXPECTED_PRG_BANKS = 2;
  var EXPECTED_CHR_BANKS = 1;
  var PRG_ROM_SIZE3 = EXPECTED_PRG_BANKS * PRG_BANK_SIZE;
  var ROM_CACHE_STORAGE_KEY = "smb-cached-rom";
  function encodeRomBase64(bytes) {
    const chunkSize = 8192;
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += chunkSize) {
      const slice = bytes.subarray(offset, offset + chunkSize);
      binary += String.fromCharCode(...slice);
    }
    return btoa(binary);
  }
  function decodeRomBase64(encoded) {
    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  function saveCachedRom(romBytes, storage = window.localStorage) {
    parseInesRom(romBytes);
    storage.setItem(ROM_CACHE_STORAGE_KEY, encodeRomBase64(romBytes));
  }
  function clearCachedRom(storage = window.localStorage) {
    storage.removeItem(ROM_CACHE_STORAGE_KEY);
  }
  function loadCachedRom(storage = window.localStorage) {
    let raw;
    try {
      raw = storage.getItem(ROM_CACHE_STORAGE_KEY);
    } catch {
      return void 0;
    }
    if (!raw) return void 0;
    try {
      const bytes = decodeRomBase64(raw);
      parseInesRom(bytes);
      return bytes;
    } catch {
      try {
        storage.removeItem(ROM_CACHE_STORAGE_KEY);
      } catch {
      }
      return void 0;
    }
  }
  function parseInesRom(romBytes) {
    if (romBytes.length < INES_HEADER_SIZE || romBytes[0] !== 78 || romBytes[1] !== 69 || romBytes[2] !== 83 || romBytes[3] !== 26) {
      throw new Error("Invalid NES ROM: missing iNES header.");
    }
    const prgBanks = romBytes[4];
    const chrBanks = romBytes[5];
    const mapperLow = romBytes[6] >> 4;
    if (prgBanks !== EXPECTED_PRG_BANKS || chrBanks !== EXPECTED_CHR_BANKS || mapperLow !== 0) {
      throw new Error(
        `Unsupported NES ROM: expected Super Mario Bros. (NROM, ${EXPECTED_PRG_BANKS}x16KB PRG, ${EXPECTED_CHR_BANKS}x8KB CHR).`
      );
    }
    const hasTrainer = (romBytes[6] & 4) !== 0;
    const prgOffset = INES_HEADER_SIZE + (hasTrainer ? INES_TRAINER_SIZE : 0);
    const chrOffset = prgOffset + PRG_ROM_SIZE3;
    const requiredSize = chrOffset + CHR_ROM_SIZE;
    if (romBytes.length < requiredSize) {
      throw new Error(`Truncated NES ROM: expected at least ${requiredSize} bytes, got ${romBytes.length}.`);
    }
    const prgRom = romBytes.subarray(prgOffset, chrOffset);
    const chrRom = romBytes.subarray(chrOffset, requiredSize);
    const titleSlice = chrRom.subarray(TITLE_SCREEN_DATA_OFFSET, TITLE_SCREEN_DATA_OFFSET + TITLE_SCREEN_DATA_LENGTH);
    if (titleSlice[0] < 32 || titleSlice[0] >= 40) {
      throw new Error("Unsupported NES ROM: CHR-ROM does not contain Super Mario Bros. title screen data.");
    }
    try {
      new Nametable().applyVramUpdates(titleSlice);
    } catch {
      throw new Error("Unsupported NES ROM: CHR-ROM does not contain Super Mario Bros. title screen data.");
    }
    return { prgRom, chrRom };
  }
  function loadRomData(romBytes) {
    loadRomDataWithPatch(romBytes);
  }
  function loadRomDataWithPatch(romBytes, patchBytes) {
    const { prgRom, chrRom } = parseInesRom(patchBytes ? applyIpsPatch(romBytes, patchBytes) : romBytes);
    const levelData = extractLevelData(prgRom);
    loadMusicData(prgRom);
    applyLevelData(levelData);
    loadAreaPointerData(prgRom);
    loadMetatileGraphics(prgRom);
    loadPaletteData(prgRom);
    loadSceneryData(prgRom);
    loadTerrainData(prgRom);
    loadVictoryMessages(prgRom);
    loadPhysicsData(prgRom);
    loadGameTimerData(prgRom);
    loadGameConstantsData(prgRom);
    loadDemoScriptData(prgRom);
    loadAreaParserData(prgRom);
    loadEnemyTablesData(prgRom);
    loadAudioTablesData(prgRom);
    loadMetatileBoundsData(prgRom);
    loadPlayerTablesData(prgRom);
    loadSpriteRendererData(prgRom);
    loadWorldTablesData(prgRom);
    loadChrBytes(chrRom);
  }

  // src/index.ts
  var canvas = document.getElementById("game");
  var frameSink = createFrameSink(canvas);
  var gameContainer = document.getElementById("game-container");
  var romOverlay = document.getElementById("rom-overlay");
  var romUploadButton = document.getElementById("rom-upload-button");
  var romFileInput = document.getElementById("rom-file-input");
  var romError = document.getElementById("rom-error");
  var movieFileInput = document.getElementById("movie-file-input");
  var statusMessage = document.getElementById("status-message");
  var liveRegistersEl = document.getElementById("live-registers");
  var paramFrameRate = document.getElementById("param-frame-rate");
  var paramFpsNtsc = document.getElementById("param-fps-ntsc");
  var paramFpsPal = document.getElementById("param-fps-pal");
  var paramSpeed = document.getElementById("param-speed");
  var paramSpriteLimit = document.getElementById("param-sprite-limit");
  var paramBootMode = document.getElementById("param-boot-mode");
  var paramBootFrames = document.getElementById("param-boot-frames");
  var paramAreaInitLag = document.getElementById("param-area-init-lag");
  var paramIntervalControl = document.getElementById("param-interval-control");
  var paramFrameCounter = document.getElementById("param-frame-counter");
  var paramPrngSeed = document.getElementById("param-prng-seed");
  var paramPrngRandom = document.getElementById("param-prng-random");
  var paramPrngShifts = document.getElementById("param-prng-shifts");
  var paramWorldSelect = document.getElementById("param-world-select");
  var paramCacheRom = document.getElementById("param-cache-rom");
  var paramGlitchCollisionProbeSpillover = document.getElementById("param-glitch-collision-probe-spillover");
  var paramGlitchVineTeleport = document.getElementById("param-glitch-vine-teleport");
  var paramGlitchMoonwalking = document.getElementById("param-glitch-moonwalking");
  var paramGlitchMinusWorld = document.getElementById("param-glitch-minus-world");
  var paramGlitchSmallFireMario = document.getElementById("param-glitch-small-fire-mario");
  var paramGlitchWallJumps = document.getElementById("param-glitch-wall-jumps");
  var paramGlitchFlagpoleGlitch = document.getElementById("param-glitch-flagpole-glitch");
  var paramGlitchAlternatingFrameCollisions = document.getElementById("param-glitch-alternating-frame-collisions");
  var paramGlitchFrameRule21 = document.getElementById("param-glitch-frame-rule-21");
  var paramGlitchVramBufferContention = document.getElementById("param-glitch-vram-buffer-contention");
  var paramGlitchNmiLagFrames = document.getElementById("param-glitch-nmi-lag-frames");
  var glitchToggleInputs = [
    paramGlitchCollisionProbeSpillover,
    paramGlitchVineTeleport,
    paramGlitchMoonwalking,
    paramGlitchMinusWorld,
    paramGlitchSmallFireMario,
    paramGlitchWallJumps,
    paramGlitchFlagpoleGlitch,
    paramGlitchAlternatingFrameCollisions,
    paramGlitchFrameRule21,
    paramGlitchVramBufferContention,
    paramGlitchNmiLagFrames
  ];
  var paramApplyBoot = document.getElementById("param-apply-boot");
  var paramReplayMovie = document.getElementById("param-replay-movie");
  var paramResetDefaults = document.getElementById("param-reset-defaults");
  var patchUploadButton = document.getElementById("patch-upload-button");
  var patchFileInput = document.getElementById("patch-file-input");
  var fullscreenToggleBtn = document.getElementById("fullscreen-toggle");
  var fullscreenEnterIcon = fullscreenToggleBtn?.querySelector('[data-fullscreen-icon="enter"]') ?? null;
  var fullscreenExitIcon = fullscreenToggleBtn?.querySelector('[data-fullscreen-icon="exit"]') ?? null;
  var touchControlsEl = document.getElementById("touch-controls");
  var touchDpadEl = document.getElementById("touch-dpad");
  var touchAbEl = document.getElementById("touch-ab");
  var touchBEl = document.getElementById("touch-b");
  var touchAEl = document.getElementById("touch-a");
  var hapticTriggerEl = document.getElementById("haptic-trigger");
  var stageEl = document.querySelector(".stage");
  for (const el of document.querySelectorAll(
    ".ab-btn, .meta-btn, .dpad-arm, .btn, #fullscreen-toggle"
  )) {
    attachIosSwitchHapticOverlay(el);
  }
  var pseudoFullscreen = false;
  function getNativeFullscreenElement() {
    return document.fullscreenElement ?? document.webkitFullscreenElement ?? null;
  }
  function isFullscreenActive() {
    return getNativeFullscreenElement() !== null || pseudoFullscreen;
  }
  var FULLSCREEN_EXIT_HIDE_DELAY_MS = 2500;
  var fullscreenExitHideTimeout;
  function clearFullscreenExitHideTimer() {
    if (fullscreenExitHideTimeout !== void 0) {
      window.clearTimeout(fullscreenExitHideTimeout);
      fullscreenExitHideTimeout = void 0;
    }
  }
  function showFullscreenExitButton() {
    if (!fullscreenToggleBtn) return;
    clearFullscreenExitHideTimer();
    fullscreenToggleBtn.classList.remove("is-hidden");
    if (!isFullscreenActive()) return;
    fullscreenExitHideTimeout = window.setTimeout(() => {
      fullscreenExitHideTimeout = void 0;
      fullscreenToggleBtn?.classList.add("is-hidden");
    }, FULLSCREEN_EXIT_HIDE_DELAY_MS);
  }
  function syncFullscreenUi() {
    const active = isFullscreenActive();
    document.body.classList.toggle("is-fullscreen", active);
    if (fullscreenToggleBtn) {
      const label = active ? "Exit full screen" : "Enter full screen";
      fullscreenToggleBtn.setAttribute("aria-label", label);
      fullscreenToggleBtn.setAttribute("title", `${label} (F)`);
      fullscreenToggleBtn.setAttribute("aria-pressed", String(active));
    }
    if (fullscreenEnterIcon) fullscreenEnterIcon.style.display = active ? "none" : "";
    if (fullscreenExitIcon) fullscreenExitIcon.style.display = active ? "" : "none";
    if (active) {
      showFullscreenExitButton();
    } else {
      clearFullscreenExitHideTimer();
      fullscreenToggleBtn?.classList.remove("is-hidden");
    }
  }
  async function exitFullscreen() {
    const nativeEl = getNativeFullscreenElement();
    pseudoFullscreen = false;
    if (nativeEl) {
      const doc = document;
      try {
        if (typeof document.exitFullscreen === "function") {
          await document.exitFullscreen();
        } else if (typeof doc.webkitExitFullscreen === "function") {
          await doc.webkitExitFullscreen();
        }
      } catch {
      }
    }
    syncFullscreenUi();
  }
  async function toggleFullscreen() {
    if (isFullscreenActive()) {
      await exitFullscreen();
      return;
    }
    const root = document.documentElement;
    let enteredNative = false;
    if (typeof root.requestFullscreen === "function") {
      try {
        await root.requestFullscreen();
        enteredNative = getNativeFullscreenElement() !== null;
      } catch {
      }
    } else if (typeof root.webkitRequestFullscreen === "function") {
      try {
        await root.webkitRequestFullscreen();
        enteredNative = getNativeFullscreenElement() !== null;
      } catch {
      }
    }
    if (!enteredNative) {
      pseudoFullscreen = true;
      window.scrollTo(0, 0);
    }
    syncFullscreenUi();
  }
  fullscreenToggleBtn?.addEventListener("click", () => {
    void toggleFullscreen();
  });
  fullscreenToggleBtn?.addEventListener("mouseenter", () => {
    if (isFullscreenActive()) {
      clearFullscreenExitHideTimer();
      fullscreenToggleBtn.classList.remove("is-hidden");
    }
  });
  fullscreenToggleBtn?.addEventListener("mouseleave", () => {
    if (isFullscreenActive()) showFullscreenExitButton();
  });
  document.addEventListener("fullscreenchange", syncFullscreenUi);
  document.addEventListener("webkitfullscreenchange", syncFullscreenUi);
  for (const activityEvent of ["pointermove", "pointerdown", "touchstart", "keydown", "focusin"]) {
    window.addEventListener(activityEvent, () => {
      if (isFullscreenActive()) showFullscreenExitButton();
    }, { passive: true });
  }
  window.addEventListener("keydown", (event) => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (isFormControlTarget(event.target)) return;
    if (event.code === "KeyF") {
      event.preventDefault();
      void toggleFullscreen();
      return;
    }
    if (event.code === "Escape" && pseudoFullscreen) {
      event.preventDefault();
      pseudoFullscreen = false;
      syncFullscreenUi();
    }
  });
  var supportsVibration = typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
  var lastHapticTime = 0;
  function triggerVibration(durationMs = 12) {
    if (!supportsVibration) return;
    const now = performance.now();
    if (now - lastHapticTime < 24) return;
    lastHapticTime = now;
    try {
      navigator.vibrate(durationMs);
    } catch {
    }
  }
  function triggerIosSwitchHaptic() {
    if (supportsVibration || !hapticTriggerEl) return;
    const now = performance.now();
    if (now - lastHapticTime < 32) return;
    lastHapticTime = now;
    hapticTriggerEl.click();
  }
  var activeAudio = new GameAudio();
  function unlockAudioOnGesture(event) {
    if (!event.isTrusted) return;
    if (!activeAudio.isRunning) {
      void activeAudio.activate().catch(() => {
      });
    }
  }
  for (const type of ["touchend", "click", "keydown", "mousedown", "touchstart"]) {
    window.addEventListener(type, unlockAudioOnGesture, { capture: true, passive: true });
  }
  document.addEventListener("click", (event) => {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    if (event.target.closest("[data-ios-haptic]")) return;
    if (touchControlsEl?.contains(event.target)) {
      triggerIosSwitchHaptic();
      return;
    }
    const button = event.target.closest("button");
    if (button && !button.disabled) {
      if (supportsVibration) triggerVibration(10);
      else triggerIosSwitchHaptic();
    }
  });
  for (const type of ["gesturestart", "gesturechange", "gestureend"]) {
    document.addEventListener(type, (event) => event.preventDefault(), { passive: false });
  }
  stageEl?.addEventListener("selectstart", (event) => event.preventDefault());
  stageEl?.addEventListener("dragstart", (event) => event.preventDefault());
  gameContainer?.addEventListener("contextmenu", (event) => event.preventDefault());
  if (touchControlsEl) {
    touchControlsEl.addEventListener("contextmenu", (event) => event.preventDefault());
    let touchStartPoint;
    let didDrag = false;
    touchControlsEl.addEventListener("touchstart", (event) => {
      const t = event.changedTouches[0];
      if (t && event.touches.length === 1) {
        touchStartPoint = { x: t.clientX, y: t.clientY };
        didDrag = false;
      }
    }, { passive: true });
    touchControlsEl.addEventListener("touchmove", (event) => {
      const t = event.touches[0];
      if (t && touchStartPoint && Math.hypot(t.clientX - touchStartPoint.x, t.clientY - touchStartPoint.y) > 8) {
        didDrag = true;
        event.preventDefault();
      }
    }, { passive: false });
    touchControlsEl.addEventListener("touchend", (event) => {
      if (!event.isTrusted) return;
      if (event.touches.length === 0) {
        if (didDrag) triggerIosSwitchHaptic();
        touchStartPoint = void 0;
        didDrag = false;
      }
    }, { passive: true });
  }
  var scriptSrc = document.currentScript?.src;
  var defaultRomUrl = new URL("smb.nes", scriptSrc || window.location.href).href;
  var started = false;
  var currentRomBytes;
  var notifyStatus;
  function showGlobalStatus(text, options = {}) {
    if (notifyStatus) {
      notifyStatus(text, options);
      return;
    }
    if (!statusMessage) return;
    statusMessage.textContent = text;
    statusMessage.classList.toggle("error", options.error === true);
  }
  paramCacheRom?.addEventListener("change", () => {
    if (paramCacheRom.checked) {
      if (!currentRomBytes) {
        showGlobalStatus("ROM will be cached in localStorage once loaded");
        return;
      }
      try {
        saveCachedRom(currentRomBytes);
        showGlobalStatus("Cached ROM in localStorage");
      } catch (error) {
        paramCacheRom.checked = false;
        showGlobalStatus(
          error instanceof Error ? `Could not cache ROM: ${error.message}` : "Could not cache ROM in localStorage.",
          { error: true }
        );
      }
    } else {
      try {
        clearCachedRom();
        showGlobalStatus("Removed cached ROM from localStorage");
      } catch {
      }
    }
  });
  function startGame(activateAudio = false) {
    if (started) return;
    started = true;
    if (romOverlay) romOverlay.hidden = true;
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    function readGlitchToggles() {
      return createGlitchToggles({
        collisionProbeSpillover: paramGlitchCollisionProbeSpillover?.checked ?? true,
        vineTeleport: paramGlitchVineTeleport?.checked ?? true,
        moonwalking: paramGlitchMoonwalking?.checked ?? true,
        minusWorld: paramGlitchMinusWorld?.checked ?? true,
        smallFireMario: paramGlitchSmallFireMario?.checked ?? true,
        wallJumps: paramGlitchWallJumps?.checked ?? true,
        flagpoleGlitch: paramGlitchFlagpoleGlitch?.checked ?? true,
        alternatingFrameCollisions: paramGlitchAlternatingFrameCollisions?.checked ?? true,
        frameRule21: paramGlitchFrameRule21?.checked ?? true,
        vramBufferContention: paramGlitchVramBufferContention?.checked ?? true,
        nmiLagFrames: paramGlitchNmiLagFrames?.checked ?? true
      });
    }
    const titleArea = resolveAreaData(0, 0);
    let game = new WorldOneGame(titleArea, void 0, readGlitchToggles());
    const renderer = new FrameRenderer(titleArea, game);
    game.screen = "title";
    let gameAudio = new GameAudio(areaMusicTracks, eventMusicTracks);
    gameAudio.transferAudioContextFrom(activeAudio);
    activeAudio = gameAudio;
    if (activateAudio) void gameAudio.activate().catch(() => {
    });
    const inputHistory = new InputHistory();
    let activeMovie;
    let lastLoadedMovie;
    let statusTimeout;
    let lastStatusText = "";
    let lastRegisterText = "";
    const playerConfig = {
      frameRate: NTSC_FRAME_RATE,
      playbackSpeed: 1,
      maxSpritesPerScanline: 8
    };
    function readBootOptions() {
      const parsedSeed = paramPrngSeed ? parseRandomRegisterHex(paramPrngSeed.value) : void 0;
      paramPrngSeed?.classList.toggle("invalid", paramPrngSeed.value.trim().length > 0 && parsedSeed === void 0);
      return {
        intervalControl: clampInt(paramIntervalControl?.value, INTERVAL_TIMER_RELOAD, 0, INTERVAL_TIMER_RELOAD),
        frameCounter: clampInt(paramFrameCounter?.value, 0, 0, 255),
        prngSeed: parsedSeed,
        prngInitialShifts: clampInt(paramPrngShifts?.value, 1, 0, 32),
        worldSelectUnlocked: paramWorldSelect?.checked === true
      };
    }
    function readMovieOptions() {
      const manualBoot = paramBootMode?.value === "manual";
      return {
        bootFrames: manualBoot ? clampInt(paramBootFrames?.value, 7, 0, 32) : void 0,
        areaInitLagFrames: clampInt(paramAreaInitLag?.value, 1, 0, 4)
      };
    }
    function syncLiveConfigFromInputs() {
      playerConfig.frameRate = clampFloat(paramFrameRate?.value, NTSC_FRAME_RATE, 1, 240);
      playerConfig.playbackSpeed = clampFloat(paramSpeed?.value, 1, 0.1, 16);
      gameAudio.setPlaybackSpeed(playerConfig.playbackSpeed);
      playerConfig.maxSpritesPerScanline = clampInt(paramSpriteLimit?.value, 8, 0, 64);
      game.setGlitches(readGlitchToggles());
      if (paramBootFrames && paramBootMode) {
        paramBootFrames.disabled = paramBootMode.value !== "manual";
      }
    }
    function updateRegisterReadout() {
      if (!liveRegistersEl) return;
      const moviePart = activeMovie ? `Movie: ${activeMovie.player.frameIndex}/${activeMovie.player.movie.frames.length} (boot=${activeMovie.player.resolvedBootFrames}, lag=${activeMovie.player.resolvedAreaInitLagFrames})` : "Movie: idle";
      const worldLabel = game.worldNumber === MinusWorld ? "" : game.worldNumber + 1;
      const text = `World ${worldLabel}-${game.levelNumber + 1} \xB7 Screen: ${game.screen} \xB7 FC($09): ${game.frameCounterValue} \xB7 IC($077f): ${game.intervalControlValue} \xB7 PRNG: ${game.randomRegisterHex} \xB7 ${moviePart}`;
      if (text !== lastRegisterText) {
        liveRegistersEl.textContent = text;
        lastRegisterText = text;
      }
    }
    syncLiveConfigFromInputs();
    function updatePlaybackStatus() {
      if (!statusMessage || !activeMovie || statusTimeout !== void 0) return;
      const text = `Playing ${activeMovie.name} (${activeMovie.player.frameIndex} / ${activeMovie.player.movie.frames.length}) \xB7 Esc to stop`;
      if (text !== lastStatusText) {
        statusMessage.textContent = text;
        lastStatusText = text;
      }
      statusMessage.classList.remove("error");
    }
    function showStatus(text, options = {}) {
      if (!statusMessage) return;
      if (statusTimeout !== void 0) {
        window.clearTimeout(statusTimeout);
        statusTimeout = void 0;
      }
      if (text !== lastStatusText) {
        statusMessage.textContent = text;
        lastStatusText = text;
      }
      statusMessage.classList.toggle("error", options.error === true);
      if (!options.persist && text.length > 0) {
        statusTimeout = window.setTimeout(() => {
          statusTimeout = void 0;
          if (activeMovie) {
            updatePlaybackStatus();
          } else if (statusMessage) {
            statusMessage.textContent = "";
            statusMessage.classList.remove("error");
            lastStatusText = "";
          }
        }, 3e3);
      }
    }
    notifyStatus = showStatus;
    function syncRendererState() {
      renderer.syncFromGame(game);
    }
    function coldBootGame(bootOptions = readBootOptions()) {
      const nextGame = new WorldOneGame(titleArea, void 0, readGlitchToggles());
      nextGame.preparePowerOnTitle(bootOptions);
      const nextAudio = new GameAudio(areaMusicTracks, eventMusicTracks);
      nextAudio.setPlaybackSpeed(playerConfig.playbackSpeed);
      nextAudio.transferAudioContextFrom(gameAudio);
      game = nextGame;
      gameAudio = nextAudio;
      activeAudio = gameAudio;
      inputHistory.clear(true, bootOptions);
      syncRendererState();
    }
    function stopMovie(message) {
      if (!activeMovie) return;
      activeMovie = void 0;
      showStatus(message ?? "");
    }
    function startMoviePlayback(name, movie) {
      const bootOptions = readBootOptions();
      const movieOptions = readMovieOptions();
      coldBootGame(bootOptions);
      const player = new MoviePlayer(movie, movieOptions);
      activeMovie = { name, player };
      lastLoadedMovie = { name, movie };
      if (paramReplayMovie) paramReplayMovie.disabled = false;
      elapsed = 0;
      previousFrameTime = performance.now();
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      showStatus(`Playing ${name} (0 / ${movie.frames.length}) \xB7 Esc to stop`, { persist: true });
    }
    async function handleMovieFile(file) {
      try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const movie = await parseMovieFile(bytes, file.name);
        startMoviePlayback(file.name, movie);
      } catch (error) {
        showStatus(error instanceof Error ? error.message : "Failed to load movie file.", { error: true });
      }
    }
    function handleQuickSave(slot) {
      try {
        const saved = saveQuicksaveSlot(slot, inputHistory, {
          world: game.worldNumber,
          level: game.levelNumber
        });
        showStatus(`Saved slot ${slot} (World ${saved.world + 1}-${saved.level + 1}, ${saved.frames}f)`);
      } catch (error) {
        showStatus(error instanceof Error ? `Failed to save slot ${slot}: ${error.message}` : `Failed to save slot ${slot}.`, { error: true });
      }
    }
    function handleQuickLoad(slot) {
      try {
        const saved = loadQuicksaveSlot(slot);
        if (!saved) {
          showStatus(`Slot ${slot} is empty`);
          return;
        }
        stopMovie();
        const replayed = replayQuicksave(saved, titleArea, areaMusicTracks, eventMusicTracks, readGlitchToggles());
        replayed.audio.setPlaybackSpeed(playerConfig.playbackSpeed);
        replayed.audio.transferAudioContextFrom(gameAudio);
        game = replayed.game;
        gameAudio = replayed.audio;
        activeAudio = gameAudio;
        inputHistory.restore(saved.entries, saved.powerOnBoot === true, saved.bootOptions);
        syncRendererState();
        elapsed = 0;
        previousFrameTime = performance.now();
        showStatus(`Loaded slot ${slot} (World ${saved.world + 1}-${saved.level + 1}, ${saved.frames}f)`);
      } catch (error) {
        showStatus(error instanceof Error ? `Failed to load slot ${slot}: ${error.message}` : `Failed to load slot ${slot}.`, { error: true });
      }
    }
    movieFileInput?.addEventListener("change", () => {
      const file = movieFileInput.files?.[0];
      movieFileInput.value = "";
      if (file) void handleMovieFile(file);
    });
    gameContainer?.addEventListener("dragover", (event) => {
      event.preventDefault();
      gameContainer.classList.add("drag-over");
    });
    gameContainer?.addEventListener("dragleave", () => {
      gameContainer.classList.remove("drag-over");
    });
    gameContainer?.addEventListener("drop", (event) => {
      event.preventDefault();
      gameContainer.classList.remove("drag-over");
      const file = event.dataTransfer?.files?.[0];
      if (file) void handleMovieFile(file);
    });
    paramFrameRate?.addEventListener("change", syncLiveConfigFromInputs);
    paramFpsNtsc?.addEventListener("click", () => {
      if (paramFrameRate) paramFrameRate.value = NTSC_FRAME_RATE.toFixed(4);
      syncLiveConfigFromInputs();
    });
    paramFpsPal?.addEventListener("click", () => {
      if (paramFrameRate) paramFrameRate.value = PAL_FRAME_RATE.toFixed(4);
      syncLiveConfigFromInputs();
    });
    paramSpeed?.addEventListener("change", syncLiveConfigFromInputs);
    paramSpriteLimit?.addEventListener("change", syncLiveConfigFromInputs);
    paramBootMode?.addEventListener("change", syncLiveConfigFromInputs);
    for (const toggle of glitchToggleInputs) {
      toggle?.addEventListener("change", syncLiveConfigFromInputs);
    }
    paramPrngSeed?.addEventListener("input", () => {
      const valid = parseRandomRegisterHex(paramPrngSeed.value) !== void 0;
      paramPrngSeed.classList.toggle("invalid", !valid);
    });
    paramPrngRandom?.addEventListener("click", () => {
      const bytes = new Uint8Array(7);
      crypto.getRandomValues(bytes);
      if (paramPrngSeed) {
        paramPrngSeed.value = formatRandomRegisterHex(bytes);
        paramPrngSeed.classList.remove("invalid");
      }
    });
    paramApplyBoot?.addEventListener("click", () => {
      if (paramPrngSeed && parseRandomRegisterHex(paramPrngSeed.value) === void 0) {
        paramPrngSeed.classList.add("invalid");
        showStatus("Invalid PRNG seed: enter 14 hex digits (7 bytes).", { error: true });
        return;
      }
      stopMovie();
      coldBootGame(readBootOptions());
      elapsed = 0;
      previousFrameTime = performance.now();
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      showStatus("Cold booted with updated hardware parameters");
    });
    paramReplayMovie?.addEventListener("click", () => {
      if (!lastLoadedMovie) return;
      if (paramPrngSeed && parseRandomRegisterHex(paramPrngSeed.value) === void 0) {
        paramPrngSeed.classList.add("invalid");
        showStatus("Invalid PRNG seed: enter 14 hex digits (7 bytes).", { error: true });
        return;
      }
      startMoviePlayback(lastLoadedMovie.name, lastLoadedMovie.movie);
    });
    paramResetDefaults?.addEventListener("click", () => {
      if (paramFrameRate) paramFrameRate.value = NTSC_FRAME_RATE.toFixed(4);
      if (paramSpeed) paramSpeed.value = "1";
      if (paramSpriteLimit) paramSpriteLimit.value = "8";
      if (paramBootMode) paramBootMode.value = "auto";
      if (paramBootFrames) paramBootFrames.value = "7";
      if (paramAreaInitLag) paramAreaInitLag.value = "1";
      if (paramIntervalControl) paramIntervalControl.value = String(INTERVAL_TIMER_RELOAD);
      if (paramFrameCounter) paramFrameCounter.value = "0";
      if (paramPrngSeed) {
        paramPrngSeed.value = DEFAULT_PRNG_SEED_HEX;
        paramPrngSeed.classList.remove("invalid");
      }
      if (paramPrngShifts) paramPrngShifts.value = "1";
      if (paramWorldSelect) paramWorldSelect.checked = false;
      for (const toggle of glitchToggleInputs) {
        if (toggle) toggle.checked = true;
      }
      syncLiveConfigFromInputs();
      showStatus("Restored NES hardware defaults");
    });
    const pressedKeys = /* @__PURE__ */ new Map();
    const pressedKeys2 = /* @__PURE__ */ new Map();
    const activeTouchPointers = /* @__PURE__ */ new Map();
    let touchButtons = 0;
    const dpadIndicators = [
      { el: touchDpadEl?.querySelector('[data-dpad="up"]') ?? null, bit: Up_Dir },
      { el: touchDpadEl?.querySelector('[data-dpad="down"]') ?? null, bit: Down_Dir },
      { el: touchDpadEl?.querySelector('[data-dpad="left"]') ?? null, bit: Left_Dir },
      { el: touchDpadEl?.querySelector('[data-dpad="right"]') ?? null, bit: Right_Dir }
    ];
    const metaButtons = Array.from(
      touchControlsEl?.querySelectorAll(".meta-btn[data-touch-button]") ?? []
    );
    function elementCenter(el) {
      const rect = el.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }
    function syncTouchState() {
      let nextMask = 0;
      for (const entry of activeTouchPointers.values()) nextMask |= entry.mask;
      const prevMask = touchButtons;
      touchButtons = nextMask;
      const newlyPressed = nextMask & ~prevMask;
      if (newlyPressed !== 0) {
        triggerVibration(prevMask === 0 ? 12 : 8);
      }
      for (const { el, bit } of dpadIndicators) {
        el?.classList.toggle("active", (nextMask & bit) !== 0);
      }
      touchBEl?.classList.toggle("active", (nextMask & B_Button) !== 0);
      touchAEl?.classList.toggle("active", (nextMask & A_Button) !== 0);
      for (const btn of metaButtons) {
        const bit = mapTouchButtonName(btn.dataset.touchButton) ?? 0;
        btn.classList.toggle("active", bit !== 0 && (nextMask & bit) !== 0);
      }
    }
    function releaseTouchPointer(pointerId) {
      if (activeTouchPointers.delete(pointerId)) syncTouchState();
    }
    function activateAudioFromGesture(isTrusted) {
      if (isTrusted && !gameAudio.isRunning) {
        void gameAudio.activate().catch((error) => console.error("Could not activate game audio", error));
      }
    }
    const updateDpad = (event) => {
      if (!touchDpadEl) return;
      const center = elementCenter(touchDpadEl);
      const mask = resolveDpadTouch(event.clientX - center.x, event.clientY - center.y);
      activeTouchPointers.set(event.pointerId, { zone: "dpad", mask });
      syncTouchState();
    };
    const updateAb = (event) => {
      if (!touchBEl || !touchAEl) return;
      const mask = resolveActionClusterTouch(
        { x: event.clientX, y: event.clientY },
        elementCenter(touchBEl),
        elementCenter(touchAEl)
      );
      activeTouchPointers.set(event.pointerId, { zone: "ab", mask });
      syncTouchState();
    };
    touchDpadEl?.addEventListener("pointerdown", (event) => {
      updateDpad(event);
    });
    touchAbEl?.addEventListener("pointerdown", (event) => {
      updateAb(event);
    });
    for (const btn of metaButtons) {
      const bit = mapTouchButtonName(btn.dataset.touchButton);
      if (bit === void 0) continue;
      btn.addEventListener("pointerdown", (event) => {
        activeTouchPointers.set(event.pointerId, { zone: "meta", mask: bit });
        syncTouchState();
      });
    }
    window.addEventListener("pointermove", (event) => {
      const entry = activeTouchPointers.get(event.pointerId);
      if (!entry) return;
      if (entry.zone === "dpad") updateDpad(event);
      else if (entry.zone === "ab") updateAb(event);
    });
    for (const type of ["pointerup", "pointercancel"]) {
      window.addEventListener(type, (event) => releaseTouchPointer(event.pointerId));
    }
    window.addEventListener("keydown", (event) => {
      if (isFormControlTarget(event.target)) return;
      const mapped = mapKeyCodeToJoypad(event.code);
      if (mapped === void 0 || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      if (!event.repeat) {
        ;
        (mapped.player === 2 ? pressedKeys2 : pressedKeys).set(event.code, mapped.button);
        activateAudioFromGesture(event.isTrusted);
      }
    });
    window.addEventListener("keyup", (event) => {
      pressedKeys.delete(event.code);
      pressedKeys2.delete(event.code);
    });
    window.addEventListener("keydown", (event) => {
      if (event.repeat || event.altKey || event.metaKey) return;
      if (isFormControlTarget(event.target)) {
        if (event.code === "Escape" && event.target instanceof HTMLElement) event.target.blur();
        return;
      }
      if (event.code === "KeyR" && !event.ctrlKey) {
        event.preventDefault();
        stopMovie();
        game.reset();
        inputHistory.recordReset();
        return;
      }
      if (event.code === "KeyM" && !event.ctrlKey) {
        event.preventDefault();
        if (event.isTrusted) void gameAudio.activate().catch(() => {
        });
        movieFileInput?.click();
        return;
      }
      if (event.code === "Escape" && !event.ctrlKey && activeMovie) {
        event.preventDefault();
        stopMovie(`Stopped ${activeMovie.name} at frame ${activeMovie.player.frameIndex}`);
        return;
      }
      const slotMatch = /^Digit([1-9])$/.exec(event.code);
      if (slotMatch) {
        const slot = Number(slotMatch[1]);
        event.preventDefault();
        if (event.ctrlKey) {
          handleQuickSave(slot);
        } else {
          if (event.isTrusted) void gameAudio.activate().catch(() => {
          });
          handleQuickLoad(slot);
        }
      }
    });
    function clearAllInputs() {
      pressedKeys.clear();
      pressedKeys2.clear();
      if (activeTouchPointers.size > 0) {
        activeTouchPointers.clear();
        syncTouchState();
      }
    }
    window.addEventListener("blur", clearAllInputs);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearAllInputs();
    });
    let previousFrameTime = performance.now();
    let elapsed = 0;
    function loop(now) {
      const effectiveFrameMs = 1e3 / (playerConfig.frameRate * playerConfig.playbackSpeed);
      const maxCatchUpFrames = Math.max(5, Math.ceil(5 * playerConfig.playbackSpeed));
      elapsed += Math.min(now - previousFrameTime, maxCatchUpFrames * effectiveFrameMs);
      previousFrameTime = now;
      gameAudio.syncRealtimeClock();
      let buttons = touchButtons;
      let buttons2 = 0;
      for (const button of pressedKeys.values()) buttons |= button;
      for (const button of pressedKeys2.values()) buttons2 |= button;
      while (elapsed >= effectiveFrameMs) {
        if (activeMovie) {
          const result = activeMovie.player.step(game, gameAudio, {
            onPower: () => coldBootGame(readBootOptions()),
            onReset: () => inputHistory.recordReset()
          });
          if (result?.ranNmi) {
            inputHistory.recordFrame(result.frame.buttons, result.frame.buttons2);
          }
          if (activeMovie.player.finished) {
            const { name, player } = activeMovie;
            activeMovie = void 0;
            showStatus(`Movie finished: ${name} (${player.movie.frames.length} frames)`);
          } else {
            updatePlaybackStatus();
          }
        } else {
          game.stepWithAudio(buttons, gameAudio, buttons2);
          inputHistory.recordFrame(buttons, buttons2);
        }
        elapsed -= effectiveFrameMs;
      }
      renderer.renderToSink(frameSink, game, playerConfig.maxSpritesPerScanline);
      updateRegisterReadout();
      requestAnimationFrame(loop);
    }
    loop(previousFrameTime);
  }
  function showRomError(message) {
    if (!romError) return;
    romError.textContent = message;
    romError.hidden = false;
  }
  function clearRomError() {
    if (!romError) return;
    romError.textContent = "";
    romError.hidden = true;
  }
  async function handleRomFile(file) {
    clearRomError();
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      loadRomData(bytes);
      currentRomBytes = bytes;
      if (paramCacheRom?.checked) {
        try {
          saveCachedRom(bytes);
        } catch {
          paramCacheRom.checked = false;
        }
      }
      startGame(true);
    } catch (error) {
      showRomError(error instanceof Error ? error.message : "Failed to load ROM file.");
    }
  }
  function bindManualRomUpload() {
    if (romOverlay) romOverlay.hidden = false;
    romUploadButton?.addEventListener("click", () => romFileInput?.click());
    romFileInput?.addEventListener("change", () => {
      const file = romFileInput.files?.[0];
      romFileInput.value = "";
      if (file) void handleRomFile(file);
    });
    gameContainer?.addEventListener("dragover", (event) => {
      if (started) return;
      event.preventDefault();
      gameContainer.classList.add("drag-over");
    });
    gameContainer?.addEventListener("dragleave", () => {
      gameContainer.classList.remove("drag-over");
    });
    gameContainer?.addEventListener("drop", (event) => {
      if (started) return;
      event.preventDefault();
      gameContainer.classList.remove("drag-over");
      const file = event.dataTransfer?.files?.[0];
      if (file) void handleRomFile(file);
    });
  }
  async function tryLoadDefaultRom() {
    try {
      const response = await fetch(defaultRomUrl);
      if (!response.ok) return false;
      const bytes = new Uint8Array(await response.arrayBuffer());
      const patch = await fetchPatchBesideRom();
      if (patch) {
        try {
          loadRomDataWithPatch(bytes, patch);
          currentRomBytes = bytes;
          if (paramCacheRom?.checked) {
            try {
              saveCachedRom(bytes);
            } catch {
            }
          }
          return true;
        } catch {
        }
      }
      loadRomData(bytes);
      currentRomBytes = bytes;
      if (paramCacheRom?.checked) {
        try {
          saveCachedRom(bytes);
        } catch {
        }
      }
      return true;
    } catch {
      return false;
    }
  }
  async function fetchPatchBesideRom() {
    try {
      const response = await fetch(new URL("Super Kaizo Bros.ips", scriptSrc || window.location.href).href);
      if (!response.ok) return void 0;
      return new Uint8Array(await response.arrayBuffer());
    } catch {
      return void 0;
    }
  }
  async function handlePatchFile(file) {
    if (!currentRomBytes) {
      showGlobalStatus("Load a ROM first, then apply a patch on top of it.", { error: true });
      return;
    }
    try {
      const patchBytes = new Uint8Array(await file.arrayBuffer());
      loadRomDataWithPatch(currentRomBytes, patchBytes);
      startGame(true);
      showGlobalStatus(`Applied patch: ${file.name}`);
    } catch (error) {
      showGlobalStatus(error instanceof Error ? error.message : "Failed to apply patch.", { error: true });
    }
  }
  function bindPatchUpload() {
    patchUploadButton?.addEventListener("click", () => patchFileInput?.click());
    patchFileInput?.addEventListener("change", () => {
      const file = patchFileInput.files?.[0];
      patchFileInput.value = "";
      if (file) void handlePatchFile(file);
    });
  }
  async function bootstrap() {
    bindPatchUpload();
    const cachedRom = loadCachedRom();
    if (cachedRom) {
      try {
        loadRomData(cachedRom);
        currentRomBytes = cachedRom;
        if (paramCacheRom) paramCacheRom.checked = true;
        startGame();
        return;
      } catch {
        try {
          clearCachedRom();
        } catch {
        }
      }
    }
    if (paramCacheRom) paramCacheRom.checked = false;
    if (await tryLoadDefaultRom()) {
      startGame();
      return;
    }
    bindManualRomUpload();
  }
  void bootstrap();
})();
