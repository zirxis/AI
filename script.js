// بيانات العروض التوضيحية
const demoData = {
    chatgpt: {
        title: "ChatGPT - المساعد الذكي الشامل",
        description: "ChatGPT هو مساعد ذكي متقدم يمكنه مساعدتك في مجموعة واسعة من المهام",
        features: [
            "الإجابة على الأسئلة في جميع المجالات",
            "تقديم الدعم النفسي والمشورة",
            "كتابة وتحرير النصوص",
            "حل المشاكل المعقدة",
            "التعلم والتدريس التفاعلي",
            "الترجمة بين اللغات المختلفة"
        ],
        usage: "يمكنك استخدام ChatGPT لطرح أي سؤال أو طلب المساعدة في أي موضوع. ببساطة اكتب سؤالك وستحصل على إجابة مفصلة ومفيدة."
    },
    manus: {
        title: "Manus AI - المساعد الذكي للمهام اليومية",
        description: "Manus AI هو مساعد ذكي شامل يساعدك في إنجاز مهامك اليومية بكفاءة عالية",
        features: [
            "إدارة المهام والمشاريع",
            "تنظيم الجدول الزمني",
            "كتابة التقارير والوثائق",
            "تحليل البيانات وإنشاء الرسوم البيانية",
            "البحث والتحليل المتقدم",
            "أتمتة المهام المتكررة"
        ],
        usage: "استخدم Manus AI لتنظيم يومك وإنجاز مهامك بشكل أكثر فعالية. يمكنه مساعدتك في كل شيء من التخطيط إلى التنفيذ."
    },
    notebooklm: {
        title: "NotebookLM - الشريك التعليمي الذكي",
        description: "NotebookLM هو أداة تعليمية متقدمة تساعد الطلاب في تنظيم وفهم المواد الدراسية",
        features: [
            "تلخيص الدروس والمحاضرات",
            "إنشاء بودكاست تعليمي",
            "تنظيم الملاحظات والمراجع",
            "إنشاء خرائط ذهنية",
            "اختبارات تفاعلية",
            "تحليل المحتوى الأكاديمي"
        ],
        usage: "ارفع مواد الدراسة الخاصة بك وسيقوم NotebookLM بتحليلها وإنشاء ملخصات وبودكاست تعليمي لمساعدتك في الفهم والمراجعة."
    },
    claude: {
        title: "Claude - مساعد البرمجة الذكي",
        description: "Claude هو مساعد ذكي متخصص في البرمجة والتطوير التقني",
        features: [
            "كتابة وتصحيح الأكواد",
            "شرح المفاهيم البرمجية",
            "مراجعة الكود وتحسينه",
            "حل مشاكل البرمجة",
            "تصميم الخوارزميات",
            "دعم لغات البرمجة المختلفة"
        ],
        usage: "شارك كودك مع Claude للحصول على مراجعة شاملة واقتراحات للتحسين، أو اطلب المساعدة في كتابة كود جديد."
    },
    copilot: {
        title: "GitHub Copilot - مساعد الكود الذكي",
        description: "GitHub Copilot هو مساعد برمجة يعمل بالذكاء الاصطناعي ويتكامل مع محرر الكود",
        features: [
            "إكمال الكود تلقائياً",
            "اقتراح وظائف كاملة",
            "كتابة التعليقات والوثائق",
            "تحويل التعليقات إلى كود",
            "دعم العديد من لغات البرمجة",
            "التعلم من سياق المشروع"
        ],
        usage: "يعمل GitHub Copilot داخل محرر الكود ويقترح عليك الكود أثناء الكتابة، مما يسرع عملية التطوير بشكل كبير."
    },
    gemini: {
        title: "Gemini - محرك البحث والكتابة الذكي",
        description: "Gemini هو مساعد ذكي متقدم من Google للبحث والكتابة والتحليل",
        features: [
            "كتابة البحوث الأكاديمية",
            "تحليل المعلومات المعقدة",
            "البحث المتقدم في المصادر",
            "إنشاء المحتوى الإبداعي",
            "تلخيص المقالات الطويلة",
            "الترجمة والتحرير"
        ],
        usage: "استخدم Gemini لكتابة بحوثك الأكاديمية أو تحليل المعلومات المعقدة. يمكنه مساعدتك في إنشاء محتوى عالي الجودة."
    },
    grammarly: {
        title: "Grammarly - مصحح النصوص الذكي",
        description: "Grammarly هو مساعد كتابة ذكي يساعد في تحسين جودة النصوص",
        features: [
            "تصحيح الأخطاء النحوية",
            "تحسين الأسلوب والوضوح",
            "اقتراحات المفردات",
            "فحص الانتحال",
            "تحسين نبرة الكتابة",
            "دعم أنواع مختلفة من النصوص"
        ],
        usage: "اكتب نصك في Grammarly أو استخدم الإضافة في متصفحك للحصول على تصحيحات واقتراحات فورية لتحسين كتابتك."
    },
    jasper: {
        title: "Jasper - مولد المحتوى التسويقي",
        description: "Jasper هو مساعد ذكي متخصص في كتابة المحتوى التسويقي والإبداعي",
        features: [
            "كتابة المحتوى التسويقي",
            "إنشاء منشورات وسائل التواصل",
            "كتابة الإعلانات",
            "إنشاء المحتوى الإبداعي",
            "تحسين محركات البحث SEO",
            "قوالب جاهزة للمحتوى"
        ],
        usage: "استخدم Jasper لإنشاء محتوى تسويقي جذاب ومؤثر لعلامتك التجارية أو مشروعك. يوفر قوالب متنوعة لأنواع مختلفة من المحتوى."
    },
    midjourney: {
        title: "Midjourney - مولد الصور الفنية",
        description: "Midjourney هو أداة متقدمة لتوليد الصور الفنية والإبداعية باستخدام الذكاء الاصطناعي",
        features: [
            "توليد صور فنية عالية الجودة",
            "أساليب فنية متنوعة",
            "تخصيص الصور حسب الطلب",
            "دقة عالية في التفاصيل",
            "إمكانيات إبداعية لا محدودة",
            "واجهة سهلة الاستخدام"
        ],
        usage: "اكتب وصفاً للصورة التي تريدها وسيقوم Midjourney بإنشاء صور فنية مذهلة بناءً على وصفك. يمكنك تجربة أساليب فنية مختلفة."
    },
    runway: {
        title: "Runway - استوديو الفيديو الذكي",
        description: "Runway هو أداة متقدمة لتحرير وإنشاء الفيديو باستخدام الذكاء الاصطناعي",
        features: [
            "تحرير الفيديو بالذكاء الاصطناعي",
            "إزالة الخلفيات تلقائياً",
            "إنشاء مؤثرات بصرية",
            "تحويل النص إلى فيديو",
            "تحسين جودة الفيديو",
            "أدوات إبداعية متقدمة"
        ],
        usage: "ارفع فيديوهاتك إلى Runway واستخدم أدوات الذكاء الاصطناعي لتحريرها وتحسينها. يمكنك إنشاء مؤثرات مذهلة بسهولة."
    }
};

