/**
 * Tử Vi Đẩu Số Engine — Type Definitions
 * Tất cả enums, interfaces, và constants dùng chung
 */

// ======================== ENUMS ========================

/** 10 Thiên Can (Heavenly Stems) */
export enum HeavenlyStem {
  GIAP = 'Giáp',   // 0 - Mộc Dương
  AT   = 'Ất',     // 1 - Mộc Âm
  BINH = 'Bính',   // 2 - Hỏa Dương
  DINH = 'Đinh',   // 3 - Hỏa Âm
  MAU  = 'Mậu',    // 4 - Thổ Dương
  KY   = 'Kỷ',     // 5 - Thổ Âm
  CANH = 'Canh',    // 6 - Kim Dương
  TAN  = 'Tân',    // 7 - Kim Âm
  NHAM = 'Nhâm',   // 8 - Thủy Dương
  QUY  = 'Quý',    // 9 - Thủy Âm
}

/** 12 Địa Chi (Earthly Branches) */
export enum EarthlyBranch {
  TY   = 'Tý',    // 0
  SUU  = 'Sửu',   // 1
  DAN  = 'Dần',   // 2
  MAO  = 'Mão',   // 3
  THIN = 'Thìn',  // 4
  TI   = 'Tỵ',    // 5
  NGO  = 'Ngọ',   // 6
  MUI  = 'Mùi',   // 7
  THAN = 'Thân',  // 8
  DAU  = 'Dậu',   // 9
  TUAT = 'Tuất',  // 10
  HOI  = 'Hợi',   // 11
}

/** Ngũ Hành (Five Elements) */
export enum Element {
  KIM  = 'Kim',
  MOC  = 'Mộc',
  THUY = 'Thủy',
  HOA  = 'Hỏa',
  THO  = 'Thổ',
}

/** Âm Dương */
export enum Polarity {
  DUONG = 'Dương',
  AM    = 'Âm',
}

/** Giới tính */
export enum Gender {
  MALE   = 'Nam',
  FEMALE = 'Nữ',
}

/** Trường phái Tử Vi */
export enum School {
  NAM = 'nam',  // Nam phái (Trung Châu) — mặc định
  BAC = 'bac',  // Bắc phái
}

/** 12 Cung Tử Vi — thứ tự từ Mệnh đi nghịch */
export enum PalaceName {
  MENH       = 'Mệnh',
  PHU_MAU    = 'Phụ Mẫu',
  PHUC_DUC   = 'Phúc Đức',
  DIEN_TRACH = 'Điền Trạch',
  QUAN_LOC   = 'Quan Lộc',
  NO_BOC     = 'Nô Bộc',
  THIEN_DI   = 'Thiên Di',
  TAT_ACH    = 'Tật Ách',
  TAI_BACH   = 'Tài Bạch',
  TU_TUC     = 'Tử Tức',
  PHU_THE    = 'Phu Thê',
  HUYNH_DE   = 'Huynh Đệ',
}

/** 14 Chính Tinh (Major Stars) */
export enum MajorStar {
  TU_VI       = 'Tử Vi',
  LIEM_TRINH  = 'Liêm Trinh',
  THIEN_DONG  = 'Thiên Đồng',
  VU_KHUC     = 'Vũ Khúc',
  THAI_DUONG  = 'Thái Dương',
  THIEN_CO    = 'Thiên Cơ',
  THIEN_PHU   = 'Thiên Phủ',
  THAI_AM     = 'Thái Âm',
  THAM_LANG   = 'Tham Lang',
  CU_MON      = 'Cự Môn',
  THIEN_TUONG = 'Thiên Tướng',
  THIEN_LUONG = 'Thiên Lương',
  THAT_SAT    = 'Thất Sát',
  PHA_QUAN    = 'Phá Quân',
}

/** Sao Phụ (Minor Stars) */
export enum MinorStar {
  // ─── Lục Cát (6 Auspicious) ───
  TA_PHU      = 'Tả Phù',
  HUU_BAT     = 'Hữu Bật',
  VAN_XUONG   = 'Văn Xương',
  VAN_KHUC    = 'Văn Khúc',
  THIEN_KHOI  = 'Thiên Khôi',
  THIEN_VIET  = 'Thiên Việt',

