import { HeavenlyStem, EarthlyBranch, TenGod } from './types';

export const GAN_MAPPING: Record<string, HeavenlyStem> = {
  '甲': HeavenlyStem.GIAP,
  '乙': HeavenlyStem.AT,
  '丙': HeavenlyStem.BINH,
  '丁': HeavenlyStem.DINH,
  '戊': HeavenlyStem.MAU,
  '己': HeavenlyStem.KY,
  '庚': HeavenlyStem.CANH,
  '辛': HeavenlyStem.TAN,
  '壬': HeavenlyStem.NHAM,
  '癸': HeavenlyStem.QUY,
};

export const ZHI_MAPPING: Record<string, EarthlyBranch> = {
  '子': EarthlyBranch.TY,
  '丑': EarthlyBranch.SUU,
  '寅': EarthlyBranch.DAN,
  '卯': EarthlyBranch.MAO,
  '辰': EarthlyBranch.THIN,
  '巳': EarthlyBranch.TI,
  '午': EarthlyBranch.NGO,
  '未': EarthlyBranch.MUI,
  '申': EarthlyBranch.THAN,
  '酉': EarthlyBranch.DAU,
  '戌': EarthlyBranch.TUAT,
  '亥': EarthlyBranch.HOI,
};

export const TEN_GOD_MAPPING: Record<string, TenGod> = {
  '比肩': TenGod.BI_KIEN,
  '劫财': TenGod.KIEP_TAI,
  '食神': TenGod.THUC_THAN,
  '伤官': TenGod.THUONG_QUAN,
  '偏财': TenGod.THIEN_TAI,
  '正财': TenGod.CHINH_TAI,
  '七杀': TenGod.THAT_SAT,
  '偏官': TenGod.THAT_SAT, // Lunar-javascript usually uses 七杀, but just in case
  '正官': TenGod.CHINH_QUAN,
  '偏印': TenGod.THIEN_AN,
  '正印': TenGod.CHINH_AN,
  '日主': TenGod.NHAT_CHU,
};

export function mapGan(gan: string): HeavenlyStem {
  return GAN_MAPPING[gan] || (gan as HeavenlyStem);
}

export function mapZhi(zhi: string): EarthlyBranch {
  return ZHI_MAPPING[zhi] || (zhi as EarthlyBranch);
}

export function mapTenGod(god: string): TenGod {
  return TEN_GOD_MAPPING[god] || (god as TenGod);
}
