#!/usr/bin/env node
// Computes WCAG contrast for the semantic token pairs in colors_and_type.css,
// in light (:root) and dark (.dark). Fails if a pair drops below its minimum.
// Pairs listed in CLAUDE.md as "not allowed" are intentionally not checked.

import { readFileSync } from "node:fs";

const css = readFileSync("colors_and_type.css", "utf8");

function parseBlock(selector) {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`Block not found: ${selector}`);
  const end = css.indexOf("\n}", start);
  const vars = {};
  const re = /(--[\w-]+)\s*:\s*([^;]+);/g;
  const body = css.slice(start, end);
  let m;
  while ((m = re.exec(body))) vars[m[1]] = m[2].replace(/\/\*.*?\*\//g, "").trim();
  return vars;
}

const light = parseBlock(":root");
const dark = { ...light, ...parseBlock(".dark") };

function resolve(vars, name, depth = 0) {
  const value = vars[name];
  if (value === undefined || depth > 10) throw new Error(`Cannot resolve ${name}`);
  const ref = /^var\((--[\w-]+)\)$/.exec(value);
  if (ref) return resolve(vars, ref[1], depth + 1);
  const rgb = /^rgb\(\s*(\d+),\s*(\d+),\s*(\d+)\s*\)$/.exec(value);
  if (!rgb) throw new Error(`${name} is not an opaque rgb() value: ${value}`);
  return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
}

