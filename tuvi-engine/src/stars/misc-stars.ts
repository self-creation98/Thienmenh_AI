/**
 * Tử Vi Đẩu Số — Tạp Diệu (Miscellaneous Stars)
 * ~30 sao phụ an theo Chi năm, Can năm, tháng, ngày, giờ, vị trí cung.
 */

import { Palace, MinorStar, PalaceName } from '../types';

// ======================== HELPER ========================

function place(palaces: Palace[], star: MinorStar, idx: number): void {
  palaces[idx].minorStars.push({ star, palaceIndex: idx, isMajor: false });
}

// ======================== LOOKUP TABLES ========================

// Cô Thần: Hợi/Tý/Sửu→Dần, Dần/Mão/Thìn→Tỵ, Tỵ/Ngọ/Mùi→Thân, Thân/Dậu/Tuất→Hợi
const CO_THAN: number[] = [2, 2, 5, 5, 5, 8, 8, 8, 11, 11, 11, 2];

// Quả Tú: Hợi/Tý/Sửu→Tuất, Dần/Mão/Thìn→Sửu, Tỵ/Ngọ/Mùi→Thìn, Thân/Dậu/Tuất→Mùi
const QUA_TU: number[] = [10, 10, 1, 1, 1, 4, 4, 4, 7, 7, 7, 10];

// Phá Toái: Tý/Mão/Ngọ/Dậu→Tỵ, Sửu/Thìn/Mùi/Tuất→Sửu, Dần/Tỵ/Thân/Hợi→Dậu
const PHA_TOAI: number[] = [5, 1, 9, 5, 1, 9, 5, 1, 9, 5, 1, 9];

// Hoa Cái (tam hợp): Tý/Thìn/Thân→Thìn, Sửu/Tỵ/Dậu→Sửu, Dần/Ngọ/Tuất→Tuất, Mão/Mùi/Hợi→Mùi
const HOA_CAI: number[] = [4, 1, 10, 7, 4, 1, 10, 7, 4, 1, 10, 7];

// Hàm Trì / Đào Hoa (tam hợp): Tý/Thìn/Thân→Dậu, Sửu/Tỵ/Dậu→Ngọ, Dần/Ngọ/Tuất→Mão, Mão/Mùi/Hợi→Tý
const HAM_TRI: number[] = [9, 6, 3, 0, 9, 6, 3, 0, 9, 6, 3, 0];

// Phi Liêm
const PHI_LIEM: number[] = [8, 9, 10, 5, 6, 7, 2, 3, 4, 11, 0, 1];

// Thiên Quan (by stemIndex 0-9)
const THIEN_QUAN: number[] = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6];

// Thiên Phúc (by stemIndex 0-9)
const THIEN_PHUC: number[] = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5];

// Thiên Trù (by stemIndex 0-9)
const THIEN_TRU: number[] = [5, 6, 0, 5, 6, 8, 2, 6, 9, 11];

// Giải Thần: months 1-2→Thân, 3-4→Tuất, 5-6→Tý, 7-8→Dần, 9-10→Thìn, 11-12→Ngọ
const GIAI_THAN: number[] = [8, 8, 10, 10, 0, 0, 2, 2, 4, 4, 6, 6];

// Âm Sát: repeats every 6 months
const AM_SAT: number[] = [2, 0, 10, 8, 6, 4, 2, 0, 10, 8, 6, 4];

// Thiên Nguyệt: fixed by month
const THIEN_NGUYET: number[] = [10, 5, 4, 2, 7, 3, 11, 7, 2, 6, 10, 2];

// Thiên Vu: repeats every 4 months
const THIEN_VU: number[] = [5, 8, 2, 11, 5, 8, 2, 11, 5, 8, 2, 11];

// ======================== MAIN FUNCTION ========================

/**
 * An toàn bộ Tạp Diệu (~30 sao).
 */
