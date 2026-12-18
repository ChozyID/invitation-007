#!/usr/bin/env node
// Cek keamanan otomatis (STANDAR-KEAMANAN.md bagian 4a).
// Salinan induk: all-documentation/keamanan/cek-keamanan.mjs. Di repo produk JANGAN diubah;
// ubah induknya lalu salin ulang. Pengaturan khusus repo ada di cek-keamanan.json (opsional).
//
// Pakai:  node scripts/cek-keamanan.mjs [--tanpa-audit]
//   --tanpa-audit  lewati npm audit (mis. tanpa internet); hasilnya ditandai peringatan.
// Jalankan setelah build supaya _headers hasil build ikut dicek.

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const VERSI = "2026-12-13";
const args = process.argv.slice(2);
const DIRI = path.relative(process.cwd(), new URL(import.meta.url).pathname).split(path.sep).join("/");

const konfig = existsSync("cek-keamanan.json") ? JSON.parse(readFileSync("cek-keamanan.json", "utf8")) : {};
const asalDiizinkan = new Set(konfig.asal_diizinkan ?? []);
const abaikan = konfig.abaikan ?? [];
const folderBuild = konfig.folder_build ?? ["out", "dist"];

const TEKS = /\.(m?[jt]sx?|cjs|html?|css|scss|json|ya?ml|toml|md|env.*|sh|sql|dart|kt|swift|xml|gradle|properties|txt)$|(^|\/)(\.env[^/]*|Dockerfile|Caddyfile|[^/.]+)$/i;
const SUMBER = /\.(m?[jt]sx?|cjs|html?|vue|svelte)$/i;
const GAYA = /\.(css|scss)$/i;

// ---------- daftar berkas ----------
function daftarBerkas() {
  const git = spawnSync("git", ["ls-files", "-co", "--exclude-standard", "-z"], { encoding: "utf8" });
  let semua;
  if (git.status === 0) semua = git.stdout.split("\0").filter(Boolean);
  else {
    semua = [];
    const jalan = (d) => {
      for (const n of readdirSync(d)) {
        if (["node_modules", ".git", ".next", ...folderBuild].includes(n)) continue;
        const p = path.join(d, n);
        if (statSync(p).isDirectory()) jalan(p);
        else semua.push(p.split(path.sep).join("/"));
      }
    };
    jalan(".");
  }
  return semua.filter((f) => f !== DIRI && !abaikan.some((a) => f.startsWith(a)) && existsSync(f));
}

const berkas = daftarBerkas();
const isi = new Map();
const baca = (f) => {
  if (!isi.has(f)) {
    try {
      isi.set(f, statSync(f).size > 1_000_000 ? "" : readFileSync(f, "utf8"));
    } catch {
      isi.set(f, "");
    }
  }
  return isi.get(f);
};
const baris = (teks, idx) => teks.slice(0, idx).split("\n").length;
// Penanda "keamanan-ok: <alasan>" berlaku di baris itu atau sampai 3 baris di atasnya.
const diizinkanBaris = (teks, idx) => {
  let awal = idx;
  for (let i = 0; i < 4 && awal > 0; i++) awal = teks.lastIndexOf("\n", awal - 1);
  const akhir = teks.indexOf("\n", idx);
  return teks.slice(awal + 1, akhir === -1 ? undefined : akhir).includes("keamanan-ok:");
};

const hasil = [];
const catat = (nama, gagal, peringatan = []) => hasil.push({ nama, gagal, peringatan });

// ---------- 1. npm audit ----------
if (!existsSync("package.json")) catat("Kerentanan dependency", [], ["tidak ada package.json, dilewati"]);
else if (args.includes("--tanpa-audit")) catat("Kerentanan dependency", [], ["dilewati (--tanpa-audit)"]);
else if (!existsSync("package-lock.json")) catat("Kerentanan dependency", ["package-lock.json tidak ada (lockfile wajib di-commit)"]);
else {
  const audit = (ekstra) => {
    const r = spawnSync("npm", ["audit", "--package-lock-only", "--json", ...ekstra], { encoding: "utf8", shell: process.platform === "win32" });
    try {
      return { v: JSON.parse(r.stdout).metadata?.vulnerabilities };
    } catch {
      return { galat: (r.stderr || r.stdout).trim().split("\n")[0] };
    }
  };
  const situs = audit(["--omit=dev"]);
  const semua = audit([]);
  if (!situs.v || !semua.v) catat("Kerentanan dependency", [`npm audit gagal dijalankan: ${situs.galat ?? semua.galat}`]);
  else {
    const berat = (v) => (v.high ?? 0) + (v.critical ?? 0);
    const gagal = [];
    if (berat(situs.v)) gagal.push(`dependency situs/aplikasi: ${situs.v.critical ?? 0} critical, ${situs.v.high ?? 0} high (jalankan npm audit)`);
    const dev = berat(semua.v) - berat(situs.v);
    if (dev > 0) gagal.push(`dependency pengembangan: ${dev} high/critical (jalankan npm audit fix)`);
    const ringan = (semua.v.moderate ?? 0) + (semua.v.low ?? 0);
    catat("Kerentanan dependency", gagal, ringan ? [`${ringan} moderate/low: tangani ≤ 7 hari`] : []);
  }
}

