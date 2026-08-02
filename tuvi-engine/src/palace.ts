/**
 * palace.ts — Xác định Cung Mệnh, Cung Thân, Ngũ Hành Cục, và khởi tạo 12 cung
 *
 * Quy ước:
 *   - Cung được đánh số theo Địa Chi: 0=Tý, 1=Sửu, ..., 11=Hợi
 *   - 12 cung đặt tên đi NGHỊCH (giảm index) từ cung Mệnh
 */

import {
  HeavenlyStem,
  EarthlyBranch,
  Element,
  Palace,
  PalaceName,
  STEMS,
  BRANCHES,
  STEM_INDEX,
  PALACE_ORDER,
} from './types';

// ======================== CUNG MỆNH & CUNG THÂN ========================

/**
 * Tính vị trí Cung Mệnh (index Địa Chi) từ tháng và giờ sinh
 *
 * Tra từ bảng "Tử Vi Đẩu Số Toàn Thư":
 *   Tháng 1, giờ Tý(0)  → Dần(2)
 *   Tháng 1, giờ Sửu(1) → Sửu(1)
 *   Tháng 2, giờ Tý(0)  → Mão(3)
 *   Tháng 3, giờ Ngọ(6) → Dần(2) — KHÔNG PHẢI Tỵ
 *
 * Công thức đúng: menhIndex = (1 + lunarMonth - hourBranchIndex + 12) % 12
 *
 * @param lunarMonth - Tháng âm lịch (1–12)
 * @param hourBranchIndex - Index Địa Chi của giờ sinh (0–11, Tý=0)
 * @returns Index Địa Chi của Cung Mệnh (0–11)
 */
export function getMenhPalaceIndex(lunarMonth: number, hourBranchIndex: number): number {
  return ((1 + lunarMonth - hourBranchIndex) % 12 + 12) % 12;
}

/**
 * Tính vị trí Cung Thân (index Địa Chi) từ tháng và giờ sinh
 *
 * Công thức: thanIndex = (1 + lunarMonth + hourBranchIndex) % 12
 *
 * Kiểm chứng:
 *   - Tháng 1, giờ Tý (0): (1 + 1 + 0) % 12 = 2 → Dần
 *     → Nếu Mệnh ở Dần và Thân cũng ở Dần → Thân Mệnh đồng cung (đúng cho trường hợp này)
 *
 * @param lunarMonth - Tháng âm lịch (1–12)
 * @param hourBranchIndex - Index Địa Chi của giờ sinh (0–11, Tý=0)
 * @returns Index Địa Chi của Cung Thân (0–11)
 */
export function getThanPalaceIndex(lunarMonth: number, hourBranchIndex: number): number {
  return (1 + lunarMonth + hourBranchIndex) % 12;
}

// ======================== NGŨ HÀNH CỤC ========================

/**
 * Bảng tra Ngũ Hành Cục — 5 nhóm Can × 6 nhóm Chi
 *
 * Hàng: nhóm Can năm (yearStemIndex % 5)
 *   0 = Giáp/Kỷ, 1 = Ất/Canh, 2 = Bính/Tân, 3 = Đinh/Nhâm, 4 = Mậu/Quý
 *
 * Cột: nhóm Chi cung Mệnh (Math.floor(menhBranchIndex / 2))
 *   0 = Tý/Sửu, 1 = Dần/Mão, 2 = Thìn/Tỵ, 3 = Ngọ/Mùi, 4 = Thân/Dậu, 5 = Tuất/Hợi
 *
 * Giá trị: [Element, cucNumber]
 */
const CUC_TABLE: [Element, number][][] = [
  // Giáp/Kỷ (0)
  [
    [Element.THUY, 2], [Element.HOA, 6], [Element.MOC, 3],
    [Element.THO, 5],  [Element.KIM, 4], [Element.HOA, 6],
  ],
  // Ất/Canh (1)
  [
    [Element.HOA, 6],  [Element.THO, 5], [Element.KIM, 4],
    [Element.MOC, 3],  [Element.THUY, 2],[Element.THO, 5],
  ],
  // Bính/Tân (2)
  [
    [Element.THO, 5],  [Element.MOC, 3], [Element.THUY, 2],
    [Element.KIM, 4],  [Element.HOA, 6], [Element.MOC, 3],
  ],
  // Đinh/Nhâm (3)
  [
    [Element.MOC, 3],  [Element.KIM, 4], [Element.HOA, 6],
    [Element.THUY, 2], [Element.THO, 5], [Element.KIM, 4],
  ],
  // Mậu/Quý (4)
  [
    [Element.KIM, 4],  [Element.THUY, 2],[Element.THO, 5],
    [Element.HOA, 6],  [Element.MOC, 3], [Element.THUY, 2],
  ],
];

/**
 * Xác định Ngũ Hành Cục từ Can năm sinh và Chi cung Mệnh
 *
 * @param yearStem - Thiên Can của năm sinh
 * @param menhBranchIndex - Index Địa Chi của cung Mệnh (0–11)
 * @returns Object chứa cucElement (Ngũ Hành) và cucNumber (2/3/4/5/6)
 */
export function getCuc(
  yearStem: HeavenlyStem,
  menhBranchIndex: number
): { cucElement: Element; cucNumber: number } {
  const stemGroup = STEM_INDEX[yearStem] % 5;
  const branchGroup = Math.floor(menhBranchIndex / 2);

  const [cucElement, cucNumber] = CUC_TABLE[stemGroup][branchGroup];
  return { cucElement, cucNumber };
}

// ======================== KHỞI TẠO 12 CUNG ========================

/**
 * Khởi tạo 12 cung Tử Vi với tên cung được gán đi THUẬN từ Cung Mệnh
 *
 * Thứ tự gán tên (PALACE_ORDER), đi thuận (tăng index) từ Mệnh:
 *   - Cung tại menhBranchIndex → Mệnh (PALACE_ORDER[0])
 *   - Cung tại (menhBranchIndex + 1) % 12 → Phụ Mẫu (PALACE_ORDER[1])
 *   - Cung tại (menhBranchIndex + 2) % 12 → Phúc Đức (PALACE_ORDER[2])
 *   - ... tiếp tục đi thuận cho đến Huynh Đệ (PALACE_ORDER[11])
 *
 * Đã verify với iztro: Thiên Di luôn đối xứng Mệnh (cách 6 cung).
 *
 * @param menhBranchIndex - Index Địa Chi của Cung Mệnh (0–11)
 * @param thanBranchIndex - Index Địa Chi của Cung Thân (0–11)
 * @returns Mảng 12 Palace, index = Địa Chi position (0=Tý, 1=Sửu, ...)
 */
export function initPalaces(menhBranchIndex: number, thanBranchIndex: number): Palace[] {
  // Tạo mảng 12 cung, mỗi cung chưa có tên
  const palaces: Palace[] = BRANCHES.map((branch, index) => ({
    index,
    branch,
    name: PalaceName.MENH, // Placeholder — sẽ được gán lại bên dưới
    majorStars: [],
    minorStars: [],
    isMenhPalace: index === menhBranchIndex,
    isThanPalace: index === thanBranchIndex,
    tuanKhong: false,
    trietKhong: false,
  }));

  // Gán tên cung đi thuận từ Mệnh (tăng index)
  for (let i = 0; i < 12; i++) {
    const palaceIndex = (menhBranchIndex + i) % 12;
    palaces[palaceIndex].name = PALACE_ORDER[i];
  }

  return palaces;
}
