import { auth, db } from "./firebase-config.js"
import {
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.1/firebase-auth.js"
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.12.1/firebase-auth.js"
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.12.1/firebase-firestore.js"

import { userSession } from "../userSession.js"

// ✅ SIGN UP
export async function signUp(email, password, role_id, fullname) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    )

    const userData = {
      email,
      role_id: role_id,
      fullname: fullname,
      password:password
    }

    await addDoc(collection(db, "users"), userData)

    return userCredential.user
  } catch (error) {
    console.error("Lỗi đăng ký:", error.message)
    throw error
  }
}

// 🔍 LẤY USER
async function getUserInfoFromFirestore(email) {
  try {
    const q = query(collection(db, "users"), where("email", "==", email))
    const querySnapshot = await getDocs(q)

    if (!querySnapshot.empty) {
      const userDoc = querySnapshot.docs[0]
      return userDoc.data()
    }
    return null
  } catch (error) {
    console.error("Lỗi lấy thông tin user:", error.message)
    return null
  }
}

// ✅ SIGN IN
export async function signIn(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    )

    const q = query(collection(db, "users"), where("email", "==", email))
    const querySnapshot = await getDocs(q)

    let additionalInfo = { role_id: 2 }

    if (!querySnapshot.empty) {
      const userInfo = querySnapshot.docs[0].data()

      additionalInfo = {
        role_id: userInfo.role_id,
        fullname: userInfo.fullname
      }

      userSession.saveUserInfo(userInfo)
    }

    userSession.saveSession(userCredential.user, additionalInfo)

    return userCredential.user

  } catch (error) {
    console.error("Lỗi đăng nhập:", error.message)
    throw error
  }
}

// ✅ SIGN OUT
export async function signOutUser() {
  try {
    await signOut(auth)
    userSession.clearSession()
    return true
  } catch (error) {
    console.error("Lỗi đăng xuất:", error.message)
    throw error
  }
}
export async function signInWithGoogle() {
  try {
    const provider = new GoogleAuthProvider()

    const result = await signInWithPopup(auth, provider)

    const user = result.user

    // Lưu vào Firestore nếu chưa có
    const userData = {
      email: user.email,
      fullname: user.displayName,
      role_id: 2
    }

    await addDoc(collection(db, "users"), userData)

    userSession.saveSession(user, {
      role_id: 2,
      fullname: user.displayName
    })

    return user

  } catch (error) {
    console.error("Google login error:", error)
    throw error
  }
}