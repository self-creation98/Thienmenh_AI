/**
 * Test suite cho Tử Vi Engine
 * Verify từng module và integration test với known charts
 */

import { describe, it, expect } from 'vitest';
import { buildTuViChart } from '../src/engine';
import { solarToLunar } from '../src/calendar';
import { getBirthHourBranch, getMonthStem } from '../src/stems-branches';
import { getMenhPalaceIndex, getThanPalaceIndex, getCuc } from '../src/palace';
import { getLuckDirection } from '../src/luck-periods';
import {
  Gender, School, HeavenlyStem, EarthlyBranch, Element,
  MajorStar, TransformationType,
  STEM_INDEX, BRANCH_INDEX,
} from '../src/types';

// ======================== UNIT TESTS ========================

describe('calendar', () => {
  it('converts 1984-02-03 to lunar 2/1/Giáp Tý', () => {
    const lunar = solarToLunar(1984, 2, 3);
    expect(lunar.year).toBe(1984);
    expect(lunar.month).toBe(1);
    expect(lunar.day).toBe(2);
    expect(lunar.yearStem).toBe(HeavenlyStem.GIAP);
    expect(lunar.yearBranch).toBe(EarthlyBranch.TY);
    expect(lunar.isLeap).toBe(false);
  });

  it('converts 1992-09-18 to lunar 22/8/Nhâm Thân', () => {
    const lunar = solarToLunar(1992, 9, 18);
    expect(lunar.year).toBe(1992);
    expect(lunar.month).toBe(8);
    expect(lunar.day).toBe(22);
    expect(lunar.yearStem).toBe(HeavenlyStem.NHAM);
    expect(lunar.yearBranch).toBe(EarthlyBranch.THAN);
  });

  it('converts 1990-05-15 to correct lunar date', () => {
    const lunar = solarToLunar(1990, 5, 15);
    expect(lunar.yearStem).toBe(HeavenlyStem.CANH);
    expect(lunar.yearBranch).toBe(EarthlyBranch.NGO);
  });
});

describe('stems-branches', () => {
  it('maps hour 11 to Ngọ', () => {
    expect(getBirthHourBranch(11)).toBe(EarthlyBranch.NGO);
  });

  it('maps hour 23 to Tý', () => {
    expect(getBirthHourBranch(23)).toBe(EarthlyBranch.TY);
  });

  it('maps hour 0 to Tý', () => {
    expect(getBirthHourBranch(0)).toBe(EarthlyBranch.TY);
  });

  it('maps hour 7 to Thìn', () => {
    expect(getBirthHourBranch(7)).toBe(EarthlyBranch.THIN);
  });

  it('maps hour -1 (unknown) to Tý', () => {
    expect(getBirthHourBranch(-1)).toBe(EarthlyBranch.TY);
  });

  it('calculates month stem: Giáp + month 1 = Bính', () => {
    expect(getMonthStem(HeavenlyStem.GIAP, 1)).toBe(HeavenlyStem.BINH);
  });

  it('calculates month stem: Ất + month 1 = Mậu', () => {
    expect(getMonthStem(HeavenlyStem.AT, 1)).toBe(HeavenlyStem.MAU);
  });
});

describe('palace', () => {
  it('Tháng 1 giờ Tý → Cung Mệnh = Dần', () => {
    expect(getMenhPalaceIndex(1, 0)).toBe(2); // Dần
  });

  it('Tháng 1 giờ Sửu → Cung Mệnh = Sửu', () => {
    expect(getMenhPalaceIndex(1, 1)).toBe(1); // Sửu
  });

  it('Tháng 2 giờ Tý → Cung Mệnh = Mão', () => {
    expect(getMenhPalaceIndex(2, 0)).toBe(3); // Mão
  });

  it('Tháng 1 giờ Ngọ → Cung Mệnh = Thân', () => {
    // 1984-02-03 case: tháng 1, giờ Ngọ (6)
    expect(getMenhPalaceIndex(1, 6)).toBe(8); // Thân
  });

  it('Tháng 1 giờ Tý → Cung Thân = Dần (Thân Mệnh đồng cung)', () => {
    expect(getThanPalaceIndex(1, 0)).toBe(2); // Dần = same as Mệnh
  });

  it('getCuc: Giáp + Thân → Kim Tứ Cục', () => {
    const result = getCuc(HeavenlyStem.GIAP, 8); // Thân = index 8
    expect(result.cucElement).toBe(Element.KIM);
    expect(result.cucNumber).toBe(4);
  });

  it('getCuc: Giáp + Tý → Thủy Nhị Cục', () => {
    const result = getCuc(HeavenlyStem.GIAP, 0);
    expect(result.cucElement).toBe(Element.THUY);
    expect(result.cucNumber).toBe(2);
  });
});

