import { signUp, signInWithGoogle } from "./firebase/auth.js"
import { getErrorMessage } from "./firebase/ErrorMessage.js"
import { userSession } from "./userSession.js"

const $ = document.querySelector.bind(document)

const btn = $("#signup-btn")
const googleBtn = $("#google-btn")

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
} else {
  console.warn("Không tìm thấy nút Google signup")
}

if (btn) {
  btn.addEventListener("click", async () => {
    const fullnameInput = $('input[name="fullname"]')
    const emailInput = $('input[name="email"]') || $('input[name="username"]')
    const passwordInput = $('input[name="password"]')
    const confirmPasswordInput = $('input[name="confirmPassword"]')
    const termsInput = $("#terms")

    if (!fullnameInput || !emailInput || !passwordInput || !confirmPasswordInput || !termsInput) {
      alert("Thiếu trường dữ liệu đăng ký")
      return
    }

    const fullname = fullnameInput.value.trim()
    const email = emailInput.value.trim()
    const password = passwordInput.value
    const confirmPassword = confirmPasswordInput.value
    const terms = termsInput.checked

    if (!fullname || !email || !password || !confirmPassword) {
      alert("Nhập thiếu")
      return
    }

    if (password !== confirmPassword) {
      alert("Mật khẩu không khớp")
      return
    }

    if (!terms) {
      alert("Chưa đồng ý điều khoản")
      return
    }

    try {
      btn.disabled = true
      btn.innerText = "Loading..."

      const role_id = 2
      const user = await signUp(email, password, role_id, fullname)

      userSession.saveSession(user, {
        role_id,
        fullname
      })

      alert("Đăng ký thành công")
      window.location.href = "login.html"
    } catch (e) {
      console.error("Lỗi đăng ký:", e)
      alert(getErrorMessage(e.code))
    } finally {
      btn.disabled = false
      btn.innerText = "Sign Up"
    }
  })
} else {
  console.error("Không tìm thấy nút đăng ký")
}