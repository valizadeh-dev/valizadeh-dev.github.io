// ================== تم تاریک/روشن ==================
let savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    document.getElementById("themeButton").textContent = "☀️";
}

document.getElementById("themeButton").addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        this.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        this.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});

// ================== تغییر زبان ==================
let isEnglish = localStorage.getItem("lang") === "en";

function applyLanguage(english) {
    if (english) {
        document.documentElement.lang = "en";
        document.documentElement.dir = "ltr";
        document.getElementById("name").textContent = "Alireza Valizadeh";
        document.getElementById("job").textContent = "Front-End Developer";
        document.getElementById("navAbout").textContent = "👤 About Me";
        document.getElementById("navSkills").textContent = "💻 Skills";
        document.getElementById("navProjects").textContent = "📁 Projects";
        document.getElementById("navContact").textContent = "✉️ Contact";
        document.getElementById("navResume").textContent = "📄 Resume";
        document.getElementById("aboutTitle").textContent = "About Me";
        document.getElementById("aboutText").textContent = "I am Alireza Valizadeh, currently learning web development. I build simple, clean, and responsive web pages using HTML, CSS, and JavaScript.";
        document.getElementById("skillsTitle").textContent = "Skills";
        document.getElementById("skillsList").innerHTML =
            '<li><i class="devicon-html5-plain colored"></i> HTML</li>' +
            '<li><i class="devicon-css3-plain colored"></i> CSS</li>' +
            '<li><i class="devicon-javascript-plain colored"></i> JavaScript</li>' +
            '<li>📱 Responsive Design</li>' +
            '<li>🧩 Flexbox</li>';
        document.getElementById("projectsTitle").textContent = "Projects";
        document.getElementById("contactTitle").textContent = "Contact Me";
        document.getElementById("formName").placeholder = "Your Name";
        document.getElementById("formEmail").placeholder = "Your Email";
        document.getElementById("formMessage").placeholder = "Your Message";
        document.getElementById("formStatus").textContent = "";
        document.getElementById("project1Title").textContent = "Bilingual Personal Website";
        document.getElementById("project1Desc").textContent = "Personal website with language switching (Persian/English), dark/light mode, and responsive design. Built with HTML, CSS, and JavaScript.";
        document.getElementById("project1Link").textContent = "View";
        document.getElementById("project2Title").textContent = "Next Project (Coming Soon)";
        document.getElementById("project2Desc").textContent = "More projects will be added here soon.";
    } else {
        document.documentElement.lang = "fa";
        document.documentElement.dir = "rtl";
        document.getElementById("name").textContent = "علیرضا ولی‌زاده";
        document.getElementById("job").textContent = "توسعه‌دهنده فرانت‌اند";
        document.getElementById("navAbout").textContent = "👤 درباره من";
        document.getElementById("navSkills").textContent = "💻 مهارت‌ها";
        document.getElementById("navProjects").textContent = "📁 نمونه‌کارها";
        document.getElementById("navContact").textContent = "✉️ تماس";
        document.getElementById("navResume").textContent = "📄 رزومه";
        document.getElementById("aboutTitle").textContent = "درباره من";
        document.getElementById("aboutText").textContent = "من علیرضا ولی‌زاده هستم و در حال یادگیری توسعه وب هستم. با HTML، CSS و JavaScript صفحات وب می‌سازم و هر روز مهارت‌هام رو بیشتر می‌کنم. به ساختن سایت‌های ساده، تمیز و کاربردی علاقه دارم.";
        document.getElementById("skillsTitle").textContent = "مهارت‌ها";
        document.getElementById("skillsList").innerHTML =
            '<li><i class="devicon-html5-plain colored"></i> HTML</li>' +
            '<li><i class="devicon-css3-plain colored"></i> CSS</li>' +
            '<li><i class="devicon-javascript-plain colored"></i> JavaScript</li>' +
            '<li>📱 طراحی واکنش‌گرا</li>' +
            '<li>🧩 Flexbox</li>';
        document.getElementById("projectsTitle").textContent = "نمونه‌کارها";
        document.getElementById("contactTitle").textContent = "تماس با من";
        document.getElementById("formName").placeholder = "نام شما";
        document.getElementById("formEmail").placeholder = "ایمیل شما";
        document.getElementById("formMessage").placeholder = "پیام شما";
        document.getElementById("formStatus").textContent = "";
        document.getElementById("project1Title").textContent = "سایت شخصی دو زبانه";
        document.getElementById("project1Desc").textContent = "سایت شخصی با قابلیت تغییر زبان (فارسی/انگلیسی)، حالت تاریک/روشن و طراحی واکنش‌گرا. ساخته شده با HTML، CSS و JavaScript.";
        document.getElementById("project1Link").textContent = "مشاهده";
        document.getElementById("project2Title").textContent = "پروژه بعدی (به زودی)";
        document.getElementById("project2Desc").textContent = "به زودی پروژه‌های بیشتری اینجا اضافه می‌شه.";
    }
}

applyLanguage(isEnglish);

document.getElementById("langButton").addEventListener("click", function() {
    isEnglish = !isEnglish;
    applyLanguage(isEnglish);
    localStorage.setItem("lang", isEnglish ? "en" : "fa");
});

// ================== فرم تماس ==================
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let status = document.getElementById("formStatus");
    let msg = isEnglish ? "Your message was sent successfully (demo). Thanks!" : "پیام شما با موفقیت ثبت شد (نمایشی). ممنون!";
    status.textContent = msg;
    status.style.color = "#28a745";
    this.reset();
    setTimeout(function() {
        status.textContent = "";
    }, 4000);
});

// ================== ساعت زنده ==================
function updateClock() {
    let now = new Date();
    let hours = String(now.getHours()).padStart(2, "0");
    let minutes = String(now.getMinutes()).padStart(2, "0");
    let seconds = String(now.getSeconds()).padStart(2, "0");
    document.getElementById("clock").textContent = hours + ":" + minutes + ":" + seconds;
}
updateClock();
setInterval(updateClock, 1000);
document.getElementById("year").textContent = new Date().getFullYear();
