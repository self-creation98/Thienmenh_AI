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
 * Bảng độ sáng theo trường phái Việt Nam (5 cấp: Miếu > Vượng > Đắc > Bình > Hãm)
 * Nguồn: cohoc.net, tuviglobal.com, tuvilyso.org, lyso.vn
 * Thứ tự: [Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi]
 *
 * Lưu ý: Tử Vi và Thiên Phủ KHÔNG CÓ HÃM (dùng Bình thay thế)
 */
const BRIGHTNESS_TABLE: Record<MajorStar, StarStrength[]> = {
  //                          Tý  Sửu Dần  Mão  Thìn Tỵ   Ngọ  Mùi  Thân Dậu  Tuất Hợi
  [MajorStar.TU_VI]:       [B,  D,  M,  B,  V,  B,  M,  D,  M,  B,  V,  B],
  [MajorStar.THIEN_CO]:    [D,  D,  H,  M,  M,  V,  D,  D,  V,  M,  M,  H],
  [MajorStar.THAI_DUONG]:  [H,  D,  V,  V,  V,  M,  M,  D,  H,  H,  H,  H],
  [MajorStar.VU_KHUC]:     [V,  M,  V,  D,  M,  H,  V,  M,  V,  D,  M,  H],
  [MajorStar.THIEN_DONG]:  [V,  H,  M,  D,  H,  D,  H,  H,  M,  H,  H,  D],
  [MajorStar.LIEM_TRINH]:  [V,  D,  V,  H,  M,  H,  V,  D,  V,  H,  M,  H],
  [MajorStar.THIEN_PHU]:   [M,  B,  M,  B,  V,  D,  M,  D,  M,  B,  V,  D],
  [MajorStar.THAI_AM]:     [V,  D,  H,  H,  H,  H,  H,  D,  V,  M,  M,  M],
  [MajorStar.THAM_LANG]:   [H,  M,  D,  H,  V,  H,  H,  M,  D,  H,  V,  H],
  [MajorStar.CU_MON]:      [V,  H,  V,  M,  H,  H,  V,  H,  D,  M,  H,  D],
  [MajorStar.THIEN_TUONG]: [V,  D,  M,  H,  V,  D,  V,  D,  M,  H,  V,  D],
  [MajorStar.THIEN_LUONG]: [V,  D,  V,  V,  M,  H,  M,  D,  V,  H,  M,  H],
  [MajorStar.THAT_SAT]:    [M,  D,  M,  H,  H,  V,  M,  D,  M,  H,  H,  V],
  [MajorStar.PHA_QUAN]:    [M,  V,  H,  H,  D,  H,  M,  V,  H,  H,  D,  H],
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
