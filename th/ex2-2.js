/* 
1. Callback & Higher-Order Function มีข้อดีอย่างไร
Answer: ทำให้กระบวนการที่หลาย Function มีเหมือนกัน จับมาสร้างมาอีก Function ที่ใส่กระบวนการนั้น แล้วค่อยเรียก Function ที่ต้องการ 
ทำให้เมื่อแก้ไขกระบวนการนั้น จะแก้ไขแค่จุดเดียว ไม่ต้องแก้ไขราย Function


2. จากการลองใช้ Callback Function ในระบบเกมและระบบแจ้งเตือน คุณคิดว่าโค้ดอ่านง่ายขึ้นหรือไม่ เพราะอะไร 
Answer: ส่วนตัวคิดว่ายังไม่ทำให้อ่านง่ายขึ้น เพราะด้วยที่ Callback และ Higher-Order Function ทั้ง 2 ไฟล์ในปัจจุบันยังมีความซับซ้อนที่น้อย 
จึงอาจยังไม่จำเป็นต้องใช้ Callback & Higher-Order Function แต่ถ้าใน Callback มีความซับซ้อนมากขึ้น มีจำนวนมากขึ้น หรือ 
Higher-Order Function มีกระบวนการที่เหมือนมากขึ้น แล้วผล return ของ Callback เป็นรูปแบบ หรือประเภทเดียวกัน 
การใช้ Callback & Higher-Order Function อาจทำให้โค้ดอ่านง่ายขึ้นได้ ด้วยการแยก Function ในแต่ละการดำเนินการ


3. หากต้องสอนเพื่อนให้เข้าใจ Callback & Higher-Order Function ใน 5 นาที จะอธิบายอย่างไร 
Answer:  Callback & Higher-Order Function คือการที่มี Function เป็น Parameter ของอีก Function
- Function ที่เป็น Paramete เรียกว่า Callback Function
- Function ที่เอา Callback Function ไปใช้ใน Body เรียกว่า Higher-Order Function

*/
