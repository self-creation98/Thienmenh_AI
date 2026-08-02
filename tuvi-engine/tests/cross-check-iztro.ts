/**
 * Cross-check: So sánh output engine mình vs iztro (dùng vi-VN locale)
 * 
 * So sánh: Cung Mệnh, Cung Thân, Cục, vị trí 14 Chính Tinh, Tứ Hóa
 */

import { astro } from 'iztro';
import { buildTuViChart } from '../src/engine';
import {
  Gender, School, MajorStar, TransformationType,
  BRANCHES, HeavenlyStem,
} from '../src/types';

// ======================== MAPPING ========================

/** Map tên sao engine → tên sao iztro (vi-VN) */
const STAR_NAME_MAP: Record<string, string> = {
  [MajorStar.TU_VI]: 'Tử Vi',
  [MajorStar.THIEN_CO]: 'Thiên Cơ',
  [MajorStar.THAI_DUONG]: 'Thái Dương',
  [MajorStar.VU_KHUC]: 'Vũ Khúc',
  [MajorStar.THIEN_DONG]: 'Thiên Đồng',
  [MajorStar.LIEM_TRINH]: 'Liêm Trinh',
  [MajorStar.THIEN_PHU]: 'Thiên Phủ',
  [MajorStar.THAI_AM]: 'Thái Âm',
  [MajorStar.THAM_LANG]: 'Tham Lang',
  [MajorStar.CU_MON]: 'Cự Môn',
  [MajorStar.THIEN_TUONG]: 'Thiên Tướng',
  [MajorStar.THIEN_LUONG]: 'Thiên Lương',
  [MajorStar.THAT_SAT]: 'Thất Sát',
  [MajorStar.PHA_QUAN]: 'Phá Quân',
};

/** Map Cục string từ iztro → number */
const CUC_NAME_TO_NUMBER: Record<string, number> = {
  'Thủy Nhị Cục': 2, 'Mộc Tam Cục': 3, 'Kim Tứ Cục': 4,
  'Thổ Ngũ Cục': 5, 'Hỏa Lục Cục': 6,
  '水二局': 2, '木三局': 3, '金四局': 4, '土五局': 5, '火六局': 6,
};

// ======================== HOUR MAPPING ========================

/** Map birth hour (0-23) → iztro timeIndex (0-12) */
function hourToTimeIndex(hour: number): number {
  if (hour === 23) return 12; // Late Tý (晚子)
  if (hour === 0) return 0;   // Early Tý (早子)
  return Math.floor((hour + 1) / 2);
}

// ======================== TEST CASES ========================

interface TestCase {
  label: string;
  solarYear: number;
  solarMonth: number;
  solarDay: number;
  hour: number;
  gender: Gender;
}

const TEST_CASES: TestCase[] = [
  { label: 'Nam 1984-02-03 giờ Ngọ(11h)', solarYear: 1984, solarMonth: 2, solarDay: 3, hour: 11, gender: Gender.MALE },
  { label: 'Nữ 1992-09-18 giờ Tý(23h)', solarYear: 1992, solarMonth: 9, solarDay: 18, hour: 23, gender: Gender.FEMALE },
  { label: 'Nam 1990-05-15 giờ Thìn(7h)', solarYear: 1990, solarMonth: 5, solarDay: 15, hour: 7, gender: Gender.MALE },
  { label: 'Nữ 1975-12-25 giờ Dần(3h)', solarYear: 1975, solarMonth: 12, solarDay: 25, hour: 3, gender: Gender.FEMALE },
  { label: 'Nam 2000-01-01 giờ Mão(5h)', solarYear: 2000, solarMonth: 1, solarDay: 1, hour: 5, gender: Gender.MALE },
  { label: 'Nữ 1988-08-08 giờ Thân(15h)', solarYear: 1988, solarMonth: 8, solarDay: 8, hour: 15, gender: Gender.FEMALE },
  { label: 'Nam 1965-03-20 giờ Dậu(17h)', solarYear: 1965, solarMonth: 3, solarDay: 20, hour: 17, gender: Gender.MALE },
  { label: 'Nữ 2005-11-11 giờ Sửu(1h)', solarYear: 2005, solarMonth: 11, solarDay: 11, hour: 1, gender: Gender.FEMALE },
  { label: 'Nam 1995-07-04 giờ Hợi(21h)', solarYear: 1995, solarMonth: 7, solarDay: 4, hour: 21, gender: Gender.MALE },
  { label: 'Nữ 1980-10-15 giờ Tỵ(9h)', solarYear: 1980, solarMonth: 10, solarDay: 15, hour: 9, gender: Gender.FEMALE },
];

