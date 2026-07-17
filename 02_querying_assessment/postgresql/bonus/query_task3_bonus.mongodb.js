// Task 3 Bonus: Staff Performance Review
// At the end of the month, the owner wants to reward the hardest-working cashiers.
// To decide fairly, they want to see how many orders each staff member has processed,
// with the busiest staff member appearing at the top of the list.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write an aggregation query on the orders collection to count the number of orders
// per staff member. Each order embeds the staff member's first and last name directly.
// The result should show each staff member's full name and their total order count,
// ordered by the count in descending order.
use("chrome-burger-db");

db.orders.aggregate([
  {
    $group: {
      _id: {
        first_name: "$staff.first_name",
        last_name: "$staff.last_name"
      },
      totalOrders: { $sum: 1 }
    }
  },
  {
    $sort: {
      totalOrders: -1
    }
  }
]);
// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// อ่านโจทย์: โจทย์บอกว่าต้องการประเมินผลพนักงานสิ้นเดือน เพื่อมอบรางวัลให้แคชเชียร์ที่ทำงานหนักที่สุด โดยอยากเห็นว่าพนักงานแต่ละคนจัดการออเดอร์ไปทั้งหมดคนละกี่ออเดอร์ 
// และต้องการให้คนที่มีออเดอร์เยอะที่สุดแสดงอยู่ด้านบนสุดของรายการ

// วิเคราะห์โจทย์ : ซึ่งจากโจทย์ทำให้เรารู้ว่าเราต้องการข้อมูล "จำนวนออเดอร์ทั้งหมดแยกตามพนักงานแต่ละคน" และต้อง "เรียงลำดับจากออเดอร์มากที่สุดไปน้อยที่สุด" 
// เราก็เลยต้องไปดู database ใน MongoDB ของเราว่าข้อมูลออเดอร์และพนักงานอยู่ใน Collection ไหน พอไปดูแล้ว ข้อมูลเหล่านี้ถูกเก็บอยู่ใน Collection "orders" 
// โดยมีชื่อและนามสกุลของพนักงานฝังอยู่ในออบเจกต์ "staff" (ฟิลด์ staff.first_name และ staff.last_name)
 
//วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก MongoDB:
// 1. กำหนดก่อนว่าเราจะใช้ข้อมูลจาก MongoDB Database ของเรามีชื่อว่าอะไร ในที่นี้ชื่อว่า chrome-burger-db เลยพิมพ์กำหนดไปว่า use("chrome-burger-db"); 
// 2. เริ่มจากการใช้คำสั่ง db.orders.aggregate() เพื่อวิเคราะห์ข้อมูลใน Collection "orders" (รอบนี้ใช้ find() ไม่ได้ เพราะต้องมีการจัดกลุ่มเพื่อรวมยอดออเดอร์และนับจำนวน จึงต้องเลือกใช้คำสั่ง aggregate แทน)
// 3. จากนั้นเราใส่ Stage แรกใน Aggregation Pipeline คือ $group เพื่อจัดกลุ่มข้อมูลตามชื่อและนามสกุลของพนักงาน (staff.first_name และ staff.last_name) 
// 4. สร้างฟิลด์ยอดรวมขึ้นมาโดยใช้ totalOrders: { $sum: 1 } ซึ่งทำหน้าที่เป็นตัวนับ (Counter) คอยบวกทีละ 1 ทุกครั้งที่เจอออเดอร์ของพนักงานคนนั้นๆ
// 5. จากนั้นใส่ Stage ที่สองคือ $sort เพื่อเรียงลำดับผลลัพธ์ โดยใส่ค่าของ totalOrders เป็น -1 ซึ่งหมายถึงการเรียงลำดับจากมากไปหาน้อยเพื่อให้คนที่ทำยอดเยอะที่สุดขึ้นมาอยู่บนสุดของรายการ

//(ข้อนี้ตอนแรกเข้าใจครึ่งเดียวเลยให้ ai ช่วย ก่อนใช้ ai เข้าใจโจทย์และรู้ว่าต้องใช้ aggregate แต่ไม่เข้าใจคำสั่งด้านในว่าใช้ยังไง ทดลองทำเองแล้วไม่แสดงผล แต่พอให้ ai ช่วย เข้าใจบ้างแต่ยังมีจุดที่งงๆตรงคำสั่ง group)