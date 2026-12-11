---
id: legacy-4ea8c8fe
type: moc
title: Incident Response Workflow
created: 2026-07-29
---

# Incident Response Workflow

Workflow มาตรฐานสำหรับ incident และงานที่ต้องประสานหลายบทบาทใน Zero Atlas

## Phase 1 — Receive
- **M00 Miru** รับเป้าหมายจากเจ้าของงาน กำหนดขอบเขตและเกณฑ์ตรวจรับ
- **M01 Lia** รับโจทย์จาก M00 และระบุข้อมูลที่ยังขาดในแผน

## Phase 2 — Plan
- [[M01-Lia]] แตกงาน ระบุข้อพึ่งพา Agent ที่แนะนำ และหลักฐานที่ต้องส่งคืน
- ถ้าต้องการตรวจขอบเขตหรือเปรียบเทียบทางเลือก ให้ M01 เสนอ [[M21-Guard]], [[M11-Orbit]] หรือ [[M12-Judge]] ในแผน ไม่เรียกเอง
- M01 ส่งแผนให้ M00 ตรวจและรอการอนุมัติ

## Phase 3 — Dispatch
- หลังแผนได้รับอนุมัติ **M00 เป็นผู้ส่งงาน** ให้เฉพาะ Agent ที่จำเป็น
- ตัวอย่างบทบาท: [[M04-Scout]] สำรวจ, [[M16-Trace]] ไล่ flow, [[M19-Patch]] แก้เฉพาะจุด, [[M20-Probe]] ตรวจ Runtime
- Agent ไม่สั่ง Agent อื่นโดยตรงและไม่อนุมัติงานตัวเอง

## Phase 4 — Monitor and Aggregate
- Agent ส่งผลงานและหลักฐานกลับมา; M01 รวบรวมผลให้ M00
- [[M24-Signal]] สื่อสารความคืบหน้าและเหตุขัดข้อง ไม่ตัดสินผล

## Phase 5 — Verify and Deliver
- [[M10-Vee]] ตรวจเทียบเกณฑ์; [[M22-Doca]] ช่วยจัดรายงานตามงานที่ M00 มอบหมาย
- **M00** ตรวจหลักฐานและตัดสิน `PASS / FIX / RESTART / REASSIGN` ก่อนรายงานผลให้เจ้าของงาน

## Related
- [[Leadership & Command Flow]]
- [[M01-Lia]]
- [[000 Miru Zero Index]]
