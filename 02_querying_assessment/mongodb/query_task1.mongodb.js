// Task 1: Budget Meal Deal
// The owner wants to introduce a budget-friendly meal deal promotion and needs to identify
// which menu items could be included. To qualify, an item must be priced under $10.00,
// so they can offer good value without cutting too deep into margins.
//
// Hint: Write a query to find all menu items in the menu_items collection that have a price less than 10.00.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task1_bonus.sql
use("chrome-burger-db");

db.menu_items.find( { "price": { "$lt": 10.00 } })
// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// อ่านโจทย์: โจทย์บอกว่าให้หาเมนู Budget-friendly เพื่อเอามาจัดโปรโมชัน โดยเมนูที่จะเอามาจัดต้องมีราคาต่ำกว่า $10.00 เพื่อให้ร้านยังคงรักษากำไรที่เหมาะสมได้

// วิเคราะห์โจทย์ : ซื่งจากโจทย์ทำให้เรารู้ว่าเราต้องการข้อมูลของ "เมนูอาหาร" ที่ราคาต่ำกว่า $10.00 (อันนี้น่าจะเป็นเงื่อนไข)
// เราก็เลยต้องไปดู database ใน MongoDB ของเราว่าข้อมูลของเมนูอาหารอยู่ใน Collection ไหน พอไปดูแล้วข้อมูลอยู่ที่ Collection "menu_items"
 
//วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก MongoDB:
// 1. กำหนดก่อนว่าเราจะใช้ข้อมูลจากMongoDB Database ของเรามีชื่อว่าอะไร ในที่นี้ชื่อว่าchrome-burger-db เลยพิมพ์กำหนดไปว่า use("chrome-burger-db"); 
// 2.เริ่มจากการ ใช้คำสั่ง db.menu_items.find() เพื่อค้นหา Doc ใน Collection "menu_items"  (โดย Find คือคำสั่งให้เข้าไปค้นหาข้อมูลใน collection ที่เรากำหนด ส่วนชื่อ collection คือ menu_items)
// 3.จากนั้นเราใส่ query ที่เราต้องการค้นหาลงไป สำหรับข้อนี้คือ price (ราคา) และ ต้องใส่ field ด้วย เพราะ เราต้องการราคาที่ต่ำกว่า $10.00 เลยเลือกใส่ $lt ซึ่งเป็น Numberlical Comparison(จากสไลด์ที่ 25 ของคุณนิติ)

//Note!! ตามความเข้าใจของข้อนี้:
// ถ้าให้มองแบบชีวิตจริง Collection "menu_items" เหมือน "แฟ้มเมนู" ที่เก็บเมนูอาหารทั้งหมดเอาไว้
// ฟิลด์ (Field) "price" เหมือน "หัวข้อราคา" ที่อยู่บนหน้ากระดาษแต่ละใบในแฟ้ม
// และ "$lt: 10.00" คือ "ข้อจำกัดหรือเงื่อนไข" ว่าเราจะเอาเฉพาะใบที่ราคาต่ำกว่า $10.00 เท่านั้น
// รวมกันแล้วก็คือการเปิดแฟ้มเอกสาร menu_items ขึ้นมา แล้วเปิดดูเฉพาะหน้ากระดาษที่มีหัวข้อราคาต่ำกว่า $10.00

//(ข้อนี้ทำโดยเปิดสไลด์คุณนิติกับโน้ตที่จดตอนเรียน)