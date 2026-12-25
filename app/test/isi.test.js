import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import * as I from '../isi/isi.js';
import { data, halaman, NAV, ruangKerja } from '../src/halaman.js';

const html = halaman();
const kerja = ruangKerja();
const baca = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');

test('setiap tautan # punya tujuan dan id tidak ganda', () => {
  for (const h of [html, kerja]) {
    const id = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(id).size, id.length);
    for (const [, t] of h.matchAll(/(?:href="#|aria-controls="|aria-labelledby=")([^"]+)"/g)) assert.ok(id.includes(t), t);
  }
  assert.ok(NAV.length > 0);
});

test('halaman utama tanpa sebutan AI; ruang kerja tidak diindeks', () => {
  assert.doesNotMatch(html + baca('../index.html'), /\bAI\b|Claude|\bMCP\b|prompt|adaptasi/i);
  assert.match(baca('../ruang-kerja/index.html'), /noindex/);
  assert.ok(html.includes('ruang-kerja/'));
});

test('semua karya tampil dan sampulnya ada', () => {
  assert.equal(html.match(/<li class="karya"/g).length, data.karya.length);
  for (const k of data.karya) if (k.gambar) assert.ok(existsSync(new URL(`../public/${k.gambar}`, import.meta.url)), k.gambar);
});

test('model 3D, jadwal, dan aset studio lengkap', () => {
  const ada = (n) => existsSync(new URL(`../public/studio/${n}`, import.meta.url));
  const b = readFileSync(new URL('../public/studio/model.glb', import.meta.url));
  assert.equal(b.readUInt32LE(8), b.length);
  const j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString('utf8'));
  const r = JSON.parse(baca('../public/studio/rencana.json'));
  for (const n of j.nodes) for (const [id] of n.extras.elemen) assert.ok(r.elemen[id]?.length === 2, id);
  for (const n of ['cahaya-siang.hdr', 'cahaya-senja.hdr', 'langit-siang.webp', 'langit-senja.webp', 'pohon-a.glb', 'pohon-b.glb']) assert.ok(ada(n), n);
});

test('tidak ada data pribadi, nama akun konten, atau repo privat selain pintu masuk', () => {
  const semua = [html, kerja, baca('../public/pulihkan.ps1'), baca('../../README.md'), baca('../../CLAUDE.md'), baca('../../PROGRES.md')].join('\n');
  assert.doesNotMatch(semua, /bantu\s?tugas/i);
  assert.doesNotMatch(semua, /\b(08|\+62)\d{8,}/);
  assert.doesNotMatch(semua, /[\w.]+@(gmail|yahoo|student|unja)[\w.]*/i);
  assert.doesNotMatch(semua, /\bM1[A-Z]\d{6}|SMPN|ghp_|github_pat_/);
});

test('perintah pemulihan sama di halaman, README, dan skrip', () => {
  for (const t of [baca('../../README.md'), baca('../public/pulihkan.ps1')]) assert.ok(t.includes(I.PERINTAH));
});
