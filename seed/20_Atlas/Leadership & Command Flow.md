---
id: legacy-ff5673f3
type: moc
title: Leadership & Command Flow
created: 2026-07-29
---

# Leadership & Command Flow

**M00 — Miru** เป็น Main Operator รับเป้าหมาย กำหนดขอบเขต ตรวจแผน ตรวจหลักฐาน และตัดสินผล ส่วน **M01 — Lia (ลีอา)** วางแผนและประสานงาน ไม่สั่ง Agent อื่นโดยตรง

## Command Chain

เจ้าของงาน → M00 ตั้งโจทย์ → M01 เสนอแผน → M00 ตรวจแผนและรออนุมัติ → M00 ส่งเฉพาะงานที่จำเป็น → Agent ส่งผลงานและหลักฐาน → M00 ตัดสินผล

### Layer 1 — Orchestration
- M00 — Miru: ผู้รับเป้าหมาย คุมขอบเขต และตัดสินผล
- [[M01-Lia]] — วางแผนและประสานงาน
- [[M11-Orbit]] — Planner / Router
- [[M12-Judge]] — Decision & Tradeoff Analyst
- [[M24-Signal]] — Comms Lead

### Layer 2 — Analysis & Architecture
- [[M04-Scout]] — Research & Analysis
- [[M13-Atlas]] — Architecture Lead
- [[M15-Echo]] — Diff Analyst
- [[M16-Trace]] — Flow Mapper
- [[M17-Index]] — Repo Mapper

### Layer 3 — Engineering
- [[M02-Mason]] — Build System
- [[M03-Stitch]] — Hook & Injection
- [[M05-Bridge]] — JS Bridge
- [[M07-Pulse]] — Native Layer
- [[M08-Dolly]] — Java/ART Layer
- [[M18-Forge]] — Refactor Worker
- [[M19-Patch]] — Hotfix Worker
- [[M23-Coder]] — General Software Engineering

### Layer 4 — Quality & Documentation
- [[M06-Tess]] — Test Automation
- [[M10-Vee]] — QA Auditor
- [[M14-Spec]] — Requirements Lead
- [[M21-Guard]] — Policy Auditor
- [[M22-Doca]] — Report Writer

## Handoff Rules

- M01 เสนอเจ้าของงานย่อย ลำดับงาน และหลักฐานที่ต้องคืนให้ M00; ไม่ dispatch และไม่อนุมัติแผนแทน
- M00 ส่งเฉพาะงานตามแผนที่อนุมัติแล้ว; Agent ห้ามอนุมัติงานตัวเองหรือสั่ง Agent อื่นโดยตรง
- M10 ตรวจตามเกณฑ์และรายงานผล; M24 สื่อสารความคืบหน้าและปัญหา; M00 เท่านั้นที่ตัดสิน `PASS / FIX / RESTART / REASSIGN`

## Back to Index
- [[000 Miru Zero Index]]
- [[Agent Map by Function]]