  // ─── Lục Sát (6 Malefic) ───
  KINH_DUONG  = 'Kình Dương',
  DA_LA       = 'Đà La',
  HOA_TINH    = 'Hỏa Tinh',
  LINH_TINH   = 'Linh Tinh',
  DIA_KHONG   = 'Địa Không',
  DIA_KIEP    = 'Địa Kiếp',

  // ─── Lộc Tồn + Thiên Mã ───
  LOC_TON     = 'Lộc Tồn',
  THIEN_MA    = 'Thiên Mã',

  // ─── Thái Tuế 12 thần ───
  THAI_TUE    = 'Thái Tuế',
  THIEU_DUONG = 'Thiếu Dương',
  TANG_MON    = 'Tang Môn',
  THIEU_AM    = 'Thiếu Âm',
  QUAN_PHU    = 'Quan Phù',
  TU_PHU      = 'Tử Phù',
  TUE_PHA     = 'Tuế Phá',
  LONG_DUC    = 'Long Đức',
  BACH_HO     = 'Bạch Hổ',
  PHUC_DUC_TUE = 'Phúc Đức',
  DIEU_KHACH  = 'Điếu Khách',
  BENH_PHU    = 'Bệnh Phù',

  // ─── Hồng Loan / Thiên Hỉ ───
  HONG_LOAN   = 'Hồng Loan',
  THIEN_HI    = 'Thiên Hỉ',

  // ─── Tạp Diệu theo Chi năm ───
  LONG_TRI    = 'Long Trì',
  PHUNG_CAC   = 'Phụng Các',
  THIEN_KHOC  = 'Thiên Khốc',
  THIEN_HU    = 'Thiên Hư',
  CO_THAN     = 'Cô Thần',
  QUA_TU      = 'Quả Tú',
  PHA_TOAI    = 'Phá Toái',
  HOA_CAI     = 'Hoa Cái',
  HAM_TRI     = 'Hàm Trì',
  THIEN_DUC   = 'Thiên Đức',
  NGUYET_DUC  = 'Nguyệt Đức',
  THIEN_KHONG_DIEUTINH = 'Thiên Không',
  PHI_LIEM    = 'Phi Liêm',
  THIEN_TAI   = 'Thiên Tài',
  THIEN_THO   = 'Thiên Thọ',

  // ─── Tạp Diệu theo Can năm ───
  THIEN_QUAN  = 'Thiên Quan',
  THIEN_PHUC  = 'Thiên Phúc',
  THIEN_TRU   = 'Thiên Trù',

  // ─── Tạp Diệu theo tháng ───
  THIEN_HINH  = 'Thiên Hình',
  THIEN_DIEU  = 'Thiên Diêu',
  GIAI_THAN   = 'Giải Thần',
  AM_SAT      = 'Âm Sát',
  THIEN_NGUYET = 'Thiên Nguyệt',
  THIEN_VU    = 'Thiên Vu',

  // ─── Tạp Diệu theo ngày ───
  TAM_THAI    = 'Tam Thai',
  BAT_TOA     = 'Bát Tọa',
  AN_QUANG    = 'Ân Quang',
  THIEN_QUY   = 'Thiên Quý',

  // ─── Tạp Diệu theo giờ ───
  DAI_PHU     = 'Đài Phụ',
  PHONG_CAO   = 'Phong Cáo',

  // ─── Đặc biệt (theo vị trí cung) ───
  THIEN_THUONG = 'Thiên Thương',
  THIEN_SU    = 'Thiên Sứ',

  // ─── Cố định / đặc biệt ───
  THIEN_LA    = 'Thiên La',
  DIA_VONG    = 'Địa Võng',
  NIEN_GIAI   = 'Niên Giải',
  LUU_HA      = 'Lưu Hà',
  DAO_HOA     = 'Đào Hoa',
  THIEN_Y     = 'Thiên Y',
  TUAN_KHONG  = 'Tuần Không',
  TRIET_LO    = 'Triệt Lộ',
  KHONG_VONG  = 'Không Vong',
}

