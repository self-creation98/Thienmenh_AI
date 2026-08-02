/**
 * Tử Vi Đẩu Số — Phụ Tinh (Minor Stars)
 * An các sao phụ vào 12 cung dựa trên Can năm, Chi năm, tháng, giờ sinh.
 */

import {
  Palace,
  StarPlacement,
  MinorStar,
  HeavenlyStem,
  Gender,
  STEM_INDEX,
} from '../types';

// ======================== HELPER ========================

/**
 * Tạo StarPlacement cho sao phụ và đẩy vào cung tương ứng.
 * @param palaces - Mảng 12 cung
 * @param star - Tên sao phụ
 * @param palaceIndex - Earthly Branch index (0–11)
 */
function placeMinor(palaces: Palace[], star: MinorStar, palaceIndex: number): void {
  const placement: StarPlacement = {
    star,
    palaceIndex,
    isMajor: false,
  };
  palaces[palaceIndex].minorStars.push(placement);
}

// ======================== LOOKUP TABLES ========================

/**
 * Bảng tra sao phụ theo Can năm sinh (Heavenly Stem index 0–9).
 * Mỗi mảng: [Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý]
 */

/** Lộc Tồn — an theo Can năm */
const LOC_TON:      number[] = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];

/** Kình Dương — an theo Can năm */
const KINH_DUONG:   number[] = [3, 4, 6, 7, 6, 7, 9, 10, 0, 1];

/** Đà La — an theo Can năm */
const DA_LA:        number[] = [1, 2, 4, 5, 4, 5, 7, 8, 10, 11];

// Văn Xương, Văn Khúc: an theo GIỜ sinh, không phải Can năm
// (đã chuyển sang placeMinorStarsByHour)

/** Thiên Khôi — an theo Can năm (đã verify với iztro) */
//                               Giáp Ất  Bính Đinh Mậu Kỷ  Canh Tân Nhâm Quý
const THIEN_KHOI:   number[] = [1,   0,  11,  11,  1,  0,  1,   6,  3,   3];

/** Thiên Việt — an theo Can năm (đã verify với iztro) */
//                               Giáp Ất  Bính Đinh Mậu Kỷ  Canh Tân Nhâm Quý
const THIEN_VIET:   number[] = [7,   8,   9,   9,  7,  8,  7,   2,  5,   5];

// ======================== BY YEAR STEM ========================

/**
 * An các sao phụ theo Can năm sinh (Thiên Can).
 * Gồm: Lộc Tồn, Kình Dương, Đà La, Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt
 * @param palaces - Mảng 12 cung
 * @param yearStem - Can năm sinh
 */
export function placeMinorStarsByYearStem(palaces: Palace[], yearStem: HeavenlyStem): void {
  const idx = STEM_INDEX[yearStem];

  placeMinor(palaces, MinorStar.LOC_TON,     LOC_TON[idx]);
  placeMinor(palaces, MinorStar.KINH_DUONG,  KINH_DUONG[idx]);
  placeMinor(palaces, MinorStar.DA_LA,       DA_LA[idx]);
  // Văn Xương, Văn Khúc: đã chuyển sang an theo giờ
  placeMinor(palaces, MinorStar.THIEN_KHOI,  THIEN_KHOI[idx]);
  placeMinor(palaces, MinorStar.THIEN_VIET,  THIEN_VIET[idx]);
}

// ======================== BY YEAR BRANCH ========================

/**
 * Bảng tra Thiên Mã theo tam hợp Chi năm.
 */
const THIEN_MA_TABLE: Record<number, number> = {
  8: 2, 0: 2, 4: 2,     // Thân, Tý, Thìn → Dần
  2: 8, 6: 8, 10: 8,    // Dần, Ngọ, Tuất → Thân
  11: 5, 3: 5, 7: 5,    // Hợi, Mão, Mùi → Tỵ
  5: 11, 9: 11, 1: 11,  // Tỵ, Dậu, Sửu → Hợi
};

