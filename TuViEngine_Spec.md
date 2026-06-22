# Spec: Tử Vi Engine — TypeScript Module + CLI

**Phiên bản:** 1.0  
**Phạm vi:** Engine lập lá số Tử Vi Đẩu Số, không bao gồm AI luận giải  
**Output giai đoạn này:** CLI tool để verify độ chính xác

---

## 1. Cấu trúc thư mục

```
tuvi-engine/
├── src/
│   ├── types.ts              # Tất cả interface & enum
│   ├── calendar.ts           # Chuyển đổi dương ↔ âm lịch
│   ├── stems-branches.ts     # Thiên Can, Địa Chi, Can năm/tháng/giờ
│   ├── palace.ts             # An cung Mệnh, xác định 12 cung
│   ├── stars/
│   │   ├── major-stars.ts    # An 14 Chính Tinh
│   │   ├── minor-stars.ts    # An sao phụ (nhóm 1: theo Can/Chi năm)
│   │   └── index.ts          # Re-export
│   ├── luck-periods.ts       # Đại Hạn, Tiểu Hạn
│   ├── engine.ts             # Orchestrator: nhận BirthInput → TuViChart
│   └── cli.ts                # CLI entry point
├── tests/
│   └── known-charts.ts       # 5–10 lá số chuẩn để verify
├── tsconfig.json
└── package.json
```

---

## 2. Types (`src/types.ts`)

### 2.1 Enums cơ bản

```typescript
// 10 Thiên Can
export enum HeavenlyStem {
  GIAP = 'Giáp',   // 0
  AT   = 'Ất',     // 1
  BINH = 'Bính',   // 2
  DINH = 'Đinh',   // 3
  MAU  = 'Mậu',    // 4
  KY   = 'Kỷ',     // 5
  CANH = 'Canh',   // 6
  TAN  = 'Tân',    // 7
  NHAM = 'Nhâm',   // 8
  QUY  = 'Quý',    // 9
}

// 12 Địa Chi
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

// Ngũ Hành
export enum Element {
  KIM  = 'Kim',
  MOC  = 'Mộc',
  THUY = 'Thủy',
  HOA  = 'Hỏa',
  THO  = 'Thổ',
}

// Âm Dương
export enum Polarity {
  AM  = 'Âm',
  DUONG = 'Dương',
}

// Giới tính
export enum Gender {
  MALE   = 'Nam',
  FEMALE = 'Nữ',
}

// Trường phái
export enum School {
  NAM = 'nam',  // Nam phái — Tràng Sinh thuận chiều
  BAC = 'bac',  // Bắc phái — Tràng Sinh nghịch chiều
}

// 12 cung Tử Vi (theo thứ tự chuẩn)
export enum PalaceName {
  MENH      = 'Mệnh',
  PHU_MAU   = 'Phụ Mẫu',
  PHUC_DUC  = 'Phúc Đức',
  DIEN_TRACH = 'Điền Trạch',
  QUAN_LOC  = 'Quan Lộc',
  NO_BOC    = 'Nô Bộc',
  THIEN_DI  = 'Thiên Di',
  TAT_ACH   = 'Tật Ách',
  TAI_BACH  = 'Tài Bạch',
  TU_TUC    = 'Tử Tức',
  PHU_THE   = 'Phu Thê',
  HUYNH_DE  = 'Huynh Đệ',
}

// 14 Chính Tinh
export enum MajorStar {
  TU_VI     = 'Tử Vi',
  THIEN_CO  = 'Thiên Cơ',
  THAI_DUONG = 'Thái Dương',
  VU_KHUC   = 'Vũ Khúc',
  THIEN_DONG = 'Thiên Đồng',
  LIEM_TRINH = 'Liêm Trinh',
  THIEN_PHU  = 'Thiên Phủ',
  THAI_AM    = 'Thái Âm',
  THAM_LANG  = 'Tham Lang',
  CU_MON     = 'Cự Môn',
  THIEN_TUONG = 'Thiên Tướng',
  THIEN_LUONG = 'Thiên Lương',
  THAT_SAT   = 'Thất Sát',
  PHA_QUAN   = 'Phá Quân',
}

// Trạng thái sao trong cung (Miếu/Vượng/...)
export enum StarStrength {
  MIEU  = 'Miếu',
  VUONG = 'Vượng',
  DAC   = 'Đắc',
  BINH  = 'Bình',
  HAM   = 'Hãm',
}
```