/** Trường Sinh 12 thần */
export enum LifeStageStar {
  TRUONG_SINH = 'Trường Sinh',
  MOC_DUC     = 'Mộc Dục',
  QUAN_DOI    = 'Quan Đới',
  LAM_QUAN    = 'Lâm Quan',
  DE_VUONG    = 'Đế Vượng',
  SUY         = 'Suy',
  BENH        = 'Bệnh',
  TU          = 'Tử',
  MO          = 'Mộ',
  TUYET       = 'Tuyệt',
  THAI        = 'Thai',
  DUONG       = 'Dưỡng',
}

/** Bác Sĩ 12 thần */
export enum DoctorStar {
  BAC_SI      = 'Bác Sĩ',
  LUC_SI      = 'Lực Sĩ',
  THANH_LONG  = 'Thanh Long',
  TIEU_HAO    = 'Tiểu Hao',
  TUONG_QUAN  = 'Tướng Quân',
  TAU_THU     = 'Tấu Thư',
  PHI_LIEM_BS = 'Phi Liêm',
  HY_THAN     = 'Hỷ Thần',
  BENH_PHU_BS = 'Bệnh Phù',
  DAI_HAO     = 'Đại Hao',
  PHUC_BINH   = 'Phục Binh',
  QUAN_PHU_BS = 'Quan Phủ',
}

/** Tứ Hóa — biến hóa gắn vào sao */
export enum TransformationType {
  HOA_LOC   = 'Hóa Lộc',
  HOA_QUYEN = 'Hóa Quyền',
  HOA_KHOA  = 'Hóa Khoa',
  HOA_KY    = 'Hóa Kỵ',
}

/** Trạng thái sáng/tối của sao tại một cung */
export enum StarStrength {
  MIEU  = 'Miếu',   // Cực mạnh
  VUONG = 'Vượng',  // Rất mạnh
  DAC   = 'Đắc',    // Khá mạnh
  BINH  = 'Bình',   // Trung bình
  HAM   = 'Hãm',    // Yếu
}

// ======================== INTERFACES ========================

/** Input đầu vào cho engine */
export interface BirthInput {
  solarYear:  number;   // VD: 1990
  solarMonth: number;   // 1–12
  solarDay:   number;   // 1–31
  birthHour:  number;   // 0–23. Truyền -1 nếu không biết giờ sinh
  gender:     Gender;
  school:     School;   // Mặc định: School.NAM
}

/** Ngày âm lịch đã chuyển đổi */
export interface LunarDate {
  year:        number;
  month:       number;   // 1–12
  day:         number;
  isLeap:      boolean;  // true nếu tháng nhuận
  yearStem:    HeavenlyStem;
  yearBranch:  EarthlyBranch;
}

/** Vị trí một sao trong lá số */
export interface StarPlacement {
  star:            MajorStar | MinorStar | LifeStageStar | DoctorStar;
  palaceIndex:     number;              // 0–11 (Tý=0, Sửu=1, ... Hợi=11)
  strength?:       StarStrength;        // Độ sáng (chủ yếu cho Chính Tinh)
  isMajor:         boolean;
  transformation?: TransformationType;  // Tứ Hóa gắn vào sao này (nếu có)
  category?:       'major' | 'minor' | 'lifeStage' | 'doctor'; // Phân loại sao
}

/** Một cung trong lá số */
export interface Palace {
  index:        number;           // 0–11 (vị trí Địa Chi)
  branch:       EarthlyBranch;    // Địa Chi tại vị trí này
  name:         PalaceName;       // Tên cung được gắn vào
  majorStars:   StarPlacement[];
  minorStars:   StarPlacement[];
  isMenhPalace: boolean;          // Cung Mệnh
  isThanPalace: boolean;          // Cung Thân
  tuanKhong:    boolean;          // Tuần Không đóng tại cung này
  trietKhong:   boolean;          // Triệt Không đóng tại cung này
}

/** Một giai đoạn Đại Hạn (10 năm) */
export interface LuckPeriod {
  startAge:     number;
  endAge:       number;
  palaceIndex:  number;           // Cung mà Đại Hạn đi qua
  palaceBranch: EarthlyBranch;
  direction:    'forward' | 'backward';
}