/** Thái Tuế 12 thần — vòng thuận từ Thái Tuế */
const THAI_TUE_RING: MinorStar[] = [
  MinorStar.THAI_TUE,     // 0
  MinorStar.THIEU_DUONG,  // 1
  MinorStar.TANG_MON,     // 2
  MinorStar.THIEU_AM,     // 3
  MinorStar.QUAN_PHU,     // 4
  MinorStar.TU_PHU,       // 5
  MinorStar.TUE_PHA,      // 6
  MinorStar.LONG_DUC,     // 7
  MinorStar.BACH_HO,      // 8
  MinorStar.PHUC_DUC_TUE, // 9
  MinorStar.DIEU_KHACH,   // 10
  MinorStar.BENH_PHU,     // 11
];

/**
 * An sao theo Chi năm: Thái Tuế 12 thần + Thiên Mã + Hồng Loan + Thiên Hỉ
 */
export function placeMinorStarsByYearBranch(palaces: Palace[], yearBranchIndex: number): void {
  // Thái Tuế 12 thần — vòng thuận
  for (let i = 0; i < 12; i++) {
    placeMinor(palaces, THAI_TUE_RING[i], (yearBranchIndex + i) % 12);
  }

  // Thiên Mã — tra bảng tam hợp
  const thienMaIndex = THIEN_MA_TABLE[yearBranchIndex];
  if (thienMaIndex !== undefined) {
    placeMinor(palaces, MinorStar.THIEN_MA, thienMaIndex);
  }

  // Hồng Loan = (3 - yearBranchIndex + 12) % 12
  const hongLoanIndex = (3 - yearBranchIndex + 12) % 12;
  placeMinor(palaces, MinorStar.HONG_LOAN, hongLoanIndex);

  // Thiên Hỉ = đối xung Hồng Loan (+ 6)
  placeMinor(palaces, MinorStar.THIEN_HI, (hongLoanIndex + 6) % 12);
}

// ======================== BY MONTH ========================

/**
 * An các sao phụ theo tháng âm lịch.
 * Gồm: Tả Phù, Hữu Bật
 */
export function placeMinorStarsByMonth(palaces: Palace[], lunarMonth: number): void {
  // Tả Phù: tháng 1 → Thìn(4), tháng 2 → Tỵ(5), ... đi thuận
  const taPhuIndex = (3 + lunarMonth) % 12;
  placeMinor(palaces, MinorStar.TA_PHU, taPhuIndex);

  // Hữu Bật: tháng 1 → Tuất(10), tháng 2 → Dậu(9), ... đi nghịch
  const huuBatIndex = (11 - lunarMonth + 12) % 12;
  placeMinor(palaces, MinorStar.HUU_BAT, huuBatIndex);
}

// ======================== BY HOUR ========================

/**
 * An các sao phụ theo giờ sinh.
 * Gồm: Văn Xương, Văn Khúc, Địa Không, Địa Kiếp
 */
export function placeMinorStarsByHour(palaces: Palace[], hourBranchIndex: number): void {
  if (hourBranchIndex < 0) return;

  // Văn Xương: Tuất(10) nghịch theo giờ
  placeMinor(palaces, MinorStar.VAN_XUONG, (10 - hourBranchIndex + 12) % 12);

  // Văn Khúc: Thìn(4) thuận theo giờ
  placeMinor(palaces, MinorStar.VAN_KHUC, (4 + hourBranchIndex) % 12);

  // Địa Không: Hợi(11) nghịch theo giờ
  placeMinor(palaces, MinorStar.DIA_KHONG, (11 - hourBranchIndex + 12) % 12);

  // Địa Kiếp: Hợi(11) thuận theo giờ
  placeMinor(palaces, MinorStar.DIA_KIEP, (11 + hourBranchIndex) % 12);
}

// ======================== HỎA TINH & LINH TINH ========================

/**
 * Khởi điểm Hỏa Tinh & Linh Tinh theo nhóm Chi năm.
 * Index: [Tý,Sửu,Dần,Mão,Thìn,Tỵ,Ngọ,Mùi,Thân,Dậu,Tuất,Hợi]
 */