### 2.2 Input / Output chính

```typescript
export interface BirthInput {
  // Ngày sinh dương lịch
  solarYear:  number;   // VD: 1990
  solarMonth: number;   // 1–12
  solarDay:   number;   // 1–31
  // Giờ sinh (0–23). Nếu không biết, truyền -1 → engine bỏ qua an sao giờ
  birthHour:  number;
  gender:     Gender;
  school:     School;   // Nam phái hoặc Bắc phái
}

export interface LunarDate {
  year:      number;
  month:     number;   // 1–12
  day:       number;
  isLeap:    boolean;  // tháng nhuận
  yearStem:  HeavenlyStem;   // Can năm âm lịch
  yearBranch: EarthlyBranch; // Chi năm âm lịch
}

export interface StarPlacement {
  star:     MajorStar | string;  // string cho sao phụ
  palace:   number;              // index 0–11 (Tý=0...Hợi=11)
  strength: StarStrength;
  isMajor:  boolean;
}

export interface Palace {
  index:       number;       // 0–11 (vị trí trên vòng 12 cung, Tý=0)
  branch:      EarthlyBranch;
  name:        PalaceName;   // tên cung được gắn vào vị trí này
  majorStars:  StarPlacement[];
  minorStars:  StarPlacement[];
  // Đại Hạn nào đang "đi qua" cung này (nếu có)
  currentLuck: boolean;
}

export interface LuckPeriod {
  startAge:   number;
  endAge:     number;
  stem:       HeavenlyStem;
  branch:     EarthlyBranch;
  palaceIndex: number;   // Đại Hạn đang đi vào cung nào
  direction:  'forward' | 'backward';  // thuận/nghịch
}

export interface TuViChart {
  input:              BirthInput;
  lunarDate:          LunarDate;
  // Cung Mệnh an vào Địa Chi nào
  menhBranch:         EarthlyBranch;
  // Thân cung (cung Thân)
  thanBranch:         EarthlyBranch;
  // 12 cung, index = vị trí Địa Chi (0=Tý, 1=Sửu, ...)
  palaces:            Palace[];
  // Cục (Ngũ Hành Cục)
  cucElement:         Element;
  cucNumber:          number;   // 2=Thủy Nhị Cục, 3=Mộc Tam Cục, 4=Kim Tứ Cục, 5=Thổ Ngũ Cục, 6=Hỏa Lục Cục
  // Đại Hạn (tối đa 12 giai đoạn, mỗi giai đoạn 10 năm)
  majorLuck:          LuckPeriod[];
  // Tiểu Hạn (12 cung, mỗi năm 1 cung)
  minorLuck:          { [age: number]: EarthlyBranch };
  // Tính toán hỗ trợ: tuổi hiện tại từ năm hiện hành
  currentAge:         number;
  currentMajorLuck:   LuckPeriod | null;
  currentMinorLuckBranch: EarthlyBranch | null;
}
```

---

## 3. Module `calendar.ts` — Chuyển đổi dương ↔ âm lịch

### Yêu cầu
- Chuyển đổi ngày dương lịch → âm lịch chính xác, bao gồm xử lý tháng nhuận
- Xác định Can Chi của năm âm lịch

