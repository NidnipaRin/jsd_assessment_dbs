// Task 2: Shift Activity Report
// Jane Doe has an upcoming performance review and the manager wants to look at her order history
// ahead of the meeting. They only need to see when each order was placed and what it was worth —
// no other details are required for this particular review.
//
// Hint: Write a query to find all orders handled by the staff member "Jane Doe".
// Your query should only return the order_date and total_price fields for these orders.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task2_bonus.sql

use("chrome-burger-db");

db.orders.find({ "staff.first_name": "Jane", "staff.last_name": "Doe" },
{ "order_date": 1, "total_price": 1, "_id": 0 })

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
//Your thinking:
// อ่านโจทย์: ผู้จัดการต้องการประเมินผลการทำงานของพนักงาน"Jane Doe" จึงอยากดูประวัติการรับออเดอร์ โดยต้องการเห็นแค่ข้อมูลวันที่สั่งออเดอร์ และยอดรวมของออเดอร์นั้น

// วิเคราะห์โจทย์ : จากโจทย์ทำให้เรารู้ว่าเราต้องการข้อมูลของ Jane Doe ในส่วนที่เป็น order_date และ total_price fields อย่างอื่นไม่เอา
// เราเลยต้องมาดูที่ database ใน MongoDB ของเราว่าข้อมูล order_date และ total_price fields ใน Collection ไหน พอไปดูแล้วข้อมูลอยู่ที่ Collection "orders" 
// ซึ่งข้อมูลของพนักงานถูกเก็บเป็น Object ซ้อนอยู่ในฟิลด์ใหญ่ที่ชื่อว่า "staff" มีการแยกย่อยออกมาเป็น first_name และ last_name


// วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก MongoDB:
// 1. ใช้คำสั่ง db.orders.find() เพื่อเข้าไปค้นหาข้อมูลใน Collection "orders"
// 2. จากนนั้นเราใส่ query แรก ที่เราต้องการค้นหาลงไป สำหรับข้อนี้คือ staff ตามด้วย . Dot Notation ระบุเงื่อนไขให้ "staff.first_name" เท่ากับ "Jane" และ "staff.last_name" เท่ากับ "Doe" เพื่อเจาะจงตัวบุคคลได้ถูก
// 3. ในส่วนของ Projection (ปีกกาที่สอง) กำหนด "order_date": 1 และ "total_price": 1 เพื่อแสดงฟิลด์ที่ผู้จัดการต้องการ และใส่ "_id": 0 เพื่อซ่อนข้อมูลอื่นๆ

// Note!! ตามความเข้าใจของข้อนี้:
// ในชีวิตจริง แฟ้ม "orders" มีใบเสร็จเก็บไว้เยอะมาก แต่ละใบมีซองจดหมายเล็กๆ แปะอยู่หัวกระดาษเขียนว่า "staff" 
// สิ่งที่เราทำคือเปิดซอง "staff" ออกมาดูว่าในช่องชื่อแรก (first_name) คือ "Jane" และนามสกุล (last_name) คือ "Doe" ไหม ถ้าใช่เราก็หยิบใบเสร็จใบนั้นมา
// แล้วเราก็ทำการคัดลอก (Project) เฉพาะวันที่สั่ง (order_date) กับยอดรวม (total_price) ส่งให้ผู้จัดการ

//(ข้อนี้ทำโดยเปิดสไลด์คุณนิติกับโน้ตที่จดตอนเรียน)