// Task 1 Bonus: Sides Menu Board
// The owner wants to update the printed menu board that displays only the side dishes.
// They need a list of every item in the 'Side' category along with its current price,
// so the designer can produce an accurate board without having to check each item manually.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write a query on the menu_items collection to find the name and price
// of all documents where the category is 'Side'.
use("chrome-burger-db");

db.menu_items.find({category: "Side"})
// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// อ่านโจทย์: เจ้าของร้านต้องการทำป้ายเมนูอาหารพิมพ์ใหม่ โดยต้องการแสดงเฉพาะเมนูในหมวด Side dishes เท่านั้น เพื่อส่งข้อมูลที่ถูกต้องให้ดีไซเนอร์ไปออกแบบต่อได้เลยโดยไม่ต้องเสียเวลานั่งไล่เช็คเอง
//
// วิเคราะห์โจทย์: จากโจทย์ทำให้เรารู้เบื้องต้นว่าเราต้องหาข้อมูลของชื่อเมนูอาหารและราคา โดยที่จะต้องเลือกเฉพาะเมนูที่อยู่ในหมวดของ Side dishes 
// พอมาดูในฐานข้อมูล MongoDB ข้อมูลตารางนี้จะถูกเก็บอยู่ในรูปแบบ Collection ที่ชื่อว่า "menu_items" และข้อมูลเงื่อนไขจะถูกเก็บอยู่ในฟิลด์ที่ชื่อว่า "category"
//
// วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก MongoDB:
// 1. กำหนดก่อนว่าเราจะใช้ข้อมูลจากMongoDB Database ของเรามีชื่อว่าอะไร ในที่นี้ชื่อว่าchrome-burger-db เลยพิมพ์กำหนดไปว่า use("chrome-burger-db"); 
// 2.เริ่มจากการ ใช้คำสั่ง db.menu_items.find() เพื่อค้นหา Doc ใน Collection "menu_items"  (โดย Find คือคำสั่งให้เข้าไปค้นหาข้อมูลใน collection ที่เรากำหนด ส่วนชื่อ collection คือ menu_items)
// 3.จากนั้นเราใส่ query ที่เราต้องการค้นหาลงไป สำหรับข้อนี้คือ category และ ต้องใส่ field ด้วย เพราะเราต้องการหาเฉพาะเมนูอาหารที่อยู่ในหมวดหมู่ Side เท่านั้น

//(ข้อนี้ทำโดยเปิดสไลด์คุณนิติกับโน้ตที่จดตอนเรียน)