console.log("LOGIN JS RUNNING")

import { signIn, signInWithGoogle } from "./firebase/auth.js"
import { getErrorMessage } from "./firebase/ErrorMessage.js"
import { userSession } from "./userSession.js"

const $ = document.querySelector.bind(document)

const form = $("#login-form")
const googleBtn = $("#google-btn")

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const email = $("#email").value.trim()
    const password = $("#password").value.trim()

    if (!email || !password) {
      alert("Vui lòng nhập đầy đủ thông tin")
      return
    }

    try {
      const user = await signIn(email, password)
      userSession.saveSession(user)
      alert("Đăng nhập thành công")
      window.location.href = "dashboard.html"
    } catch (e) {
      console.error("Lỗi đăng nhập:", e)
      alert(getErrorMessage(e.code))
    }
  })
} else {
  console.error("Không tìm thấy form đăng nhập")
}

if (googleBtn) {
  googleBtn.addEventListener("click", async () => {
    try {
      googleBtn.disabled = true
      googleBtn.innerText = "Loading..."

      const user = await signInWithGoogle()
      userSession.saveSession(user)
      alert("Đăng nhập Google thành công")
      window.location.href = "dashboard.html"
    } catch (e) {
      console.error("Lỗi Google login:", e)
      alert("Lỗi Google login")
    } finally {
      googleBtn.disabled = false
      googleBtn.innerText = "Continue with Google"
    }
  })
}