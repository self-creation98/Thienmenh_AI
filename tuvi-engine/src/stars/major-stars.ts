/**
 * Tử Vi Đẩu Số — Chính Tinh (14 Major Stars)
 * An sao Tử Vi nhóm và Thiên Phủ nhóm vào 12 cung.
 */

import {
  Palace,
  StarPlacement,
  MajorStar,
} from '../types';

// ======================== TỬ VI POSITION ALGORITHM ========================

/**
 * Tính vị trí sao Tử Vi bằng thuật toán "起紫微星诀"
 * 
 * Thuật toán (từ iztro / sách Tử Vi Đẩu Số Toàn Thư):
 * 1. Lấy ngày âm lịch, cộng offset từ 0 cho đến khi chia hết cho cucNumber
 * 2. Thương = floor((ngày + offset) / cuc) mod 12
 * 3. ziweiIndex = thương - 1 (vì bắt đầu từ 0)
 * 4. Nếu offset chẵn → cộng offset (thuận); offset lẻ → trừ offset (nghịch)
 * 5. Convert từ hệ Dần=0 sang hệ Tý=0 bằng cách cộng 2
 *
 * Ví dụ:
 *   27 ngày, Mộc Tam Cục(3): 27/3=9 dư 0, offset=0 (chẵn)
 *   → thương=9, index=9-1=8, +0=8. Hệ Dần: 8=Tuất. Hệ Tý: (8+2)%12=10=Tuất ✓
 *
 *   13 ngày, Hỏa Lục Cục(6): 13/6 dư 1, 14/6 dư 2, ..., 18/6=3 dư 0, offset=5 (lẻ)
 *   → thương=3, index=3-1=2, -5=-3. fixIndex(-3)=9. Hệ Dần: 9=Hợi. Hệ Tý: (9+2)%12=11=Hợi ✓
 *
 * @param lunarDay - Ngày âm lịch (1–30)
 * @param cucNumber - Cục số (2=Thủy, 3=Mộc, 4=Kim, 5=Thổ, 6=Hỏa)
 * @returns Earthly Branch index (0–11, Tý=0) của cung chứa Tử Vi
 */
export function getTuViPalaceIndex(lunarDay: number, cucNumber: number): number {
  if (lunarDay < 1 || lunarDay > 30) {
    throw new Error(`Ngày âm lịch không hợp lệ: ${lunarDay}. Phải trong khoảng 1–30.`);
  }
  if (cucNumber < 2 || cucNumber > 6) {
    throw new Error(`Cục số không hợp lệ: ${cucNumber}. Phải trong khoảng 2–6.`);
  }

  let offset = 0;
  let quotient: number;

  // Tìm offset nhỏ nhất sao cho (lunarDay + offset) chia hết cho cucNumber
  while ((lunarDay + offset) % cucNumber !== 0) {
    offset++;
  }

  // Tính thương
  quotient = Math.floor((lunarDay + offset) / cucNumber) % 12;

  // Tử Vi index trong hệ Dần=0
  let ziweiIndex = quotient - 1;

  if (offset % 2 === 0) {
    // Offset chẵn → cộng (thuận)
    ziweiIndex += offset;
  } else {
    // Offset lẻ → trừ (nghịch)
    ziweiIndex -= offset;
  }

  // Fix negative index: convert to 0-11 range (hệ Dần=0)
  ziweiIndex = ((ziweiIndex % 12) + 12) % 12;

  // Convert từ hệ Dần=0 sang hệ Tý=0: cộng 2
  return (ziweiIndex + 2) % 12;
}

/**
 * An 6 sao nhóm Tử Vi đi NGHỊCH (backward/counterclockwise) từ vị trí Tử Vi.
 * Theo iztro và sách chuẩn: [Tử Vi, Thiên Cơ, _, Thái Dương, Vũ Khúc, Thiên Đồng, _, _, Liêm Trinh]
 * Nhóm: Tử Vi, Thiên Cơ, Thái Dương, Vũ Khúc, Thiên Đồng, Liêm Trinh
 * @param palaces - Mảng 12 cung
 * @param tuViIndex - Earthly Branch index của sao Tử Vi
 */
export function placeTuViGroup(palaces: Palace[], tuViIndex: number): void {
  /** Nhóm Tử Vi: [sao, offset nghịch (trừ) từ Tử Vi] */
  const tuViGroupStars: [MajorStar, number][] = [
    [MajorStar.TU_VI,       0],
    [MajorStar.THIEN_CO,   -1],
    [MajorStar.THAI_DUONG, -3],
    [MajorStar.VU_KHUC,    -4],
    [MajorStar.THIEN_DONG, -5],
    [MajorStar.LIEM_TRINH, -8],
  ];

  for (const [star, offset] of tuViGroupStars) {
    const palaceIndex = ((tuViIndex + offset) % 12 + 12) % 12;
    const placement: StarPlacement = {
      star,
      palaceIndex,
      isMajor: true,
    };
    palaces[palaceIndex].majorStars.push(placement);
  }
}

/**
 * An 8 sao nhóm Thiên Phủ đi THUẬN (forward/clockwise) từ vị trí Thiên Phủ.
 * Thiên Phủ đối xứng Tử Vi qua trục Dần–Thân.
 * Trong hệ Dần=0: tianfuIndex = 12 - ziweiIndex
 * Convert sang hệ Tý=0: thienPhuIndex = ((16 - tuViIndex) % 12 + 12) % 12
 * @param palaces - Mảng 12 cung
 * @param tuViIndex - Earthly Branch index của sao Tử Vi (hệ Tý=0)
 */
export function placeThienPhuGroup(palaces: Palace[], tuViIndex: number): void {
  // Convert Tý=0 → Dần=0, apply symmetry, convert back
  const tuViDan = ((tuViIndex - 2) % 12 + 12) % 12;
  const thienPhuDan = (12 - tuViDan) % 12;
  const thienPhuIndex = (thienPhuDan + 2) % 12;

  /** Nhóm Thiên Phủ: [sao, offset thuận (cộng) từ Thiên Phủ] */
  const thienPhuGroupStars: [MajorStar, number][] = [
    [MajorStar.THIEN_PHU,    0],
    [MajorStar.THAI_AM,      1],
    [MajorStar.THAM_LANG,    2],
    [MajorStar.CU_MON,       3],
    [MajorStar.THIEN_TUONG,  4],
    [MajorStar.THIEN_LUONG,  5],
    [MajorStar.THAT_SAT,     6],
    [MajorStar.PHA_QUAN,    10],
  ];

  for (const [star, offset] of thienPhuGroupStars) {
    const palaceIndex = (thienPhuIndex + offset) % 12;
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
