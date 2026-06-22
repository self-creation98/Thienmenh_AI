/**
 * Tử Vi Đẩu Số — Tứ Hóa (Four Transformations)
 * Xác định Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ dựa trên Can năm sinh,
 * rồi gắn vào sao tương ứng trong lá số.
 */

import {
  Palace,
  HeavenlyStem,
  MajorStar,
  MinorStar,
  TransformationType,
  STEM_INDEX,
} from '../types';

// ======================== TYPES ========================

/** Bộ 4 sao nhận Tứ Hóa ứng với một Thiên Can */
export interface TransformationMapping {
  hoaLoc:   MajorStar | MinorStar;
  hoaQuyen: MajorStar | MinorStar;
  hoaKhoa:  MajorStar | MinorStar;
  hoaKy:    MajorStar | MinorStar;
}

// ======================== LOOKUP TABLE ========================

/**
 * Bảng Tứ Hóa theo Can năm sinh (index 0–9).
 * Thứ tự: [Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý]
 */
const TRANSFORMATION_TABLE: TransformationMapping[] = [
  // Giáp
  {
    hoaLoc:   MajorStar.LIEM_TRINH,
    hoaQuyen: MajorStar.PHA_QUAN,
    hoaKhoa:  MajorStar.VU_KHUC,
    hoaKy:    MajorStar.THAI_DUONG,
  },
  // Ất
  {
    hoaLoc:   MajorStar.THIEN_CO,
    hoaQuyen: MajorStar.THIEN_LUONG,
    hoaKhoa:  MajorStar.TU_VI,
    hoaKy:    MajorStar.THAI_AM,
  },
  // Bính
  {
    hoaLoc:   MajorStar.THIEN_DONG,
    hoaQuyen: MajorStar.THIEN_CO,
    hoaKhoa:  MinorStar.VAN_XUONG,
    hoaKy:    MajorStar.LIEM_TRINH,
  },
  // Đinh
  {
    hoaLoc:   MajorStar.THAI_AM,
    hoaQuyen: MajorStar.THIEN_DONG,
    hoaKhoa:  MajorStar.THIEN_CO,
    hoaKy:    MajorStar.CU_MON,
  },
  // Mậu
  {
    hoaLoc:   MajorStar.THAM_LANG,
    hoaQuyen: MajorStar.THAI_AM,
    hoaKhoa:  MinorStar.HUU_BAT,
    hoaKy:    MajorStar.THIEN_CO,
  },
  // Kỷ
  {
    hoaLoc:   MajorStar.VU_KHUC,
    hoaQuyen: MajorStar.THAM_LANG,
    hoaKhoa:  MajorStar.THIEN_LUONG,
    hoaKy:    MinorStar.VAN_KHUC,
  },
  // Canh
  {
    hoaLoc:   MajorStar.THAI_DUONG,
    hoaQuyen: MajorStar.VU_KHUC,
    hoaKhoa:  MajorStar.THAI_AM,
    hoaKy:    MajorStar.THIEN_DONG,
  },
  // Tân
  {
    hoaLoc:   MajorStar.CU_MON,
    hoaQuyen: MajorStar.THAI_DUONG,
    hoaKhoa:  MinorStar.VAN_KHUC,
    hoaKy:    MinorStar.VAN_XUONG,
  },
  // Nhâm
  {
    hoaLoc:   MajorStar.THIEN_LUONG,
    hoaQuyen: MajorStar.TU_VI,
    hoaKhoa:  MinorStar.TA_PHU,
    hoaKy:    MajorStar.VU_KHUC,
  },
  // Quý
  {
    hoaLoc:   MajorStar.PHA_QUAN,
    hoaQuyen: MajorStar.CU_MON,
    hoaKhoa:  MajorStar.THAI_AM,
    hoaKy:    MajorStar.THAM_LANG,
  },
];

// ======================== PUBLIC FUNCTIONS ========================

/**
 * Tra bảng Tứ Hóa theo Can năm sinh.
 * @param yearStem - Can năm sinh (HeavenlyStem)
 * @returns Bộ 4 sao nhận Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ
 */
export function getTransformations(yearStem: HeavenlyStem): TransformationMapping {
  const idx = STEM_INDEX[yearStem];
  return TRANSFORMATION_TABLE[idx];
}

/**
 * Áp dụng Tứ Hóa vào lá số — tìm sao trong các cung và gắn transformation.
 * @param palaces - Mảng 12 cung (đã an sao)
 * @param yearStem - Can năm sinh
 */
export function applyTransformations(palaces: Palace[], yearStem: HeavenlyStem): void {
  const mapping = getTransformations(yearStem);

  const assignments: [MajorStar | MinorStar, TransformationType][] = [
    [mapping.hoaLoc,   TransformationType.HOA_LOC],
    [mapping.hoaQuyen, TransformationType.HOA_QUYEN],
    [mapping.hoaKhoa,  TransformationType.HOA_KHOA],
    [mapping.hoaKy,    TransformationType.HOA_KY],
  ];

  for (const [targetStar, transformType] of assignments) {
    let found = false;

    for (const palace of palaces) {
      if (found) break;

      // Tìm trong Chính Tinh
      for (const placement of palace.majorStars) {
        if (placement.star === targetStar) {
          placement.transformation = transformType;
          found = true;
          break;
        }
      }

      if (found) break;

      // Tìm trong Phụ Tinh
      for (const placement of palace.minorStars) {
        if (placement.star === targetStar) {
          placement.transformation = transformType;
          found = true;
          break;
        }
      }
    }
  }
}
