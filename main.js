import { db } from "./firebase/firebase-config.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const materialsList = document.getElementById("materials-list");

async function loadMaterials() {
    const querySnapshot = await getDocs(collection(db, "materials"));

    querySnapshot.forEach((doc) => {
        const data = doc.data();

        const div = document.createElement("div");
        div.innerHTML = `
            <h3>📘 Tài liệu</h3>
            <p>Tiếng Anh: <a href="${data["tai lieu tieng anh"]}" target="_blank">Link</a></p>
            <p>Toán: <a href="${data["tai lieu toan"]}" target="_blank">Link</a></p>
            <p>Văn: <a href="${data["tai lieu van"]}" target="_blank">Link</a></p>
            <hr>
        `;

        materialsList.appendChild(div);
    });
}

loadMaterials();