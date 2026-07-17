-- Task 1 Bonus: Budget Meal Deal
-- The owner wants to introduce a budget-friendly meal deal promotion and needs to identify
-- which menu items could be included. To qualify, an item must be priced under $10.00,
-- so they can offer good value without cutting too deep into margins.
--
-- The dataset is identical in PostgreSQL — the same business insight can be retrieved.
--
-- Hint: Write a query to find the name and price of all rows in the MenuItems table
-- where the price is less than 10.

SELECT name, price 
FROM MenuItems 
WHERE price < 10.00;
-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
-- อ่านโจทย์: โจทย์บอกว่าให้หาเมนู Budget-friendly เพื่อเอามาจัดโปรโมชัน โดยเมนูที่จะเอามาจัดต้องมีราคาต่ำกว่า $10.00 เพื่อให้ร้านยังคงรักษากำไรที่เหมาะสมได้
--
-- วิเคราะห์โจทย์: จากโจทย์ทำให้เรารู้เบื้องต้นว่าเราต้องหาข้อมูลของราคา พอไปดูในข้อมูลตารางdatabase ของ SQL พบว่าอยู่ใน ตารางที่ชื่อว่า MenuItems และเราต้องหาข้อมูลของราคาสินค้าที่ต่ำกว่า 10.00
-- เมื่อเข้าไปดูในตารางจะเห็นว่าราคาจะใช้ชื่อคอลัมว่า price และ ชื่อเมนูจะใช้ชื่อคอลัมว่า name 

--
-- วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก PostgreSQL (SQL):
-- 1. เลือกใช้คำสั่ง SELECT เพื่อเลือกคอลัมน์ที่เราต้องการแสดงผล ในที่นี้เราดึงคอลัมน์ name (ชื่อเมนู) และ price ออกมาแสดงผล
-- 2. ระบุตารางข้อมูล SQL ที่เราดูไว้ตอนแรก ที่เราจะเข้าไปค้นหาด้วยคำสั่ง FROM ในตารางที่ชื่อว่า MenuItems 
-- 3. ใช้คำสั่ง WHERE เพื่อใส่เงื่อนไข(condition)กรองข้อมูล โดยกำหนดให้คอลัม price มีค่าน้อยกว่า 10.00 ด้วยเครื่องหมายเปรียบเทียบน้อยกว่า <
--
-- (ข้อนี้ทำโดยเปิดสไลด์คุณนิติกับโน้ตที่จดตอนเรียน)