/**
 * Tử Vi Đẩu Số — Độ sáng Chính Tinh (Star Brightness/Strength)
 * Bảng tra trạng thái Miếu/Vượng/Đắc/Bình/Hãm của 14 Chính Tinh tại 12 cung.
 *
 * LƯU Ý: Giá trị có thể khác nhau tùy trường phái. Bảng này dựa theo
 * trường phái Trung Châu (Trần Đoàn) — phiên bản phổ biến nhất.
 */

import {
  MajorStar,
  StarStrength,
  Palace,
} from '../types';

// ======================== ALIASES ========================

const M = StarStrength.MIEU;   // Miếu — cực mạnh
const V = StarStrength.VUONG;  // Vượng — rất mạnh
const D = StarStrength.DAC;    // Đắc — khá mạnh
const B = StarStrength.BINH;   // Bình — trung bình
const H = StarStrength.HAM;    // Hãm — yếu

// ======================== LOOKUP TABLE ========================

/**
 * Bảng độ sáng: MajorStar → [Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi]
 * Index 0–11 tương ứng Earthly Branch index.
 */
const BRIGHTNESS_TABLE: Record<MajorStar, StarStrength[]> = {
  [MajorStar.TU_VI]:       [V, M, D, H, B, V, M, D, B, H, M, V],
  [MajorStar.THIEN_CO]:    [M, H, V, M, D, B, B, H, V, M, D, B],
  [MajorStar.THAI_DUONG]:  [H, B, M, V, M, V, M, D, B, H, H, H],
  [MajorStar.VU_KHUC]:     [B, M, D, B, M, V, H, B, D, V, M, H],
  [MajorStar.THIEN_DONG]:  [B, H, M, B, H, V, V, H, M, D, H, B],
  [MajorStar.LIEM_TRINH]:  [B, H, V, B, M, D, B, H, M, B, D, V],
  [MajorStar.THIEN_PHU]:   [M, V, D, B, M, V, M, D, B, V, M, V],
  [MajorStar.THAI_AM]:     [M, V, M, D, B, H, H, H, H, B, D, M],
  [MajorStar.THAM_LANG]:   [V, M, B, H, M, V, B, M, D, H, B, V],
  [MajorStar.CU_MON]:      [V, M, B, M, V, D, B, H, D, H, B, V],
  [MajorStar.THIEN_TUONG]: [M, D, V, B, H, B, M, V, D, B, H, B],
  [MajorStar.THIEN_LUONG]: [M, B, V, M, D, V, B, H, B, D, M, H],
  [MajorStar.THAT_SAT]:    [M, V, M, B, H, V, M, B, B, H, D, V],
  [MajorStar.PHA_QUAN]:    [H, M, D, B, V, B, H, M, D, B, V, B],
};

// ======================== PUBLIC FUNCTION ========================

/**
 * Tra độ sáng (StarStrength) của một Chính Tinh tại một cung.
 * @param star - Sao Chính Tinh (MajorStar)
 * @param branchIndex - Earthly Branch index của cung (0–11)
 * @returns Trạng thái sáng/tối: Miếu, Vượng, Đắc, Bình, hoặc Hãm
 */
export function getStarStrength(star: MajorStar, branchIndex: number): StarStrength {
  const table = BRIGHTNESS_TABLE[star];
  if (!table) {
    throw new Error(`Không tìm thấy bảng độ sáng cho sao: ${star}`);
  }
  if (branchIndex < 0 || branchIndex > 11) {
    throw new Error(`Branch index không hợp lệ: ${branchIndex}. Phải trong khoảng 0–11.`);
  }
  return table[branchIndex];
}

/**
 * Áp dụng độ sáng cho tất cả Chính Tinh trong 12 cung.
 * Duyệt qua mỗi cung, tìm majorStars và gắn strength tương ứng.
 * @param palaces - Mảng 12 cung đã an sao
 */
export function applyBrightness(palaces: Palace[]): void {
  for (const palace of palaces) {
    for (const star of palace.majorStars) {
      if (Object.values(MajorStar).includes(star.star as MajorStar)) {
        star.strength = getStarStrength(star.star as MajorStar, palace.index);
      }
    }
  }
}
