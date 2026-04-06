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

async function loadVCTData() {
    try {
        const res = await fetch(`${API_URL}/vcts`);
        const result = await res.json();

        if (!result.success || result.data.length === 0) return;

        const item = result.data[0];
        const container = document.getElementById("iot-dashboard");

        // warna status dinamis
        const statusColor = item.status === "normal" ? "#00c853" : "#ff5252";

        container.innerHTML = `
            <div class="dashboard-header">
                <h2>Ebike Live Monitoring</h2>
                <span class="status" style="background:${statusColor}">
                    ${item.status}
                </span>
            </div>

            <div class="dashboard-grid">
                <div class="box">
                    <span>⚡ Voltage</span>
                    <h1>${item.voltage}</h1>
                    <small>Volt</small>
                </div>

                <div class="box">
                    <span>🔌 Current</span>
                    <h1>${item.current}</h1>
                    <small>Ampere</small>
                </div>

                <div class="box">
                    <span>🌡 Temperature</span>
                    <h1>${item.temperature}</h1>
                    <small>°C</small>
                </div>

                <div class="box">
                    <span>🚴 Speed</span>
                    <h1>${item.speed}</h1>
                    <small>km/h</small>
                </div>
            </div>

            <div class="dashboard-footer">
                <div>📍 ${item.latitude}, ${item.longitude}</div>
                <div>${new Date(item.created_at).toLocaleString()}</div>
            </div>
        `;

    } catch (err) {
        console.error("Load error:", err);
    }
}

function openMaps() {
    window.open('maps.html', '_blank');
}

// load pertama
loadVCTData();

// auto refresh tiap 1 detik (realtime feel)
setInterval(loadVCTData, 1000);