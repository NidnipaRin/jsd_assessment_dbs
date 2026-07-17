-- Task 2: Kitchen Staff Contact List
-- The manager has a last-minute change to the kitchen prep schedule and needs to notify
-- all cooks as soon as possible. They need the full names of every staff member
-- whose role is 'Cook' so they can be contacted directly.
--
-- Hint: Write a query to list the first_name and last_name of all staff members whose role is 'Cook'.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task2_bonus.mongodb.js

SELECT first_name, last_name
FROM Staff
WHERE role = 'Cook'
-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
--Your thinking:
-- อ่านโจทย์: ผู้จัดการต้องการเปลี่ยนตารางงานในครัวด่วน จึงอยากได้รายชื่อและนามสกุลของพนักงานที่มีตำแหน่งเป็น Cook ทั้งหมดเพื่อเอาไว้ติดต่อโดยตรง
--
-- วิเคราะห์โจทย์: จากโจทย์ทำให้เรารู้เบื้องต้นว่าเราต้องหาข้อมูลของชื่อและนามสกุลของพนักงาน โดยที่จะต้องเป็นพนักงานที่ทำงานตำแหน่ง Cook
-- พอไปดูในข้อมูลตารางdatabase ของ SQL พบว่าอยู่ใน ตารางที่ชื่อว่า Staff
-- เมื่อเข้าไปดูในตารางจะเห็นว่าชื่อจะใช้ชื่อคอลัมว่า first_name และ นาทสกุลจะใช้ชื่อคอลัมว่า last_name รวมไปถึงทั้งสองอย่างนี้จะต้องแสดงผลออกมาให้เห็นเฉพาะตำแหน่ง Cook ซึ่งส่วนนี้จะอยู่ในคอลัมน์ role

--
-- วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก PostgreSQL (SQL):
-- 1. เลือกใช้คำสั่ง SELECT เพื่อเลือกคอลัมน์ที่เราต้องการแสดงผล ในที่นี้เราดึงคอลัมน์ first_name, last_name ออกมาแสดงผล
-- 2. ระบุตารางข้อมูล SQL ที่เราดูไว้ตอนแรก ที่เราจะเข้าไปค้นหาด้วยคำสั่ง FROM ในตารางที่ชื่อว่า Staff
-- 3. ใช้คำสั่ง WHERE เพื่อใส่เงื่อนไข(condition)กรองข้อมูล โดยกำหนดให้คอลัม role ต้องเป็น Cook เท่านั้น (เพื่อบอกว่าอยากได้พนักงานตำแหน่ง Cook เท่านั้น)
--
-- (ข้อนี้ทำโดยเปิดสไลด์คุณนิติกับโน้ตที่จดตอนเรียน)