### Thuật toán khuyến nghị
Dùng thư viện [`lunar-javascript`](https://github.com/6tail/lunar-javascript) (MIT license, battle-tested với nhiều năm dữ liệu). Wrap lại interface cho gọn:

```typescript
import { Solar } from 'lunar-javascript';

export function solarToLunar(year: number, month: number, day: number): LunarDate {
  const solar = Solar.fromYmd(year, month, day);
  const lunar = solar.getLunar();

  const yearIndex = (lunar.getYear() - 4) % 60;  // năm Giáp Tý = 4 SCN
  const stemIndex = yearIndex % 10;
  const branchIndex = yearIndex % 12;

  return {
    year:       lunar.getYear(),
    month:      Math.abs(lunar.getMonth()),  // âm lịch có thể trả về âm nếu tháng nhuận
    day:        lunar.getDay(),
    isLeap:     lunar.getMonth() < 0,
    yearStem:   STEMS[stemIndex],
    yearBranch: BRANCHES[branchIndex],
  };
}
```

### Lưu ý
- `lunar.getMonth() < 0` → tháng nhuận (ví dụ -4 = tháng 4 nhuận)
- Năm âm lịch **không** bắt đầu từ 1/1 dương lịch mà từ sau Tết — `lunar-javascript` xử lý đúng điều này, không cần tự tính

---

## 4. Module `stems-branches.ts`

### 4.1 Bảng tra cứu cơ bản

```typescript
// Ngũ Hành của Thiên Can
export const STEM_ELEMENT: Record<HeavenlyStem, Element> = {
  Giáp: MOC, Ất: MOC,
  Bính: HOA, Đinh: HOA,
  Mậu: THO, Kỷ: THO,
  Canh: KIM, Tân: KIM,
  Nhâm: THUY, Quý: THUY,
};

// Âm/Dương của Thiên Can (Giáp=Dương, Ất=Âm, ...)
export const STEM_POLARITY: Record<HeavenlyStem, Polarity> = {
  Giáp: DUONG, Ất: AM,
  Bính: DUONG, Đinh: AM,
  Mậu: DUONG, Kỷ: AM,
  Canh: DUONG, Tân: AM,
  Nhâm: DUONG, Quý: AM,
};

// Ngũ Hành của Địa Chi
export const BRANCH_ELEMENT: Record<EarthlyBranch, Element> = {
  Tý: THUY, Sửu: THO, Dần: MOC, Mão: MOC,
  Thìn: THO, Tỵ: HOA, Ngọ: HOA, Mùi: THO,
  Thân: KIM, Dậu: KIM, Tuất: THO, Hợi: THUY,
};
```

### 4.2 Can tháng (An Can tháng theo Can năm)

Can tháng = Can của tháng âm lịch, tra theo bảng:

| Can năm | Tháng 1 | Tháng 2 | ... | Tháng 12 |
|---------|---------|---------|-----|----------|
| Giáp/Kỷ | Bính Dần | Đinh Mão | ... | Đinh Sửu |
| Ất/Canh | Mậu Dần | Kỷ Mão | ... | Kỷ Sửu |
| Bính/Tân | Canh Dần | Tân Mão | ... | Tân Sửu |
| Đinh/Nhâm | Nhâm Dần | Quý Mão | ... | Quý Sửu |
| Mậu/Quý | Giáp Dần | Ất Mão | ... | Ất Sửu |

**Công thức:** `monthStemIndex = (yearStemIndex % 5) * 2 + (monthIndex - 1)`  
Trong đó `monthIndex` = 1–12, Chi tháng cố định: tháng 1 = Dần, tháng 2 = Mão... tháng 12 = Sửu.

### 4.3 Chi giờ (Tý Thời = 23:00–00:59)

| Giờ dương lịch | Chi giờ |
|---|---|
| 23:00–00:59 | Tý |
| 01:00–02:59 | Sửu |
| 03:00–04:59 | Dần |
| 05:00–06:59 | Mão |
| 07:00–08:59 | Thìn |
| 09:00–10:59 | Tỵ |
| 11:00–12:59 | Ngọ |
| 13:00–14:59 | Mùi |
| 15:00–16:59 | Thân |
| 17:00–18:59 | Dậu |
| 19:00–20:59 | Tuất |
| 21:00–22:59 | Hợi |

```typescript
export function getBirthHourBranch(hour: number): EarthlyBranch {
  // hour 23 → index 0 (Tý), hour 0–1 → index 0, ...
  const normalized = hour === 23 ? 0 : Math.floor((hour + 1) / 2) + 1;
  // Thực tế: (hour + 1) / 2 làm tròn xuống, wrap 23 về 0
  return BRANCHES[((hour + 1) % 24) >> 1 % 12];  // xem note bên dưới
}
```

> **Note:** Giờ Tý bắt đầu lúc 23:00 (đêm hôm trước) nên cần xử lý wrap. Viết rõ bằng lookup table tránh nhầm.

---

## 5. Module `palace.ts` — An Cung Mệnh & 12 Cung

### 5.1 Xác định cung Mệnh

Cung Mệnh = Địa Chi được xác định từ **tháng sinh** và **giờ sinh** (âm lịch), theo bảng:

```
Cung Mệnh = (14 - thángSinh - chiGiờIndex) mod 12
```

Trong đó:
- `thángSinh` = tháng âm lịch (1–12)
- `chiGiờIndex` = index của Chi giờ sinh (Tý=0, Sửu=1, ... Hợi=11)
- Kết quả mod 12 → index trong mảng BRANCHES (Tý=0)

**Bảng tra cụ thể (để double-check):**

| Tháng sinh \ Giờ sinh | Tý | Sửu | Dần | Mão | Thìn | Tỵ | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Dần | Sửu | Tý | Hợi | Tuất | Dậu | Thân | Mùi | Ngọ | Tỵ | Thìn | Mão |
| 2 | Mão | Dần | Sửu | Tý | Hợi | Tuất | Dậu | Thân | Mùi | Ngọ | Tỵ | Thìn |
| 3 | Thìn | Mão | Dần | Sửu | Tý | Hợi | Tuất | Dậu | Thân | Mùi | Ngọ | Tỵ |
| ... | ... |

> Toàn bộ bảng 12×12 có trong "Tử Vi Đẩu Số Toàn Thư" — nên hardcode bảng này thay vì dựa vào công thức để tránh lỗi edge case.

### 5.2 Cung Thân (Thân Cung)

```
Cung Thân = (2 + thángSinh + chiGiờIndex) mod 12
```

Nếu Cung Thân trùng Cung Mệnh → gọi là "Thân Mệnh đồng cung" (ghi nhận trong chart).

### 5.3 Gắn tên 12 cung vào 12 vị trí Địa Chi

Sau khi có `menhBranch` (Địa Chi của cung Mệnh):

```typescript
const PALACE_ORDER: PalaceName[] = [
  PalaceName.MENH,
  PalaceName.PHU_MAU,
  PalaceName.PHUC_DUC,
  PalaceName.DIEN_TRACH,
  PalaceName.QUAN_LOC,
  PalaceName.NO_BOC,
  PalaceName.THIEN_DI,
  PalaceName.TAT_ACH,
  PalaceName.TAI_BACH,
  PalaceName.TU_TUC,
  PalaceName.PHU_THE,
  PalaceName.HUYNH_DE,
];

// Gắn tên: từ menhBranch đi ngược chiều kim đồng hồ (nghịch)
for (let i = 0; i < 12; i++) {
  const branchIndex = (menhBranchIndex - i + 12) % 12;
  palaces[branchIndex].name = PALACE_ORDER[i];
}
```

> **Quan trọng:** 12 cung đi theo chiều **nghịch** (Mệnh → Phụ Mẫu đi ngược, tức Tý → Hợi → Tuất...). Đây là điểm dễ nhầm nhất.

---

## 6. Module `stars/major-stars.ts` — An 14 Chính Tinh

### 6.1 Nguyên tắc

14 Chính Tinh chia làm 2 nhóm:
- **Nhóm Tử Vi** (7 sao): Tử Vi, Thiên Cơ, Thái Dương, Vũ Khúc, Thiên Đồng, Liêm Trinh — an theo vị trí Tử Vi
- **Nhóm Thiên Phủ** (7 sao): Thiên Phủ, Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát, Phá Quân — an đối xứng với nhóm Tử Vi

### 6.2 Xác định Ngũ Hành Cục

Cục (Ngũ Hành Cục) được tra từ **Can tháng sinh** và **Chi cung Mệnh**:

```
Nạp Âm của (Can tháng + Chi cung Mệnh) → Ngũ Hành Cục
```

Bảng Nạp Âm (60 Hoa Giáp → Ngũ Hành):

| Can/Chi | Nạp Âm | Cục |
|---|---|---|
| Giáp Tý, Ất Sửu | Kim | Kim Tứ Cục (4) |
| Bính Dần, Đinh Mão | Hỏa | Hỏa Lục Cục (6) |
| Mậu Thìn, Kỷ Tỵ | Mộc | Mộc Tam Cục (3) |
| Canh Ngọ, Tân Mùi | Thổ | Thổ Ngũ Cục (5) |
| Nhâm Thân, Quý Dậu | Kim | Kim Tứ Cục (4) |
| ... | ... | ... |

> Hardcode toàn bộ 30 cặp Can-Chi → Nạp Âm. Có thể import từ constants file.

Cục số: Thủy=2, Mộc=3, Kim=4, Thổ=5, Hỏa=6

### 6.3 An sao Tử Vi theo Cục

Vị trí Tử Vi trong vòng 12 Địa Chi phụ thuộc vào **ngày sinh âm lịch** và **Cục số**:

```typescript
// Thuật toán tìm cung Tử Vi:
// Tìm chi sao cho: (ngaySinh mod cucSo == 0) hoặc dùng bảng tra

function findTuViPalace(lunarDay: number, cucNumber: number): number {
  // Từ cung Dần (index 2), đi thuận/nghịch tìm vị trí thỏa mãn
  // Quy tắc: số ngày chia hết cho cục → an tại Dần
  // Dư 1 → tiếp tục đi theo chiều cục...
  // Xem chi tiết bảng bên dưới
}
```

**Bảng an Tử Vi (ngày âm lịch × Cục → Chi cung Tử Vi):**

| Ngày AL | Thủy Nhị Cục | Mộc Tam Cục | Kim Tứ Cục | Thổ Ngũ Cục | Hỏa Lục Cục |
|---|---|---|---|---|---|
| 1 | Sửu | Dần | Sửu | Dần | Sửu |
| 2 | Dần | Sửu | Dần | Sửu | Dần |
| 3 | Tý | Thìn | Sửu | Thìn | Sửu |
| 4 | Mão | Mão | Thìn | Mão | Thìn |
| 5 | Hợi | Tý | Mão | Tý | Mão |
| 6 | Thìn | Ngọ | Tý | Ngọ | Tý |
| 7 | Tuất | Tỵ | Ngọ | Tỵ | Ngọ |
| 8 | Tỵ | Thân | Tỵ | Thân | Tỵ |
| 9 | Dậu | Mùi | Thân | Mùi | Thân |
| 10 | Ngọ | Dậu | Mùi | Dậu | Mùi |
| 11 | Thân | Tuất | Dậu | Tuất | Dậu |
| 12 | Mùi | Hợi | Tuất | Hợi | Tuất |
| 13 | Hợi | Tý | Hợi | Tý | Hợi |
| 14 | Thìn | Dần | Tý | Dần | Tý |
| 15 | Tý | Sửu | Dần | Sửu | Dần |
| 16 | Dần | Thìn | Sửu | Thìn | Sửu |
| 17 | Tý | Mão | Thìn | Mão | Thìn |
| 18 | Mão | Tý | Mão | Tý | Mão |
| 19 | Hợi | Ngọ | Tý | Ngọ | Tý |
| 20 | Thìn | Tỵ | Ngọ | Tỵ | Ngọ |
| 21 | Tuất | Thân | Tỵ | Thân | Tỵ |
| 22 | Tỵ | Mùi | Thân | Mùi | Thân |
| 23 | Dậu | Dậu | Mùi | Dậu | Mùi |
| 24 | Ngọ | Tuất | Dậu | Tuất | Dậu |
| 25 | Thân | Hợi | Tuất | Hợi | Tuất |
| 26 | Mùi | Tý | Hợi | Tý | Hợi |
| 27 | Hợi | Dần | Tý | Dần | Tý |
| 28 | Thìn | Sửu | Dần | Sửu | Dần |
| 29 | Tý | Thìn | Sửu | Thìn | Sửu |
| 30 | Dần | Mão | Thìn | Mão | Thìn |

### 6.4 An 6 sao nhóm Tử Vi (từ vị trí Tử Vi)

Từ vị trí Tử Vi, 6 sao còn lại đi **thuận** (Tý → Sửu → Dần...):

| Khoảng cách từ Tử Vi | Sao |
|---|---|
| 0 | Tử Vi |
| +1 | Liêm Trinh |
| +3 | Thiên Đồng |
| +4 | Vũ Khúc |
| +5 | Thái Dương |
| +7 | Thiên Cơ |

> Các ô còn lại (+2, +6, +8, +9, +10, +11) = trống trong nhóm này.

### 6.5 An nhóm Thiên Phủ (7 sao)

Vị trí Thiên Phủ = **đối xứng** với Tử Vi qua trục Ngọ-Tý:

```
thiênPhủIndex = (Ngọ_index * 2 - tửViIndex + 12) % 12
             = (6 * 2 - tửViIndex + 12) % 12
             = (24 - tửViIndex) % 12
```

Từ vị trí Thiên Phủ, 6 sao còn lại đi **nghịch** (Tý → Hợi → Tuất...):

| Khoảng cách từ Thiên Phủ (nghịch) | Sao |
|---|---|
| 0 | Thiên Phủ |
| -1 (+11) | Thái Âm |
| -2 (+10) | Tham Lang |
| -3 (+9) | Cự Môn |
| -4 (+8) | Thiên Tướng |
| -5 (+7) | Thiên Lương |
| -6 (+6) | Thất Sát |
| -10 (+2) | Phá Quân |

### 6.6 Độ sáng (StarStrength) của Chính Tinh

Mỗi sao có bảng độ sáng riêng theo 12 Địa Chi (cung mà sao tọa). Đây là lookuptable cần hardcode. Ví dụ Tử Vi:

| Địa Chi | Tý | Sửu | Dần | Mão | Thìn | Tỵ | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Tử Vi | Miếu | Bình | Bình | Hãm | Miếu | Vượng | Bình | Bình | Miếu | Hãm | Miếu | Vượng |

> Cần lookup table đầy đủ cho cả 14 sao. Tham chiếu: "Chư Tinh Thể Dụng" trong Tử Vi Đẩu Số Toàn Thư.

---

## 7. Module `stars/minor-stars.ts` — An Sao Phụ (Nhóm ưu tiên)

Sao phụ chia làm nhiều nhóm tính theo nguồn khác nhau. MVP chỉ cần nhóm quan trọng nhất:

### Nhóm 1: Theo Chi năm sinh

| Sao | Tý | Sửu | Dần | Mão | Thìn | Tỵ | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Tuế Phá | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi | Tý | Sửu | Dần | Mão | Thìn | Tỵ |
| Tang Môn | Dần | Mão | Thìn | Tỵ | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi | Tý | Sửu |
| Bạch Hổ | Thân | Dậu | Tuất | Hợi | Tý | Sửu | Dần | Mão | Thìn | Tỵ | Ngọ | Mùi |

### Nhóm 2: Theo Can năm sinh (Lộc Tồn, Kình Dương, Đà La, Thiên Mã)

| Sao \ Can năm | Giáp | Ất | Bính | Đinh | Mậu | Kỷ | Canh | Tân | Nhâm | Quý |
|---|---|---|---|---|---|---|---|---|---|---|
| Lộc Tồn | Dần | Mão | Tỵ | Ngọ | Tỵ | Ngọ | Thân | Dậu | Hợi | Tý |
| Kình Dương | Mão | Thìn | Ngọ | Mùi | Ngọ | Mùi | Dậu | Tuất | Tý | Sửu |
| Đà La | Sửu | Dần | Thìn | Tỵ | Thìn | Tỵ | Mùi | Thân | Tuất | Hợi |
| Thiên Mã | Dần | Hợi | Thân | Tỵ | Dần | Hợi | Thân | Tỵ | Dần | Hợi |

> **Lưu ý Thiên Mã**: Thiên Mã an theo Chi năm, không phải Can. Công thức: `(tị_index - yearBranchIndex * 3 + 12) % 12` — hoặc hardcode 4 giá trị theo nhóm Chi năm (Thân/Tý/Thìn → Dần, Dần/Ngọ/Tuất → Thân, Hợi/Mão/Mùi → Tỵ, Tỵ/Dậu/Sửu → Hợi).

### Nhóm 3: Theo Can năm (Văn Xương, Văn Khúc, Tả Phù, Hữu Bật)

| Sao \ Can năm | Giáp | Ất | Bính | Đinh | Mậu | Kỷ | Canh | Tân | Nhâm | Quý |
|---|---|---|---|---|---|---|---|---|---|---|
| Văn Xương | Tuất | Dậu | Thân | Mùi | Ngọ | Tỵ | Thìn | Mão | Dần | Sửu |
| Văn Khúc | Thìn | Tỵ | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi | Tý | Sửu |

> Tả Phù và Hữu Bật an theo tháng sinh, không theo năm — để vào nhóm riêng.

---

## 8. Module `luck-periods.ts` — Đại Hạn & Tiểu Hạn

### 8.1 Xác định hướng Đại Hạn (thuận/nghịch)

Đây là điểm **khác nhau giữa Nam phái và Bắc phái**:

```typescript
function getLuckDirection(
  yearStem: HeavenlyStem,
  gender: Gender,
  school: School
): 'forward' | 'backward' {
  const stemPolarity = STEM_POLARITY[yearStem]; // Dương hoặc Âm

  if (school === School.NAM) {
    // Nam phái: Nam Dương/Nữ Âm → thuận; Nam Âm/Nữ Dương → nghịch
    if (gender === Gender.MALE)
      return stemPolarity === Polarity.DUONG ? 'forward' : 'backward';
    else
      return stemPolarity === Polarity.AM ? 'forward' : 'backward';
  } else {
    // Bắc phái: đảo ngược hoàn toàn
    if (gender === Gender.MALE)
      return stemPolarity === Polarity.AM ? 'forward' : 'backward';
    else
      return stemPolarity === Polarity.DUONG ? 'forward' : 'backward';
  }
}
```

### 8.2 Tính tuổi bắt đầu Đại Hạn

Đại Hạn đầu tiên bắt đầu theo số ngày từ ngày sinh đến tiết khí gần nhất:

```
startAge = Cục số (2, 3, 4, 5, hoặc 6)
```

> Cục số chính là tuổi bắt đầu Đại Hạn 1. Sau đó mỗi Đại Hạn cộng thêm 10.

**Tính chính xác hơn (nếu muốn)**: Số ngày từ ngày sinh đến Tiết Khí gần nhất (tính theo hướng thuận/nghịch), chia 3 = số năm. Đây là cách tính theo ngày thực tế. MVP có thể dùng Cục số làm xấp xỉ, note rõ để mở rộng sau.

### 8.3 Vị trí cung Đại Hạn

```typescript
function getMajorLuckPalaces(
  menhBranchIndex: number,
  direction: 'forward' | 'backward',
  cucNumber: number
): LuckPeriod[] {
  const periods: LuckPeriod[] = [];
  for (let i = 0; i < 12; i++) {
    const palaceIndex = direction === 'forward'
      ? (menhBranchIndex + i) % 12
      : (menhBranchIndex - i + 12) % 12;

    const branch = BRANCHES[palaceIndex];
    // Can của Đại Hạn: tính từ Can cung Mệnh + i (theo hướng)
    // Can cung Mệnh = Can tháng sinh (dùng lại từ stems-branches)
    const stemIndex = ...; // tính theo hướng

    periods.push({
      startAge: cucNumber + i * 10,
      endAge:   cucNumber + i * 10 + 9,
      stem:     STEMS[stemIndex % 10],
      branch,
      palaceIndex,
      direction,
    });
  }
  return periods;
}
```

### 8.4 Tiểu Hạn

Tiểu Hạn đi theo chiều **ngược với Đại Hạn** (nếu Đại Hạn thuận thì Tiểu Hạn nghịch), bắt đầu từ cung Dần (Nam) hoặc Thân (Nữ):

```typescript
// Điểm khởi đầu Tiểu Hạn
const startBranch = gender === Gender.MALE
  ? EarthlyBranch.DAN   // Dần
  : EarthlyBranch.THAN; // Thân

// Mỗi tuổi (từ 1 trở đi) tương ứng 1 cung, đi ngược chiều Đại Hạn
```

---

## 9. Module `engine.ts` — Orchestrator

```typescript
export function buildTuViChart(input: BirthInput): TuViChart {
  // 1. Chuyển dương → âm lịch
  const lunarDate = solarToLunar(input.solarYear, input.solarMonth, input.solarDay);

  // 2. Tính Can/Chi giờ
  const hourBranch = getBirthHourBranch(input.birthHour);

  // 3. Xác định Cung Mệnh, Cung Thân
  const menhBranch = getMenhPalace(lunarDate.month, hourBranch);
  const thanBranch = getThanPalace(lunarDate.month, hourBranch);

  // 4. Tính Can tháng → Nạp Âm → Cục
  const monthStem = getMonthStem(lunarDate.yearStem, lunarDate.month);
  const { cucElement, cucNumber } = getCuc(monthStem, menhBranch);

  // 5. Khởi tạo 12 cung
  const palaces = initPalaces(menhBranch);

  // 6. An Chính Tinh
  const tuViIndex = getTuViPalace(lunarDate.day, cucNumber);
  placeMainStars(palaces, tuViIndex);

  // 7. An sao phụ
  placeMinorStars(palaces, lunarDate.yearStem, lunarDate.yearBranch,
                  lunarDate.month, hourBranch, input.gender);

  // 8. Tính Đại Hạn
  const luckDir = getLuckDirection(lunarDate.yearStem, input.gender, input.school);
  const majorLuck = getMajorLuckPalaces(BRANCH_INDEX[menhBranch], luckDir, cucNumber);

  // 9. Tính Tiểu Hạn
  const minorLuck = getMinorLuck(input.gender, luckDir);

  // 10. Xác định vận hạn hiện tại
  const currentYear = new Date().getFullYear();
  const currentAge = currentYear - input.solarYear;
  const currentMajorLuck = majorLuck.find(p => currentAge >= p.startAge && currentAge <= p.endAge) ?? null;

  return {
    input, lunarDate, menhBranch, thanBranch,
    palaces, cucElement, cucNumber,
    majorLuck, minorLuck,
    currentAge, currentMajorLuck,
    currentMinorLuckBranch: null, // TODO
  };
}
```

---

## 10. CLI (`src/cli.ts`)

### Usage

```bash
npx ts-node src/cli.ts --date 1990-05-15 --hour 7 --gender male --school nam
```

### Output mẫu (stdout)

```
═══════════════════════════════════════════════════
  LÁ SỐ TỬ VI  |  Nam  |  Nam Phái
  Dương: 1990-05-15  |  Giờ: 7h (Thìn)
  Âm lịch: 21/4/Canh Ngọ
═══════════════════════════════════════════════════
  Cung Mệnh : Dần   |  Cung Thân : Thân
  Ngũ Hành Cục : Mộc Tam Cục (3)
═══════════════════════════════════════════════════

  VỊ TRÍ 12 CUNG
  ┌──────────────────────────────────────────────┐
  │ Tỵ  [Điền Trạch]  Vũ Khúc (Miếu)            │
  │ Ngọ [Quan Lộc]    Tử Vi+Thiên Phủ (Vượng)   │
  │ Mùi [Nô Bộc]      Thái Dương (Bình)          │
  │ ...                                          │
  └──────────────────────────────────────────────┘

  ĐẠI HẠN (Mộc Tam Cục — bắt đầu từ 3 tuổi)
  [3–12]   Giáp Dần  →  Phu Thê
  [13–22]  Ất Mão    →  Tử Tức       ← ĐANG ĐI
  [23–32]  Bính Thìn →  Tài Bạch
  ...
```

### Args

| Flag | Mô tả | Bắt buộc |
|---|---|---|
| `--date` | YYYY-MM-DD (dương lịch) | Có |
| `--hour` | 0–23 | Có |
| `--gender` | `male` / `female` | Có |
| `--school` | `nam` / `bac` | Không (default: `nam`) |
| `--lunar` | Nếu truyền ngày âm lịch (YYYY-MM-DD) | Không |
| `--json` | Output JSON thay vì formatted text | Không |

---

## 11. Test Cases chuẩn (Known Charts)

Verify engine bằng ít nhất 5 lá số đã biết trước khi dùng. Dưới đây là 2 case mẫu để bắt đầu:

### Case 1 — Nam, Mộc Tam Cục, Đại Hạn thuận
```
Input:  Dương 1984-02-03, giờ Ngọ (11h), Nam, Nam phái
Âm lịch kỳ vọng:  02/01/Giáp Tý
Cung Mệnh kỳ vọng: Sửu
Cục kỳ vọng:       Mộc Tam Cục
Tử Vi kỳ vọng:     Tỵ
Đại Hạn kỳ vọng:   thuận, bắt đầu 3 tuổi
```

### Case 2 — Nữ, Kim Tứ Cục, Đại Hạn nghịch
```
Input:  Dương 1992-09-18, giờ Tý (23h hôm trước), Nữ, Nam phái
Âm lịch kỳ vọng:  22/08/Nhâm Thân
Cung Mệnh kỳ vọng: Thân
Cục kỳ vọng:       Kim Tứ Cục
Đại Hạn kỳ vọng:   nghịch, bắt đầu 4 tuổi
```

> Để có thêm case chuẩn, tra lại trên TuViOnline.com với cùng input và ghi nhận output để compare.

---

## 12. Phụ lục — Nguồn tham chiếu

| Tài liệu | Dùng cho |
|---|---|
| Tử Vi Đẩu Số Toàn Thư (Trần Đoàn, bản dịch Nguyễn Mạnh Bảo) | Bảng an sao, độ sáng, cách cục |
| [lunar-javascript](https://github.com/6tail/lunar-javascript) | Chuyển đổi dương-âm lịch |
| TuViOnline.com | Cross-check output (dùng để verify, không phải nguồn chính) |
| Kinh Nghiệm Lập Lá Số Tử Vi — Học Viện Nghiên Cứu Tử Vi | Bảng Tiểu Hạn, Đại Hạn chi tiết |

---

*Spec v1.0 — TuVi Engine — Thiên Mệnh SaaS*
