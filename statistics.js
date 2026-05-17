// statistics.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dữ liệu giả lập (Mock Data)
    const statsData = {
        gpa: 3.85,
        attendance: 94,
        totalCredits: 104,
        rank: 12,
        subjectPerformance: [
            { name: "Computer Science", score: 98 },
            { name: "Applied Mathematics", score: 85 },
            { name: "Organic Chemistry", score: 72 },
            { name: "Economics", score: 92 }
        ]
    };

    // 2. Hàm cập nhật biểu đồ tròn (Attendance Donut Chart)
    const updateAttendanceChart = (percent) => {
        const circle = document.querySelector('.stroke-primary');
        if (circle) {
            // Công thức: stroke-dasharray = "tỉ_lệ 100"
            circle.setAttribute('stroke-dasharray', `${percent} 100`);
        }
    };

    // 3. Hàm xử lý tìm kiếm trong Dashboard
    const setupSearch = () => {
        const searchInput = document.querySelector('input[placeholder*="Search analytics"]');
        const tableRows = document.querySelectorAll('tbody tr');

        searchInput?.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            
            tableRows.forEach(row => {
                const text = row.innerText.toLowerCase();
                row.style.display = text.includes(term) ? '' : 'none';
            });
        });
    };

    // 4. Xử lý bộ lọc Năm học (Year Filter)
    const setupFilters = () => {
        const yearSelect = document.querySelector('select');
        yearSelect?.addEventListener('change', (e) => {
            console.log(`Filtering data for: ${e.target.value}`);
            // Tại đây bạn có thể gọi API hoặc cập nhật lại mảng dữ liệu
            alert(`Tính năng lọc cho ${e.target.value} đang được cập nhật!`);
        });
    };

    // 5. Chức năng Nút "Apply for Scholarship"
    const setupScholarshipButton = () => {
        const applyBtn = document.querySelector('button:contains("Apply for Scholarship")') 
                         || document.querySelector('.bg-white.text-primary.font-bold');
        
        applyBtn?.addEventListener('click', () => {
            if (statsData.gpa >= 3.5) {
                alert("Chúc mừng! Hồ sơ của bạn đủ điều kiện. Hệ thống đang chuyển hướng...");
            } else {
                alert("Rất tiếc, bạn cần GPA tối thiểu 3.5 để đăng ký.");
            }
        });
    };

    // Khởi tạo các chức năng
    updateAttendanceChart(statsData.attendance);
    setupSearch();
    setupFilters();
    setupScholarshipButton();

    console.log("EduManage Statistics Module Loaded Successfully!");
});