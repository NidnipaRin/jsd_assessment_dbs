// Task 4: Total Revenue Summary
// At the end of the trading period, the owner wants a single figure that shows how much revenue
// the truck has generated across all recorded orders. This number will be used in their
// financial summary report, so the result should be returned as a single value named total_revenue.
//
// Hint: Write an aggregation query on the orders collection to calculate the total revenue from all orders combined.
// The result should be a single document with a field named total_revenue.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task4_bonus.sql

use("chrome-burger-db");

db.orders.aggregate([
  {
    $group: {
      _id: null,
      total_revenue: { $sum: "$total_price" }
    }
  }
])

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// อ่านโจทย์: เมื่อสิ้นสุดวันเจ้าของร้านอยากได้รายได้รวม (Total Revenue) ทั้งหมดเป็นตัวเลขกลมๆเพื่อเอาไปใส่ในรายงานสรุปทางการเงินของร้าน โดยให้ชื่อฟิลด์ผลลัพธ์ว่า total_revenue

// วิเคราะห์โจทย์: จากโจทย์เราต้องหาผลรวมของยอดขายทั้งหมด ซึ่งตัวเลขนี้เก็บอยู่ในฟิลด์ "total_price" ของ collection ที่ชื่อว่า "orders" 
// แต่รอบนี้เราจะใช้ find() แบบเดิมไม่ได้แล้ว เพราะ find() จะโยนใบเสร็จทุกใบกลับมาให้เรานั่งนับเอง 
// เราเลยต้องใช้คำสั่ง "aggregate" (การประมวลผลกลุ่ม) เพื่อเอาเครื่องคิดเลขมาคำนวณรวบรวมยอดขายทั้งหมดให้ออกมาเป็นตัวเลขเดียวตามที่เต้องการ

// วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก MongoDB:
// 1. กำหนดก่อนว่าเราใช้ Database ชื่อ use("chrome-burger-db");
// 2. ใช้คำสั่ง db.orders.aggregate([]) ซึ่งข้างในวงเล็บเหลี่ยมเราจะใส่ Stage การทำงานเข้าไป (อ้างอิงจากสไลด์ที่คุณนิติสอนเรื่อง Aggregation)
// 3. เลือกใช้ Stage ที่ชื่อว่า "$group" เพื่อทำการรวมกลุ่มข้อมูล 
// 4. ด้านใน $group เรากำหนด "_id": null เพื่อบอกระบบว่า "เราไม่ต้องแบ่งกลุ่มย่อยนะ ให้โกยออเดอร์ทั้งหมดมารวมกันเป็นก้อนเดียวเลย"
// 5. จากนั้นสร้างฟิลด์ใหม่ขึ้นมาชื่อ "total_revenue" โดยกำหนดเงื่อนไขการคำนวณคือ { "$sum": "$total_price" } ซึ่งแปลว่า ให้เอาเครื่องคิดเลขไปไล่บวกรวมค่า (Sum) จากฟิลด์ total_price ในใบเสร็จทุกใบรวมกัน

 // (ข้อนี้ตอนแรกเข้าใจครึ่งเดียวเลยให้ ai ช่วย ก่อนใช้ ai เข้าใจโจทย์และรู้ว่าต้องใช้ aggregate แต่ไม่เข้าใจคำสั่งด้านในว่าใช้ยังไง ทดลองทำเองแล้วแต่ไม่รอด ไม่แสดงผล แต่พอให้ ai ช่วย คิดว่าเข้าใจแล้ว)