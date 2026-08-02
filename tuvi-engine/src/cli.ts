/**
 * Tử Vi Đẩu Số Engine — CLI Entry Point
 * Chạy: npx ts-node src/cli.ts --date 1990-05-15 --hour 7 --gender male
 */

import { buildTuViChart } from './engine';
import {
  BirthInput, TuViChart, Gender, School, Palace,
  BRANCHES, StarPlacement, MajorStar,
  TransformationType,
} from './types';

// ======================== PARSE ARGS ========================

function parseArgs(): BirthInput {
  const args = process.argv.slice(2);
  const map: Record<string, string> = {};

  for (let i = 0; i < args.length; i += 2) {
    const key = args[i]?.replace(/^--/, '');
    const val = args[i + 1];
    if (key && val) map[key] = val;
  }

  if (!map['date']) {
    console.error('Usage: npx ts-node src/cli.ts --date YYYY-MM-DD --hour H --gender male|female [--school nam|bac] [--json]');
    process.exit(1);
  }

  const [yearStr, monthStr, dayStr] = map['date'].split('-');
  const solarYear = parseInt(yearStr, 10);
  const solarMonth = parseInt(monthStr, 10);
  const solarDay = parseInt(dayStr, 10);
  const birthHour = map['hour'] !== undefined ? parseInt(map['hour'], 10) : -1;
  const gender = map['gender'] === 'female' ? Gender.FEMALE : Gender.MALE;
  const school = map['school'] === 'bac' ? School.BAC : School.NAM;

  return { solarYear, solarMonth, solarDay, birthHour, gender, school };
}

// ======================== FORMAT OUTPUT ========================

/** Format một star placement thành string hiển thị */
function formatStar(s: StarPlacement): string {
  let name = String(s.star);
  if (s.transformation) {
    const hoaShort: Record<string, string> = {
      [TransformationType.HOA_LOC]: 'Lộc',
      [TransformationType.HOA_QUYEN]: 'Quyền',
      [TransformationType.HOA_KHOA]: 'Khoa',
      [TransformationType.HOA_KY]: 'Kỵ',
    };
    name += ` (${hoaShort[s.transformation] || s.transformation})`;
  }
  if (s.strength) {
    name += ` [${s.strength}]`;
  }
  return name;
}

/** Format một cung thành block text */
function formatPalace(palace: Palace): string {
  const lines: string[] = [];

  // Header: tên cung + Địa Chi
  let header = `  ${palace.name}`;
  if (palace.isMenhPalace) header += ' ★MỆNH';
  if (palace.isThanPalace) header += ' ☆THÂN';
  header += ` (${palace.branch})`;
  lines.push(header);

  // Chính Tinh
  if (palace.majorStars.length > 0) {
    const starNames = palace.majorStars.map(formatStar).join(', ');
    lines.push(`    Chính: ${starNames}`);
  }

  // Phụ Tinh
  if (palace.minorStars.length > 0) {
    const starNames = palace.minorStars.map(formatStar).join(', ');
    lines.push(`    Phụ:   ${starNames}`);
  }

  return lines.join('\n');
}

/** In lá số dạng text formatted */
function printChart(chart: TuViChart): void {
  const { input, lunarDate, cucElement, cucNumber, palaces, majorLuck, luckDirection } = chart;

  // ─── Header ───
  console.log('');
  console.log('═══════════════════════════════════════════════════════════════');
  console.log(`  LÁ SỐ TỬ VI ĐẨU SỐ  |  ${input.gender}  |  ${input.school === 'nam' ? 'Nam Phái' : 'Bắc Phái'}`);
  console.log(`  Dương lịch: ${input.solarYear}-${String(input.solarMonth).padStart(2, '0')}-${String(input.solarDay).padStart(2, '0')}  |  Giờ: ${input.birthHour >= 0 ? input.birthHour + 'h' : '?'}`);
  console.log(`  Âm lịch: ${lunarDate.day}/${lunarDate.month}/${lunarDate.yearStem} ${lunarDate.yearBranch}${lunarDate.isLeap ? ' (tháng nhuận)' : ''}`);
  console.log('═══════════════════════════════════════════════════════════════');
  console.log(`  Cung Mệnh: ${BRANCHES[chart.menhPalaceIndex]}  |  Cung Thân: ${BRANCHES[chart.thanPalaceIndex]}`);
  console.log(`  Ngũ Hành Cục: ${cucElement} ${getCucName(cucNumber)} (${cucNumber})`);
  console.log(`  Hướng Đại Hạn: ${luckDirection === 'forward' ? 'Thuận ➡' : 'Nghịch ⬅'}`);
  console.log('═══════════════════════════════════════════════════════════════');

  // ─── 12 Cung (bắt đầu từ Mệnh, đi thuận) ───
  console.log('');
  console.log('  ── 12 CUNG ──');
  console.log('');

  for (let i = 0; i < 12; i++) {
    const idx = (chart.menhPalaceIndex + i) % 12;
    console.log(formatPalace(palaces[idx]));
    console.log('  ─────────────────────────────────────');
  }

  // ─── Đại Hạn ───
  console.log('');
  console.log(`  ── ĐẠI HẠN (${getCucName(cucNumber)} — bắt đầu ${cucNumber} tuổi) ──`);
  console.log('');

  for (const period of majorLuck) {
    const isCurrent = chart.currentMajorLuck === period;
    const marker = isCurrent ? ' ← ĐANG ĐI' : '';
    const palaceName = palaces[period.palaceIndex]?.name || '?';
    console.log(`  [${String(period.startAge).padStart(3)}–${String(period.endAge).padStart(3)}]  ${period.palaceBranch}  →  ${palaceName}${marker}`);
  }

  // ─── Tiểu Hạn hiện tại ───
  if (chart.currentMinorLuckPalaceIndex !== null) {
    console.log('');
    console.log(`  ── TIỂU HẠN NĂM NAY (${chart.currentAge} tuổi) ──`);
    console.log(`  Cung: ${BRANCHES[chart.currentMinorLuckPalaceIndex]} (${palaces[chart.currentMinorLuckPalaceIndex]?.name || '?'})`);
  }

  console.log('');
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('  ⚠ Mệnh lý học là triết học tham chiếu, không phải dự báo tất định.');
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('');
}

/** Lấy tên Cục đầy đủ */
function getCucName(cucNumber: number): string {
  const names: Record<number, string> = {
    2: 'Thủy Nhị Cục',
    3: 'Mộc Tam Cục',
    4: 'Kim Tứ Cục',
    5: 'Thổ Ngũ Cục',
    6: 'Hỏa Lục Cục',
  };
  return names[cucNumber] || `Cục ${cucNumber}`;
}



// ======================== MAIN ========================

function main(): void {
  const input = parseArgs();
  const isJson = process.argv.includes('--json');

  try {
    const chart = buildTuViChart(input);
    if (isJson) {
      console.log(JSON.stringify(chart, null, 2));
    } else {
      printChart(chart);
    }
  } catch (error) {
    console.error('❌ Lỗi khi lập lá số:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

main();
