import type { Assignment, GlossaryTerm, Member, Project, RecurringMeeting, Task } from '../types';
import { shiftDate, shiftDateTime } from './seedDateShift';

// Sample data only — a fictional game-studio bridge-PM scenario, derived from
// docs/bridge_pm_dummy_data.json. Deliberately includes a location whose
// weekend isn't Sat/Sun (Dubai: Fri/Sat off, Sun a working day) and staffing
// allocations that push a couple of members over capacity, so the
// timezone/weekday and overload logic have something real to be tested against.

export const seedMembers: Member[] = [
  {
    id: 'st01', name: '佐藤 健太', role: '企画', location: 'Tokyo, Japan', timezone: 'Asia/Tokyo',
    workStart: '09:00', workEnd: '18:00', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 40, languages: ['ja'],
    hourlyRateUsd: 35,
  },
  {
    id: 'st02', name: '田中 亮', role: 'プログラム', location: 'Tokyo, Japan', timezone: 'Asia/Tokyo',
    workStart: '09:00', workEnd: '18:00', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 40, languages: ['ja'],
    hourlyRateUsd: 35,
  },
  {
    id: 'st03', name: '山田 愛子', role: 'アート', location: 'Tokyo, Japan', timezone: 'Asia/Tokyo',
    workStart: '10:00', workEnd: '19:00', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 40, languages: ['ja'],
    hourlyRateUsd: 33,
  },
  {
    id: 'st04', name: '望月 さくら', role: 'テスト(QA)', location: 'Tokyo, Japan', timezone: 'Asia/Tokyo',
    workStart: '09:00', workEnd: '18:00', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 40, languages: ['ja'],
    hourlyRateUsd: 30,
  },
  {
    id: 'st05', name: '高橋 舞', role: 'ブリッジPM', location: 'Tokyo, Japan', timezone: 'Asia/Tokyo',
    workStart: '09:00', workEnd: '19:00', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 45, languages: ['ja', 'en'],
    hourlyRateUsd: 45,
  },
  {
    id: 'st06', name: 'Sofía Hernández', role: 'ローカライズ・テスト(スペイン語圏)', location: 'Mexico City, Mexico', timezone: 'America/Mexico_City',
    workStart: '09:00', workEnd: '18:00', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 40, languages: ['es', 'en'],
    hourlyRateUsd: 20,
  },
  {
    id: 'st07', name: 'Camille Dubois', role: 'テスト・ローカライズ(EU諸語)', location: 'Paris, France', timezone: 'Europe/Paris',
    workStart: '09:00', workEnd: '18:00', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 40, languages: ['fr', 'en'],
    hourlyRateUsd: 42,
  },
  {
    id: 'st08', name: 'Élise Martin', role: 'EU圏PR', location: 'Paris, France', timezone: 'Europe/Paris',
    workStart: '09:30', workEnd: '18:30', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 40, languages: ['fr', 'en'],
    hourlyRateUsd: 45,
  },
  {
    id: 'st09', name: 'David Kim', role: 'PR', location: 'Los Angeles, USA', timezone: 'America/Los_Angeles',
    workStart: '10:00', workEnd: '18:00', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 35, languages: ['en'],
    hourlyRateUsd: 60,
  },
  {
    id: 'st10', name: 'Jessica Reyes', role: 'テスト(QA)', location: 'Los Angeles, USA', timezone: 'America/Los_Angeles',
    workStart: '09:00', workEnd: '17:00', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 35, languages: ['en'],
    hourlyRateUsd: 55,
  },
  {
    id: 'st11', name: 'Marcus Bell', role: '吹替(英語音声収録)', location: 'Los Angeles, USA', timezone: 'America/Los_Angeles',
    workStart: '11:00', workEnd: '19:00', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 25, languages: ['en'],
    hourlyRateUsd: 70,
  },
  {
    id: 'st12', name: 'Emily Carter', role: 'PR', location: 'New York, USA', timezone: 'America/New_York',
    workStart: '09:00', workEnd: '17:00', workingDays: [1, 2, 3, 4, 5], weeklyCapacityHours: 40, languages: ['en'],
    hourlyRateUsd: 65,
  },
  {
    id: 'st13', name: 'Ahmed Al-Farsi', role: 'ローカライズ(アラビア語)・MENA市場事業開発', location: 'Dubai, UAE', timezone: 'Asia/Dubai',
    // Dubai weekend is Fri/Sat, not Sat/Sun — Sunday is a working day here.
    workStart: '09:00', workEnd: '17:00', workingDays: [0, 1, 2, 3, 4], weeklyCapacityHours: 40, languages: ['ar', 'en'],
    hourlyRateUsd: 38,
  },
];