// ---------- 2. rahasia ----------
const POLA_RAHASIA = [
  ["Supabase secret key", /sb_secret_[A-Za-z0-9_-]{10,}/],
  ["JWT (mis. service_role Supabase)", /eyJhbGciOi[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/],
  ["kunci privat", /-----BEGIN (?:RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY-----/],
  ["AWS access key", /\bAKIA[0-9A-Z]{16}\b/],
  ["Stripe live key", /\b[sr]k_live_[0-9a-zA-Z]{20,}/],
  ["token GitHub", /\bgh[pousr]_[A-Za-z0-9]{36,}\b|github_pat_[A-Za-z0-9_]{40,}/],
  ["token Slack", /\bxox[baprs]-[A-Za-z0-9-]{10,}/],
  // Sandi berupa variabel/isian/pola ($sandi, ${SANDI}, <sandi>, {sandi}, [^@]*) bukan rahasia.
  ["URL database dengan sandi", /postgres(?:ql)?:\/\/[^:\s/[$]+:(?![$<{[\\(])[^@\s]{6,}@(?!localhost|127\.0\.0\.1|db\b|postgres\b|chozy-db\b)[^\s'"]+/],
  ["kunci Resend", /\bre_[A-Za-z0-9]{8}_[A-Za-z0-9]{20,}/],
];
{
  const gagal = [];
  for (const f of berkas.filter((f) => TEKS.test(f))) {
    const t = baca(f);
    for (const [nama, pola] of POLA_RAHASIA) {
      const g = new RegExp(pola.source, "g");
      for (const m of t.matchAll(g)) if (!diizinkanBaris(t, m.index)) gagal.push(`${f}:${baris(t, m.index)} ${nama}`);
    }
  }
  catat("Rahasia di repo", gagal);
}

// ---------- 3. berkas .env ----------
catat(
  "Berkas .env tidak dilacak git",
  berkas.filter((f) => /(^|\/)\.env(\.[^/]+)?$/.test(f) && !/\.env\.(example|contoh)$/.test(f)).map((f) => `${f} (hapus dari git & ganti rahasianya)`),
);

// ---------- 4. API berbahaya ----------
const POLA_API = [
  ["dangerouslySetInnerHTML", /dangerouslySetInnerHTML/],
  ["innerHTML/outerHTML =", /\.(?:inner|outer)HTML\s*=(?!=)/],
  ["eval()", /(?<![\w.])eval\s*\(/],
  ["new Function()", /new\s+Function\s*\(/],
  ["document.write()", /document\.write(?:ln)?\s*\(/],
  ["setTimeout/setInterval dengan string", /set(?:Timeout|Interval)\s*\(\s*["'`]/],
];
const sumber = berkas.filter((f) => SUMBER.test(f));
{
  const gagal = [];
  for (const f of sumber) {
    const t = baca(f);
    for (const [nama, pola] of POLA_API) {
      for (const m of t.matchAll(new RegExp(pola.source, "g"))) if (!diizinkanBaris(t, m.index)) gagal.push(`${f}:${baris(t, m.index)} ${nama}`);
    }
  }
  catat("API berbahaya", gagal);
}

// ---------- 5. target=_blank tanpa noopener ----------
function akhirTag(t, mulai) {
  let kurung = 0;
  let kutip = null;
  for (let i = mulai; i < t.length; i++) {
    const c = t[i];
    if (kutip) {
      if (c === kutip) kutip = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") kutip = c;
    else if (c === "{") kurung++;
    else if (c === "}") kurung--;
    else if (c === ">" && kurung === 0 && t[i - 1] !== "=") return i;
  }
  return t.length;
}
{
  const gagal = [];
  for (const f of sumber) {
    const t = baca(f);
    for (const m of t.matchAll(/target\s*=\s*(?:\{\s*)?["'`]_blank["'`]/g)) {
      const awal = t.lastIndexOf("<", m.index);
      const tag = t.slice(awal, akhirTag(t, m.index));
      if (!/rel\s*=\s*\{?\s*["'`][^"'`]*noopener/.test(tag) && !diizinkanBaris(t, m.index)) gagal.push(`${f}:${baris(t, m.index)}`);
    }
    for (const m of t.matchAll(/window\.open\s*\(/g)) {
      const panggil = t.slice(m.index, t.indexOf(")", t.indexOf("(", m.index) + 1) + 40);
      if (/["'`]_blank["'`]/.test(panggil) && !/noopener/.test(panggil) && !diizinkanBaris(t, m.index)) gagal.push(`${f}:${baris(t, m.index)} window.open tanpa noopener`);
    }
  }
  catat('Tautan tab baru (target="_blank" / window.open) dengan noopener', gagal);
}

// ---------- 6. aset eksternal ----------
{
  const gagal = [];
  const cek = (f, t, re, jenis) => {
    for (const m of t.matchAll(re)) {
      const asal = new URL(m[1]).origin;
      if (!asalDiizinkan.has(asal) && !diizinkanBaris(t, m.index)) gagal.push(`${f}:${baris(t, m.index)} ${jenis} dari ${asal}`);
    }
  };
  for (const f of berkas.filter((f) => SUMBER.test(f) || GAYA.test(f))) {
    const t = baca(f);
    cek(f, t, /<script\b[^>]*\bsrc\s*=\s*["'](https?:\/\/[^"']+)/gi, "script");
    cek(f, t, /<link\b(?=[^>]*\brel\s*=\s*["'](?:stylesheet|preload|modulepreload)["'])[^>]*\bhref\s*=\s*["'](https?:\/\/[^"']+)/gi, "stylesheet/preload");
    cek(f, t, /@import\s+(?:url\()?\s*["']?(https?:\/\/[^"')\s]+)/gi, "@import");
    if (GAYA.test(f)) cek(f, t, /url\(\s*["']?(https?:\/\/[^"')\s]+)/gi, "url()");
  }
  catat("Aset eksternal hanya dari daftar izin", gagal);
}

// ---------- 7. larangan khusus repo ----------
if (konfig.larang?.length) {
  const gagal = [];
  for (const { pola, kecuali = [], pesan = pola } of konfig.larang) {
    const re = new RegExp(pola, "g");
    for (const f of sumber.filter((f) => !kecuali.some((k) => f.includes(k)))) {
      const t = baca(f);
      for (const m of t.matchAll(re)) if (!diizinkanBaris(t, m.index)) gagal.push(`${f}:${baris(t, m.index)} ${pesan}`);
    }
  }
  catat("Larangan khusus repo (cek-keamanan.json)", gagal);
}

// ---------- 8. header hasil build ----------
if (konfig.header === "lewati") catat("Header keamanan hasil build", [], [`dilewati: ${konfig.header_alasan ?? "diatur di server (lihat uji-produksi)"}`]);
else {
  const dir = folderBuild.find((d) => existsSync(d) && statSync(d).isDirectory());
  if (!dir) catat("Header keamanan hasil build", [], [`folder build (${folderBuild.join("/")}) belum ada; jalankan build dulu untuk cek header`]);
  else if (!existsSync(path.join(dir, "_headers"))) catat("Header keamanan hasil build", [`${dir}/_headers tidak ada (taruh di public/_headers)`]);
  else {
    const h = readFileSync(path.join(dir, "_headers"), "utf8");
    const blokSemua = h.split(/\n(?=\S)/).find((b) => b.trim().startsWith("/*")) ?? "";
    const ambil = (nama) => new RegExp(`^\\s+${nama}:\\s*(.+)$`, "im").exec(blokSemua)?.[1] ?? "";
    const csp = ambil("Content-Security-Policy");
    const gagal = [];
    if (!blokSemua) gagal.push(`${dir}/_headers: tidak ada blok "/*"`);
    if (!csp) gagal.push("Content-Security-Policy tidak ada");
    else {
      if (!/default-src\s/.test(csp)) gagal.push("CSP tanpa default-src");
      if (!/object-src\s+'none'/.test(csp)) gagal.push("CSP tanpa object-src 'none'");
      if (!/base-uri\s/.test(csp)) gagal.push("CSP tanpa base-uri");
      if (/'unsafe-eval'/.test(csp)) gagal.push("CSP memakai 'unsafe-eval'");
      if (/(?:^|[\s;])\*(?:[\s;]|$)/.test(csp)) gagal.push("CSP memakai sumber '*'");
    }
    if (!ambil("Strict-Transport-Security")) gagal.push("Strict-Transport-Security tidak ada");
    if (!/nosniff/i.test(ambil("X-Content-Type-Options"))) gagal.push("X-Content-Type-Options: nosniff tidak ada");
    if (!ambil("X-Frame-Options") && !/frame-ancestors/.test(csp)) gagal.push("perlindungan frame (X-Frame-Options / frame-ancestors) tidak ada");
    if (!ambil("Referrer-Policy")) gagal.push("Referrer-Policy tidak ada");
    catat("Header keamanan hasil build", gagal, ambil("Permissions-Policy") ? [] : ["Permissions-Policy tidak ada"]);
  }
}

// ---------- laporan ----------
console.log(`\ncek-keamanan ${VERSI} — ${path.basename(process.cwd())}\n`);
let jumlahGagal = 0;
for (const { nama, gagal, peringatan } of hasil) {
  const tanda = gagal.length ? "✗" : peringatan.length ? "!" : "✓";
  console.log(`${tanda} ${nama}`);
  for (const g of gagal.slice(0, 30)) console.log(`    ✗ ${g}`);
  if (gagal.length > 30) console.log(`    … ${gagal.length - 30} lagi`);
  for (const p of peringatan) console.log(`    ! ${p}`);
  jumlahGagal += gagal.length ? 1 : 0;
}
console.log(jumlahGagal ? `\n${jumlahGagal} cek gagal. Lihat STANDAR-KEAMANAN.md.\n` : "\nSemua cek lulus.\n");
process.exit(jumlahGagal ? 1 : 0);