// ======================== COMPARE ========================

function compareOne(tc: TestCase) {
  const matches: string[] = [];
  const mismatches: string[] = [];

  // Our chart
  const ours = buildTuViChart({
    solarYear: tc.solarYear, solarMonth: tc.solarMonth, solarDay: tc.solarDay,
    birthHour: tc.hour, gender: tc.gender, school: School.NAM,
  });

  // iztro chart (try vi-VN first, fallback zh-CN)
  const dateStr = `${tc.solarYear}-${tc.solarMonth}-${tc.solarDay}`;
  const timeIdx = hourToTimeIndex(tc.hour);
  const genderStr = tc.gender === Gender.MALE ? '男' : '女';

  let iz: any;
  let useViLocale = true;
  try {
    iz = astro.bySolar(dateStr, timeIdx, genderStr, true, 'vi-VN');
  } catch {
    try {
      iz = astro.bySolar(dateStr, timeIdx, genderStr);
      useViLocale = false;
    } catch (e2) {
      mismatches.push(`iztro crash: ${e2}`);
      return { label: tc.label, matches, mismatches };
    }
  }

  // ─── 1. Cung Mệnh ───
  const ourMenh = BRANCHES[ours.menhPalaceIndex];
  const izMenh = iz.earthlyBranchOfSoulPalace || '';
  
  if (ourMenh === izMenh || isBranchMatch(ourMenh, izMenh)) {
    matches.push(`Cung Mệnh: ${ourMenh}`);
  } else {
    mismatches.push(`Cung Mệnh: OURS=${ourMenh} | IZTRO=${izMenh}`);
  }

  // ─── 2. Cung Thân ───
  const ourThan = BRANCHES[ours.thanPalaceIndex];
  const izThan = iz.earthlyBranchOfBodyPalace || '';
  
  if (ourThan === izThan || isBranchMatch(ourThan, izThan)) {
    matches.push(`Cung Thân: ${ourThan}`);
  } else {
    mismatches.push(`Cung Thân: OURS=${ourThan} | IZTRO=${izThan}`);
  }

  // ─── 3. Ngũ Hành Cục ───
  const izCucStr = iz.fiveElementsClass || '';
  const izCucNum = CUC_NAME_TO_NUMBER[izCucStr] || 0;
  
  if (izCucNum > 0 && ours.cucNumber === izCucNum) {
    matches.push(`Cục: ${ours.cucNumber} (${izCucStr})`);
  } else if (izCucNum > 0) {
    mismatches.push(`Cục: OURS=${ours.cucNumber} | IZTRO=${izCucNum}(${izCucStr})`);
  } else {
    mismatches.push(`Cục: OURS=${ours.cucNumber} | IZTRO=?(${izCucStr})`);
  }

  // ─── 4. 14 Chính Tinh ───
  const izPalaces: any[] = iz.palaces || [];
  let starOk = 0;
  let starFail = 0;
  const starIssues: string[] = [];

  // Build iztro star→branch map
  const izStarMap: Record<string, string> = {};
  for (const p of izPalaces) {
    const branch = p.earthlyBranch || '';
    for (const s of (p.majorStars || [])) {
      const name = s.name || '';
      if (name) izStarMap[name] = branch;
    }
  }

  for (const palace of ours.palaces) {
    for (const star of palace.majorStars) {
      const ourBranch = BRANCHES[palace.index];
      const izName = STAR_NAME_MAP[star.star as string] || star.star;
      const izBranch = izStarMap[izName as string] || izStarMap[star.star as string];

      if (!izBranch) {
        starFail++;
        starIssues.push(`${star.star}: not found in iztro (looked for "${izName}")`);
        continue;
      }

      if (ourBranch === izBranch || isBranchMatch(ourBranch, izBranch)) {
        starOk++;
      } else {
        starFail++;
        starIssues.push(`${star.star}: OURS=${ourBranch} | IZTRO=${izBranch}`);
      }
    }
  }

  if (starFail === 0) {
    matches.push(`14 Chính Tinh: ${starOk}/14 khớp`);
  } else {
    mismatches.push(`Chính Tinh: ${starOk} khớp, ${starFail} sai:`);
    starIssues.forEach(i => mismatches.push(`    ${i}`));
  }

  // ─── 5. Tứ Hóa ───
  const HOA_MAP: Record<string, string> = {
    [TransformationType.HOA_LOC]: 'Lộc',
    [TransformationType.HOA_QUYEN]: 'Quyền',
    [TransformationType.HOA_KHOA]: 'Khoa',
    [TransformationType.HOA_KY]: 'Kỵ',
  };
  // Also try Chinese
  const HOA_MAP_ZH: Record<string, string> = {
    [TransformationType.HOA_LOC]: '禄',
    [TransformationType.HOA_QUYEN]: '权',
    [TransformationType.HOA_KHOA]: '科',
    [TransformationType.HOA_KY]: '忌',
  };

  // Build iztro mutagen map
  const izMutagenMap: Record<string, string> = {};
  for (const p of izPalaces) {
    for (const s of [...(p.majorStars || []), ...(p.minorStars || [])]) {
      if (s.mutagen) {
        izMutagenMap[s.name || ''] = s.mutagen;
      }
    }
  }

  let hoaOk = 0;
  let hoaFail = 0;
  const hoaIssues: string[] = [];

  for (const palace of ours.palaces) {
    for (const star of [...palace.majorStars, ...palace.minorStars]) {
      if (!star.transformation) continue;
      const izName = STAR_NAME_MAP[star.star as string] || star.star;
      const izMutagen = izMutagenMap[izName as string] || izMutagenMap[star.star as string];
      const ourHoaVi = HOA_MAP[star.transformation] || '';
      const ourHoaZh = HOA_MAP_ZH[star.transformation] || '';

      if (izMutagen && (izMutagen === ourHoaVi || izMutagen === ourHoaZh)) {
        hoaOk++;
      } else if (izMutagen) {
        hoaFail++;
        hoaIssues.push(`${star.star} ${star.transformation}: OURS=${ourHoaVi} | IZTRO=${izMutagen}`);
      } else {
        // Star not found in iztro mutagen map — may be using different name
        hoaIssues.push(`${star.star} ${star.transformation}: not found in iztro mutagen`);
      }
    }
  }

  if (hoaFail === 0) {
    matches.push(`Tứ Hóa: ${hoaOk}/4 khớp`);
  } else {
    mismatches.push(`Tứ Hóa: ${hoaOk} khớp, ${hoaFail} sai:`);
    hoaIssues.forEach(i => mismatches.push(`    ${i}`));
  }

  return { label: tc.label, matches, mismatches };
}

