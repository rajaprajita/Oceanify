let studentsData = [];

let faqs = [
    { q: "How do I access course material?", a: "Go to the Courses tab on your sidebar." },
    { q: "Who can I contact for tech support?", a: "Use the AI Chatbot or email admin@oceanify.com." }
];

let notices = [
    { title: "Mid-Term Examinations Schedule", date: "Aug 2026", body: "Exams start next week. Check the Results tab for detailed timetables." },
    { title: "Platform Update", date: "Aug 2026", body: "New Java Spring Boot & AI Assistant modules are now live." }
];

let resultsData = [
    { studentName: "Aprajita", subject: "Java Spring Boot", score: "92/100", status: "Pass" },
    { studentName: "Ayush", subject: "UI/UX Design", score: "88/100", status: "Pass" }
];

let attendanceData = [
    { studentName: "Aprajita", month: "July 2026", percentage: "88%" },
    { studentName: "Ayush", month: "August 2026", percentage: "92%" }
];

function loadUserProfile() {
    const authData = localStorage.getItem("oceanifyUser");
    if (authData) {
        try {
            const user = JSON.parse(authData);
            if (user.name) document.getElementById("profileName").innerText = user.name;
            if (user.role) document.getElementById("profileRole").innerText = user.role;

            const isAdmin = (user.role && user.role.toLowerCase() === "admin") || 
                            (user.name && user.name.toLowerCase() === "admin");

            if (isAdmin) {
                const editImgBtn = document.getElementById("editImgBtn");
                const editAboutBtn = document.getElementById("editAboutBtn");
                if (editImgBtn) editImgBtn.style.display = "block";
                if (editAboutBtn) editAboutBtn.style.display = "inline-block";

                const adminButtons = document.querySelectorAll(".admin-edit-btn");
                adminButtons.forEach(btn => btn.style.display = "inline-block");
            }
        } catch (e) {
            console.error("Error reading user profile", e);
        }
    } else {
        document.getElementById("profileName").innerText = "Oceanify Student";
    }
}

function toggleAboutEdit() {
    const aboutText = document.getElementById("profileAbout");
    const editBtn = document.getElementById("editAboutBtn");
    if (!aboutText || !editBtn) return;

    if (aboutText.contentEditable === "true") {
        aboutText.contentEditable = "false";
        editBtn.innerText = "Edit About Me";
        editBtn.style.background = "#ffb703";
    } else {
        aboutText.contentEditable = "true";
        aboutText.focus();
        editBtn.innerText = "Save About Me";
        editBtn.style.background = "#2ecc71";
    }
}

/* ==========================================
   AI CHATBOT CONNECTOR
   ========================================== */
function initChatbot() {
    const chatInput = document.getElementById("chatInput");
    const chatSendBtn = document.getElementById("chatSendBtn");
    const chatHistory = document.getElementById("chatHistory");

    if (!chatInput || !chatSendBtn || !chatHistory) return;

    async function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        chatHistory.innerHTML += `
            <p style="background: #0096c7; color: white; padding: 10px; border-radius: 10px; align-self: flex-end; max-width: 85%;">
                <strong>You:</strong> ${message}
            </p>
        `;
        chatInput.value = "";
        chatHistory.scrollTop = chatHistory.scrollHeight;

        try {
            const response = await fetch("http://localhost:8080/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message })
            });

            const data = await response.json();
            chatHistory.innerHTML += `
                <p style="background: #ffffff; padding: 10px; border-radius: 10px; align-self: flex-start; max-width: 90%; border: 1px solid #ddd; color: #333;">
                    <strong>AI:</strong> ${data.reply || 'No response returned.'}
                </p>
            `;
        } catch (err) {
            chatHistory.innerHTML += `
                <p style="background: #ffe3e3; color: #c53030; padding: 10px; border-radius: 10px; align-self: flex-start; max-width: 90%;">
                    <strong>System:</strong> Unable to reach backend server.
                </p>
            `;
        }
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    chatSendBtn.addEventListener("click", sendMessage);
    chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendMessage();
    });
}

/* ==========================================
   SECTION RENDERING & DASHBOARD LOGIC
   ========================================== */