function luminance([r, g, b]) {
  const [R, G, B] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const TEXT = 4.5;
const NON_TEXT = 3;

const PAIRS = {
  light: [
    ["--fg-primary", "--bg-page", TEXT],
    ["--fg-primary", "--bg-secondary", TEXT],
    ["--fg-primary", "--bg-3", TEXT],
    ["--fg-secondary", "--bg-page", TEXT],
    ["--fg-secondary", "--bg-secondary", TEXT],
    ["--fg-secondary", "--bg-3", TEXT],
    ["--fg-muted", "--bg-page", TEXT],
    ["--fg-muted", "--bg-secondary", TEXT],
    ["--fg-primary", "--bg-grouped", TEXT], // section headers and footers on grouped lists
    ["--fg-secondary", "--bg-grouped", TEXT],
    ["--fg-muted", "--bg-grouped", TEXT],
    ["--accent-strong", "--bg-grouped", TEXT],
    ["--accent-alt-text", "--bg-grouped", TEXT],
    ["--danger", "--bg-grouped", TEXT],
    ["--focus-ring", "--bg-grouped", NON_TEXT],
    ["--accent-strong", "--bg-page", TEXT],
    ["--accent-strong", "--bg-secondary", TEXT],
    ["--accent-alt-text", "--bg-page", TEXT],
    ["--accent-alt-text", "--bg-secondary", TEXT],
    ["--danger", "--bg-page", TEXT],
    ["--danger", "--bg-secondary", TEXT],
    ["--danger", "--bg-3", TEXT],
    ["--danger-foreground", "--danger", TEXT],
    ["--fg-inverse", "--bg-dark", TEXT],
    ["--fg-muted-inverse", "--bg-dark", TEXT],
    ["--focus-ring", "--bg-page", NON_TEXT],
    ["--focus-ring", "--bg-secondary", NON_TEXT],
    ["--focus-ring", "--bg-3", NON_TEXT],
    ["--accent-control", "--bg-page", NON_TEXT],
    ["--accent-control", "--bg-secondary", NON_TEXT], // checkbox/radio fill on a card
    ["--accent-foreground", "--accent-control", NON_TEXT], // checkmark, dash, dot
    ["--border", "--bg-page", NON_TEXT],
    ["--input-border", "--bg-page", NON_TEXT],
    ["--accent-foreground", "--accent-alt", TEXT], // .tp-badge--alt label, .tp-list-icon glyph
    ["--input-border", "--bg-secondary", NON_TEXT], // .tp-switch and .tp-segmented boundary on their track
    ["--accent-control", "--bg-grouped", NON_TEXT], // .tp-appnav sidebar current-item bar
    ["--accent-foreground", "--accent-strong", TEXT],
  ],
  dark: [
    ["--fg-primary", "--bg-page", TEXT],
    ["--fg-primary", "--bg-secondary", TEXT],
    ["--fg-primary", "--bg-3", TEXT],
    ["--fg-secondary", "--bg-page", TEXT],
    ["--fg-secondary", "--bg-secondary", TEXT],
    ["--fg-secondary", "--bg-3", TEXT],
    ["--fg-muted", "--bg-page", TEXT],
    ["--fg-muted", "--bg-secondary", TEXT],
    ["--fg-muted", "--bg-3", TEXT],
    ["--fg-primary", "--bg-grouped", TEXT], // section headers and footers on grouped lists
    ["--fg-secondary", "--bg-grouped", TEXT],
    ["--fg-muted", "--bg-grouped", TEXT],
    ["--accent-alt-text", "--bg-grouped", TEXT],
    ["--danger", "--bg-grouped", TEXT],
    ["--focus-ring", "--bg-grouped", NON_TEXT],
    ["--accent-alt-text", "--bg-page", TEXT],
    ["--accent-alt-text", "--bg-secondary", TEXT],
    ["--danger", "--bg-page", TEXT],
    ["--danger", "--bg-secondary", TEXT],
    ["--danger-foreground", "--danger", TEXT],
    ["--focus-ring", "--bg-page", NON_TEXT],
    ["--focus-ring", "--bg-secondary", NON_TEXT],
    ["--accent-control", "--bg-page", NON_TEXT],
    ["--accent-control", "--bg-secondary", NON_TEXT], // checkbox/radio fill on a card
    ["--accent-foreground", "--accent-control", NON_TEXT], // checkmark, dash, dot
    ["--input-border", "--bg-page", NON_TEXT],
    ["--input-border", "--bg-secondary", NON_TEXT],
    ["--accent-foreground", "--accent-alt", TEXT], // .tp-badge--alt label, .tp-list-icon glyph
    ["--accent-control", "--bg-grouped", NON_TEXT], // .tp-appnav sidebar current-item bar
    ["--accent-foreground", "--accent-strong", TEXT],
  ],
};

// Selection accent and status, priority, and project colors (BrimfieldUI's TaskStat layer).
// Signal and project tints are text on every page-level surface; priority is
// a non-text meter ramp that must separate from its track and the surface.
const SURFACES = ["--bg-page", "--bg-secondary", "--bg-grouped"];
const SIGNALS = ["todo", "in-progress", "done", "blocked", "overdue", "due-today", "due-soon", "later"].map((s) => `--signal-${s}`);
const PRIORITIES = ["low", "medium", "high", "urgent"].map((p) => `--priority-${p}`);
const PROJECTS = ["azure", "teal", "violet", "rose", "amber", "moss"].map((p) => `--project-${p}`);
for (const theme of ["light", "dark"]) {
  const pairs = PAIRS[theme];
  for (const bg of [...SURFACES, "--accent-select-wash"]) pairs.push(["--accent-select", bg, TEXT]);
  pairs.push(["--fg-primary", "--accent-select-wash", TEXT]);
  pairs.push(["--fg-secondary", "--accent-select-wash", TEXT]);
  pairs.push(["--accent-select-foreground", "--accent-select", TEXT]);
  for (const s of SIGNALS) {
    for (const bg of SURFACES) pairs.push([s, bg, TEXT]);
    pairs.push(["--signal-foreground", s, TEXT]); // label on a filled status pill
  }
  for (const p of PRIORITIES) {
    for (const bg of ["--bg-page", "--bg-secondary"]) pairs.push([p, bg, NON_TEXT]);
    pairs.push([p, "--priority-track", NON_TEXT]);
  }
  for (const p of PROJECTS) {
    for (const bg of SURFACES) pairs.push([p, bg, TEXT]);
    pairs.push([p, `${p}-wash`, TEXT]);
    pairs.push(["--fg-primary", `${p}-wash`, TEXT]);
    pairs.push(["--fg-secondary", `${p}-wash`, TEXT]);
  }
}

let failures = 0;
for (const [theme, vars] of [["light", light], ["dark", dark]]) {
  for (const [fg, bg, min] of PAIRS[theme]) {
    const r = ratio(resolve(vars, fg), resolve(vars, bg));
    const pass = r >= min;
    if (!pass) {
      failures++;
      console.log(`::error file=colors_and_type.css::${theme}: ${fg} on ${bg} is ${r.toFixed(2)}:1, needs ${min}:1`);
    }
    console.log(`${pass ? "ok  " : "FAIL"} ${theme.padEnd(5)} ${fg} on ${bg}: ${r.toFixed(2)}:1 (min ${min})`);
  }
}

if (failures > 0) process.exitCode = 1;
else console.log("All token contrast pairs pass.");
