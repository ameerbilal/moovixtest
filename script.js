// تفعيل مكتبة EmailJS
emailjs.init("5EWNUAiRxmFjxVlkE");

const langBtn = document.getElementById("lang-toggle");
let currentLang = "ar";

// تغيير اللغة
langBtn.addEventListener("click", () => {
  currentLang = currentLang === "ar" ? "en" : "ar";
  document.body.dir = currentLang === "ar" ? "rtl" : "ltr";
  langBtn.textContent = currentLang === "ar" ? "English" : "العربية";

  document.querySelectorAll("[data-ar]").forEach(el => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });
});

// فتح نموذج الحجز
const bookButtons = document.querySelectorAll(".book-btn");
const bookingForm = document.getElementById("booking-form");
const closeForm = document.getElementById("close-form");

bookButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    bookingForm.style.display = "flex";
  });
});

closeForm.addEventListener("click", () => {
  bookingForm.style.display = "none";
});

// إرسال الحجز (تنبيه فقط الآن)
document.getElementById("send-booking").addEventListener("click", () => {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const type = document.getElementById("session-type").value;

  if (!name || !phone) {
    alert(currentLang === "ar" ? "يرجى إدخال جميع البيانات" : "Please fill all fields");
    return;
  }

emailjs.send("service_wg13m0n", "template_2djaz3v", {
  name: name,
  phone: phone,
  session_type: type,
})
.then(function(response) {
  alert(currentLang === "ar"
    ? "تم إرسال الطلب إلى بريدك بنجاح!"
    : "Booking sent successfully!");
  bookingForm.style.display = "none";
}, function(error) {
  alert(currentLang === "ar"
    ? "حدث خطأ أثناء الإرسال، حاول لاحقًا."
    : "An error occurred, please try again.");
});

  bookingForm.style.display = "none";
});
