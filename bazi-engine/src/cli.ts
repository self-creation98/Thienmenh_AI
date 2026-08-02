import { buildBaziChart } from './engine';
import { BaziChart, Pillar, Gender } from './types';

// ======================== PARSE ARGS ========================

function parseArgs() {
  const args = process.argv.slice(2);
  const map: Record<string, string> = {};

  for (let i = 0; i < args.length; i += 2) {
    const key = args[i]?.replace(/^--/, '');
    const val = args[i + 1];
    if (key && val) map[key] = val;
  }

  if (!map['date']) {
    console.error('Usage: npx ts-node src/cli.ts --date YYYY-MM-DD --hour H --gender male|female [--json]');
    process.exit(1);
  }

  const [yearStr, monthStr, dayStr] = map['date'].split('-');
  const solarYear = parseInt(yearStr, 10);
  const solarMonth = parseInt(monthStr, 10);
  const solarDay = parseInt(dayStr, 10);
  const birthHour = map['hour'] !== undefined ? parseInt(map['hour'], 10) : 0;
  const gender = map['gender'] === 'female' ? Gender.FEMALE : Gender.MALE;

  return { solarYear, solarMonth, solarDay, birthHour, gender };
}

// ======================== FORMAT OUTPUT ========================

function printBaziChart(chart: BaziChart): void {
  console.log('\n═══════════════════════════════════════════════════════════════');
  console.log(`  LÁ SỐ BÁT TỰ (TỨ TRỤ) | Khách: ${chart.input.gender === Gender.MALE ? 'Nam' : 'Nữ'}`);
  console.log(`  Dương lịch: ${chart.input.solarYear}-${chart.input.solarMonth}-${chart.input.solarDay} | Giờ: ${chart.input.birthHour}h${chart.input.minute}`);
  console.log('═══════════════════════════════════════════════════════════════\n');

  const printPillar = (p: Pillar) => {
    const hidden = p.hiddenStems.map(h => `${h.stem} (${h.tenGod})`).join(', ');
    console.log(`  [${p.name}]`);
    console.log(`    Thiên Can:  ${p.stem} (${p.stemTenGod})`);
    console.log(`    Địa Chi:    ${p.branch}`);
    console.log(`    Tàng Can:   ${hidden}`);
    console.log('  ─────────────────────────────────────');
  };

  printPillar(chart.pillars.year);
  printPillar(chart.pillars.month);
  printPillar(chart.pillars.day);
  printPillar(chart.pillars.hour);

  console.log(`\n  ── ĐẠI VẬN (Khởi vận: năm ${chart.daYunStart.year}, ${chart.daYunStart.month} tháng, ${chart.daYunStart.day} ngày) ──\n`);
  
  chart.daYun.forEach((dy, i) => {
    const ageStr = `${dy.startAge}-${dy.endAge}`.padStart(7, ' ');
    const yearStr = `${dy.startYear}-${dy.endYear}`.padStart(11, ' ');
    console.log(`  [Vận ${i + 1}] Tuổi: ${ageStr} | Năm: ${yearStr} | ${dy.stem} ${dy.branch}`);
  });
  
  console.log('\n═══════════════════════════════════════════════════════════════\n');
}

// ======================== MAIN ========================

function main(): void {
  const input = parseArgs();
  const isJson = process.argv.includes('--json');

  try {
    const chart = buildBaziChart(input);
    if (isJson) {
      console.log(JSON.stringify(chart, null, 2));
    } else {
      printBaziChart(chart);
    }
  } catch (error) {
    console.error('❌ Lỗi khi lập lá số:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

main();