function renderFaqs() {
    const container = document.getElementById("faqContainer");
    if (!container) return;
    container.innerHTML = faqs.map(f => `
        <div class="faq-item" style="margin-bottom: 12px; padding: 12px; background: #edf6f9; border-radius: 10px;">
            <strong class="faq-editable" contenteditable="false" style="display:block; color:#023e8a; outline:none;">Q: ${f.q}</strong>
            <span class="faq-editable" contenteditable="false" style="color:#555; display:block; margin-top:4px; outline:none;">A: ${f.a}</span>
        </div>
    `).join("") + `<button id="addFaqBtn" class="admin-edit-btn" style="display:none; margin-top:10px; background:#0096c7; color:white;" onclick="addFaqItem()">+ Add FAQ</button>`;
}

let isFaqEditing = false;
function enableFaqEdit() {
    isFaqEditing = !isFaqEditing;
    const btn = document.getElementById("editFaqBtn");
    const editables = document.querySelectorAll(".faq-editable");
    const addBtn = document.getElementById("addFaqBtn");

    editables.forEach(el => {
        el.contentEditable = isFaqEditing ? "true" : "false";
        el.style.border = isFaqEditing ? "1px dashed #0096c7" : "none";
        el.style.padding = isFaqEditing ? "4px" : "0";
    });

    if (addBtn) addBtn.style.display = isFaqEditing ? "inline-block" : "none";

    if (btn) {
        btn.innerText = isFaqEditing ? "Save" : "Edit";
        btn.style.background = isFaqEditing ? "#2ecc71" : "#ffb703";
    }
}

function addFaqItem() {
    const q = prompt("Enter Question:");
    const a = prompt("Enter Answer:");
    if (q && a) {
        faqs.push({ q, a });
        renderFaqs();
        isFaqEditing = false;
        enableFaqEdit();
    }
}

function renderNotices() {
    const container = document.getElementById("noticeContainer");
    if (!container) return;
    container.innerHTML = notices.map(n => `
        <div class="notice" style="margin-bottom: 12px; padding: 15px; background: #edf6f9; border-radius: 12px;">
            <h4 class="notice-editable" contenteditable="false" style="color:#023e8a; outline:none; font-size:1.05rem;">${n.title} <span style="font-size:0.85rem; color:#0096c7;">(${n.date})</span></h4>
            <p class="notice-editable" contenteditable="false" style="color:#555; margin-top:6px; outline:none; font-size:0.9rem; line-height:1.5;">${n.body}</p>
        </div>
    `).join("") + `<button id="addNoticeBtn" class="admin-edit-btn" style="display:none; margin-top:10px; background:#0096c7; color:white;" onclick="addNoticeItem()">+ Add Notice</button>`;
}

let isNoticeEditing = false;
function enableNoticeEdit() {
    isNoticeEditing = !isNoticeEditing;
    const btn = document.getElementById("editNoticeBtn");
    const editables = document.querySelectorAll(".notice-editable");
    const addBtn = document.getElementById("addNoticeBtn");

    editables.forEach(el => {
        el.contentEditable = isNoticeEditing ? "true" : "false";
        el.style.border = isNoticeEditing ? "1px dashed #0096c7" : "none";
        el.style.padding = isNoticeEditing ? "4px" : "0";
    });

    if (addBtn) addBtn.style.display = isNoticeEditing ? "inline-block" : "none";

    if (btn) {
        btn.innerText = isNoticeEditing ? "Save" : "Edit";
        btn.style.background = isNoticeEditing ? "#2ecc71" : "#ffb703";
    }
}

function addNoticeItem() {
    const title = prompt("Enter Notice Title:");
    const body = prompt("Enter Notice Content:");
    if (title && body) {
        notices.push({ title, date: "Aug 2026", body });
        renderNotices();
        isNoticeEditing = false;
        enableNoticeEdit();
    }
}

