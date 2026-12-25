import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import * as I from '../isi/isi.js';
import { data, halaman, NAV } from '../src/halaman.js';

const html = halaman();
const baca = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');

test('setiap tautan # punya tujuan dan id tidak ganda', () => {
  const id = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(id).size, id.length);
  for (const [, t] of html.matchAll(/(?:href="#|aria-controls="|aria-labelledby=")([^"]+)"/g)) assert.ok(id.includes(t), t);
  assert.ok(NAV.length > 0);
});

test('semua karya tampil dan sampulnya ada', () => {
  assert.equal(html.match(/<li class="karya"/g).length, data.karya.length);
  for (const k of data.karya) if (k.gambar) assert.ok(existsSync(new URL(`../public/${k.gambar}`, import.meta.url)), k.gambar);
});

test('model 3D punya kelompok bahan yang dikenal adegan', () => {
  const b = readFileSync(new URL('../public/model/rs.glb', import.meta.url));
  const j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString('utf8'));
  assert.equal(b.readUInt32LE(8), b.length);
  const adegan = baca('../src/adegan.js');
  for (const n of j.nodes) for (const [nama] of n.extras.grup) assert.ok(!nama || adegan.includes(`${nama}: '#`), nama);
});

test('tidak ada data pribadi, nama akun konten, atau repo privat selain pintu masuk', () => {
  const semua = [html, baca('../public/pulihkan.ps1'), baca('../../README.md'), baca('../../CLAUDE.md'), baca('../../PROGRES.md')].join('\n');
  assert.doesNotMatch(semua, /bantu\s?tugas/i);
  assert.doesNotMatch(semua, /\b(08|\+62)\d{8,}/);
  assert.doesNotMatch(semua, /[\w.]+@(gmail|yahoo|student|unja)[\w.]*/i);
  assert.doesNotMatch(semua, /\bM1[A-Z]\d{6}|SMPN|ghp_|github_pat_/);
});

test('perintah pemulihan sama di halaman, README, dan skrip', () => {
  for (const t of [baca('../../README.md'), baca('../public/pulihkan.ps1')]) assert.ok(t.includes(I.PERINTAH));
});