// فتح أداة في نافذة جديدة
function openTool(url) {
    window.open(url, "_blank", "noopener,noreferrer");
}

// عرض النافذة التوضيحية
function showDemo(toolName) {
    const modal = document.getElementById("demoModal");
    const demoContent = document.getElementById("demoContent");
    const data = demoData[toolName];
    
    if (data) {
        demoContent.innerHTML = `
            <div class="demo-content">
                <h3>${data.title}</h3>
                <p><strong>الوصف:</strong> ${data.description}</p>
                <h4>المميزات الرئيسية:</h4>
                <ul class="demo-features">
                    ${data.features.map(feature => `<li>${feature}</li>`).join("")}
                </ul>
                <p><strong>كيفية الاستخدام:</strong> ${data.usage}</p>
            </div>
        `;
        modal.style.display = "block";
        
        // إضافة تأثير الظهور
        setTimeout(() => {
            modal.style.opacity = "1";
        }, 10);
    }
}

// إغلاق النافذة التوضيحية
function closeDemo() {
    const modal = document.getElementById("demoModal");
    modal.style.display = "none";
}

// إغلاق النافذة عند النقر خارجها
window.onclick = function(event) {
    const modal = document.getElementById("demoModal");
    if (event.target === modal) {
        closeDemo();
    }
}

// إغلاق النافذة بمفتاح Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeDemo();
    }
});

// تأثيرات التمرير السلسة
document.addEventListener("DOMContentLoaded", function() {
    // إضافة تأثير الظهور التدريجي للعناصر
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);
    
    // مراقبة جميع بطاقات الأدوات
    const toolCards = document.querySelectorAll(".tool-card");
    toolCards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(card);
    });
    
    // مراقبة أقسام الفئات
    const categorySections = document.querySelectorAll(".category-section");
    categorySections.forEach(section => {
        section.style.opacity = "0";
        section.style.transform = "translateY(30px)";
        section.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        observer.observe(section);
    });
});

// تأثير التمرير السلس للروابط الداخلية
document.querySelectorAll("a[href^=\"#\"]").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

