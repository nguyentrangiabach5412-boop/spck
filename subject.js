window.addEventListener("DOMContentLoaded", () => {
  const storageKey = "edu_manage_subjects"
  const tableBody = document.querySelector("tbody.divide-y")
  const addButton = document.querySelector("header button.bg-primary")
  const mobileAddBtn = document.querySelector("button.fixed")
  const searchInput = document.querySelector('header input[placeholder="Search subjects..."]')

  if (!tableBody) {
    console.error("Không tìm thấy tbody.divide-y trong manage.html")
    return
  }

  const modal = createModal()
  const modalForm = modal.querySelector("form")
  const nameInput = modal.querySelector("#subject-name")
  const teacherInput = modal.querySelector("#subject-teacher")
  const creditsInput = modal.querySelector("#subject-credits")
  const scheduleInput = modal.querySelector("#subject-schedule")
  const statusInput = modal.querySelector("#subject-status")
  const titleText = modal.querySelector("#modal-title")
  const saveBtn = modal.querySelector("#save-subject-btn")
  const cancelBtn = modal.querySelector("#close-modal-btn")

  let subjects = loadSubjects()
  let editingId = null
  let currentFilter = ""

  renderSubjects(subjects)

  if (addButton) addButton.addEventListener("click", () => openModal("add"))
  if (mobileAddBtn) mobileAddBtn.addEventListener("click", () => openModal("add"))

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      currentFilter = event.target.value.trim().toLowerCase()
      renderSubjects(subjects)
    })
  }

  tableBody.addEventListener("click", (event) => {
    const editButton = event.target.closest("button[title='Edit']")
    const deleteButton = event.target.closest("button[title='Delete']")

    if (editButton) {
      const id = editButton.dataset.id
      const subject = subjects.find((item) => item.id === id)
      if (subject) openModal("edit", subject)
    }

    if (deleteButton) {
      const id = deleteButton.dataset.id
      if (!id) return
      const subject = subjects.find((item) => item.id === id)
      if (!subject) return
      if (confirm(`Xóa môn học "${subject.name}"?`)) {
        subjects = subjects.filter((item) => item.id !== id)
        saveSubjects(subjects)
        renderSubjects(subjects)
      }
    }
  })

  cancelBtn.addEventListener("click", hideModal)

  modalForm.addEventListener("submit", (event) => {
    event.preventDefault()

    const name = nameInput.value.trim()
    const teacher = teacherInput.value.trim()
    const credits = creditsInput.value.trim()
    const schedule = scheduleInput.value.trim()
    const status = statusInput.value

    if (!name || !teacher || !credits || !schedule) {
      alert("Vui lòng điền đầy đủ thông tin.")
      return
    }

    if (editingId) {
      subjects = subjects.map((item) =>
        item.id === editingId
          ? { ...item, name, teacher, credits, schedule, status }
          : item
      )
    } else {
      subjects.push({
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        name,
        teacher,
        credits,
        schedule,
        status,
      })
    }

    saveSubjects(subjects)
    renderSubjects(subjects)
    hideModal()
  })

  function loadSubjects() {
    const raw = localStorage.getItem(storageKey)
    if (!raw) {
      const defaultSubjects = [
        {
          id: "math-101",
          name: "Mathematics",
          teacher: "Dr. Aris Thorne",
          credits: "4",
          schedule: "Mon / Wed • 09:00 AM - 10:30 AM",
          status: "Active",
        },
        {
          id: "phys-202",
          name: "Physics II",
          teacher: "Prof. Sarah Jenkins",
          credits: "3",
          schedule: "Tue / Thu • 11:00 AM - 12:30 PM",
          status: "Active",
        },
        {
          id: "hist-105",
          name: "World History",
          teacher: "James Wilson",
          credits: "2",
          schedule: "Friday • 10:00 AM - 12:00 PM",
          status: "Inactive",
        },
        {
          id: "cs-301",
          name: "Computer Science",
          teacher: "Linda Chen",
          credits: "4",
          schedule: "Mon / Wed • 02:00 PM - 03:30 PM",
          status: "Active",
        },
      ]
      localStorage.setItem(storageKey, JSON.stringify(defaultSubjects))
      return defaultSubjects
    }

    try {
      return JSON.parse(raw)
    } catch (error) {
      console.error("Lỗi đọc dữ liệu môn học:", error)
      return []
    }
  }

  function saveSubjects(data) {
    localStorage.setItem(storageKey, JSON.stringify(data))
  }

  function renderSubjects(data) {
    const filtered = currentFilter
      ? data.filter((item) => item.name.toLowerCase().includes(currentFilter))
      : data

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" class="px-6 py-5 text-center text-slate-500">Chưa có môn học phù hợp.</td>
        </tr>
      `
      return
    }

    tableBody.innerHTML = ""
    filtered.forEach((subject) => {
      const row = document.createElement("tr")
      row.className = "hover:bg-primary/5 transition-colors"
      row.innerHTML = `
        <td class="px-6 py-5">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center font-bold">${subject.name.charAt(0).toUpperCase()}</div>
            <div>
              <div class="font-bold text-slate-900 dark:text-slate-100">${subject.name}</div>
              <div class="text-xs text-slate-500">${subject.id.toUpperCase()}</div>
            </div>
          </div>
        </td>
        <td class="px-6 py-5">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs font-semibold">${subject.teacher
              .split(" ")
              .map((part) => part.charAt(0))
              .join("")
              .toUpperCase()}</div>
            <span class="text-sm font-medium">${subject.teacher}</span>
          </div>
        </td>
        <td class="px-6 py-5 text-center">
          <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-xs">${subject.credits}</span>
        </td>
        <td class="px-6 py-5">
          <div class="flex flex-col gap-1">
            <span class="text-sm font-medium">${subject.schedule.split("•")[0].trim()}</span>
            <span class="text-xs text-slate-500">${subject.schedule.split("•")[1]?.trim() || ""}</span>
          </div>
        </td>
        <td class="px-6 py-5">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
            subject.status === "Active"
              ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
              : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
          }">
            ${subject.status}
          </span>
        </td>
        <td class="px-6 py-5 text-right">
          <div class="flex items-center justify-end gap-2">
            <button data-id="${subject.id}" title="Edit" class="p-2 text-slate-400 hover:text-primary transition-colors rounded-lg hover:bg-primary/10">
              <span class="material-symbols-outlined text-xl">edit</span>
            </button>
            <button data-id="${subject.id}" title="Delete" class="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-500/10">
              <span class="material-symbols-outlined text-xl">delete</span>
            </button>
          </div>
        </td>
      `
      tableBody.appendChild(row)
    })
  }

  function openModal(mode, subject = null) {
    editingId = mode === "edit" && subject ? subject.id : null
    titleText.textContent = mode === "edit" ? "Sửa môn học" : "Thêm môn học"
    saveBtn.textContent = mode === "edit" ? "Lưu thay đổi" : "Thêm môn học"

    nameInput.value = subject?.name || ""
    teacherInput.value = subject?.teacher || ""
    creditsInput.value = subject?.credits || ""
    scheduleInput.value = subject?.schedule || ""
    statusInput.value = subject?.status || "Active"

    modal.classList.remove("hidden")
    modal.classList.add("flex")
  }

  function hideModal() {
    modal.classList.add("hidden")
    modal.classList.remove("flex")
    editingId = null
    modalForm.reset()
  }

  function createModal() {
    const modalElement = document.createElement("div")
    modalElement.id = "manageModal"
    modalElement.className = "fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/70 p-4"
    modalElement.innerHTML = `
      <div class="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden">
        <div class="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h3 id="modal-title" class="text-lg font-bold text-slate-900 dark:text-slate-100">Thêm môn học</h3>
          <button id="close-modal-btn" type="button" class="text-slate-500 hover:text-slate-900 dark:hover:text-white">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        <form class="space-y-4 px-6 py-5">
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2" for="subject-name">Tên môn học</label>
            <input id="subject-name" type="text" class="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-slate-100" placeholder="Ví dụ: Mathematics" required />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2" for="subject-teacher">Giảng viên</label>
            <input id="subject-teacher" type="text" class="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-slate-100" placeholder="Ví dụ: Dr. Aris Thorne" required />
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2" for="subject-credits">Tín chỉ</label>
              <input id="subject-credits" type="number" min="1" step="1" class="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-slate-100" placeholder="4" required />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2" for="subject-status">Trạng thái</label>
              <select id="subject-status" class="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-slate-100">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2" for="subject-schedule">Lịch học</label>
            <input id="subject-schedule" type="text" class="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-slate-100" placeholder="Mon / Wed • 09:00 AM - 10:30 AM" required />
          </div>
          <div class="flex items-center justify-end gap-3">
            <button type="button" id="close-modal-btn" class="px-4 py-2 rounded-2xl border border-slate-300 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">Hủy</button>
            <button type="submit" id="save-subject-btn" class="px-5 py-2.5 rounded-2xl bg-primary text-white hover:bg-primary/90">Lưu lại</button>
          </div>
        </form>
      </div>
    `
    document.body.appendChild(modalElement)
    return modalElement
  }
})