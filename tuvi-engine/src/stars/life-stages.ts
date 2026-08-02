/**
 * Tử Vi Đẩu Số — Trường Sinh 12 thần
 * An theo Ngũ Hành Cục + Âm Dương Nam Nữ.
 */

import { Palace, LifeStageStar, Gender, StarPlacement } from '../types';

/** Thứ tự 12 sao Trường Sinh */
const LIFE_STAGE_ORDER: LifeStageStar[] = [
  LifeStageStar.TRUONG_SINH,
  LifeStageStar.MOC_DUC,
  LifeStageStar.QUAN_DOI,
  LifeStageStar.LAM_QUAN,
  LifeStageStar.DE_VUONG,
  LifeStageStar.SUY,
  LifeStageStar.BENH,
  LifeStageStar.TU,
  LifeStageStar.MO,
  LifeStageStar.TUYET,
  LifeStageStar.THAI,
  LifeStageStar.DUONG,
];

/**
 * Khởi điểm Trường Sinh theo Cục.
 * Thủy2→Thân(8), Mộc3→Hợi(11), Kim4→Tỵ(5), Thổ5→Thân(8), Hỏa6→Dần(2)
 */
function getLifeStageStart(cucNumber: number): number {
  switch (cucNumber) {
    case 2: return 8;   // Thủy → Thân
    case 3: return 11;  // Mộc → Hợi
    case 4: return 5;   // Kim → Tỵ
    case 5: return 8;   // Thổ → Thân
    case 6: return 2;   // Hỏa → Dần
    default: return 8;
  }
}

/**
 * An Trường Sinh 12 thần vào 12 cung.
 * Dương Nam / Âm Nữ → thuận (+1)
 * Âm Nam / Dương Nữ → nghịch (-1)
 */
export function placeLifeStageStars(
  palaces: Palace[],
  cucNumber: number,
  yearStemIndex: number,
  gender: Gender,
): void {
  const startIndex = getLifeStageStart(cucNumber);
  const isDuong = yearStemIndex % 2 === 0;
  const isMale = gender === Gender.MALE;
  const forward = (isDuong && isMale) || (!isDuong && !isMale);

  for (let i = 0; i < 12; i++) {
    const palaceIndex = forward
      ? (startIndex + i) % 12
      : (startIndex - i + 12) % 12;

    const placement: StarPlacement = {
      star: LIFE_STAGE_ORDER[i],
      palaceIndex,
      isMajor: false,
      category: 'lifeStage',
    };
    palaces[palaceIndex].minorStars.push(placement);
  }
}
