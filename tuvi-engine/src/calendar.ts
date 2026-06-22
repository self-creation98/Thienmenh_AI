/**
 * calendar.ts — Chuyển đổi Dương Lịch ↔ Âm Lịch
 * Wrap thư viện `lunar-javascript` để trả về LunarDate theo cấu trúc engine
 */

import { Solar } from 'lunar-javascript';
import {
  LunarDate,
  HeavenlyStem,
  EarthlyBranch,
  STEMS,
  BRANCHES,
} from './types';

/**
 * Chuyển đổi ngày Dương lịch sang Âm lịch
 * @param year - Năm dương lịch (VD: 1990)
 * @param month - Tháng dương lịch (1–12)
 * @param day - Ngày dương lịch (1–31)
 * @returns LunarDate chứa thông tin ngày âm lịch kèm Can Chi năm
 */
export function solarToLunar(year: number, month: number, day: number): LunarDate {
  const solar = Solar.fromYmd(year, month, day);
  const lunar = solar.getLunar();

  const lunarYear: number = lunar.getYear();
  const lunarMonthRaw: number = lunar.getMonth(); // Âm: tháng nhuận trả về số âm
  const lunarDay: number = lunar.getDay();
  const isLeap: boolean = lunarMonthRaw < 0;
  const lunarMonth: number = Math.abs(lunarMonthRaw);

  // Can Chi năm: Giáp Tý bắt đầu năm 4 CN
  const yearStemIndex = ((lunarYear - 4) % 10 + 10) % 10;
  const yearBranchIndex = ((lunarYear - 4) % 12 + 12) % 12;

  return {
    year: lunarYear,
    month: lunarMonth,
    day: lunarDay,
    isLeap,
    yearStem: STEMS[yearStemIndex],
    yearBranch: BRANCHES[yearBranchIndex],
  };
}

/**
 * Điều chỉnh ngày/tháng/năm âm lịch theo giờ sinh (giờ Tý đầu)
 *
 * Nếu sinh vào giờ Tý đầu (23:00–23:59), về mặt mệnh lý thì tính sang ngày hôm sau.
 * Cần xử lý rollover tháng/năm nếu là ngày cuối tháng/năm.
 *
 * @param lunarDate - Ngày âm lịch gốc đã chuyển đổi
 * @param birthHour - Giờ sinh (0–23), hoặc -1 nếu không biết
 * @returns Object chứa month, day, year đã điều chỉnh
 *
 * TODO: Xử lý đầy đủ giờ Tý đầu (23h) — cần biết số ngày trong tháng âm lịch
 * và tháng nhuận để rollover chính xác. Hiện tại trả về nguyên bản cho MVP.
 */
export function getLunarMonthForHour(
  lunarDate: LunarDate,
  birthHour: number
): { month: number; day: number; year: number } {
  // TODO: Nếu birthHour === 23 (giờ Tý đầu), ngày âm lịch thực tế +1
  // Cần xử lý:
  //   1. Nếu day > số ngày trong tháng → month + 1, day = 1
  //   2. Nếu month > 12 → year + 1, month = 1
  //   3. Tháng nhuận cần xem xét riêng
  // Hiện tại trả về nguyên bản.
  return {
    month: lunarDate.month,
    day: lunarDate.day,
    year: lunarDate.year,
  };
}
