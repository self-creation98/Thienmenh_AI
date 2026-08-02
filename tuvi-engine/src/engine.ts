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
import { placeLifeStageStars } from './stars/life-stages';
import { placeDoctorStars } from './stars/doctor-stars';
import { placeMiscStars } from './stars/misc-stars';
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
  const lunarDate = solarToLunar(input.solarYear, input.solarMonth, input.solarDay, input.birthHour);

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
  // 7. An sao phụ (Lục Cát, Lục Sát, Thái Tuế 12, Hỏa/Linh, Tuần/Triệt)
  // ──────────────────────────────────────────────
  const yearBranchIndex = BRANCH_INDEX[lunarDate.yearBranch];
  const yearStemIndex = STEM_INDEX[lunarDate.yearStem];
  placeAllMinorStars(
    palaces,
    lunarDate.yearStem,
    yearBranchIndex,
    lunarDate.month,
    hourBranchIndex,
    input.gender,
  );

  // ──────────────────────────────────────────────
  // 7b. An Trường Sinh 12 thần
  // ──────────────────────────────────────────────
  placeLifeStageStars(palaces, cucNumber, yearStemIndex, input.gender);

  // ──────────────────────────────────────────────
  // 7c. An Bác Sĩ 12 thần (khởi từ Lộc Tồn)
  // ──────────────────────────────────────────────
  const locTonStar = palaces.flatMap(p => p.minorStars).find(s => s.star === 'Lộc Tồn');
  if (locTonStar) {
    placeDoctorStars(palaces, locTonStar.palaceIndex, yearStemIndex, input.gender);
  }

  // ──────────────────────────────────────────────
  // 7d. An Tạp Diệu (~30 sao)
  // ──────────────────────────────────────────────
  // Cần vị trí Tả Phù, Hữu Bật, Văn Xương, Văn Khúc đã an trước đó
  const taPhuIndex = (3 + lunarDate.month) % 12;
  const huuBatIndex = (11 - lunarDate.month + 12) % 12;
  const vanXuongIndex = hourBranchIndex >= 0 ? (10 - hourBranchIndex + 12) % 12 : 10;
  const vanKhucIndex = hourBranchIndex >= 0 ? (4 + hourBranchIndex) % 12 : 4;
  placeMiscStars(
    palaces,
    yearBranchIndex,
    yearStemIndex,
    lunarDate.month,
    lunarDate.day,
    hourBranchIndex,
    menhPalaceIndex,
    thanPalaceIndex,
    taPhuIndex,
    huuBatIndex,
    vanXuongIndex,
    vanKhucIndex,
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
