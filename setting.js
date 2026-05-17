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
/**
 * EduManage - Settings Logic
 * Tính năng: Thay đổi Theme, Cập nhật Profile, Xử lý Toggles
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. CHẾ ĐỘ GIAO DIỆN (DARK/LIGHT MODE)
    const lightModeBtn = document.querySelector('button:has(span:contains("Light"))');
    const darkModeBtn = document.querySelector('button:has(span:contains("Dark"))');
    const htmlElement = document.documentElement;

    // Hàm chuyển đổi theme
    const setTheme = (isDark) => {
        if (isDark) {
            htmlElement.classList.add('dark');
            darkModeBtn.classList.add('border-primary');
            darkModeBtn.classList.remove('border-transparent');
            lightModeBtn.classList.remove('border-primary');
            lightModeBtn.classList.add('border-transparent');
            localStorage.setItem('theme', 'dark');
        } else {
            htmlElement.classList.remove('dark');
            lightModeBtn.classList.add('border-primary');
            lightModeBtn.classList.remove('border-transparent');
            darkModeBtn.classList.remove('border-primary');
            darkModeBtn.classList.add('border-transparent');
            localStorage.setItem('theme', 'light');
        }
    };

    lightModeBtn.addEventListener('click', () => setTheme(false));
    darkModeBtn.addEventListener('click', () => setTheme(true));

    // Kiểm tra theme đã lưu trong máy người dùng
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') setTheme(true);

    // 2. CẬP NHẬT THÔNG TIN CÁ NHÂN (PROFILE)
    const saveProfileBtn = document.querySelector('button:contains("Save Profile")');
    const discardBtn = document.querySelector('button:contains("Discard")');
    const profileInputs = {
        firstName: document.querySelector('input[value="Alex"]'),
        lastName: document.querySelector('input[value="Johnson"]'),
        email: document.querySelector('input[type="email"]')
    };

    saveProfileBtn.addEventListener('click', () => {
        const userData = {
            firstName: profileInputs.firstName.value,
            lastName: profileInputs.lastName.value,
            email: profileInputs.email.value
        };

        // Giả lập lưu vào Database
        console.log('Saving User Data:', userData);
        
        // Hiệu ứng phản hồi cho người dùng
        saveProfileBtn.innerText = 'Saving...';
        saveProfileBtn.disabled = true;

        setTimeout(() => {
            saveProfileBtn.innerText = 'Save Profile';
            saveProfileBtn.disabled = false;
            alert('Profile updated successfully!');
        }, 800);
    });

    discardBtn.addEventListener('click', () => {
        if(confirm('Are you sure you want to discard changes?')) {
            location.reload(); // Hoặc reset lại các trường input
        }
    });

    // 3. THAY ĐỔI ẢNH ĐẠI DIỆN (AVATAR)
    const changePhotoBtn = document.querySelector('button:contains("Change Photo")');
    const avatarContainer = document.querySelector('.h-24.w-24');

    changePhotoBtn.addEventListener('click', () => {
        // Tạo một input file ẩn để chọn ảnh
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*';
        
        fileInput.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    avatarContainer.style.backgroundImage = `url('${event.target.result}')`;
                };
                reader.readAsDataURL(file);
            }
        };
        fileInput.click();
    });

    // 4. QUẢN LÝ THÔNG BÁO (TOGGLES)
    const toggles = document.querySelectorAll('input[type="checkbox"]');
    
    toggles.forEach(toggle => {
        toggle.addEventListener('change', (e) => {
            const settingName = e.target.closest('div').querySelector('p').innerText;
            const status = e.target.checked ? 'Enabled' : 'Disabled';
            console.log(`${settingName}: ${status}`);
            
            // Có thể thêm Toast notification nhỏ ở đây
        });
    });
});