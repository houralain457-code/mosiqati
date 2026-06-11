/* =========================
   حالة التطبيق
========================= */
let selectedInstrumentKey = 'oud';
let chosenRatingStars = 0;

/* =========================
   تحميل بيانات الآلة (المتجر)
========================= */
const instruments = {
    oud: {
        nameAr: "العود الشرقي الأصيل",
        nameEn: "Authentic Oriental Oud",
        img: "images/oud.png",
        specsAr: ["- نوع الخشب: أبنوس وزان ملكي", "- عدد الأوتار: 11 وتر", "- صناعة يدوية بالكامل"],
        specsEn: ["- Wood Type: Ebony & Beech", "- Strings: 11 strings", "- Handmade craftsmanship"],
        stockAr: "الكمية: 5", stockEn: "Stock: 5",
        priceAr: "السعر: JOD 250", priceEn: "Price: JOD 250"
    },
    guitar: {
        nameAr: "الجيتار الكلاسيكي",
        nameEn: "Classical Guitar",
        img: "images/guitar.png",
        specsAr: ["- خشب طبيعي", "- أوتار نايلون", "- تصميم مريح"],
        specsEn: ["- Natural wood", "- Nylon strings", "- Comfortable body"],
        stockAr: "الكمية: 3", stockEn: "Stock: 3",
        priceAr: "السعر: JOD 140", priceEn: "Price: JOD 140"
    },
    piano: {
        nameAr: "بيانو جراند",
        nameEn: "Grand Piano",
        img: "images/piano.png",
        specsAr: ["- 88 مفتاح", "- صوت احترافي", "- خشب أسود لامع"],
        specsEn: ["- 88 Keys", "- Professional sound", "- Glossy black wood"],
        stockAr: "الكمية: 2", stockEn: "Stock: 2",
        priceAr: "السعر: JOD 1200", priceEn: "Price: JOD 1200"
    },
    violin: {
        nameAr: "كمان احترافي",
        nameEn: "Professional Violin",
        img: "images/violin.png",
        specsAr: ["- حجم 4/4", "- خشب القيقب", "- حقيبة حمل فاخرة"],
        specsEn: ["- Size 4/4", "- Maple wood", "- Luxury case"],
        stockAr: "الكمية: 7", stockEn: "Stock: 7",
        priceAr: "السعر: JOD 300", priceEn: "Price: JOD 300"
    },
    mic: {
        nameAr: "ميكروفون استوديو",
        nameEn: "Studio Microphone",
        img: "images/mic.png",
        specsAr: ["- تسجيل نقي", "- فلتر ضوضاء", "- توصيل USB"],
        specsEn: ["- Clear recording", "- Noise filter", "- USB connection"],
        stockAr: "الكمية: 10", stockEn: "Stock: 10",
        priceAr: "السعر: JOD 80", priceEn: "Price: JOD 80"
    }
};
/* =========================
   عرض الآلة
========================= */
function loadInstrument(key) {
    selectedInstrumentKey = key;
    const data = instruments[key];
    if (!data) return;

    const isEn = document.documentElement.lang === 'en';

    // تحديث الصور والنصوص
    document.getElementById("displayImg").src = data.img;
    document.getElementById("displayName").innerText = isEn ? data.nameEn : data.nameAr;
    document.getElementById("displayStock").innerText = isEn ? data.stockEn : data.stockAr;
    document.getElementById("displayPrice").innerText = isEn ? data.priceEn : data.priceAr;

    // تحديث المواصفات
    const specs = document.getElementById("displaySpecs");
    specs.innerHTML = ""; 
    (isEn ? data.specsEn : data.specsAr).forEach(s => {
        const li = document.createElement("li");
        li.innerText = s;
        specs.appendChild(li);
    });

    // تحديث التقييم (بدون لمس الـ HTML الخاص بالنجوم)
    const submitBtn = document.getElementById("submitRatingBtn");
    if (submitBtn) submitBtn.style.display = "none";

    const ratingStatus = document.getElementById("ratingStatus");
    const savedRating = productRatings[key] || 0;
    
    if (savedRating > 0) {
        ratingStatus.innerText = isEn ? `Rated ${savedRating}/5` : `تم تقييم المنتج بـ ${savedRating} من 5 نجوم`;
        updateStarsDisplay(savedRating);
    } else {
        ratingStatus.innerText = isEn ? "Rate this product:" : "قيم هذا المنتج:";
        updateStarsDisplay(0);
    }
}
/* =========================
   نظام التقييم
========================= */
let productRatings = {
    oud: 0,
    guitar: 0,
    piano: 0,
    violin: 0,
    mic: 0
};
let tempRating = 0; // لحفظ تقييم العميل مؤقتاً قبل الضغط على "إرسال"

// دالة اختيار عدد النجوم
function setRating(stars) {
    tempRating = stars;
    const starSpans = document.getElementById("starSelection").children;
    for (let i = 0; i < 5; i++) {
        starSpans[i].innerText = (i < stars) ? "★" : "☆";
    }
    // إظهار زر الإرسال عند اختيار تقييم
    const submitBtn = document.getElementById("submitRatingBtn");
    if (submitBtn) submitBtn.style.display = "inline-block";
}

// دالة تأكيد التقييم
function confirmRating() {
    productRatings[selectedInstrumentKey] = tempRating;
    const status = document.getElementById("ratingStatus");
    status.innerText = `تم إرسال تقييمك: ${tempRating} من 5 نجوم! شكراً لك.`;
    status.style.color = "#FFD700";
    
    // إخفاء زر الإرسال بعد اعتماده
    document.getElementById("submitRatingBtn").style.display = "none";
}
/* =========================
   المودال (الشراء)
========================= */

