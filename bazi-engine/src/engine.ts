import { Solar, EightChar, DaYun } from 'lunar-javascript';
import { BaziChart, Pillar, HiddenStem, DaYunPeriod, Gender } from './types';
import { mapGan, mapZhi, mapTenGod } from './mapping';

export interface BaziInput {
  solarYear: number;
  solarMonth: number;
  solarDay: number;
  birthHour: number;
  birthMinute?: number;
  gender: Gender;
}

function buildPillar(
  name: 'Năm' | 'Tháng' | 'Ngày' | 'Giờ',
  gan: string,
  zhi: string,
  shiShenGan: string,
  hideGans: string[],
  shiShenZhis: string[]
): Pillar {
  const hiddenStems: HiddenStem[] = hideGans.map((gan, index) => ({
    stem: mapGan(gan),
    tenGod: mapTenGod(shiShenZhis[index]),
  }));

  return {
    name,
    stem: mapGan(gan),
    branch: mapZhi(zhi),
    stemTenGod: mapTenGod(shiShenGan),
    hiddenStems,
  };
}

export function buildBaziChart(input: BaziInput): BaziChart {
  const minute = input.birthMinute || 0;
  // Use fromYmdHms to accurately calculate solar terms and the exact hour pillar
  const solar = Solar.fromYmdHms(
    input.solarYear,
    input.solarMonth,
    input.solarDay,
    input.birthHour,
    minute,
    0
  );
  
  const lunar = solar.getLunar();
  const bazi: EightChar = lunar.getEightChar();

  const yearPillar = buildPillar(
    'Năm',
    bazi.getYearGan(),
    bazi.getYearZhi(),
    bazi.getYearShiShenGan(),
    bazi.getYearHideGan(),
    bazi.getYearShiShenZhi()
  );

  const monthPillar = buildPillar(
    'Tháng',
    bazi.getMonthGan(),
    bazi.getMonthZhi(),
    bazi.getMonthShiShenGan(),
    bazi.getMonthHideGan(),
    bazi.getMonthShiShenZhi()
  );

  const dayPillar = buildPillar(
    'Ngày',
    bazi.getDayGan(),
    bazi.getDayZhi(),
    bazi.getDayShiShenGan(),
    bazi.getDayHideGan(),
    bazi.getDayShiShenZhi()
  );

  const hourPillar = buildPillar(
    'Giờ',
    bazi.getTimeGan(),
    bazi.getTimeZhi(),
    bazi.getTimeShiShenGan(),
    bazi.getTimeHideGan(),
    bazi.getTimeShiShenZhi()
  );

  // gender: 1 for male, 0 for female
  const genderInt = input.gender === Gender.MALE ? 1 : 0;
  const yun = bazi.getYun(genderInt);
  
  // Get 10 periods of Da Yun
  const daYunList: DaYun[] = yun.getDaYun().slice(0, 10);
  const daYunPeriods: DaYunPeriod[] = daYunList.map(dy => {
    const ganZhi = dy.getGanZhi();
    return {
      stem: mapGan(ganZhi.charAt(0)),
      branch: mapZhi(ganZhi.charAt(1)),
      startAge: dy.getStartAge(),
      endAge: dy.getEndAge(),
      startYear: dy.getStartYear(),
      endYear: dy.getEndYear(),
    };
  });

  return {
    input: {
      solarYear: input.solarYear,
      solarMonth: input.solarMonth,
      solarDay: input.solarDay,
      birthHour: input.birthHour,
      minute,
      gender: input.gender,
    },
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar,
    },
    daYunStart: {
      year: yun.getStartYear(),
      month: yun.getStartMonth(),
      day: yun.getStartDay(),
    },
    daYun: daYunPeriods,
  };
}
