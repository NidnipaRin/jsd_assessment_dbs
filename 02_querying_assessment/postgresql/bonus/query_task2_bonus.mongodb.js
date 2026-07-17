// Task 2 Bonus: Kitchen Staff Contact List
// The manager has a last-minute change to the kitchen prep schedule and needs to notify
// all cooks as soon as possible. They need the full names of every staff member
// whose role is 'Cook' so they can be contacted directly.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write a query on the staff collection to find the first_name and last_name
// of all documents where the role is 'Cook'.
use("chrome-burger-db");

db.staff.find( {"role": "Cook"},
{ "first_name": 1, "last_name": 1, "_id": 0 })
// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
//Your thinking:
// อ่านโจทย์: ผู้จัดการต้องการเปลี่ยนตารางงานในครัวด่วน จึงอยากได้รายชื่อและนามสกุลของพนักงานที่มีตำแหน่งเป็น Cook ทั้งหมดเพื่อเอาไว้ติดต่อโดยตรง

// วิเคราะห์โจทย์ : จากโจทย์ทำให้เรารู้ว่าเราต้องการข้อมูลชื่อและนามสกุลของพนักงานที่ทำงานในตำแหน่ง Cook
// เราเลยต้องมาดูที่ database ใน MongoDB ของเราว่าข้อมูลตำแหน่งงานของพนักกงาน เราเก็บข้อมูลไว้ใน Collection ไหน พอไปดูแล้วข้อมูลอยู่ที่ Collection "staff"
// โดยชื่อเก็บอยู่ในฟิลด์ "first_name", นามสกุลอยู่ในฟิลด์ "last_name" และตำแหน่งอยู่ในฟิลด์ "role"

// วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก MongoDB:
// 1. ระบุชื่อ Database ที่ต้องการใช้งานก่อนด้วยคำสั่ง use("chrome-burger-db");
// 2. เลือกใช้คำสั่ง db.staff.find() เพื่อใช้ในการค้นหาและดึงข้อมูลออกมาจาก Collection พนักงาน
// 3. ในวงเล็บปีกกาชุดแรก ใส่ Query เพื่อกรองข้อมูลพนักงานโดยกำหนดให้ฟิลด์ {"role": "Cook"} เพื่อเลือกเฉพาะตำแหน่ง Cook
// 4. ในวงเล็บปีกกาชุดที่สอง ใส่เงื่อนไขเลือกแสดงผลProjection ตามที่โจทย์ต้องการ โดยกำหนดให้ "first_name": 1, "last_name": 1 เพื่อดึงแค่ชื่อกับนามสกุลออกมา และใส่ "_id": 0 เพื่อซ่อนรหัส ID ไม่ให้แสดงผลออกมา

//(ข้อนี้ทำโดยเปิดสไลด์คุณนิติกับโน้ตที่จดตอนเรียน)
