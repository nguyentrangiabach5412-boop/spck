window.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("addSubjectModal")
  const openBtn = document.getElementById("openModalBtn")
  const closeBtn = document.getElementById("closeModalBtn")
  const saveBtn = document.getElementById("saveSubjectBtn")

  const nameInput = document.getElementById("subjectName")
  const descInput = document.getElementById("subjectDesc")
  const linkInput = document.getElementById("subjectLink")

  const container = document.querySelector(".grid")

  if (!container) {
    console.error("Không tìm thấy container .grid để hiển thị môn học")
    return
  }

  if (openBtn && modal) {
    openBtn.addEventListener("click", () => {
      modal.classList.remove("hidden")
      modal.classList.add("flex")
    })
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.classList.add("hidden")
    })
  }

  if (saveBtn && nameInput && descInput && linkInput && modal) {
    saveBtn.addEventListener("click", () => {
      const name = nameInput.value.trim()
      const desc = descInput.value.trim()
      const link = linkInput.value.trim()

      if (!name) {
        alert("Vui lòng nhập tên môn!")
        return
      }

      const subject = { name, desc, link }

      renderSubject(subject)
      saveToLocal(subject)

      nameInput.value = ""
      descInput.value = ""
      linkInput.value = ""

      modal.classList.add("hidden")
    })
  }

  function renderSubject(sub) {
    const card = document.createElement("div")
    card.className = "bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm"

    card.innerHTML = `
      <h5 class="font-bold text-sm">${sub.name}</h5>
      <p class="text-xs text-slate-500 mt-1">${sub.desc}</p>
      ${sub.link ? `<a href="${sub.link}" target="_blank" class="text-blue-500 text-xs mt-2 inline-block">Tài liệu</a>` : ""}
    `

    container.appendChild(card)
  }

  function saveToLocal(subject) {
    const subjects = JSON.parse(localStorage.getItem("subjects")) || []
    subjects.push(subject)
    localStorage.setItem("subjects", JSON.stringify(subjects))
  }

  const subjects = JSON.parse(localStorage.getItem("subjects")) || []
  subjects.forEach((sub) => renderSubject(sub))
})