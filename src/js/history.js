// Copyright 2026 ariefsetyonugroho
// 
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
// 
//     https://www.apache.org/licenses/LICENSE-2.0
// 
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

let lastData = [];

async function loadTable() {
    try {
        const res = await fetch(`${API_URL}/vcts`);
        const json = await res.json();

        if (!json.success) return;

        const data = json.data;
        lastData = data;

        const tbody = document.querySelector("#history-table tbody");
        tbody.innerHTML = "";

        data.forEach(item => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${item.id}</td>
                <td>${item.voltage} V</td>
                <td>${item.current} A</td>
                <td>${item.temperature} °C</td>
                <td>${item.speed} km/h</td>
                <td>${item.status}</td>
                <td>${item.latitude}</td>
                <td>${item.longitude}</td>
                <td>${formatTime(item.created_at)}</td>
            `;

            tbody.appendChild(tr);
        });

    } catch (err) {
        console.error("Error load history:", err);
    }
}

function formatTime(time) {
    const d = new Date(time);
    return `${d.toLocaleTimeString()} - ${d.toLocaleDateString()}`;
}

loadTable();


// =========================
// EXPORT CSV
// =========================
document.getElementById("export-btn").addEventListener("click", () => {
    if (!lastData.length) {
        alert("Data kosong!");
        return;
    }

    let csv = "data:text/csv;charset=utf-8,";
    csv += "ID,Voltage,Current,Temperature,Speed,Status,Latitude,Longitude,Time\n";

    lastData.forEach(item => {
        csv += `${item.id},${item.voltage},${item.current},${item.temperature},${item.speed},${item.status},${item.latitude},${item.longitude},${formatTime(item.created_at)}\n`;
    });

    const link = document.createElement("a");
    link.href = encodeURI(csv);
    link.download = "history_ebike.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});


// =========================
// DELETE ALL DATA
// =========================
document.getElementById("delete-all-btn").addEventListener("click", async () => {
    if (!confirm("Yakin hapus semua data?")) return;

    try {
        const res = await fetch(`${BASE_URL}/vct/truncate`, {
            method: "DELETE"
        });

        const result = await res.json();

        if (result.success) {
            alert("Data berhasil dihapus!");
            loadTable();
        } else {
            alert("Gagal hapus data!");
        }

    } catch (err) {
        console.error(err);
        alert("Error delete data");
    }
});