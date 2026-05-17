/**
 * EduManage - Academic Schedule Logic
 * Tính năng: Chuyển đổi View, Tìm kiếm lớp học, Xử lý Event
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Khởi tạo dữ liệu mẫu (Mock Data)
    const scheduleData = [
        { id: 1, day: 'Monday', time: '09:00 AM', subject: 'Mathematics', title: 'Calculus II', room: '302', teacher: 'Dr. Aris', color: 'blue' },
        { id: 2, day: 'Wednesday', time: '09:00 AM', subject: 'Physics II', title: 'Quantum Theory', room: '105', teacher: 'Prof. Miller', color: 'purple' },
        { id: 3, day: 'Friday', time: '09:00 AM', subject: 'World History', title: 'The Renaissance', room: '210', teacher: 'Dr. Smith', color: 'amber' },
        { id: 4, day: 'Tuesday', time: '11:00 AM', subject: 'World History', title: 'Global Trade', room: '210', teacher: 'Dr. Smith', color: 'amber' },
        { id: 5, day: 'Thursday', time: '11:00 AM', subject: 'Mathematics', title: 'Linear Algebra', room: '302', teacher: 'Dr. Aris', color: 'blue' }
    ];

    // 2. DOM Elements
    const searchInput = document.querySelector('input[placeholder="Search classes..."]');
    const tabButtons = document.querySelectorAll('.flex.border-b button');
    const addEventBtn = document.querySelector('button:has(.material-symbols-outlined:contains("add"))');
    const scheduleCards = document.querySelectorAll('tbody div[class*="border-l-4"]');

    /**
     * TÍNH NĂNG 1: CHUYỂN ĐỔI TAB (VIEW MODES)
     * Thay đổi giao diện giữa Weekly, Monthly và List
     */
    const handleTabSwitch = (e) => {
        // Xóa style active cũ
        tabButtons.forEach(btn => {
            btn.classList.remove('border-primary', 'text-primary', 'font-semibold');
            btn.classList.add('border-transparent', 'text-slate-500', 'font-medium');
        });

        // Thêm style active mới
        const clickedTab = e.currentTarget;
        clickedTab.classList.remove('border-transparent', 'text-slate-500', 'font-medium');
        clickedTab.classList.add('border-primary', 'text-primary', 'font-semibold');

        // Log để debug hoặc tích hợp router sau này
        console.log(`Switched to: ${clickedTab.innerText}`);
    };

    tabButtons.forEach(tab => tab.addEventListener('click', handleTabSwitch));

    /**
     * TÍNH NĂNG 2: TÌM KIẾM LỚP HỌC (REAL-TIME SEARCH)
     * Lọc các thẻ lớp học dựa trên tên môn, phòng hoặc giáo viên
     */
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();

        scheduleCards.forEach(card => {
            const content = card.innerText.toLowerCase();
            const parentCell = card.parentElement;

            if (content.includes(searchTerm)) {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
                card.style.display = 'block';
            } else {
                card.style.opacity = '0.3'; // Làm mờ các lớp không khớp
                // Nếu muốn ẩn hẳn thì dùng: card.style.display = 'none';
            }
        });
    });

    /**
     * TÍNH NĂNG 3: THÊM SỰ KIỆN (ADD EVENT)
     * Hiển thị thông báo hoặc mở modal nhập liệu
     */
    addEventBtn.addEventListener('click', () => {
        // Ở phiên bản này chúng ta dùng prompt đơn giản, 
        // bạn có thể nâng cấp thành một Modal HTML chuyên nghiệp sau.
        const eventName = prompt("Enter event name:");
        if (eventName) {
            alert(`Event "${eventName}" has been added to the queue!`);
            // Logic lưu trữ vào LocalStorage hoặc API sẽ nằm ở đây
        }
    });

    /**
     * TÍNH NĂNG 4: TỰ ĐỘNG CẬP NHẬT THÔNG SỐ (STATS)
     * Tính toán tổng giờ học dựa trên dữ liệu hiện có
     */
    const updateWeeklyStats = () => {
        const activeClassesCount = scheduleData.length;
        // Giả sử mỗi lớp là 2 tiếng
        const totalHours = activeClassesCount * 2;

        // Cập nhật lên giao diện
        const hourDisplay = document.querySelector('.grid div:nth-child(1) .text-xl');
        const classDisplay = document.querySelector('.grid div:nth-child(2) .text-xl');

        if (hourDisplay) hourDisplay.innerText = `${totalHours} Hours`;
        if (classDisplay) classDisplay.innerText = `${activeClassesCount} Classes`;
    };

    // Khởi chạy
    updateWeeklyStats();
});