export const seedProjects: Project[] = [
  { id: 'pj01', name: 'サムライゴースト', genre: 'アクションRPG', status: 'active', phase: 'ローカライズ／PR準備', startDate: '2026-05-01', targetRelease: '2027-03-01', totalBudgetUsd: 400000 },
  { id: 'pj02', name: 'ネオトーキョー2088', genre: 'アクション', status: 'active', phase: 'アート／プログラム', startDate: '2026-07-01', targetRelease: '2027-09-01', totalBudgetUsd: 450000 },
  { id: 'pj03', name: '忍者パズルクエスト', genre: 'パズル', status: 'planning', phase: '企画', startDate: '2026-08-01', targetRelease: '2027-01-15', totalBudgetUsd: 60000 },
];

export const seedAssignments: Assignment[] = [
  { id: 'as01', memberId: 'st01', projectId: 'pj01', roleInProject: '企画', allocatedHoursPerWeek: 5 },
  { id: 'as02', memberId: 'st01', projectId: 'pj03', roleInProject: '企画', allocatedHoursPerWeek: 35 },
  { id: 'as03', memberId: 'st02', projectId: 'pj01', roleInProject: 'プログラム', allocatedHoursPerWeek: 10 },
  { id: 'as04', memberId: 'st02', projectId: 'pj02', roleInProject: 'プログラム', allocatedHoursPerWeek: 30 },
  { id: 'as05', memberId: 'st03', projectId: 'pj02', roleInProject: 'アート', allocatedHoursPerWeek: 40 },
  { id: 'as06', memberId: 'st04', projectId: 'pj01', roleInProject: 'テスト', allocatedHoursPerWeek: 15 },
  { id: 'as07', memberId: 'st04', projectId: 'pj02', roleInProject: 'テスト', allocatedHoursPerWeek: 25 },
  { id: 'as08', memberId: 'st05', projectId: 'pj01', roleInProject: 'ブリッジPM', allocatedHoursPerWeek: 15 },
  { id: 'as09', memberId: 'st05', projectId: 'pj02', roleInProject: 'ブリッジPM', allocatedHoursPerWeek: 15 },
  { id: 'as10', memberId: 'st05', projectId: 'pj03', roleInProject: 'ブリッジPM', allocatedHoursPerWeek: 15 },
  { id: 'as11', memberId: 'st06', projectId: 'pj01', roleInProject: 'ローカライズ・テスト', allocatedHoursPerWeek: 25 },
  { id: 'as12', memberId: 'st06', projectId: 'pj02', roleInProject: 'ローカライズ・テスト', allocatedHoursPerWeek: 20 },
  { id: 'as13', memberId: 'st07', projectId: 'pj01', roleInProject: 'テスト・ローカライズ', allocatedHoursPerWeek: 20 },
  { id: 'as14', memberId: 'st07', projectId: 'pj02', roleInProject: 'テスト・ローカライズ', allocatedHoursPerWeek: 20 },
  { id: 'as15', memberId: 'st08', projectId: 'pj01', roleInProject: 'EU圏PR', allocatedHoursPerWeek: 30 },
  { id: 'as16', memberId: 'st09', projectId: 'pj01', roleInProject: 'PR', allocatedHoursPerWeek: 20 },
  { id: 'as17', memberId: 'st10', projectId: 'pj01', roleInProject: 'テスト', allocatedHoursPerWeek: 20 },
  { id: 'as18', memberId: 'st10', projectId: 'pj02', roleInProject: 'テスト', allocatedHoursPerWeek: 20 },
  { id: 'as19', memberId: 'st11', projectId: 'pj01', roleInProject: '吹替', allocatedHoursPerWeek: 15 },
  { id: 'as20', memberId: 'st12', projectId: 'pj01', roleInProject: 'PR', allocatedHoursPerWeek: 25 },
  { id: 'as21', memberId: 'st13', projectId: 'pj01', roleInProject: 'ローカライズ・事業開発', allocatedHoursPerWeek: 30 },
];

