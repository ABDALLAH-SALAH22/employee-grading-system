
// برومت الاول
let Numperone = Number(prompt("ادخل درجة الانتاجية (0-100):"));
// برومت التاني
let Numpertow = Number(prompt("ادخل درجة السلوك (0-100):"));
// برومت التالت
let Numperthree = Number(prompt("ادخل درجة روح التعاون (0-100):"));
// شرط تحقق القيم 0-100
if (
  Numperone < 0 || Numperone > 100 ||
  Numpertow < 0 || Numpertow > 100 ||
  Numperthree < 0 || Numperthree > 100
) {
  document.write("الرجاء إدخال القيم بين 0 و 100 فقط");
} else {
    // جمهع القيم
  let total = Numperone + Numpertow + Numperthree;
//   ثم قسم التوتال علي 3
  let division = total / 3;
// طباعه الناتج
  document.write(division)

//   شروط التحقق
  if (division >= 90) {
    document.write("ممتاز جدًا 💎");
  } else if (division >= 75) {
    document.write("جيد جدًا 👍");
  } else if (division >= 60) {
    document.write("مقبول 🙂");
  } else if (division >= 50) {
    document.write("ضعيف ⚠️");
  } else {
    document.write("راسب ❌");
  }
}