function openFormModal() {
    const modal = document.getElementById("firstFormModal");
    if (modal) modal.style.display = "flex";
}

function closeFormModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.style.display = "none";
}

function goToConfirmationStage() {

    const name = document.getElementById("custName");

    if (!name || !name.value.trim()) {
        alert("يرجى تعبئة البيانات!");
        return;
    }

    closeFormModal("firstFormModal");
    const confirm = document.getElementById("termsConfirmModal");
    if (confirm) confirm.style.display = "flex";
}

function submitFinalOrder() {
    closeFormModal("termsConfirmModal");
    alert("🚀 تم إرسال الطلب بنجاح!");
}

/* =========================
   الإعدادات
========================= */
function toggleSettingsPopup() {

    const popup = document.getElementById('settingsPopup');
    if (!popup) return;

    const isOpen = window.getComputedStyle(popup).display === "flex";
    popup.style.display = isOpen ? "none" : "flex";

    if (!isOpen) {
        popup.style.flexDirection = "column";
    }
}

function applySettings() {

    const popup = document.getElementById('settingsPopup');
    const lang = document.getElementById('langSelect');
    const theme = document.getElementById('themeSelect');

    if (lang) {
        document.documentElement.lang = lang.value;
        document.documentElement.dir = (lang.value === 'ar') ? 'rtl' : 'ltr';
    }

    if (theme) {
        document.documentElement.setAttribute('data-theme', theme.value);
    }

    saveSettings();
    if (popup) popup.style.display = "none";
}

/* =========================
   حفظ / تحميل
========================= */
function saveSettings() {

    localStorage.setItem("site-theme", document.documentElement.getAttribute("data-theme"));
    localStorage.setItem("site-lang", document.documentElement.lang);
    localStorage.setItem("site-font-scale", getComputedStyle(document.documentElement).getPropertyValue('--font-scale'));
    localStorage.setItem("site-btn-scale", getComputedStyle(document.documentElement).getPropertyValue('--btn-scale'));
}

function loadSavedSettings() {

    const theme = localStorage.getItem("site-theme");
    const lang = localStorage.getItem("site-lang");
    const font = localStorage.getItem("site-font-scale");
    const btn = localStorage.getItem("site-btn-scale");

    if (theme) document.documentElement.setAttribute("data-theme", theme);

    if (lang) {
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
    }

    if (font) {
        document.documentElement.style.setProperty("--font-scale", font);
        applyFontScale(parseFloat(font));
    }

    if (btn) {
        document.documentElement.style.setProperty("--btn-scale", btn);
        applyButtonScale(parseFloat(btn));
    }
}

/* =========================
   الخط + الأزرار
========================= */
function adjustFontSize(action) {

    let root = document.documentElement;
    let current = parseFloat(getComputedStyle(root).getPropertyValue('--font-scale')) || 1;

    let newScale = action === "increase" ? current + 0.1 : current - 0.1;

    if (newScale < 0.8) newScale = 0.8;
    if (newScale > 1.8) newScale = 1.8;

    root.style.setProperty('--font-scale', newScale);
    applyFontScale(newScale);
    saveSettings();
}

function applyFontScale(scale) {
    document.documentElement.style.fontSize = `${16 * scale}px`;
}

function adjustBtnSize(action) {

    let root = document.documentElement;
    let current = parseFloat(getComputedStyle(root).getPropertyValue('--btn-scale')) || 1;

    let newScale = action === "increase" ? current + 0.1 : current - 0.1;

    if (newScale < 0.8) newScale = 0.8;
    if (newScale > 1.8) newScale = 1.8;

    root.style.setProperty("--btn-scale", newScale);
    applyButtonScale(newScale);
    saveSettings();
}

function applyButtonScale(scale) {

    document.querySelectorAll("button, .btn, input, a").forEach(el => {
        el.style.transform = `scale(${scale})`;
        el.style.transformOrigin = "center";
    });
}

/* =========================
   إرسال الرسالة (تواصل معنا)
========================= */
function submitContactFormWithValidation() {

    const name = document.getElementById("inpFormName");
    const email = document.getElementById("inpFormEmail");
    const phone = document.getElementById("inpFormPhone");
    const msg = document.getElementById("inpFormMsg");

    if (!name.value.trim() || !email.value.trim() || !phone.value.trim() || !msg.value.trim()) {
        alert("يرجى تعبئة جميع الحقول!");
        return;
    }

    alert("تم إرسال الرسالة بنجاح 🚀");

    name.value = "";
    email.value = "";
    phone.value = "";
    msg.value = "";
}

/* =========================
   تشغيل
========================= */
window.onload = function () {

    loadSavedSettings();

    document.documentElement.style.setProperty("--font-scale", 1);
    document.documentElement.style.setProperty("--btn-scale", 1);

    loadInstrument("oud");
};
function triggerCouponAlert(code) {

    let message = "";

    switch (code) {

        case "GOLD15":
            message = "🎉 تم تفعيل كوبون GOLD15 بنجاح! خصم 15%";
            break;

        case "PIANO20":
            message = "🎉 تم تفعيل كوبون PIANO20 بنجاح! خصم 20%";
            break;

        case "MIC25":
            message = "🎉 تم تفعيل كوبون MIC25 بنجاح! خصم 25 دينار";
            break;

        default:
            message = "❌ الكوبون غير صحيح";
    }

    alert(message);
}