function renderResults() {
    const container = document.getElementById("resultContainer");
    if (!container) return;
    container.innerHTML = resultsData.map(r => `
        <div class="result-item" style="padding: 12px; margin-bottom: 10px; background: #edf6f9; border-radius: 10px; display:flex; justify-content:space-between; align-items:center;">
            <div>
                <strong class="result-editable" contenteditable="false" style="color:#023e8a; outline:none;">${r.studentName}</strong> 
                <span class="result-editable" contenteditable="false" style="color:#555; outline:none; margin-left:6px;">— ${r.subject}</span>
            </div>
            <div>
                <span class="result-editable" contenteditable="false" style="color:#333; font-weight:600; outline:none; margin-right:10px;">${r.score}</span>
                <span style="background:#2ecc71; color:white; padding:3px 8px; border-radius:6px; font-size:0.8rem; font-weight:bold;">${r.status}</span>
            </div>
        </div>
    `).join("") + `<button id="addResultBtn" class="admin-edit-btn" style="display:none; margin-top:10px; background:#0096c7; color:white;" onclick="addResultItem()">+ Add Result</button>`;
}

let isResultEditing = false;
function enableResultEdit() {
    isResultEditing = !isResultEditing;
    const btn = document.getElementById("editResultBtn");
    const editables = document.querySelectorAll(".result-editable");
    const addBtn = document.getElementById("addResultBtn");

    editables.forEach(el => {
        el.contentEditable = isResultEditing ? "true" : "false";
        el.style.border = isResultEditing ? "1px dashed #0096c7" : "none";
        el.style.padding = isResultEditing ? "2px 5px" : "0";
    });

    if (addBtn) addBtn.style.display = isResultEditing ? "inline-block" : "none";

    if (btn) {
        btn.innerText = isResultEditing ? "Save" : "Edit";
        btn.style.background = isResultEditing ? "#2ecc71" : "#ffb703";
    }
}

function addResultItem() {
    const studentName = prompt("Enter Student Name:");
    const subject = prompt("Enter Subject Name:");
    const score = prompt("Enter Score (e.g., 95/100):");
    if (studentName && subject && score) {
        resultsData.push({ studentName, subject, score, status: "Pass" });
        renderResults();
        isResultEditing = false;
        enableResultEdit();
    }
}

function renderAttendance() {
    const container = document.getElementById("attendanceContainer");
    if (!container) return;
    container.innerHTML = attendanceData.map(a => `
        <div class="attendance-item" style="padding: 12px; margin-bottom: 10px; background: #edf6f9; border-radius: 10px; display:flex; justify-content:space-between; align-items:center;">
            <div>
                <strong class="attendance-editable" contenteditable="false" style="color:#023e8a; outline:none;">${a.studentName}</strong> 
                <span class="attendance-editable" contenteditable="false" style="color:#555; outline:none; margin-left:6px;">(${a.month})</span>
            </div>
            <span class="attendance-editable" contenteditable="false" style="background:#caf0f8; color:#023e8a; padding:4px 12px; border-radius:8px; font-weight:bold; outline:none;">${a.percentage}</span>
        </div>
    `).join("") + `<button id="addAttendanceBtn" class="admin-edit-btn" style="display:none; margin-top:10px; background:#0096c7; color:white;" onclick="addAttendanceItem()">+ Add Record</button>`;
}

let isAttendanceEditing = false;
function enableAttendanceEdit() {
    isAttendanceEditing = !isAttendanceEditing;
    const btn = document.getElementById("editAttendanceBtn");
    const editables = document.querySelectorAll(".attendance-editable");
    const addBtn = document.getElementById("addAttendanceBtn");

    editables.forEach(el => {
        el.contentEditable = isAttendanceEditing ? "true" : "false";
        el.style.border = isAttendanceEditing ? "1px dashed #0096c7" : "none";
        el.style.padding = isAttendanceEditing ? "2px 5px" : "0";
    });

    if (addBtn) addBtn.style.display = isAttendanceEditing ? "inline-block" : "none";

    if (btn) {
        btn.innerText = isAttendanceEditing ? "Save" : "Edit";
        btn.style.background = isAttendanceEditing ? "#2ecc71" : "#ffb703";
    }
}

function addAttendanceItem() {
    const studentName = prompt("Enter Student Name:");
    const month = prompt("Enter Month/Year:");
    const percentage = prompt("Enter Percentage (e.g., 90%):");
    if (studentName && month && percentage) {
        attendanceData.push({ studentName, month, percentage });
        renderAttendance();
        isAttendanceEditing = false;
        enableAttendanceEdit();
    }
}

