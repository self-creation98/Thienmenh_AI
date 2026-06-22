/**
 * Tử Vi Đẩu Số — Chính Tinh (14 Major Stars)
 * An sao Tử Vi nhóm và Thiên Phủ nhóm vào 12 cung.
 */

import {
  Palace,
  StarPlacement,
  MajorStar,
} from '../types';

// ======================== LOOKUP TABLE ========================

/**
 * Bảng tra vị trí sao Tử Vi — 30 ngày × 5 Cục.
 * TU_VI_TABLE[day - 1][cucColumnIndex] → Earthly Branch index (0–11)
 * cucColumnIndex = cucNumber - 2 (Thủy2=0, Mộc3=1, Kim4=2, Thổ5=3, Hỏa6=4)
 */
const TU_VI_TABLE: number[][] = [
  // Day  Thủy2  Mộc3  Kim4  Thổ5  Hỏa6
  /*  1 */ [ 1,  2,  1,  2,  1],
  /*  2 */ [ 2,  1,  2,  1,  2],
  /*  3 */ [ 0,  4,  1,  4,  1],
  /*  4 */ [ 3,  3,  4,  3,  4],
  /*  5 */ [11,  0,  3,  0,  3],
  /*  6 */ [ 4,  6,  0,  6,  0],
  /*  7 */ [10,  5,  6,  5,  6],
  /*  8 */ [ 5,  8,  5,  8,  5],
  /*  9 */ [ 9,  7,  8,  7,  8],
  /* 10 */ [ 6,  9,  7,  9,  7],
  /* 11 */ [ 8, 10,  9, 10,  9],
  /* 12 */ [ 7, 11, 10, 11, 10],
  /* 13 */ [11,  0, 11,  0, 11],
  /* 14 */ [ 4,  2,  0,  2,  0],
  /* 15 */ [ 0,  1,  2,  1,  2],
  /* 16 */ [ 2,  4,  1,  4,  1],
  /* 17 */ [ 0,  3,  4,  3,  4],
  /* 18 */ [ 3,  0,  3,  0,  3],
  /* 19 */ [11,  6,  0,  6,  0],
  /* 20 */ [ 4,  5,  6,  5,  6],
  /* 21 */ [10,  8,  5,  8,  5],
  /* 22 */ [ 5,  7,  8,  7,  8],
  /* 23 */ [ 9,  9,  7,  9,  7],
  /* 24 */ [ 6, 10,  9, 10,  9],
  /* 25 */ [ 8, 11, 10, 11, 10],
  /* 26 */ [ 7,  0, 11,  0, 11],
  /* 27 */ [11,  2,  0,  2,  0],
  /* 28 */ [ 4,  1,  2,  1,  2],
  /* 29 */ [ 0,  4,  1,  4,  1],
  /* 30 */ [ 2,  3,  4,  3,  4],
];

// ======================== PUBLIC FUNCTIONS ========================

/**
 * Tra bảng vị trí sao Tử Vi theo ngày âm lịch và Cục số.
 * @param lunarDay - Ngày âm lịch (1–30)
 * @param cucNumber - Cục số (2=Thủy, 3=Mộc, 4=Kim, 5=Thổ, 6=Hỏa)
 * @returns Earthly Branch index (0–11) của cung chứa Tử Vi
 */
export function getTuViPalaceIndex(lunarDay: number, cucNumber: number): number {
  if (lunarDay < 1 || lunarDay > 30) {
    throw new Error(`Ngày âm lịch không hợp lệ: ${lunarDay}. Phải trong khoảng 1–30.`);
  }
  if (cucNumber < 2 || cucNumber > 6) {
    throw new Error(`Cục số không hợp lệ: ${cucNumber}. Phải trong khoảng 2–6.`);
  }
  const cucColumnIndex = cucNumber - 2;
  return TU_VI_TABLE[lunarDay - 1][cucColumnIndex];
}

/**
 * An 6 sao nhóm Tử Vi đi thuận (forward) từ vị trí Tử Vi.
 * Nhóm: Tử Vi, Liêm Trinh, Thiên Đồng, Vũ Khúc, Thái Dương, Thiên Cơ
 * @param palaces - Mảng 12 cung
 * @param tuViIndex - Earthly Branch index của sao Tử Vi
 */
export function placeTuViGroup(palaces: Palace[], tuViIndex: number): void {
  /** Nhóm Tử Vi: [sao, offset thuận từ Tử Vi] */
  const tuViGroupStars: [MajorStar, number][] = [
    [MajorStar.TU_VI,      0],
    [MajorStar.LIEM_TRINH, 1],
    [MajorStar.THIEN_DONG, 3],
    [MajorStar.VU_KHUC,    4],
    [MajorStar.THAI_DUONG,  5],
    [MajorStar.THIEN_CO,   7],
  ];

  for (const [star, offset] of tuViGroupStars) {
    const palaceIndex = (tuViIndex + offset) % 12;
    const placement: StarPlacement = {
      star,
      palaceIndex,
      isMajor: true,
    };
    palaces[palaceIndex].majorStars.push(placement);
  }
}

/**
 * An 8 sao nhóm Thiên Phủ đi nghịch (backward) từ vị trí Thiên Phủ.
 * Thiên Phủ index = (24 - tuViIndex) % 12 (đối xứng qua trục Dần–Thân).
 * Nhóm: Thiên Phủ, Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát, Phá Quân
 * @param palaces - Mảng 12 cung
 * @param tuViIndex - Earthly Branch index của sao Tử Vi
 */
export function placeThienPhuGroup(palaces: Palace[], tuViIndex: number): void {
  const thienPhuIndex = (24 - tuViIndex) % 12;

  /** Nhóm Thiên Phủ: [sao, offset nghịch từ Thiên Phủ] */
  const thienPhuGroupStars: [MajorStar, number][] = [
    [MajorStar.THIEN_PHU,    0],
    [MajorStar.THAI_AM,     -1],
    [MajorStar.THAM_LANG,   -2],
    [MajorStar.CU_MON,      -3],
    [MajorStar.THIEN_TUONG, -4],
    [MajorStar.THIEN_LUONG, -5],
    [MajorStar.THAT_SAT,    -6],
    [MajorStar.PHA_QUAN,   -10],
  ];

  for (const [star, offset] of thienPhuGroupStars) {
    const palaceIndex = ((thienPhuIndex + offset) % 12 + 12) % 12;
    const placement: StarPlacement = {
      star,
      palaceIndex,
      isMajor: true,
    };
    palaces[palaceIndex].majorStars.push(placement);
  }
}

/**
 * An toàn bộ 14 Chính Tinh vào 12 cung.
 * Gồm 6 sao nhóm Tử Vi (thuận) + 8 sao nhóm Thiên Phủ (nghịch).
 * @param palaces - Mảng 12 cung
 * @param lunarDay - Ngày âm lịch (1–30)
 * @param cucNumber - Cục số (2–6)
 * @returns Earthly Branch index của sao Tử Vi
 */
export function placeAllMajorStars(
  palaces: Palace[],
  lunarDay: number,
  cucNumber: number,
): number {
  const tuViIndex = getTuViPalaceIndex(lunarDay, cucNumber);
  placeTuViGroup(palaces, tuViIndex);
  placeThienPhuGroup(palaces, tuViIndex);
  return tuViIndex;
}
