// Task 3: Stock Replenishment Check
// Before placing the weekly supply order, the manager wants to avoid over-ordering ingredients
// that are already well-stocked. They need a list of every ingredient with a stock level
// of 100 or more so those can be deprioritised in this week's order.
//
// Hint: Write a query to find all ingredients in the ingredients collection that have a stock_level of 100.00 or more.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task3_bonus.sql

use("chrome-burger-db");

db.ingredients.find( { "stock_level": { "$gte": 100.00 } })
// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.

//Your thinking:
// อ่านโจทย์: โจทย์บอกว่าผู้จัดการต้องการหลีกเลี่ยงการสั่งซื้อวัตถุดิบที่มากเกินไป โดยให้วัตถุดิบทุกชนิดที่มีในสต๊อกตั้งแต่ 100 ขึ้นไป เพื่อจะได้ปรับลดความสำคัญหรือพักการสั่งซื้อวัตถุดิบเหล่านี้ออกไปก่อน

// วิเคราะห์โจทย์ : ซื่งจากโจทย์ทำให้เรารู้ว่าเราต้องการข้อมูลของ "วัตถุดิบในสต๊อก" ที่มีจำนวนมากกว่า 100 ชิ้นขึ้นไป (อันนี้น่าจะเป็นเงื่อนไข)
// เราก็เลยต้องไปดู database ใน MongoDB ของเราว่าข้อมูลของวัตถุดิบในสต๊อกอยู่ใน Collection ไหน พอไปดูแล้วข้อมูลอยู่ที่ Collection "ingredients"
 
//วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก MongoDB:
// 1. กำหนดก่อนว่าเราจะใช้ข้อมูลจากMongoDB Database ของเรามีชื่อว่าอะไร ในที่นี้ชื่อว่าchrome-burger-db เลยพิมพ์กำหนดไปว่า use("chrome-burger-db"); 
// 2.เริ่มจากการใช้คำสั่ง db.ingredients.find() เพื่อค้นหาข้อมูลใน Collection "ingredients"  (โดย Find คือคำสั่งให้เข้าไปค้นหาข้อมูลใน collection ที่เรากำหนด ส่วนชื่อ collection คือ ingredients)
// 3.จากนั้นเราใส่ query ที่เราต้องการค้นหาลงไป สำหรับข้อนี้คือ stock_level และ ต้องใส่ field ด้วย เพราะ เราต้องการสินค้าที่มากกว่า 100 ชิ้น เลยเลือกใส่ $gte ซึ่งเป็น Numberlical Comparison(จากสไลด์ที่ 25 ของคุณนิติ)

//Note!! ตามความเข้าใจของข้อนี้:
// ในชีวิตจริง Collection "ingredients" ก็คือ "แฟ้มเช็คสต๊อก" 
// ฟิลด์ "stock_level" เหมือนกับช่อง "จำนวนคงเหลือ" บนหน้ากระดาษวัตถุดิบแต่ละแผ่น
// และ "$gte: 100.00" คือข้อจำกัดที่เราบอกตัวเองว่า "ให้หยิบเฉพาะแผ่นที่บอกว่าวัตถุดิบคงเหลือมากกว่าหรือเท่ากับ 100 ออกมาดูนะ"
// รวมกันแล้วคือการเดินไปเปิดแฟ้มเช็คสต๊อก แล้วคัดเอาเฉพาะตัวที่มีของเหลือเยอะๆ ตั้งแต่ 100 ชิ้นขึ้นไป เพื่อแจ้งผู้จัดการว่า "ตัวพวกนี้ไม่ต้องสั่งเพิ่มแล้วนะ"
//
// (ข้อนี้ทำโดยเปิดสไลด์คุณนิติกับโน้ตที่จดตอนเรียน)