function switchTab(tabName, element) {
    const menuItems = document.querySelectorAll('.menu li');
    menuItems.forEach(li => li.classList.remove('active'));
    if (element) element.classList.add('active');

    const profileSection = document.querySelector('.profile-section');
    const featureCards = document.querySelectorAll('.feature-card');

    if (tabName === 'dashboard') {
        if (profileSection) profileSection.style.display = 'block';
        featureCards.forEach(card => card.style.display = 'block');
        
        document.getElementById('card-students').style.display = 'none';
        document.getElementById('card-results').style.display = 'none';
        document.getElementById('card-attendance').style.display = 'none';
        document.getElementById('card-courses').style.display = 'none';
    } else {
        if (profileSection) profileSection.style.display = 'none';
        featureCards.forEach(card => card.style.display = 'none');
        
        const targetCard = document.getElementById(`card-${tabName}`);
        if (targetCard) targetCard.style.display = 'block';
    }

    if (tabName === 'students') {
        loadStudents();
    }
}

async function loadStudents() {
    const tableBody = document.getElementById("studentTableBody");
    if (!tableBody) return;

    try {
        const response = await fetch("http://localhost:8080/api/students");
        if (!response.ok) throw new Error("Failed to fetch students");

        studentsData = await response.json();
        renderStudents(studentsData);
    } catch (error) {
        if (studentsData.length === 0) {
            studentsData = [
                { id: "1", name: "Aprajita", email: "aprajita@123", course: "Java Full Stack", status: "Active" },
                { id: "2", name: "Ayush", email: "yourtype20g@gmail.com", course: "Java Full Stack", status: "Active" }
            ];
        }
        renderStudents(studentsData);
    }
}

function renderStudents(list) {
    const tableBody = document.getElementById("studentTableBody");
    if (!tableBody) return;

    if (list.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 20px;">No students found.</td></tr>`;
        return;
    }

    tableBody.innerHTML = list.map(s => `
        <tr>
            <td><strong>${s.name}</strong></td>
            <td>${s.email}</td>
            <td>${s.course || 'Java Full Stack'}</td>
            <td><span class="status-badge active">${s.status || 'Active'}</span></td>
            <td>
                <div style="display: flex; gap: 8px;">
                    <button class="btn-sm btn-edit" onclick="editCourse('${s.id}', '${s.course || 'Java Full Stack'}')">Edit Course</button>
                    <button class="btn-sm btn-delete" onclick="deleteStudent('${s.id}')">Delete</button>
                </div>
            </td>
        </tr>
    `).join("");
}

async function editCourse(id, currentCourse) {
    const newCourse = prompt("Enter new course for this student:", currentCourse);
    if (!newCourse || newCourse.trim() === "" || newCourse === currentCourse) return;

    try {
        const response = await fetch(`http://localhost:8080/api/students/${id}/course`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ course: newCourse.trim() })
        });

        if (response.ok) loadStudents();
    } catch (error) {
        const student = studentsData.find(s => s.id === id);
        if (student) student.course = newCourse.trim();
        renderStudents(studentsData);
    }
}

function filterStudents() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = studentsData.filter(s => 
        s.name.toLowerCase().includes(query) || s.email.toLowerCase().includes(query)
    );
    renderStudents(filtered);
}

async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student record?")) return;

    try {
        await fetch(`http://localhost:8080/api/students/${id}`, { method: "DELETE" });
        loadStudents();
    } catch (error) {
        studentsData = studentsData.filter(s => s.id !== id);
        renderStudents(studentsData);
    }
}

function openAddStudentModal() {
    const name = prompt("Enter Student Name:");
    const email = prompt("Enter Student Email:");
    const course = prompt("Enter Course:", "Java Full Stack");
    
    if (name && email) {
        const newStudent = { id: Date.now().toString(), name, email, course: course || "Java Full Stack", status: "Active" };
        
        fetch("http://localhost:8080/api/students", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newStudent)
        }).then(() => loadStudents())
          .catch(() => {
              studentsData.push(newStudent);
              renderStudents(studentsData);
          });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadUserProfile();
    initChatbot();
    renderFaqs();
    renderNotices();
    renderResults();
    renderAttendance();
    switchTab('dashboard');
});