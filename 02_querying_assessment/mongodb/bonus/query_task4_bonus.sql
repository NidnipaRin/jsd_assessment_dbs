-- Task 4 Bonus: Total Revenue Summary
-- At the end of the trading period, the owner wants a single figure that shows how much revenue
-- the truck has generated across all recorded orders. This number will be used in their
-- financial summary report, so the result should be returned as a single value named total_revenue.
--
-- The dataset is identical in PostgreSQL — the same business insight can be retrieved.
--
-- Hint: Write a query that uses an aggregate function on the Orders table
-- to sum the total_price across all orders, returning the result as total_revenue.

SELECT SUM(total_price) as total_revenue
FROM orders

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
-- อ่านโจทย์: เมื่อสิ้นสุดวันเจ้าของร้านอยากได้รายได้รวม (Total Revenue) ทั้งหมดเป็นตัวเลขกลมๆเพื่อเอาไปใส่ในรายงานสรุปทางการเงินของร้าน โดยให้ชื่อคอลัมผลลัพธ์ว่า total_revenue
--
--วิเคราะห์โจทย์: จากโจทย์ทำให้เรารู้เบื้องต้นว่าเราต้องหาข้อมูลของยอดขายรวมทั้หมด พอไปดูในข้อมูลตารางdatabase ของ SQL จะไม่มีข้อมูลนี้ แต่จะมียอดขายของแต่ละออเดอร์ ในตารางที่ชื่อว่า Orders
-- เมื่อเข้าไปดูในตารางจะเห็นว่ายอดขายของแต่ละออเดอร์จะใช้ชื่อคอลัมว่า total_price ซึ่งถ้าเราต้องการหาคำตอบของโจทย์นี้เราต้องทำการรวมผลทั้งหมดของยอดขายแต่ละออเดอร์
--
-- วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก PostgreSQL (SQL):
-- 1. เลือกใช้คำสั่ง SELECT คู่กับฟังก์ชัน SUM(total_price) เพื่อสั่งให้ระบบทำการบวกรวมตัวเลขทั้งหมดในคอลัมน์ total_price ของตาราง
-- 2. เพื่อให้หัวข้อรายงานแสดงผลลัพธ์เป็นชื่อฟิลด์ตามที่เจ้าของร้านอยากได้ เราจะใช้คำสั่ง "AS" และตามด้วยชื่อที่เราต้องการ total_revenue เพื่อเปลี่ยนชื่อหัวคอลัมน์ผลลัพธ์ให้สวยงาม
-- 3. ปิดท้ายด้วยระบุตารางข้อมูล SQL ที่เราดูไว้ตอนแรก ที่เราจะเข้าไปค้นหาด้วยคำสั่ง FROM ในตารางที่ชื่อว่า Orders

---- (ข้อนี้ทำโดยเปิดสไลด์คุณนิติ และอ้างอิงจากแบบฝึกหัดที่ 8 ในสไลด์หน้า 34)