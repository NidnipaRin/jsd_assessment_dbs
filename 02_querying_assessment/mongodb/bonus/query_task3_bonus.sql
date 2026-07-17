-- Task 3 Bonus: Stock Replenishment Check
-- Before placing the weekly supply order, the manager wants to avoid over-ordering ingredients
-- that are already well-stocked. They need a list of every ingredient with a stock level
-- of 100 or more so those can be deprioritised in this week's order.
--
-- The dataset is identical in PostgreSQL — the same business insight can be retrieved.
--
-- Hint: Write a query to find the name of all rows in the Ingredients table
-- where the stock_level is greater than or equal to 100.

SELECT name, stock_level
FROM Ingredients
WHERE stock_level >= 100.00;
-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
-- อ่านโจทย์: โจทย์บอกว่าผู้จัดการต้องการหลีกเลี่ยงการสั่งซื้อวัตถุดิบที่มากเกินไป โดยให้วัตถุดิบทุกชนิดที่มีในสต๊อกตั้งแต่ 100 ขึ้นไป เพื่อจะได้ปรับลดความสำคัญหรือพักการสั่งซื้อวัตถุดิบเหล่านี้ออกไปก่อน
-- 
-- วิเคราะห์โจทย์: จากโจทย์ทำให้เรารู้เบื้องต้นว่าเราต้องหาข้อมูลของสต๊อก พอไปดูในข้อมูลตารางdatabase ของ SQL พบว่าอยู่ใน ตารางที่ชื่อว่า Ingredients และเราต้องหาข้อมูลของสต๊อกที่มีเหลืออยู่ตั้งแต่ 100 ชิ้นขึ้นไป
-- เมื่อเข้าไปดูในตารางจะเห็นว่าจำนวนสต๊อกจะใช้ชื่อคอลัมว่า stock_level และชื่อของวัตถุดิบจะใช้ชื่อว่า name
-- 
-- วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก PostgreSQL (SQL):
-- 1. เลือกใช้คำสั่ง SELECT เพื่อเลือกคอลัมน์ที่เราต้องการแสดงผล ในที่นี้เราดึงคอลัมน์ name (ชื่อวัตถุดิบ) และ stock_level ออกมาแสดงผล
-- 2. ระบุตารางข้อมูล SQL ที่เราดูไว้ตอนแรก ที่เราจะเข้าไปค้นหาด้วยคำสั่ง FROM ในตารางที่ชื่อว่า Ingredients 
-- 3. ใช้คำสั่ง WHERE เพื่อใส่เงื่อนไขกรองข้อมูล โดยกำหนดให้คอลัม stock_level มีค่ามากกว่าหรือเท่ากับ 100.00 ด้วยเครื่องหมายเปรียบเทียบตรงตัวคือ >= 100.00
--
-- (ข้อนี้ทำโดยเปิดสไลด์คุณนิติกับโน้ตที่จดตอนเรียน)