const HOA_TINH_START: number[] = [2, 3, 1, 9, 2, 3, 1, 9, 2, 3, 1, 9];
//  Tý→Dần(2), Sửu→Mão(3), Dần→Sửu(1), Mão→Dậu(9), Thìn→Dần(2)...
const LINH_TINH_START: number[] = [10, 10, 3, 10, 10, 10, 3, 10, 10, 10, 3, 10];
//  Tý→Tuất(10), Sửu→Tuất(10), Dần→Mão(3), Mão→Tuất(10)...

/**
 * An Hỏa Tinh & Linh Tinh — phái truyền thống (chiều tùy Âm Dương).
 * Dương Nam / Âm Nữ → Hỏa thuận, Linh nghịch
 * Âm Nam / Dương Nữ → Hỏa nghịch, Linh thuận
 */
export function placeHuoLinhStars(
  palaces: Palace[],
  yearBranchIndex: number,
  hourBranchIndex: number,
  yearStemIndex: number,
  gender: Gender,
): void {
  if (hourBranchIndex < 0) return;

  const isDuong = yearStemIndex % 2 === 0;
  const isMale = gender === Gender.MALE;
  // Dương Nam / Âm Nữ → true
  const sameYinYang = (isDuong && isMale) || (!isDuong && !isMale);

  const hoaStart = HOA_TINH_START[yearBranchIndex];
  const linhStart = LINH_TINH_START[yearBranchIndex];

  // Hỏa: thuận nếu sameYinYang, nghịch nếu khác
  const hoaIndex = sameYinYang
    ? (hoaStart + hourBranchIndex) % 12
    : (hoaStart - hourBranchIndex + 12) % 12;

  // Linh: nghịch nếu sameYinYang, thuận nếu khác
  const linhIndex = sameYinYang
    ? (linhStart - hourBranchIndex + 12) % 12
    : (linhStart + hourBranchIndex) % 12;

  placeMinor(palaces, MinorStar.HOA_TINH, hoaIndex);
  placeMinor(palaces, MinorStar.LINH_TINH, linhIndex);
}

// ======================== TUẦN KHÔNG & TRIỆT KHÔNG ========================

/**
 * Đặt Tuần Không và Triệt Không lên 12 cung (flags, không phải sao).
 */
export function placeTuanTriet(
  palaces: Palace[],
  yearStemIndex: number,
  yearBranchIndex: number,
): void {
  // --- Triệt Không: theo Can năm ---
  // stemIndex % 5: 0→Thân/Dậu, 1→Ngọ/Mùi, 2→Thìn/Tỵ, 3→Dần/Mão, 4→Tý/Sửu
  const triet1 = [8, 6, 4, 2, 0][yearStemIndex % 5];
  palaces[triet1].trietKhong = true;
  palaces[triet1 + 1].trietKhong = true;

  // --- Tuần Không: theo Can+Chi năm (xác định Tuần Giáp) ---
  // Tìm Chi đầu tiên trong Tuần: tuanStart = (yearBranch - yearStem + 12) % 12
  const tuanStart = (yearBranchIndex - yearStemIndex + 12) % 12;
  // Hai Chi trống (Tuần Không) = vị trí 10 và 11 trong tuần
  const tuan1 = (tuanStart + 10) % 12;
  const tuan2 = (tuanStart + 11) % 12;
  palaces[tuan1].tuanKhong = true;
  palaces[tuan2].tuanKhong = true;
}

// ======================== ORCHESTRATION ========================

/**
 * An toàn bộ sao phụ vào 12 cung.
 */
export function placeAllMinorStars(
  palaces: Palace[],
  yearStem: HeavenlyStem,
  yearBranchIndex: number,
  lunarMonth: number,
  hourBranchIndex: number,
  gender: Gender,
): void {
  const yearStemIndex = STEM_INDEX[yearStem];

  placeMinorStarsByYearStem(palaces, yearStem);
  placeMinorStarsByYearBranch(palaces, yearBranchIndex);
  placeMinorStarsByMonth(palaces, lunarMonth);
  placeMinorStarsByHour(palaces, hourBranchIndex);
  placeHuoLinhStars(palaces, yearBranchIndex, hourBranchIndex, yearStemIndex, gender);
  placeTuanTriet(palaces, yearStemIndex, yearBranchIndex);
}