export function placeMiscStars(
  palaces: Palace[],
  yearBranchIndex: number,
  yearStemIndex: number,
  lunarMonth: number,
  lunarDay: number,
  hourBranchIndex: number,
  menhIndex: number,
  thanIndex: number,
  taPhuIndex: number,
  huuBatIndex: number,
  vanXuongIndex: number,
  vanKhucIndex: number,
): void {
  // ─── Theo Chi năm (15 sao) ───
  place(palaces, MinorStar.LONG_TRI, (4 + yearBranchIndex) % 12);
  place(palaces, MinorStar.PHUNG_CAC, (10 - yearBranchIndex + 12) % 12);
  place(palaces, MinorStar.THIEN_KHOC, (6 - yearBranchIndex + 12) % 12);
  place(palaces, MinorStar.THIEN_HU, (6 + yearBranchIndex) % 12);
  place(palaces, MinorStar.CO_THAN, CO_THAN[yearBranchIndex]);
  place(palaces, MinorStar.QUA_TU, QUA_TU[yearBranchIndex]);
  place(palaces, MinorStar.PHA_TOAI, PHA_TOAI[yearBranchIndex]);
  place(palaces, MinorStar.HOA_CAI, HOA_CAI[yearBranchIndex]);
  place(palaces, MinorStar.HAM_TRI, HAM_TRI[yearBranchIndex]);
  place(palaces, MinorStar.THIEN_DUC, (9 + yearBranchIndex) % 12);
  place(palaces, MinorStar.NGUYET_DUC, (5 + yearBranchIndex) % 12);
  place(palaces, MinorStar.THIEN_KHONG_DIEUTINH, (yearBranchIndex + 1) % 12);
  place(palaces, MinorStar.PHI_LIEM, PHI_LIEM[yearBranchIndex]);
  place(palaces, MinorStar.THIEN_TAI, (menhIndex + yearBranchIndex) % 12);
  place(palaces, MinorStar.THIEN_THO, (thanIndex + yearBranchIndex) % 12);

  // ─── Theo Can năm (3 sao) ───
  place(palaces, MinorStar.THIEN_QUAN, THIEN_QUAN[yearStemIndex]);
  place(palaces, MinorStar.THIEN_PHUC, THIEN_PHUC[yearStemIndex]);
  place(palaces, MinorStar.THIEN_TRU, THIEN_TRU[yearStemIndex]);

  // ─── Theo tháng sinh (6 sao) ───
  const m = lunarMonth - 1; // 0-indexed
  place(palaces, MinorStar.THIEN_HINH, (9 + m) % 12);
  place(palaces, MinorStar.THIEN_DIEU, (1 + m) % 12);
  place(palaces, MinorStar.GIAI_THAN, GIAI_THAN[m]);
  place(palaces, MinorStar.AM_SAT, AM_SAT[m]);
  place(palaces, MinorStar.THIEN_NGUYET, THIEN_NGUYET[m]);
  place(palaces, MinorStar.THIEN_VU, THIEN_VU[m]);

  // ─── Theo ngày sinh (4 sao) ───
  place(palaces, MinorStar.TAM_THAI, (taPhuIndex + lunarDay - 1) % 12);
  place(palaces, MinorStar.BAT_TOA, (huuBatIndex - lunarDay + 1 + 120) % 12);
  place(palaces, MinorStar.AN_QUANG, (vanXuongIndex + lunarDay - 2 + 120) % 12);
  place(palaces, MinorStar.THIEN_QUY, (vanKhucIndex + lunarDay - 2 + 120) % 12);

  // ─── Theo giờ sinh (2 sao) ───
  if (hourBranchIndex >= 0) {
    place(palaces, MinorStar.DAI_PHU, (6 + hourBranchIndex) % 12);
    place(palaces, MinorStar.PHONG_CAO, (2 + hourBranchIndex) % 12);
  }

  // ─── Đặc biệt: theo vị trí cung (2 sao) ───
  // Thiên Thương: cung Nô Bộc
  const noBocPalace = palaces.find(p => p.name === PalaceName.NO_BOC);
  if (noBocPalace) {
    place(palaces, MinorStar.THIEN_THUONG, noBocPalace.index);
  }

  // Thiên Sứ: cung Tật Ách
  const tatAchPalace = palaces.find(p => p.name === PalaceName.TAT_ACH);
  if (tatAchPalace) {
    place(palaces, MinorStar.THIEN_SU, tatAchPalace.index);
  }

  // ─── Cố định (2 sao) ───
  // Thiên La: luôn ở Thìn(4)
  place(palaces, MinorStar.THIEN_LA, 4);
  // Địa Võng: luôn ở Tuất(10)
  place(palaces, MinorStar.DIA_VONG, 10);

  // ─── Niên Giải: (10 - yearBranch + 12) % 12 ───
  place(palaces, MinorStar.NIEN_GIAI, (10 - yearBranchIndex + 12) % 12);

  // ─── Lưu Hà: theo Chi năm ───
  // Tý→Dậu, Sửu→Tuất, Dần→Hợi, Mão→Tý, Thìn→Sửu, Tỵ→Dần,
  // Ngọ→Mão, Mùi→Thìn, Thân→Tỵ, Dậu→Ngọ, Tuất→Mùi, Hợi→Thân
  const LUU_HA: number[] = [9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8];
  place(palaces, MinorStar.LUU_HA, LUU_HA[yearBranchIndex]);

  // ─── Đào Hoa: theo tam hợp Chi năm (cùng vị trí Hàm Trì, khác ý nghĩa) ───
  // Thân/Tý/Thìn→Dậu, Tỵ/Dậu/Sửu→Ngọ, Dần/Ngọ/Tuất→Mão, Hợi/Mão/Mùi→Tý
  const DAO_HOA: number[] = [9, 6, 3, 0, 9, 6, 3, 0, 9, 6, 3, 0];
  place(palaces, MinorStar.DAO_HOA, DAO_HOA[yearBranchIndex]);

  // ─── Thiên Y: theo tháng sinh, khởi Sửu(1) thuận ───
  // Tháng 1→Sửu(1), Tháng 2→Dần(2), ... Tháng 12→Tý(0)
  place(palaces, MinorStar.THIEN_Y, lunarMonth % 12);

  // ─── Tuần Không & Triệt Lộ (sao hiển thị — mirror palace flags) ───
  // Triệt Lộ: cung đầu tiên Triệt
  const trietIdx = [8, 6, 4, 2, 0][yearStemIndex % 5];
  place(palaces, MinorStar.TRIET_LO, trietIdx);

  // Không Vong: cung thứ hai Triệt
  place(palaces, MinorStar.KHONG_VONG, trietIdx + 1);

  // Tuần Không: cung đầu tiên Tuần
  const tuanStart = (yearBranchIndex - yearStemIndex + 12) % 12;
  const tuanIdx = (tuanStart + 10) % 12;
  place(palaces, MinorStar.TUAN_KHONG, tuanIdx);
}