/** Kết quả lá số Tử Vi đầy đủ */
export interface TuViChart {
  // Input gốc
  input:                        BirthInput;
  lunarDate:                    LunarDate;
  // Cung Mệnh & Cung Thân
  menhPalaceIndex:              number;   // Index Địa Chi của Cung Mệnh
  thanPalaceIndex:              number;   // Index Địa Chi của Cung Thân
  // Ngũ Hành Cục
  cucElement:                   Element;
  cucNumber:                    number;   // 2=Thủy, 3=Mộc, 4=Kim, 5=Thổ, 6=Hỏa
  // 12 cung (index = Địa Chi position, 0=Tý)
  palaces:                      Palace[];
  // Đại Hạn
  majorLuck:                    LuckPeriod[];
  luckDirection:                'forward' | 'backward';
  // Tiểu Hạn mapping: tuổi → palace index
  minorLuckMap:                 Record<number, number>;
  // Vận hạn hiện tại
  currentAge:                   number;
  currentMajorLuck:             LuckPeriod | null;
  currentMinorLuckPalaceIndex:  number | null;
}

// ======================== CONSTANTS ========================

/** 10 Thiên Can theo thứ tự index 0–9 */
export const STEMS: HeavenlyStem[] = [
  HeavenlyStem.GIAP, HeavenlyStem.AT,   HeavenlyStem.BINH,
  HeavenlyStem.DINH, HeavenlyStem.MAU,  HeavenlyStem.KY,
  HeavenlyStem.CANH, HeavenlyStem.TAN,  HeavenlyStem.NHAM,
  HeavenlyStem.QUY,
];

/** 12 Địa Chi theo thứ tự index 0–11 */
export const BRANCHES: EarthlyBranch[] = [
  EarthlyBranch.TY,   EarthlyBranch.SUU,  EarthlyBranch.DAN,
  EarthlyBranch.MAO,  EarthlyBranch.THIN, EarthlyBranch.TI,
  EarthlyBranch.NGO,  EarthlyBranch.MUI,  EarthlyBranch.THAN,
  EarthlyBranch.DAU,  EarthlyBranch.TUAT, EarthlyBranch.HOI,
];

/** 12 cung theo thứ tự chuẩn (Mệnh → Huynh Đệ, đi nghịch) */
export const PALACE_ORDER: PalaceName[] = [
  PalaceName.MENH,       PalaceName.PHU_MAU,    PalaceName.PHUC_DUC,
  PalaceName.DIEN_TRACH, PalaceName.QUAN_LOC,   PalaceName.NO_BOC,
  PalaceName.THIEN_DI,   PalaceName.TAT_ACH,    PalaceName.TAI_BACH,
  PalaceName.TU_TUC,     PalaceName.PHU_THE,    PalaceName.HUYNH_DE,
];

/** Tra index từ HeavenlyStem → 0–9 */
export const STEM_INDEX: Record<HeavenlyStem, number> = {
  [HeavenlyStem.GIAP]: 0, [HeavenlyStem.AT]: 1,   [HeavenlyStem.BINH]: 2,
  [HeavenlyStem.DINH]: 3, [HeavenlyStem.MAU]: 4,  [HeavenlyStem.KY]: 5,
  [HeavenlyStem.CANH]: 6, [HeavenlyStem.TAN]: 7,  [HeavenlyStem.NHAM]: 8,
  [HeavenlyStem.QUY]: 9,
};

/** Tra index từ EarthlyBranch → 0–11 */
export const BRANCH_INDEX: Record<EarthlyBranch, number> = {
  [EarthlyBranch.TY]: 0,    [EarthlyBranch.SUU]: 1,
  [EarthlyBranch.DAN]: 2,   [EarthlyBranch.MAO]: 3,
  [EarthlyBranch.THIN]: 4,  [EarthlyBranch.TI]: 5,
  [EarthlyBranch.NGO]: 6,   [EarthlyBranch.MUI]: 7,
  [EarthlyBranch.THAN]: 8,  [EarthlyBranch.DAU]: 9,
  [EarthlyBranch.TUAT]: 10, [EarthlyBranch.HOI]: 11,
};
