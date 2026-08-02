export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export enum HeavenlyStem {
  GIAP = 'Giáp', AT = 'Ất', BINH = 'Bính', DINH = 'Đinh', MAU = 'Mậu',
  KY = 'Kỷ', CANH = 'Canh', TAN = 'Tân', NHAM = 'Nhâm', QUY = 'Quý'
}

export enum EarthlyBranch {
  TY = 'Tý', SUU = 'Sửu', DAN = 'Dần', MAO = 'Mão', THIN = 'Thìn', TI = 'Tỵ',
  NGO = 'Ngọ', MUI = 'Mùi', THAN = 'Thân', DAU = 'Dậu', TUAT = 'Tuất', HOI = 'Hợi'
}

export enum TenGod {
  BI_KIEN = 'Tỉ Kiên',
  KIEP_TAI = 'Kiếp Tài',
  THUC_THAN = 'Thực Thần',
  THUONG_QUAN = 'Thương Quan',
  THIEN_TAI = 'Thiên Tài',
  CHINH_TAI = 'Chính Tài',
  THAT_SAT = 'Thất Sát',
  CHINH_QUAN = 'Chính Quan',
  THIEN_AN = 'Thiên Ấn',
  CHINH_AN = 'Chính Ấn',
  NHAT_CHU = 'Nhật Chủ', // For the Day Master itself
}

export interface HiddenStem {
  stem: HeavenlyStem;
  tenGod: TenGod;
}

export interface Pillar {
  name: 'Năm' | 'Tháng' | 'Ngày' | 'Giờ';
  stem: HeavenlyStem;
  branch: EarthlyBranch;
  stemTenGod: TenGod;
  hiddenStems: HiddenStem[];
}

export interface DaYunPeriod {
  stem: HeavenlyStem;
  branch: EarthlyBranch;
  startAge: number;
  endAge: number;
  startYear: number;
  endYear: number;
}

export interface BaziChart {
  input: {
    solarYear: number;
    solarMonth: number;
    solarDay: number;
    birthHour: number;
    minute: number; // For precise bazi calculation
    gender: Gender;
  };
  pillars: {
    year: Pillar;
    month: Pillar;
    day: Pillar;
    hour: Pillar;
  };
  daYunStart: {
    year: number;
    month: number;
    day: number;
  };
  daYun: DaYunPeriod[];
}
