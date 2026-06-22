/**
 * luck-periods.ts — Tính Đại Hạn và Tiểu Hạn
 *
 * Đại Hạn: mỗi giai đoạn 10 năm, bắt đầu từ tuổi = số Cục
 * Tiểu Hạn: mỗi năm tuổi ứng với một cung
 */

import {
  HeavenlyStem,
  EarthlyBranch,
  Gender,
  School,
  Polarity,
  LuckPeriod,
  BRANCHES,
} from './types';
import { STEM_POLARITY } from './stems-branches';

// ======================== CHIỀU ĐI CỦA VẬN HẠN ========================

/**
 * Xác định chiều đi Đại Hạn dựa trên Âm Dương Can năm, giới tính, và trường phái
 *
 * NAM PHÁI (mặc định):
 *   - Nam + Dương Can → Thuận (forward)
 *   - Nam + Âm Can   → Nghịch (backward)
 *   - Nữ + Âm Can    → Thuận (forward)
 *   - Nữ + Dương Can → Nghịch (backward)
 *
 * BẮC PHÁI: Đảo ngược tất cả so với Nam phái
 *
 * @param yearStem - Thiên Can của năm sinh
 * @param gender - Giới tính (Nam / Nữ)
 * @param school - Trường phái (Nam phái / Bắc phái)
 * @returns 'forward' (thuận) hoặc 'backward' (nghịch)
 */
export function getLuckDirection(
  yearStem: HeavenlyStem,
  gender: Gender,
  school: School
): 'forward' | 'backward' {
  const polarity = STEM_POLARITY[yearStem];
  const isDuong = polarity === Polarity.DUONG;
  const isMale = gender === Gender.MALE;

  // Nam phái: Dương Nam / Âm Nữ → thuận; Âm Nam / Dương Nữ → nghịch
  let isForward: boolean;
  if (isMale) {
    isForward = isDuong; // Nam + Dương → thuận
  } else {
    isForward = !isDuong; // Nữ + Âm → thuận
  }

  // Bắc phái: đảo ngược chiều
  if (school === School.BAC) {
    isForward = !isForward;
  }

  return isForward ? 'forward' : 'backward';
}

// ======================== ĐẠI HẠN ========================

/**
 * Tính 12 giai đoạn Đại Hạn (mỗi giai đoạn 10 năm)
 *
 * - Giai đoạn 0: bắt đầu từ tuổi = cucNumber, tại cung Mệnh
 * - Mỗi giai đoạn tiếp theo dịch 1 cung theo chiều direction
 *
 * VD: Cục Thủy Nhị Cục (cucNumber = 2), Thuận chiều, Mệnh tại Dần (2):
 *   - Đại hạn 1: tuổi 2–11, cung Dần
 *   - Đại hạn 2: tuổi 12–21, cung Mão
 *   - ...
 *
 * @param menhPalaceIndex - Index Địa Chi của Cung Mệnh (0–11)
 * @param direction - Chiều đi: 'forward' (thuận) hoặc 'backward' (nghịch)
 * @param cucNumber - Số Cục (2/3/4/5/6), cũng là tuổi bắt đầu Đại Hạn
 * @returns Mảng 12 LuckPeriod
 */
export function getMajorLuck(
  menhPalaceIndex: number,
  direction: 'forward' | 'backward',
  cucNumber: number
): LuckPeriod[] {
  const step = direction === 'forward' ? 1 : -1;
  const periods: LuckPeriod[] = [];

  for (let i = 0; i < 12; i++) {
    const startAge = cucNumber + i * 10;
    const endAge = startAge + 9;
    const palaceIndex = ((menhPalaceIndex + i * step) % 12 + 12) % 12;

    periods.push({
      startAge,
      endAge,
      palaceIndex,
      palaceBranch: BRANCHES[palaceIndex],
      direction,
    });
  }

  return periods;
}

// ======================== TIỂU HẠN ========================

/**
 * Tạo bảng tra Tiểu Hạn: tuổi → index cung
 *
 * Quy tắc MVP (đơn giản hóa):
 *   - Nam bắt đầu tại Dần (index 2), Nữ bắt đầu tại Thân (index 8)
 *   - Chiều đi: NGƯỢC với chiều Đại Hạn
 *     (Đại Hạn thuận → Tiểu Hạn nghịch, và ngược lại)
 *   - Mỗi năm tuổi dịch 1 cung theo chiều đó
 *   - Chu kỳ 12 cung lặp lại
 *
 * TODO: Phiên bản đầy đủ cần tính theo Chi năm sinh:
 *   - Cung khởi Tiểu Hạn phụ thuộc vào Chi năm sinh (Tý, Sửu, Dần, ...)
 *   - Mỗi Chi năm có cung khởi khác nhau cho Nam và Nữ
 *   - Cần tra bảng chính xác theo từng trường phái
 *
 * @param gender - Giới tính (Nam / Nữ)
 * @param luckDirection - Chiều Đại Hạn ('forward' hoặc 'backward')
 * @param yearBranchIndex - Index Chi năm sinh (0–11). Chưa dùng trong MVP.
 * @returns Record<number, number> — tuổi (1–120) → index cung Tiểu Hạn (0–11)
 */
export function getMinorLuckMap(
  gender: Gender,
  luckDirection: 'forward' | 'backward',
  yearBranchIndex: number // eslint-disable-line @typescript-eslint/no-unused-vars
): Record<number, number> {
  // Cung khởi đầu
  const startIndex = gender === Gender.MALE ? 2 : 8; // Dần (2) cho Nam, Thân (8) cho Nữ

  // Chiều Tiểu Hạn ngược với Đại Hạn
  const step = luckDirection === 'forward' ? -1 : 1;

  const map: Record<number, number> = {};

  for (let age = 1; age <= 120; age++) {
    // age 1 → startIndex, age 2 → startIndex + step, ...
    const palaceIndex = ((startIndex + (age - 1) * step) % 12 + 12) % 12;
    map[age] = palaceIndex;
  }

  return map;
}