// startDate is inferred (not part of the source dummy data): project start for
// root tasks, the day after the depended-on task's due date otherwise — gives
// the calendar's period bars something meaningful to show. Due dates were
// originally authored against a 2026-09-12 viewing baseline (tk05 the one
// deliberately-left-overdue task, used to verify the calendar's risk
// highlighting) — shiftDate()/shiftDateTime() re-anchor every date to "today"
// at load time (see seedDateShift.ts), so this same story (one overdue, a
// few in-progress, one blocked, one due next week) replays fresh forever
// without needing a manual monthly date bump. titleEn / translationStatus /
// actualProgress are demo values not in the source JSON — pj02 is
// deliberately left untranslated to show the Japanese-title fallback.
export const seedTasks: Task[] = [
  { id: 'tk01', projectId: 'pj01', titleJa: 'リリース版シナリオ最終稿確定', titleEn: 'Finalize the release scenario script', descriptionJa: '', descriptionEn: '', translationStatus: 'reviewed', assigneeId: 'st01', startDate: shiftDate('2026-05-01'), dueDate: shiftDate('2026-06-01'), status: 'done', actualProgress: 100, dependsOn: null, createdAt: shiftDateTime('2026-05-01T00:00:00.000Z') },
  { id: 'tk02', projectId: 'pj01', titleJa: '英語版QAテスト', titleEn: 'QA testing of the English build', descriptionJa: '', descriptionEn: '', translationStatus: 'reviewed', assigneeId: 'st04', startDate: shiftDate('2026-06-02'), dueDate: shiftDate('2026-07-15'), status: 'done', actualProgress: 100, dependsOn: 'tk01', createdAt: shiftDateTime('2026-05-01T00:00:00.000Z') },
  { id: 'tk03', projectId: 'pj01', titleJa: 'スペイン語ローカライズ・QA', titleEn: 'Spanish localization & QA', descriptionJa: '', descriptionEn: '', translationStatus: 'reviewed', assigneeId: 'st06', startDate: shiftDate('2026-07-16'), dueDate: shiftDate('2026-09-20'), status: 'in-progress', actualProgress: 80, dependsOn: 'tk02', createdAt: shiftDateTime('2026-05-01T00:00:00.000Z') },
  { id: 'tk04', projectId: 'pj01', titleJa: 'フランス語ほかEU諸語ローカライズ・QA', titleEn: 'French & other EU languages localization & QA', descriptionJa: '', descriptionEn: '', translationStatus: 'reviewed', assigneeId: 'st07', startDate: shiftDate('2026-07-16'), dueDate: shiftDate('2026-09-22'), status: 'in-progress', actualProgress: 90, dependsOn: 'tk02', createdAt: shiftDateTime('2026-05-01T00:00:00.000Z') },
  { id: 'tk05', projectId: 'pj01', titleJa: 'アラビア語ローカライズ', titleEn: 'Arabic localization', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st13', startDate: shiftDate('2026-07-16'), dueDate: shiftDate('2026-09-08'), status: 'todo', actualProgress: null, dependsOn: 'tk02', createdAt: shiftDateTime('2026-05-01T00:00:00.000Z') },
  { id: 'tk06', projectId: 'pj01', titleJa: '英語版フルボイス収録', titleEn: 'Full English voice-over recording', descriptionJa: '', descriptionEn: '', translationStatus: 'reviewed', assigneeId: 'st11', startDate: shiftDate('2026-07-16'), dueDate: shiftDate('2026-09-25'), status: 'todo', actualProgress: null, dependsOn: 'tk02', createdAt: shiftDateTime('2026-05-01T00:00:00.000Z') },
  { id: 'tk07', projectId: 'pj01', titleJa: '北米向けプロモーション計画', titleEn: 'North America promotion plan', descriptionJa: '英語吹替素材が完成するまでプロモ動画を作れずブロック中。', descriptionEn: "Blocked: promo videos can't be produced until the English voice-over assets are finished.", translationStatus: 'draft', assigneeId: 'st09', startDate: shiftDate('2026-09-26'), dueDate: shiftDate('2026-10-05'), status: 'blocked', actualProgress: null, dependsOn: 'tk06', createdAt: shiftDateTime('2026-05-01T00:00:00.000Z') },
  { id: 'tk08', projectId: 'pj01', titleJa: 'EU圏向けプロモーション計画', titleEn: 'EU promotion plan', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st08', startDate: shiftDate('2026-09-23'), dueDate: shiftDate('2026-10-05'), status: 'todo', actualProgress: null, dependsOn: 'tk04', createdAt: shiftDateTime('2026-05-01T00:00:00.000Z') },
  { id: 'tk09', projectId: 'pj01', titleJa: '北米メディア向けプレスリリース', titleEn: 'Press release for North American media', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st12', startDate: shiftDate('2026-10-06'), dueDate: shiftDate('2026-10-12'), status: 'todo', actualProgress: null, dependsOn: 'tk07', createdAt: shiftDateTime('2026-05-01T00:00:00.000Z') },
  // ネオトーキョー2088 (pj02): art → program integration (rough model) → QA on the early build.
  { id: 'tk10', projectId: 'pj02', titleJa: 'アート素材制作(主人公キャラクターデザイン確定)', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st03', startDate: shiftDate('2026-07-01'), dueDate: shiftDate('2026-09-25'), status: 'in-progress', actualProgress: 70, dependsOn: null, createdAt: shiftDateTime('2026-07-01T00:00:00.000Z') },
  { id: 'tk11', projectId: 'pj02', titleJa: 'キャラクター実装(仮モデル)', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st02', startDate: shiftDate('2026-09-26'), dueDate: shiftDate('2026-10-10'), status: 'todo', actualProgress: null, dependsOn: 'tk10', createdAt: shiftDateTime('2026-07-01T00:00:00.000Z') },
  { id: 'tk12', projectId: 'pj02', titleJa: '初期ビルド動作確認', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st10', startDate: shiftDate('2026-10-11'), dueDate: shiftDate('2026-10-25'), status: 'todo', actualProgress: null, dependsOn: 'tk11', createdAt: shiftDateTime('2026-07-01T00:00:00.000Z') },
  { id: 'tk13', projectId: 'pj03', titleJa: '起承転結プロット第1稿', titleEn: 'First draft of the four-act story plot', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st01', startDate: shiftDate('2026-08-01'), dueDate: shiftDate('2026-09-18'), status: 'in-progress', actualProgress: 85, dependsOn: null, createdAt: shiftDateTime('2026-08-01T00:00:00.000Z') },
  { id: 'tk14', projectId: 'pj01', titleJa: 'アラビア語版QAテスト', titleEn: 'Arabic build QA testing', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st10', startDate: shiftDate('2026-10-03'), dueDate: shiftDate('2026-10-17'), status: 'todo', actualProgress: null, dependsOn: 'tk05', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk15', projectId: 'pj01', titleJa: '北米ストア掲載文の最終確認', titleEn: 'Final check of North American store listing copy', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st09', startDate: shiftDate('2026-10-13'), dueDate: shiftDate('2026-10-22'), status: 'todo', actualProgress: null, dependsOn: 'tk09', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk16', projectId: 'pj01', titleJa: 'EU圏向けプレスリリース配信', titleEn: 'Distribute EU press release', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st08', startDate: shiftDate('2026-10-13'), dueDate: shiftDate('2026-10-19'), status: 'todo', actualProgress: null, dependsOn: 'tk08', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk17', projectId: 'pj01', titleJa: 'ローンチ前の最終ビルド確認(全言語)', titleEn: 'Final pre-launch build check (all languages)', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st04', startDate: shiftDate('2026-10-18'), dueDate: shiftDate('2026-10-26'), status: 'todo', actualProgress: null, dependsOn: 'tk14', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk19', projectId: 'pj02', titleJa: '主要キャラクターのアニメーション制作', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st03', startDate: shiftDate('2026-09-26'), dueDate: shiftDate('2026-10-20'), status: 'todo', actualProgress: null, dependsOn: 'tk10', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk18', projectId: 'pj02', titleJa: 'ステージ1レベルデザイン(試作)', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st02', startDate: shiftDate('2026-10-11'), dueDate: shiftDate('2026-10-26'), status: 'todo', actualProgress: null, dependsOn: 'tk11', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk20', projectId: 'pj03', titleJa: '起承転結プロット第2稿', titleEn: 'Second draft of the four-act story plot', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st01', startDate: shiftDate('2026-09-19'), dueDate: shiftDate('2026-10-10'), status: 'todo', actualProgress: null, dependsOn: 'tk13', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk21', projectId: 'pj03', titleJa: 'パズルのステージ構成案(試作版)', titleEn: 'Draft stage layout for the puzzle levels', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st01', startDate: shiftDate('2026-10-11'), dueDate: shiftDate('2026-10-26'), status: 'todo', actualProgress: null, dependsOn: 'tk20', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  // Longer-range plan (added 2026-12-07): keeps the calendar populated ~16 weeks ahead (through March).
  { id: 'tk22', projectId: 'pj02', titleJa: 'ステージ1レベルデザイン調整(プレイテスト反映)', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st02', startDate: shiftDate('2026-10-27'), dueDate: shiftDate('2026-11-09'), status: 'todo', actualProgress: null, dependsOn: 'tk18', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk23', projectId: 'pj02', titleJa: 'ステージ2背景アート制作', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st03', startDate: shiftDate('2026-10-21'), dueDate: shiftDate('2026-11-20'), status: 'todo', actualProgress: null, dependsOn: 'tk19', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk24', projectId: 'pj02', titleJa: 'ステージ1 QA(不具合洗い出し)', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st04', startDate: shiftDate('2026-10-27'), dueDate: shiftDate('2026-11-10'), status: 'todo', actualProgress: null, dependsOn: 'tk18', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk25', projectId: 'pj02', titleJa: 'ステージ2レベルデザイン(試作)', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st02', startDate: shiftDate('2026-11-10'), dueDate: shiftDate('2026-11-30'), status: 'todo', actualProgress: null, dependsOn: 'tk22', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk26', projectId: 'pj02', titleJa: 'ボスキャラクターのデザイン・モデリング', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st03', startDate: shiftDate('2026-11-21'), dueDate: shiftDate('2026-12-11'), status: 'todo', actualProgress: null, dependsOn: 'tk23', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk27', projectId: 'pj02', titleJa: 'ボス戦プロトタイプ実装', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st02', startDate: shiftDate('2026-12-01'), dueDate: shiftDate('2026-12-18'), status: 'todo', actualProgress: null, dependsOn: 'tk25', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk28', projectId: 'pj02', titleJa: 'ステージ3コンセプトアート', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st03', startDate: shiftDate('2026-12-12'), dueDate: shiftDate('2027-01-04'), status: 'todo', actualProgress: null, dependsOn: 'tk26', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk29', projectId: 'pj02', titleJa: 'バーティカルスライス用ビルド統合', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st02', startDate: shiftDate('2026-12-19'), dueDate: shiftDate('2027-01-04'), status: 'todo', actualProgress: null, dependsOn: 'tk27', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk30', projectId: 'pj02', titleJa: 'マイルストーンレビュー準備', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st05', startDate: shiftDate('2026-12-14'), dueDate: shiftDate('2026-12-25'), status: 'todo', actualProgress: null, dependsOn: 'tk25', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk31', projectId: 'pj02', titleJa: 'ステージ2 QA(動作・バランス確認)', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st10', startDate: shiftDate('2026-12-01'), dueDate: shiftDate('2026-12-14'), status: 'todo', actualProgress: null, dependsOn: 'tk25', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk32', projectId: 'pj02', titleJa: 'ローカライズ用テキスト書き出し(スペイン語対応準備)', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st06', startDate: shiftDate('2026-11-24'), dueDate: shiftDate('2026-12-11'), status: 'todo', actualProgress: null, dependsOn: null, createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk33', projectId: 'pj01', titleJa: 'ローンチ当日の不具合監視', titleEn: 'Launch-day issue monitoring', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st04', startDate: shiftDate('2026-10-27'), dueDate: shiftDate('2026-11-02'), status: 'todo', actualProgress: null, dependsOn: 'tk17', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk34', projectId: 'pj01', titleJa: 'ローンチ初日パッチの検証', titleEn: 'Verify the day-one patch', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st10', startDate: shiftDate('2026-11-03'), dueDate: shiftDate('2026-11-10'), status: 'todo', actualProgress: null, dependsOn: 'tk33', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk35', projectId: 'pj01', titleJa: 'ストアレビュー対応(北米)', titleEn: 'Respond to store reviews (North America)', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st12', startDate: shiftDate('2026-11-03'), dueDate: shiftDate('2026-11-17'), status: 'todo', actualProgress: null, dependsOn: 'tk15', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk36', projectId: 'pj01', titleJa: 'ストアレビュー対応(EU圏)', titleEn: 'Respond to store reviews (EU)', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st08', startDate: shiftDate('2026-11-03'), dueDate: shiftDate('2026-11-17'), status: 'todo', actualProgress: null, dependsOn: 'tk16', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk37', projectId: 'pj01', titleJa: 'ローンチ後ローカライズ修正(スペイン語)', titleEn: 'Post-launch localization fixes (Spanish)', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st06', startDate: shiftDate('2026-11-11'), dueDate: shiftDate('2026-11-27'), status: 'todo', actualProgress: null, dependsOn: 'tk34', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk38', projectId: 'pj01', titleJa: 'ローンチ後ローカライズ修正(アラビア語)', titleEn: 'Post-launch localization fixes (Arabic)', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st13', startDate: shiftDate('2026-11-11'), dueDate: shiftDate('2026-12-05'), status: 'todo', actualProgress: null, dependsOn: 'tk14', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk39', projectId: 'pj03', titleJa: 'パズルのプロトタイプ制作', titleEn: 'Build the puzzle prototype', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st01', startDate: shiftDate('2026-11-02'), dueDate: shiftDate('2026-11-20'), status: 'todo', actualProgress: null, dependsOn: 'tk21', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk40', projectId: 'pj03', titleJa: '企画書レビュー', titleEn: 'Design document review', descriptionJa: '', descriptionEn: '', translationStatus: 'draft', assigneeId: 'st05', startDate: shiftDate('2026-11-21'), dueDate: shiftDate('2026-11-30'), status: 'todo', actualProgress: null, dependsOn: 'tk39', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk41', projectId: 'pj02', titleJa: 'バーティカルスライス事前QA(通しプレイ確認)', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st04', startDate: shiftDate('2026-12-26'), dueDate: shiftDate('2027-01-04'), status: 'todo', actualProgress: null, dependsOn: 'tk27', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
  { id: 'tk42', projectId: 'pj02', titleJa: 'ローカライズ用テキスト書き出し(フランス語対応準備)', titleEn: '', descriptionJa: '', descriptionEn: '', translationStatus: 'untranslated', assigneeId: 'st07', startDate: shiftDate('2026-12-21'), dueDate: shiftDate('2027-01-04'), status: 'todo', actualProgress: null, dependsOn: 'tk32', createdAt: shiftDateTime('2026-09-12T00:00:00.000Z') },
];

export const seedGlossary: GlossaryTerm[] = [
  { id: 'seed-term-1', termJa: '手戻り', termEn: 'rework', note: '仕様誤解などによるやり直し作業' },
  { id: 'seed-term-2', termJa: '要件定義', termEn: 'requirements definition', note: '' },
  { id: 'seed-term-3', termJa: '結合テスト', termEn: 'integration testing', note: '' },
];

// Some departments (localization/QA, PR) run near-weekly or near-daily syncs
// at a fixed slot — represented here as one weekly-recurring entry each.
export const seedRecurringMeetings: RecurringMeeting[] = [
  {
    id: 'rm01',
    title: 'ブリッジ定例MTG',
    participantIds: ['st05', 'st01', 'st02'],
    weekday: 1, // Mon
    time: '10:00',
    durationMinutes: 30,
    timezone: 'Asia/Tokyo',
    startDate: '2026-05-04',
    endDate: null,
    notes: '週次の全体進捗共有',
  },
  {
    id: 'rm02',
    title: 'ローカライズ/QA進捗確認',
    participantIds: ['st05', 'st06', 'st07', 'st13'],
    weekday: 3, // Wed
    time: '17:00',
    durationMinutes: 45,
    timezone: 'Asia/Tokyo',
    startDate: '2026-05-06',
    endDate: null,
    notes: 'スペイン語・EU諸語・アラビア語ローカライズチームとの定例',
  },
  {
    id: 'rm03',
    title: 'PRチーム進捗共有',
    participantIds: ['st09', 'st12', 'st08', 'st05'],
    weekday: 2, // Tue
    time: '09:00',
    durationMinutes: 30,
    timezone: 'America/Los_Angeles',
    startDate: '2026-05-05',
    endDate: null,
    notes: 'ほぼ毎日やり取りしている部門のため、この時間帯を固定の定例として登録',
  },
];
