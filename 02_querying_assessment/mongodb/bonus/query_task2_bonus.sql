-- Task 2 Bonus: Shift Activity Report
-- Jane Doe has an upcoming performance review and the manager wants to look at her order history
-- ahead of the meeting. They only need to see when each order was placed and what it was worth —
-- no other details are required for this particular review.
--
-- The dataset is identical in PostgreSQL — the same business insight can be retrieved.
--
-- Hint: Write a query to find the order_date and total_price from the Orders table
-- for all orders handled by Jane Doe. You will need to join with the Staff table
-- to filter by the staff member's name.
SELECT order_date, total_price
FROM Orders
INNER JOIN Staff ON Staff.staff_id = Orders.staff_id
WHERE Staff.first_name = 'Jane' AND Staff.last_name = 'Doe';
-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--

-- Your thinking:
-- อ่านโจทย์: ต้องการประวัติการรับออเดอร์ของ "Jane Doe" เพื่อไปทำรายงานประเมินผลงาน 

-- วิเคราะห์โจทย์: เราต้องการแสดงผลเฉพาะ "order_date" และ "total_price" โดยมีเงื่อนไขว่าต้องเป็นออเดอร์ของพนักงานชื่อ Jane Doe 
-- พอไปส่องดู Database ฝั่ง PostgreSQL เราจะพบว่าข้อมูลมันถูกแยกเป็น 2 ตาราง (Table) คือ ตาราง "Orders" ที่เก็บแค่วันที่กับยอดขาย (แต่ไม่มีชื่อพนักงาน มีแค่ staff_id) 
-- และตาราง "Staff" ที่เก็บข้อมูลชื่อจริง นามสกุล และไอดีพนักงานทุกคน
 
-- วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก PostgreSQL:
-- 1. เนื่องจากข้อมูลที่เราอยากได้และเงื่อนไขมันอยู่แยกกันคนละตาราง เราเลยต้องใช้คำสั่ง JOIN เพื่อเชื่อมโยงทั้งสองตารางเข้าด้วยกัน โดยจับคู่ผ่านคีย์ที่มีร่วมกันคือ staff_id
-- 2. เริ่มต้นเราใช้คำสั่ง SELECT order_date, total_price เพื่อระบุคอลัมน์ที่เราต้องการดึงออกมาแสดงผล
-- 3. ระบุตารางหลักด้วย FROM Orders แล้วเชื่อมตารางพนักงานเข้ามาด้วย INNER JOIN Staff ON Staff.staff_id = Orders.staff_id
-- 4. สุดท้ายใส่เงื่อนไข WHERE Staff.first_name = 'Jane' AND Staff.last_name = 'Doe' เพื่อคัดกรองเฉพาะออเดอร์ที่เป็นของ Jane Doe เท่านั้น
--
--(ข้อนี้วิกฤตใช้ ai ช่วยอธิบาย ตอนแรกคิดไม่ออกเลย พยายามทำแล้ว ดูสไลด์และโน้ตแล้ว แต่เขียนยังไงก็ไม่แสดงผล)
