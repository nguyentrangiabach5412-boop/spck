/**
 * EduSystem - Subject Management Logic
 * Tính năng: CRUD môn học, Tìm kiếm, Thống kê, LocalStorage
 */

// 1. Khởi tạo dữ liệu mẫu nếu LocalStorage trống
const DEFAULT_SUBJECTS = [
    { id: 1, name: 'Mathematics', code: 'MATH-101', teacher: 'Dr. Aris Thorne', teacherImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAH0cRWaJwEY3LePdqiacPFSUKB4jIQRXVWz6Y9fdUCrsMaD5VwgAsGrDEc5nQkn0FVcvCNvpnqMKYt9XjHSHtJ2ggsIimATe-95EOpNcnIg3cYKoleIDFZ6jBSWn76pnocov22qEYSNZccxF04SQIcnSSyiXN6LKblPM-UYaeZIC5T0P1J-v6GYi6c9MwsCH2hp7rGDwqLKDNBOKcincliNq1CAGhga9q48cOSaZOr0ZzOpi56BCH6uREH09K2HRvLVFTz_P8Enxo', credits: 4, days: 'Mon / Wed', time: '09:00 AM - 10:30 AM', status: 'Active', color: 'blue' },
    { id: 2, name: 'Physics II', code: 'PHYS-202', teacher: 'Prof. Sarah Jenkins', teacherImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP_8Yv4fh-L1CZTqh2TtuyooDX1NHW4EA_GAIzwDxaZauHsYPFkGlEGV4u3MlybK5Ou_AwCCCtcKqIsIighd7GRnu2byDVTjKiDSbTCxXMy75D53OgE6TKJB9fI3FDFUyT6Nbb06FFJuIgfuunQmRg1-TLDhNyg_a5K1kZelnkDFXqVx6uOfnYfj4Dh7TJHcUZjSHd1ofAN9lJqB_26PHFJhwuPHjEtODE7KdsScF25SxGlhqutL8QeXxzEzXgdqifEqCJBh7NX_s', credits: 3, days: 'Tue / Thu', time: '11:00 AM - 12:30 PM', status: 'Active', color: 'purple' },
    { id: 3, name: 'World History', code: 'HIST-105', teacher: 'James Wilson', teacherImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDynBaADfL4zNl6-9RQFKyeXsJg_aPsqoNPcg9kdGzrl77oFJeyP1PyUQIW3fJyIu_k3QAO_feGb5XQwNI9_crR8TXaUwH-GogGw4HzX71BEiYe0ZCQO7EBx7xn-npNK8kqw_qyqhY6WqiZSFCo0dYwbqnPdbb6Bl3Of6L6RWKg4aganpz25PnrEDqSP96q-ByCTtiNKswyKKQnA9cKG04RHUuzS5FrflXkm06goj_kuODXsj-6n1pOPEw4TGU1p6wC6WaT4aMGGqI', credits: 2, days: 'Friday', time: '10:00 AM - 12:00 PM', status: 'Inactive', color: 'amber' },
    { id: 4, name: 'Computer Science', code: 'CS-301', teacher: 'Linda Chen', teacherImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9XEUyCUzdD5vD5uujWolC9DMloBe15ngjANNqyktoifqpC9pdtFGRW4suRPi56MW1tBUaEM7ky3eQWvSZMt8irxLTf7GhAZ-elfgymJmbKc3yEtJZy72CuHVfL1TASKPKXd7x2OMk-jEbX_PTMPNP1JC98cVVyRdjhpZeKgN3MWmD1AFPzLQRKPFHEqRpyhANQnAdwyoUlJnwUmOu9K32ZWIMvSzi_woE-DnmQnWY1pebL52m98espNrp17NS8_RQ1U51UWQRo8k', credits: 4, days: 'Mon / Wed', time: '02:00 PM - 03:30 PM', status: 'Active', color: 'emerald' }
];

let subjects = JSON.parse(localStorage.getItem('edu_subjects')) || DEFAULT_SUBJECTS;

// 2. Selectors
const tableBody = document.querySelector('tbody');
const searchInput = document.querySelector('input[placeholder="Search subjects..."]');
const totalSubjectsEl = document.querySelector('.grid > div:nth-child(1) h3');
const activeSubjectsEl = document.querySelector('.grid > div:nth-child(2) h3');
const addBtn = document.querySelector('header button');

// 3. Render function
function renderSubjects(dataToRender = subjects) {
    tableBody.innerHTML = '';
    
    dataToRender.forEach(subject => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-primary/5 transition-colors';
        row.innerHTML = `
            <td class="px-6 py-5">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-lg bg-${subject.color}-100 dark:bg-${subject.color}-900/30 text-${subject.color}-600 flex items-center justify-center font-bold">
                        ${subject.name.charAt(0)}
                    </div>
                    <div>
                        <div class="font-bold text-slate-900 dark:text-slate-100">${subject.name}</div>
                        <div class="text-xs text-slate-500">${subject.code}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-5">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                        <img src="${subject.teacherImg}" alt="Teacher" class="w-full h-full object-cover">
                    </div>
                    <span class="text-sm font-medium">${subject.teacher}</span>
                </div>
            </td>
            <td class="px-6 py-5 text-center">
                <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-xs">${subject.credits}</span>
            </td>
            <td class="px-6 py-5">
                <div class="flex flex-col gap-1">
                    <span class="text-sm font-medium">${subject.days}</span>
                    <span class="text-xs text-slate-500">${subject.time}</span>
                </div>
            </td>
            <td class="px-6 py-5">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    subject.status === 'Active' 
                    ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' 
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                }">
                    ${subject.status}
                </span>
            </td>
            <td class="px-6 py-5 text-right">
                <div class="flex items-center justify-end gap-2">
                    <button onclick="editSubject(${subject.id})" class="p-2 text-slate-400 hover:text-primary transition-colors rounded-lg hover:bg-primary/10" title="Edit">
                        <span class="material-symbols-outlined text-xl">edit</span>
                    </button>
                    <button onclick="deleteSubject(${subject.id})" class="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-500/10" title="Delete">
                        <span class="material-symbols-outlined text-xl">delete</span>
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
    
    updateStats();
}

// 4. Update Stats
function updateStats() {
    totalSubjectsEl.textContent = subjects.length;
    activeSubjectsEl.textContent = subjects.filter(s => s.status === 'Active').length;
    localStorage.setItem('edu_subjects', JSON.stringify(subjects));
}

// 5. Search Logic
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = subjects.filter(s => 
        s.name.toLowerCase().includes(term) || 
        s.teacher.toLowerCase().includes(term) ||
        s.code.toLowerCase().includes(term)
    );
    renderSubjects(filtered);
});

// 6. Delete Logic
window.deleteSubject = (id) => {
    if(confirm('Bạn có chắc chắn muốn xóa môn học này?')) {
        subjects = subjects.filter(s => s.id !== id);
        renderSubjects();
    }
};

// 7. Add Logic (Simple Prompt version)
// Lưu ý: Trong thực tế bạn nên tạo một Modal HTML thay vì prompt
addBtn.addEventListener('click', () => {
    const name = prompt('Nhập tên môn học:');
    if (!name) return;
    
    const newSubject = {
        id: Date.now(),
        name: name,
        code: 'NEW-' + Math.floor(Math.random() * 900 + 100),
        teacher: 'New Instructor',
        teacherImg: 'https://ui-avatars.com/api/?name=' + name,
        credits: 3,
        days: 'TBD',
        time: 'TBD',
        status: 'Active',
        color: 'blue'
    };
    
    subjects.push(newSubject);
    renderSubjects();
});

// 8. Edit Logic (Placeholder)
window.editSubject = (id) => {
    const subject = subjects.find(s => s.id === id);
    const newName = prompt('Chỉnh sửa tên môn học:', subject.name);
    if(newName) {
        subject.name = newName;
        renderSubjects();
    }
};

// Khởi chạy lần đầu
renderSubjects();