describe('luck-periods', () => {
  it('Nam Dương (Giáp) → thuận', () => {
    expect(getLuckDirection(HeavenlyStem.GIAP, Gender.MALE, School.NAM)).toBe('forward');
  });

  it('Nam Âm (Ất) → nghịch', () => {
    expect(getLuckDirection(HeavenlyStem.AT, Gender.MALE, School.NAM)).toBe('backward');
  });

  it('Nữ Dương (Nhâm) → nghịch', () => {
    expect(getLuckDirection(HeavenlyStem.NHAM, Gender.FEMALE, School.NAM)).toBe('backward');
  });

  it('Nữ Âm (Quý) → thuận', () => {
    expect(getLuckDirection(HeavenlyStem.QUY, Gender.FEMALE, School.NAM)).toBe('forward');
  });
});

// ======================== INTEGRATION TESTS ========================

describe('buildTuViChart — Integration', () => {
  it('Case 1: Nam 1984-02-03 giờ Ngọ', () => {
    const chart = buildTuViChart({
      solarYear: 1984, solarMonth: 2, solarDay: 3,
      birthHour: 11,
      gender: Gender.MALE,
      school: School.NAM,
    });

    // Âm lịch
    expect(chart.lunarDate.day).toBe(2);
    expect(chart.lunarDate.month).toBe(1);
    expect(chart.lunarDate.yearStem).toBe(HeavenlyStem.GIAP);
    expect(chart.lunarDate.yearBranch).toBe(EarthlyBranch.TY);

    // Cung Mệnh = Thân, Cục = Kim Tứ
    expect(chart.menhPalaceIndex).toBe(8); // Thân
    expect(chart.cucElement).toBe(Element.KIM);
    expect(chart.cucNumber).toBe(4);

    // Đại Hạn thuận (Nam + Giáp Dương)
    expect(chart.luckDirection).toBe('forward');
    expect(chart.majorLuck[0].startAge).toBe(4); // Kim Tứ Cục bắt đầu 4 tuổi

    // Phải có 14 chính tinh trong lá số
    const allMajorStars = chart.palaces.flatMap(p => p.majorStars);
    expect(allMajorStars.length).toBe(14);

    // Phải có Tứ Hóa (Giáp: Liêm Trinh Lộc, Phá Quân Quyền, Vũ Khúc Khoa, Thái Dương Kỵ)
    const locStar = allMajorStars.find(s => s.transformation === TransformationType.HOA_LOC);
    expect(locStar).toBeDefined();
    expect(locStar!.star).toBe(MajorStar.LIEM_TRINH);

    const kyStar = allMajorStars.find(s => s.transformation === TransformationType.HOA_KY);
    expect(kyStar).toBeDefined();
    expect(kyStar!.star).toBe(MajorStar.THAI_DUONG);
  });

  it('Case 2: Nữ 1992-09-18 giờ Tý', () => {
    const chart = buildTuViChart({
      solarYear: 1992, solarMonth: 9, solarDay: 18,
      birthHour: 23,
      gender: Gender.FEMALE,
      school: School.NAM,
    });

    // Âm lịch
    expect(chart.lunarDate.day).toBe(22);
    expect(chart.lunarDate.month).toBe(8);
    expect(chart.lunarDate.yearStem).toBe(HeavenlyStem.NHAM);
    expect(chart.lunarDate.yearBranch).toBe(EarthlyBranch.THAN);

    // Đại Hạn nghịch (Nữ + Nhâm Dương)
    expect(chart.luckDirection).toBe('backward');

    // 14 chính tinh
    const allMajorStars = chart.palaces.flatMap(p => p.majorStars);
    expect(allMajorStars.length).toBe(14);

    // Tứ Hóa (Nhâm): Thiên Lương Lộc, Tử Vi Quyền, Tả Phù Khoa, Vũ Khúc Kỵ
    const locStar = allMajorStars.find(s => s.transformation === TransformationType.HOA_LOC);
    expect(locStar).toBeDefined();
    expect(locStar!.star).toBe(MajorStar.THIEN_LUONG);
  });

  it('Case 3: Nam 1990-05-15 giờ Thìn', () => {
    const chart = buildTuViChart({
      solarYear: 1990, solarMonth: 5, solarDay: 15,
      birthHour: 7,
      gender: Gender.MALE,
      school: School.NAM,
    });

    // Canh Ngọ, Đại Hạn thuận (Canh = Dương + Nam)
    expect(chart.lunarDate.yearStem).toBe(HeavenlyStem.CANH);
    expect(chart.luckDirection).toBe('forward');

    // 12 cung phải có đủ tên
    const palaceNames = chart.palaces.map(p => p.name);
    expect(new Set(palaceNames).size).toBe(12); // 12 unique names

    // 14 chính tinh
    const allMajorStars = chart.palaces.flatMap(p => p.majorStars);
    expect(allMajorStars.length).toBe(14);

    // Mỗi chính tinh phải có StarStrength
    for (const star of allMajorStars) {
      expect(star.strength).toBeDefined();
    }
  });

  it('generates 12 Đại Hạn periods', () => {
    const chart = buildTuViChart({
      solarYear: 1985, solarMonth: 6, solarDay: 10,
      birthHour: 14,
      gender: Gender.FEMALE,
      school: School.NAM,
    });

    expect(chart.majorLuck.length).toBe(12);

    // Each period spans 10 years
    for (const period of chart.majorLuck) {
      expect(period.endAge - period.startAge).toBe(9);
    }
  });
});
