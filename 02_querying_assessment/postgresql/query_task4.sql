-- Task 4: Supplier Dependency Check
-- The manager has just heard that 'Freshest Farm Produce' may be delayed on their next delivery.
-- Before deciding whether to source from an alternative supplier, they need to know exactly
-- which ingredients depend on that supplier, so they can assess the impact on the menu.
--
-- Hint: Write a query to find the names of all ingredients supplied by 'Freshest Farm Produce'.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task4_bonus.mongodb.js
SELECT Ingredients.name
FROM Ingredients
INNER JOIN Suppliers ON Ingredients.supplier_id = Suppliers.supplier_id
WHERE Suppliers.name = 'Freshest Farm Produce'


-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
--Your thinking:
-- อ่านโจทย์: โจทย์บอกว่าผู้จัดการอยากรู้ว่ามีวัตถุดิบตัวไหนบ้างที่ต้องสั่งจากซัพพลายเออร์ที่ชื่อ 'Freshest Farm Produce' เพื่อเตรียมรับมือหากซัพพลายเออร์เจ้านี้ส่งของล่าช้า และประเมินผลกระทบต่อเมนูในร้านได้ทัน

-- วิเคราะห์โจทย์ : ซึ่งจากโจทย์ทำให้เรารู้ว่าเราต้องการข้อมูล "ชื่อวัตถุดิบ" ที่มาจากซัพพลายเออร์ชื่อ 'Freshest Farm Produce'
-- เราก็เลยต้องไปดูโครงสร้างตารางใน PostgreSQL ของเรา ปรากฏว่าข้อมูลแยกกันอยู่สองตาราง โดยรายชื่อวัตถุดิบอยู่ในตาราง "Ingredients" 
-- ส่วนชื่อซัพพลายเออร์ตัวอักษรจริงอยู่ในตาราง "Suppliers" โดยทั้งสองตารางเชื่อมกันด้วยคีย์ "supplier_id" งานนี้เลยต้องมีการใช้ Join ตารางเกิดขึ้นเพื่อให้ได้ข้อมูลที่ถูกต้อง
 
-- วิเคราะห์และเขียนคำสั่งเพื่อหาข้อมูลจาก SQL:
-- 1. เริ่มจากการใช้คำสั่ง SELECT เพื่อเลือกดึงข้อมูลฟิลด์ที่เราต้องการแสดงผล ในที่นี้โจทย์ต้องการแค่ชื่อของวัตถุดิบทั้งหมด เลยเลือกดึงฟิลด์ name จากตาราง Ingredients (SELECT Ingredients.name)
-- 2. จากนั้นใช้คำสั่ง FROM เพื่อระบุตารางหลักที่เราต้องการตั้งต้นดึงข้อมูล ซึ่งก็คือตารางวัตถุดิบ (FROM Ingredients i) โดยเราตั้งชื่อย่อตารางว่า i เพื่อให้เขียนโค้ดง่ายขึ้น
-- 3. ใช้คำสั่ง JOIN เพื่อเชื่อมกับตารางคู่ค้าคือ Suppliers (ตั้งชื่อย่อว่า s) โดยกำหนดเงื่อนไขการเชื่อมต่อผ่านฟิลด์เชื่อมโยงคือ ON i.supplier_id = s.supplier_id
-- 4. สุดท้ายเราใส่เงื่อนไขคัดกรองโดยใช้คำสั่ง WHERE เพื่อระบุชื่อซัพพลายเออร์เป้าหมายตามที่โจทย์ต้องการ นั่นคือ WHERE s.name = 'Freshest Farm Produce' เพื่อกรองเอาเฉพาะวัตถุดิบที่ขึ้นตรงกับคู่ค้ารายนี้เท่านั้น

-- Note!! เผื่อกลับมาดูเอง
-- ตอนแรกพยายามเขียนด้วยคำสั่ง SELECT name เหมือนที่เคยทำในข้อก่อนหน้า แต่รันไม่ผ่านและขึ้น Error (Ambiguous Column) 
-- เลยไปถาม ai เหตุผลที่ใช้ไม่ได้:
-- 1.ในข้อก่อนหน้านี้ ฟิลด์ที่เรา SELECT (เช่น order_date, total_price) มันมีอยู่แค่ตารางเดียวแบบเดี่ยวๆ ไม่ซ้ำกับใคร ระบบเลยรู้ว่าต้องดึงจากไหน
-- 2.แต่ข้อนี้ ทั้งตาราง Ingredients และ Suppliers มีฟิลด์ชื่อ "name" เหมือนกันเป๊ะๆ ทั้งคู่ (ฝั่งนึงชื่อวัตถุดิบ อีกฝั่งชื่อซัพพลายเออร์)
-- 3.พอเราสั่ง SELECT name เฉยๆ ระบบ PostgreSQL เลยเกิดอาการงงและเดาใจเราไม่ได้ว่าจะเอา name ของตารางไหนกันแน่
-- วิธีแก้ไข: เลยต้องระบุให้ชัดเจนลงไปตรงบรรทัดแรกเลยว่าเป็น "Ingredients.name" เพื่อบอกระบบว่า "ฉันจะเอาชื่อของวัตถุดิบนะ ไม่ใช่ชื่อซัพพลายเออร์" โค้ดถึงจะรันผ่าน

-- (ข้อนี้ตอนแรกคิดว่าทำได้ และค่อนข้างมั่นใจ เพราะคล้ายๆกับที่เคยทำในส่วนของ MongoDB Bonus แต่รันเท่าไหร่ก็ Error สุด้ายเลยต้องให้ ai ช่วย)