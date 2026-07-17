-- Task 1: Sides Menu Board
-- The owner wants to update the printed menu board that displays only the side dishes.
-- They need a list of every item in the 'Side' category along with its current price,
-- so the designer can produce an accurate board without having to check each item manually.
--
-- Hint: Write a query to find the name and price of all menu items that are in the 'Side' category.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task1_bonus.mongodb.js

SELECT name, price
FROM MenuItems
WHERE category = 'Side'
-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
-- อ่านโจทย์: เจ้าของร้านต้องการทำป้ายเมนูอาหารพิมพ์ใหม่ โดยต้องการแสดงเฉพาะเมนูในหมวด Side dishes เท่านั้น เพื่อส่งข้อมูลที่ถูกต้องให้ดีไซเนอร์ไปออกแบบต่อได้เลยโดยไม่ต้องเสียเวลานั่งไล่เช็คเอง
--
-- วิเคราะห์โจทย์: จากโจทย์ทำให้เรารู้เบื้องต้นว่าเราต้องหาข้อมูลของชื่อเมนูอาหารและราคา โดยที่จะต้องเป็นเมนูที่อยู่ในหมวดของ Side dishes
-- พอไปดูในข้อมูลตารางdatabase ของ SQL พบว่าอยู่ใน ตารางที่ชื่อว่า MenuItems 
-- เมื่อเข้าไปดูในตารางจะเห็นว่าราคาจะใช้ชื่อคอลัมว่า price และ ชื่อเมนูจะใช้ชื่อคอลัมว่า name  รวมไปถึงทั้งสองอย่างนี้จะต้องแสดงผลออกมาเป็น Side ซึ่งส่วนนี้จะอยู่ในคอลัมน์ category

--
-- วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก PostgreSQL (SQL):
-- 1. เลือกใช้คำสั่ง SELECT เพื่อเลือกคอลัมน์ที่เราต้องการแสดงผล ในที่นี้เราดึงคอลัมน์ name (ชื่อเมนู),price ออกมาแสดงผล
-- 2. ระบุตารางข้อมูล SQL ที่เราดูไว้ตอนแรก ที่เราจะเข้าไปค้นหาด้วยคำสั่ง FROM ในตารางที่ชื่อว่า MenuItems 
-- 3. ใช้คำสั่ง WHERE เพื่อใส่เงื่อนไข(condition)กรองข้อมูล โดยกำหนดให้คอลัม category ต้องเป็น Side เท่านั้น (เพื่อบอกว่าเมนูอยู่ในหมวด Side dish)
--
-- (ข้อนี้ทำโดยเปิดสไลด์คุณนิติกับโน้ตที่จดตอนเรียน)
--