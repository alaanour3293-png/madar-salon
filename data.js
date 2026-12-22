/* Madar salon demo — seeded data. Dates are today / tomorrow so the grid is never empty. */
(function () {
  function d(offset) {
    var x = new Date();
    x.setHours(12, 0, 0, 0);
    x.setDate(x.getDate() + offset);
    return x.toISOString().slice(0, 10);
  }
  window.SEED = {
    salon_ar: "صالون مَدار", salon_en: "Madar Salon",
    open: "10:00", close: "21:00",
    services: [
      { id: "sv1", name_ar: "قص وتصفيف", name_en: "Cut and style", dur: 45, price: 250 },
      { id: "sv2", name_ar: "صبغة", name_en: "Hair colour", dur: 120, price: 900 },
      { id: "sv3", name_ar: "بروتين", name_en: "Keratin treatment", dur: 150, price: 1500 },
      { id: "sv4", name_ar: "مانيكير", name_en: "Manicure", dur: 40, price: 180 },
      { id: "sv5", name_ar: "مكياج", name_en: "Makeup", dur: 60, price: 400 },
      { id: "sv6", name_ar: "حلاقة ذقن", name_en: "Beard trim", dur: 30, price: 120 }
    ],
    staff: [
      { id: "st1", name_ar: "نهى", name_en: "Noha", role_ar: "قص وتصفيف", role_en: "Cut and style", from: "10:00", to: "19:00", color: "#7c2d4a" },
      { id: "st2", name_ar: "سلمى", name_en: "Salma", role_ar: "صبغة وبروتين", role_en: "Colour and keratin", from: "11:00", to: "20:00", color: "#0f766e" },
      { id: "st3", name_ar: "هبة", name_en: "Heba", role_ar: "مانيكير ومكياج", role_en: "Nails and makeup", from: "12:00", to: "21:00", color: "#b45309" },
      { id: "st4", name_ar: "كريم", name_en: "Karim", role_ar: "حلاقة رجالي", role_en: "Men's barber", from: "12:00", to: "21:00", color: "#1d4ed8" }
    ],
    customers: [
      { id: "cu1", name_ar: "سارة إبراهيم", name_en: "Sara Ibrahim", phone: "01012345678", notes_ar: "بتحب القص القصير", notes_en: "Prefers a short cut" },
      { id: "cu2", name_ar: "منى عبد الرحمن", name_en: "Mona Abdelrahman", phone: "01198765432", notes_ar: "حساسية من الأمونيا", notes_en: "Ammonia sensitivity" },
      { id: "cu3", name_ar: "هند فؤاد", name_en: "Hend Fouad", phone: "01234567890", notes_ar: "", notes_en: "" },
      { id: "cu4", name_ar: "ياسمين طارق", name_en: "Yasmin Tarek", phone: "01055556666", notes_ar: "بتحب اللون الهادي", notes_en: "Prefers soft colours" },
      { id: "cu5", name_ar: "نور محمود", name_en: "Nour Mahmoud", phone: "01554445566", notes_ar: "مكياج مناسبات", notes_en: "Occasion makeup" },
      { id: "cu6", name_ar: "أميرة سامي", name_en: "Amira Samy", phone: "01077778888", notes_ar: "", notes_en: "" },
      { id: "cu7", name_ar: "أحمد سامي", name_en: "Ahmed Samy", phone: "01066667777", notes_ar: "قص كل ٣ أسابيع", notes_en: "Every 3 weeks" }
    ],
    bookings: [
      { id: "b1", customerId: "cu1", staffId: "st1", serviceId: "sv1", date: d(0), start: "10:30", status: "done", note_ar: "", note_en: "", created: Date.now() - 4000000 },
      { id: "b2", customerId: "cu2", staffId: "st2", serviceId: "sv2", date: d(0), start: "11:00", status: "arrived", note_ar: "من غير أمونيا", note_en: "Ammonia free", created: Date.now() - 3000000 },
      { id: "b3", customerId: "cu3", staffId: "st1", serviceId: "sv1", date: d(0), start: "12:00", status: "booked", note_ar: "", note_en: "", created: Date.now() - 2000000 },
      { id: "b4", customerId: "cu4", staffId: "st3", serviceId: "sv4", date: d(0), start: "12:30", status: "booked", note_ar: "", note_en: "", created: Date.now() - 1900000 },
      { id: "b5", customerId: "cu5", staffId: "st1", serviceId: "sv5", date: d(0), start: "13:00", status: "booked", note_ar: "مناسبة مساءً", note_en: "Evening event", created: Date.now() - 1800000 },
      { id: "b6", customerId: "cu6", staffId: "st2", serviceId: "sv3", date: d(0), start: "14:00", status: "booked", note_ar: "", note_en: "", created: Date.now() - 1700000 },
      { id: "b7", customerId: "cu7", staffId: "st4", serviceId: "sv6", date: d(0), start: "15:00", status: "booked", note_ar: "", note_en: "", created: Date.now() - 1600000 },
      { id: "b8", customerId: "cu2", staffId: "st2", serviceId: "sv3", date: d(1), start: "11:00", status: "booked", note_ar: "", note_en: "", created: Date.now() - 900000 },
      { id: "b9", customerId: "cu1", staffId: "st1", serviceId: "sv1", date: d(1), start: "16:00", status: "booked", note_ar: "", note_en: "", created: Date.now() - 800000 }
    ]
  };
})();
