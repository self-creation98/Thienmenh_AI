/**
 * Tử Vi Đẩu Số — Phụ Tinh (Minor Stars)
 * An các sao phụ vào 12 cung dựa trên Can năm, Chi năm, tháng, giờ sinh.
 */

import {
  Palace,
  StarPlacement,
  MinorStar,
  HeavenlyStem,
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

/** Văn Xương — an theo Can năm (nghịch từ Tuất) */
const VAN_XUONG:    number[] = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];

/** Văn Khúc — an theo Can năm (thuận từ Thìn) */
const VAN_KHUC:     number[] = [4, 5, 6, 7, 8, 9, 10, 11, 0, 1];

/** Thiên Khôi — an theo Can năm */
const THIEN_KHOI:   number[] = [1, 0, 11, 9, 11, 9, 7, 6, 3, 3];

/** Thiên Việt — an theo Can năm */
const THIEN_VIET:   number[] = [7, 8, 9, 11, 9, 11, 1, 2, 5, 5];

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
  placeMinor(palaces, MinorStar.VAN_XUONG,   VAN_XUONG[idx]);
  placeMinor(palaces, MinorStar.VAN_KHUC,    VAN_KHUC[idx]);
  placeMinor(palaces, MinorStar.THIEN_KHOI,  THIEN_KHOI[idx]);
  placeMinor(palaces, MinorStar.THIEN_VIET,  THIEN_VIET[idx]);
}

// ======================== BY YEAR BRANCH ========================

/**
 * Bảng tra Thiên Mã theo tam hợp Chi năm.
 * Thân/Tý/Thìn → Dần(2), Dần/Ngọ/Tuất → Thân(8),
 * Hợi/Mão/Mùi → Tỵ(5), Tỵ/Dậu/Sửu → Hợi(11)
 */
const THIEN_MA_TABLE: Record<number, number> = {
  8: 2, 0: 2, 4: 2,     // Thân, Tý, Thìn → Dần
  2: 8, 6: 8, 10: 8,    // Dần, Ngọ, Tuất → Thân
  11: 5, 3: 5, 7: 5,    // Hợi, Mão, Mùi → Tỵ
  5: 11, 9: 11, 1: 11,  // Tỵ, Dậu, Sửu → Hợi
};

/**
 * An các sao phụ theo Chi năm sinh (Earthly Branch).
 * Gồm: Thái Tuế, Tuế Phá, Tang Môn, Bạch Hổ, Thiên Mã, Hồng Loan, Thiên Hỉ
 * @param palaces - Mảng 12 cung
 * @param yearBranchIndex - Chi năm sinh (0–11)
 */
export function placeMinorStarsByYearBranch(palaces: Palace[], yearBranchIndex: number): void {
  // Thái Tuế = Chi năm
  placeMinor(palaces, MinorStar.THAI_TUE, yearBranchIndex);

  // Tuế Phá = đối xung Thái Tuế (+ 6)
  placeMinor(palaces, MinorStar.TUE_PHA, (yearBranchIndex + 6) % 12);

  // Tang Môn = Thái Tuế + 2
  placeMinor(palaces, MinorStar.TANG_MON, (yearBranchIndex + 2) % 12);

  // Bạch Hổ = Thái Tuế + 8
  placeMinor(palaces, MinorStar.BACH_HO, (yearBranchIndex + 8) % 12);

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
 * @param palaces - Mảng 12 cung
 * @param lunarMonth - Tháng âm lịch (1–12)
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
 * An các sao phụ theo giờ sinh (Địa Chi giờ sinh).
 * Gồm: Địa Không, Địa Kiếp
 * Nếu không biết giờ sinh (hourBranchIndex < 0), bỏ qua.
 * @param palaces - Mảng 12 cung
 * @param hourBranchIndex - Chi giờ sinh (0–11), hoặc < 0 nếu không biết
 */
export function placeMinorStarsByHour(palaces: Palace[], hourBranchIndex: number): void {
  if (hourBranchIndex < 0) {
    return; // Không biết giờ sinh → bỏ qua Địa Không, Địa Kiếp
  }

  // Địa Không = giờ sinh + 1
  const diaKhongIndex = (hourBranchIndex + 1) % 12;
  placeMinor(palaces, MinorStar.DIA_KHONG, diaKhongIndex);

  // Địa Kiếp = 11 - giờ sinh
  const diaKiepIndex = (11 - hourBranchIndex + 12) % 12;
  placeMinor(palaces, MinorStar.DIA_KIEP, diaKiepIndex);
}

// ======================== ORCHESTRATION ========================

/**
 * An toàn bộ sao phụ vào 12 cung.
 * Gọi lần lượt các hàm an sao theo Can năm, Chi năm, tháng, giờ.
 * @param palaces - Mảng 12 cung
 * @param yearStem - Can năm sinh
 * @param yearBranchIndex - Chi năm sinh (0–11)
 * @param lunarMonth - Tháng âm lịch (1–12)
 * @param hourBranchIndex - Chi giờ sinh (0–11), hoặc < 0 nếu không biết
 */
export function placeAllMinorStars(
  palaces: Palace[],
  yearStem: HeavenlyStem,
  yearBranchIndex: number,
  lunarMonth: number,
  hourBranchIndex: number,
): void {
  placeMinorStarsByYearStem(palaces, yearStem);
  placeMinorStarsByYearBranch(palaces, yearBranchIndex);
  placeMinorStarsByMonth(palaces, lunarMonth);
  placeMinorStarsByHour(palaces, hourBranchIndex);
}
