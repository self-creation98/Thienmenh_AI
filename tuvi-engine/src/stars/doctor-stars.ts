/**
 * Tử Vi Đẩu Số — Bác Sĩ 12 thần
 * An theo vị trí Lộc Tồn + Âm Dương Nam Nữ.
 */

import { Palace, DoctorStar, Gender, StarPlacement } from '../types';

/** Thứ tự 12 sao Bác Sĩ */
const DOCTOR_ORDER: DoctorStar[] = [
  DoctorStar.BAC_SI,
  DoctorStar.LUC_SI,
  DoctorStar.THANH_LONG,
  DoctorStar.TIEU_HAO,
  DoctorStar.TUONG_QUAN,
  DoctorStar.TAU_THU,
  DoctorStar.PHI_LIEM_BS,
  DoctorStar.HY_THAN,
  DoctorStar.BENH_PHU_BS,
  DoctorStar.DAI_HAO,
  DoctorStar.PHUC_BINH,
  DoctorStar.QUAN_PHU_BS,
];

/**
 * An Bác Sĩ 12 thần vào 12 cung.
 * Khởi từ cung Lộc Tồn.
 * Dương Nam / Âm Nữ → thuận (+1)
 * Âm Nam / Dương Nữ → nghịch (-1)
 */
export function placeDoctorStars(
  palaces: Palace[],
  locTonIndex: number,
  yearStemIndex: number,
  gender: Gender,
): void {
  const isDuong = yearStemIndex % 2 === 0;
  const isMale = gender === Gender.MALE;
  const forward = (isDuong && isMale) || (!isDuong && !isMale);

  for (let i = 0; i < 12; i++) {
    const palaceIndex = forward
      ? (locTonIndex + i) % 12
      : (locTonIndex - i + 12) % 12;

    const placement: StarPlacement = {
      star: DOCTOR_ORDER[i],
      palaceIndex,
      isMajor: false,
      category: 'doctor',
    };
    palaces[palaceIndex].minorStars.push(placement);
  }
}
