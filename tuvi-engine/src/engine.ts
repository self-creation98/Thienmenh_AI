/**
 * Tử Vi Đẩu Số Engine — Orchestrator
 * Nhận BirthInput → trả về TuViChart đầy đủ
 */

import {
  BirthInput, TuViChart, LunarDate, Palace,
  Element, Gender, School,
  BRANCHES, STEM_INDEX, BRANCH_INDEX,
} from './types';
import { solarToLunar } from './calendar';
import { getBirthHourBranch } from './stems-branches';
import { getMenhPalaceIndex, getThanPalaceIndex, getCuc, initPalaces } from './palace';
import { placeAllMajorStars } from './stars/major-stars';
import { placeAllMinorStars } from './stars/minor-stars';
import { applyTransformations } from './stars/transformations';
import { applyBrightness } from './stars/brightness';
import { getLuckDirection, getMajorLuck, getMinorLuckMap } from './luck-periods';

/**
 * Lập lá số Tử Vi Đẩu Số đầy đủ
 * @param input - Thông tin ngày sinh, giờ sinh, giới tính, trường phái
 * @returns TuViChart - Lá số đầy đủ bao gồm 12 cung, sao, Đại Hạn, Tiểu Hạn
 */
export function buildTuViChart(input: BirthInput): TuViChart {
  // ──────────────────────────────────────────────
  // 1. Chuyển dương lịch → âm lịch
  // ──────────────────────────────────────────────
  const lunarDate = solarToLunar(input.solarYear, input.solarMonth, input.solarDay);

  // ──────────────────────────────────────────────
  // 2. Xác định Chi giờ sinh
  // ──────────────────────────────────────────────
  const hourBranch = getBirthHourBranch(input.birthHour);
  const hourBranchIndex = BRANCH_INDEX[hourBranch];

  // ──────────────────────────────────────────────
  // 3. Xác định Cung Mệnh & Cung Thân
  // ──────────────────────────────────────────────
  const menhPalaceIndex = getMenhPalaceIndex(lunarDate.month, hourBranchIndex);
  const thanPalaceIndex = getThanPalaceIndex(lunarDate.month, hourBranchIndex);

  // ──────────────────────────────────────────────
  // 4. Tính Ngũ Hành Cục
  // ──────────────────────────────────────────────
  const { cucElement, cucNumber } = getCuc(lunarDate.yearStem, menhPalaceIndex);

  // ──────────────────────────────────────────────
  // 5. Khởi tạo 12 cung
  // ──────────────────────────────────────────────
  const palaces = initPalaces(menhPalaceIndex, thanPalaceIndex);

  // ──────────────────────────────────────────────
  // 6. An 14 Chính Tinh
  // ──────────────────────────────────────────────
  placeAllMajorStars(palaces, lunarDate.day, cucNumber);

  // ──────────────────────────────────────────────
  // 7. An sao phụ
  // ──────────────────────────────────────────────
  const yearBranchIndex = BRANCH_INDEX[lunarDate.yearBranch];
  placeAllMinorStars(
    palaces,
    lunarDate.yearStem,
    yearBranchIndex,
    lunarDate.month,
    hourBranchIndex,
  );

  // ──────────────────────────────────────────────
  // 8. An Tứ Hóa
  // ──────────────────────────────────────────────
  applyTransformations(palaces, lunarDate.yearStem);

  // ──────────────────────────────────────────────
  // 9. Tính độ sáng cho Chính Tinh
  // ──────────────────────────────────────────────
  applyBrightness(palaces);

  // ──────────────────────────────────────────────
  // 10. Tính Đại Hạn & Tiểu Hạn
  // ──────────────────────────────────────────────
  const luckDirection = getLuckDirection(lunarDate.yearStem, input.gender, input.school);
  const majorLuck = getMajorLuck(menhPalaceIndex, luckDirection, cucNumber);
  const minorLuckMap = getMinorLuckMap(input.gender, luckDirection, yearBranchIndex);

  // ──────────────────────────────────────────────
  // 11. Xác định vận hạn hiện tại
  // ──────────────────────────────────────────────
  const currentYear = new Date().getFullYear();
  // Tuổi Việt Nam (tuổi mụ = tuổi dương lịch + 1)
  const currentAge = currentYear - input.solarYear + 1;

  const currentMajorLuck = majorLuck.find(
    p => currentAge >= p.startAge && currentAge <= p.endAge
  ) ?? null;

  const currentMinorLuckPalaceIndex = minorLuckMap[currentAge] ?? null;

  // ──────────────────────────────────────────────
  // 12. Trả về lá số đầy đủ
  // ──────────────────────────────────────────────
  return {
    input,
    lunarDate,
    menhPalaceIndex,
    thanPalaceIndex,
    cucElement,
    cucNumber,
    palaces,
    majorLuck,
    luckDirection,
    minorLuckMap,
    currentAge,
    currentMajorLuck,
    currentMinorLuckPalaceIndex,
  };
}
