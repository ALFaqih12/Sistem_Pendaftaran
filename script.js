let pendaftarData = [];

        // 2. Element Selectors
        const registrationForm = document.getElementById('registrationForm');
        const btnReset = document.getElementById('btnReset');
        const dataTableBody = document.getElementById('dataTableBody');
        const currentDateDisplay = document.getElementById('currentDateDisplay');

        // Stats Elements
        const statTotal = document.getElementById('statTotal');
        const statLulus = document.getElementById('statLulus');
        const statCadangan = document.getElementById('statCadangan');
        const statGagal = document.getElementById('statGagal');

        // 3. Set Current Date Display
        const dateOptions = { year: 'numeric', month: 'long' };
        currentDateDisplay.innerText = new Date().toLocaleDateString('id-ID', dateOptions);

        // 4. Handle Form Submission
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Collect Form Values
            const no = document.getElementById('inputNoData').value;
            const kode = document.getElementById('inputKode').value;
            const nama = document.getElementById('inputNama').value;
            const gender = document.querySelector('input[name="gender"]:checked').value;
            const pekerjaan = document.getElementById('inputPekerjaan').value;
            const tempatLahir = document.getElementById('inputTempatLahir').value;
            const tanggalLahir = document.getElementById('inputTanggalLahir').value;
            
            const mtk = parseFloat(document.getElementById('nilaiMTK').value);
            const english = parseFloat(document.getElementById('nilaiEnglish').value);
            const umum = parseFloat(document.getElementById('nilaiUmum').value);

            // Calculation Logic
            const rataRata = ((mtk + english + umum) / 3).toFixed(2);
            let status = "";
            let statusClass = "";

            if (rataRata >= 70) {
                status = "Lulus";
                statusClass = "badge badge-success";
            } else if (rataRata >= 60) {
                status = "Cadangan";
                statusClass = "badge badge-warning";
            } else {
                status = "Tidak Lulus";
                statusClass = "badge badge-error";
            }

            // Create Participant Object
            const participant = {
                no, kode, nama, gender, tempatLahir, mtk, english, umum, 
                rata: rataRata, 
                status, 
                statusClass
            };

            // Update State
            pendaftarData.push(participant);

            // Refresh UI
            renderTable();
            updateStatistics();
            registrationForm.reset();
        });

        // 5. Handle Reset
        btnReset.addEventListener('click', function() {
            if(confirm("Apakah Anda yakin ingin mengosongkan formulir?")) {
                registrationForm.reset();
            }
        });

        // 6. Function to Render Table
        function renderTable() {
            if (pendaftarData.length === 0) {
                dataTableBody.innerHTML = `<tr><td colspan="10" style="text-align: center; padding: 40px; color: var(--on-surface-variant);">Belum ada data pendaftar.</td></tr>`;
                return;
            }

            // Map data to table rows
            dataTableBody.innerHTML = pendaftarData.map(p => `
                <tr>
                    <td>${p.no}</td>
                    <td style="font-weight: 600; color: var(--primary);">${p.kode}</td>
                    <td style="font-weight: 600;">${p.nama}</td>
                    <td>${p.gender === 'Laki-Laki' ? 'L' : 'P'}</td>
                    <td>${p.tempatLahir}</td>
                    <td>${p.mtk}</td>
                    <td>${p.english}</td>
                    <td>${p.umum}</td>
                    <td style="font-weight: 700;">${p.rata}</td>
                    <td><span class="${p.statusClass}">${p.status}</span></td>
                </tr>
            `).join('');
        }

        // 7. Function to Update Stats
        function updateStatistics() {
            const total = pendaftarData.length;
            const lulus = pendaftarData.filter(p => p.status === "Lulus").length;
            const cadangan = pendaftarData.filter(p => p.status === "Cadangan").length;
            const gagal = pendaftarData.filter(p => p.status === "Tidak Lulus").length;

            statTotal.innerText = total;
            statLulus.innerText = lulus;
            statCadangan.innerText = cadangan;
            statGagal.innerText = gagal;
        }