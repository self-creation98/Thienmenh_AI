/**
 * stems-branches.ts — Bảng tra Can Chi & các hàm tiện ích
 * Chứa lookup tables Ngũ Hành, Âm Dương cho Can/Chi,
 * và các hàm tính Can Chi tháng, giờ sinh.
 */

import {
  HeavenlyStem,
  EarthlyBranch,
  Element,
  Polarity,
  STEMS,
  BRANCHES,
  STEM_INDEX,
  BRANCH_INDEX,
} from './types';

// ======================== LOOKUP TABLES ========================

/** Ngũ Hành của Thiên Can */
export const STEM_ELEMENT: Record<HeavenlyStem, Element> = {
  [HeavenlyStem.GIAP]: Element.MOC,
  [HeavenlyStem.AT]:   Element.MOC,
  [HeavenlyStem.BINH]: Element.HOA,
  [HeavenlyStem.DINH]: Element.HOA,
  [HeavenlyStem.MAU]:  Element.THO,
  [HeavenlyStem.KY]:   Element.THO,
  [HeavenlyStem.CANH]: Element.KIM,
  [HeavenlyStem.TAN]:  Element.KIM,
  [HeavenlyStem.NHAM]: Element.THUY,
  [HeavenlyStem.QUY]:  Element.THUY,
};

/** Âm Dương của Thiên Can */
export const STEM_POLARITY: Record<HeavenlyStem, Polarity> = {
  [HeavenlyStem.GIAP]: Polarity.DUONG,
  [HeavenlyStem.AT]:   Polarity.AM,
  [HeavenlyStem.BINH]: Polarity.DUONG,
  [HeavenlyStem.DINH]: Polarity.AM,
  [HeavenlyStem.MAU]:  Polarity.DUONG,
  [HeavenlyStem.KY]:   Polarity.AM,
  [HeavenlyStem.CANH]: Polarity.DUONG,
  [HeavenlyStem.TAN]:  Polarity.AM,
  [HeavenlyStem.NHAM]: Polarity.DUONG,
  [HeavenlyStem.QUY]:  Polarity.AM,
};

/** Ngũ Hành của Địa Chi */
export const BRANCH_ELEMENT: Record<EarthlyBranch, Element> = {
  [EarthlyBranch.TY]:   Element.THUY,
  [EarthlyBranch.SUU]:  Element.THO,
  [EarthlyBranch.DAN]:  Element.MOC,
  [EarthlyBranch.MAO]:  Element.MOC,
  [EarthlyBranch.THIN]: Element.THO,
  [EarthlyBranch.TI]:   Element.HOA,
  [EarthlyBranch.NGO]:  Element.HOA,
  [EarthlyBranch.MUI]:  Element.THO,
  [EarthlyBranch.THAN]: Element.KIM,
  [EarthlyBranch.DAU]:  Element.KIM,
  [EarthlyBranch.TUAT]: Element.THO,
  [EarthlyBranch.HOI]:  Element.THUY,
};

// ======================== FUNCTIONS ========================

/**
 * Tra Địa Chi của giờ sinh từ giờ số (0–23)
 *
 * Bảng tra:
 *   23, 0       → Tý (0)
 *   1–2         → Sửu (1)
 *   3–4         → Dần (2)
 *   ...
 *   21–22       → Hợi (11)
 *
 * @param hour - Giờ sinh (0–23). Truyền -1 nếu không biết giờ.
 * @returns Địa Chi tương ứng. Không biết giờ → mặc định Tý.
 */
export function getBirthHourBranch(hour: number): EarthlyBranch {
  // Giờ không xác định → mặc định Tý (chi 0)
  // Lưu ý: khi hour = -1, lá số sẽ được đánh dấu "không biết giờ sinh"
  if (hour === -1) {
    return EarthlyBranch.TY;
  }

  // Lookup table: index = giờ (0–23), value = branch index (0–11)
  const HOUR_TO_BRANCH: number[] = [
    // 0    1    2    3    4    5    6    7    8    9   10   11
       0,   1,   1,   2,   2,   3,   3,   4,   4,   5,   5,   6,
    // 12  13   14   15   16   17   18   19   20   21   22   23
       6,   7,   7,   8,   8,   9,   9,  10,  10,  11,  11,   0,
  ];

  return BRANCHES[HOUR_TO_BRANCH[hour]];
}

/**
 * Tính Thiên Can của tháng âm lịch dựa trên Can năm sinh
 *
 * Công thức: stemIndex = ((yearStemIndex % 5) * 2 + 2 + lunarMonth - 1) % 10
 *
 * Kiểm chứng:
 *   - Can năm = Giáp (0), tháng 1 → (0*2 + 2 + 0) % 10 = 2 → Bính ✓
 *   - Can năm = Ất (1), tháng 1 → (1*2 + 2 + 0) % 10 = 4 → Mậu ✓
 *   - Can năm = Bính (2), tháng 1 → (2*2 + 2 + 0) % 10 = 6 → Canh ✓
 *
 * @param yearStem - Thiên Can của năm sinh
 * @param lunarMonth - Tháng âm lịch (1–12)
 * @returns Thiên Can của tháng
 */
export function getMonthStem(yearStem: HeavenlyStem, lunarMonth: number): HeavenlyStem {
  const yearStemIndex = STEM_INDEX[yearStem];
  const stemIndex = ((yearStemIndex % 5) * 2 + 2 + lunarMonth - 1) % 10;
  return STEMS[stemIndex];
}

/**
 * Tính Thiên Can của giờ sinh dựa trên Can ngày
 *
 * Công thức: stemIndex = ((dayStemIndex % 5) * 2 + hourBranchIndex) % 10
 *
 * TODO: Hàm này cần Can NGÀY (dayStem) chứ không phải Can NĂM.
 * Trong tính toán Tử Vi Đẩu Số, Can giờ ít được sử dụng trực tiếp.
 * Tham số đặt là yearStem cho tiện export, nhưng caller cần truyền đúng dayStem.
 *
 * @param dayStem - Thiên Can của ngày (NOT năm). Xem TODO ở trên.
 * @param hourBranch - Địa Chi của giờ sinh
 * @returns Thiên Can của giờ
 */
export function getHourStem(dayStem: HeavenlyStem, hourBranch: EarthlyBranch): HeavenlyStem {
  const dayStemIndex = STEM_INDEX[dayStem];
  const hourBranchIndex = BRANCH_INDEX[hourBranch];
  const stemIndex = ((dayStemIndex % 5) * 2 + hourBranchIndex) % 10;
  return STEMS[stemIndex];
}