/** Check if two branch names match (handle vi-VN vs zh-CN) */
function isBranchMatch(a: string, b: string): boolean {
  const ZH_TO_VI: Record<string, string> = {
    '子': 'Tý', '丑': 'Sửu', '寅': 'Dần', '卯': 'Mão',
    '辰': 'Thìn', '巳': 'Tỵ', '午': 'Ngọ', '未': 'Mùi',
    '申': 'Thân', '酉': 'Dậu', '戌': 'Tuất', '亥': 'Hợi',
  };
  if (a === b) return true;
  if (ZH_TO_VI[a] === b || ZH_TO_VI[b] === a) return true;
  // Normalize diacritics roughly
  const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return norm(a) === norm(b);
}

// ======================== MAIN ========================

function main() {
  console.log('');
  console.log('═══════════════════════════════════════════════════════════');
  console.log('  CROSS-CHECK: ThienMenh Engine vs iztro (10 cases)');
  console.log('═══════════════════════════════════════════════════════════');

  let totalMatch = 0;
  let totalFail = 0;

  for (const tc of TEST_CASES) {
    const r = compareOne(tc);
    console.log(`\n  ── ${r.label} ──`);
    for (const m of r.matches) { console.log(`    ✅ ${m}`); totalMatch++; }
    for (const m of r.mismatches) { console.log(`    ❌ ${m}`); totalFail++; }
  }

  console.log('\n═══════════════════════════════════════════════════════════');
  const pct = totalMatch + totalFail > 0 
    ? Math.round(totalMatch / (totalMatch + totalFail) * 100)
    : 0;
  console.log(`  KẾT QUẢ: ${totalMatch} khớp / ${totalMatch + totalFail} tổng (${pct}%)`);
  if (totalFail > 0) {
    console.log(`  ⚠ ${totalFail} mismatch cần kiểm tra`);
  } else {
    console.log('  🎉 100% KHỚP!');
  }
  console.log('═══════════════════════════════════════════════════════════\n');
}

main();
