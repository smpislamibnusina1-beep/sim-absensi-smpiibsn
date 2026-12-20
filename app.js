import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
        import { getAuth, signInAnonymously, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
        import { getFirestore, doc, getDoc, setDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

        const STORAGE_KEY = 'epresensi_guru_db_v1';
        const THEME_KEY = 'epresensi_guru_theme';

        const defaultDB = {
            school: {
                name: 'SMA Negeri 1 Nusantara',
                npsn: '20534123',
                academicYear: '2026/2027 - Semester Ganjil',
                address: 'Jl. Pendidikan No. 45, Kota Nusantara',
                headmaster: 'Drs. H. Ahmad Fauzi, M.Pd.',
                headmasterNip: '197005121995121001',
                logo: null,
                lat: -7.4726,
                lng: 112.4385,
                radius: 500,
                timeInStart: '06:30',
                timeInLate: '07:15',
                timeOutStart: '14:00',
                timeOutEnd: '17:00',
                kopSurat: null
            },
            sppdTemplate: {
                header: 'SURAT PERINTAH TUGAS',
                nomorPrefix: '800 / {NO} / 416.101 / 2026',
                dasar: 'Berdasarkan surat undangan/permohonan kegiatan dinas luar yang telah disetujui oleh Kepala Sekolah.',
                penutup: 'Demikian surat tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab dan melaporkan hasilnya setelah kegiatan selesai.'
            },
            classes: ['X-A', 'X-B', 'X-C', 'XI-IPA-1', 'XI-IPA-2', 'XI-IPS-1', 'XII-IPA-1', 'XII-IPS-1'],
            users: [
                {
                    id: 'u_admin',
                    username: 'administrator',
                    password: 'administrator',
                    role: 'admin',
                    name: 'Administrator Sistem',
                    nip: '-',
                    mapel: 'Tata Usaha / IT',
                    active: true,
                    avatar: 'https://placehold.co/150x150/1e293b/ffffff?text=ADM',
                    jamHarian: 8, jamMingguan: 40, jamBulanan: 160,
                    hariLibur: ['Sabtu']
                },
                {
                    id: 'u_kepsek',
                    username: 'kepsek',
                    password: 'kepsek123',
                    role: 'kepsek',
                    name: 'Drs. H. Ahmad Fauzi, M.Pd.',
                    nip: '197005121995121001',
                    mapel: 'Kepala Sekolah',
                    active: true,
                    avatar: 'https://placehold.co/150x150/0f766e/ffffff?text=KS',
                    jamHarian: 8, jamMingguan: 40, jamBulanan: 160,
                    hariLibur: ['Sabtu']
                },
                {
                    id: 'u_guru1',
                    username: 'guru',
                    password: 'guru123',
                    role: 'guru',
                    name: 'Budi Santoso, S.Pd.',
                    nip: '198508172010011005',
                    mapel: 'Matematika',
                    active: true,
                    avatar: 'https://placehold.co/150x150/2563eb/ffffff?text=BS',
                    jamHarian: 6, jamMingguan: 24, jamBulanan: 96,
                    hariLibur: ['Jumat']
                },
                {
                    id: 'u_guru2',
                    username: 'siti',
                    password: 'guru123',
                    role: 'guru',
                    name: 'Siti Aminah, M.Pd.',
                    nip: '198803212012122002',
                    mapel: 'Bahasa Indonesia',
                    active: true,
                    avatar: 'https://placehold.co/150x150/db2777/ffffff?text=SA',
                    jamHarian: 6, jamMingguan: 24, jamBulanan: 96,
                    hariLibur: ['Sabtu']
                }
            ],
            attendance: [
                {
                    id: 'att_1',
                    userId: 'u_guru1',
                    userName: 'Budi Santoso, S.Pd.',
                    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
                    timeIn: '06:55',
                    timeOut: '14:15',
                    status: 'Hadir',
                    location: '-7.4726, 112.4385 (Area Sekolah)',
                    selfieIn: 'https://placehold.co/200x200/2563eb/ffffff?text=Selfie+Masuk',
                    selfieOut: 'https://placehold.co/200x200/16a34a/ffffff?text=Selfie+Pulang'
                }
            ],
            teachingLogs: [
                {
                    id: 'tl_1',
                    userId: 'u_guru1',
                    userName: 'Budi Santoso, S.Pd.',
                    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
                    time: '07:30',
                    className: 'X-A',
                    subject: 'Matematika Wajib',
                    jp: 2
                }
            ],
            dinasLuar: [
                {
                    id: 'dl_1',
                    userId: 'u_guru2',
                    userName: 'Siti Aminah, M.Pd.',
                    dateStart: new Date().toISOString().split('T')[0],
                    dateEnd: new Date().toISOString().split('T')[0],
                    title: 'MGMP Bahasa Indonesia Tingkat Kabupaten',
                    location: 'SMAN 2 Mojokerto',
                    invitationFile: 'Undangan_MGMP.pdf',
                    status: 'Disetujui',
                    suratType: 'Surat Tugas',
                    nomorSurat: '800 / 001 / 416.101 / 2026',
                    rejectReason: '',
                    rejectedBy: '',
                    reportText: '',
                    reportPhoto: null
                }
            ],
            leaves: [],
            announcements: [
                {
                    id: 'ann_1',
                    sender: 'Administrator Sistem',
                    senderRole: 'admin',
                    target: 'all',
                    title: 'Selamat Datang di Sistem E-Presensi Guru',
                    content: 'Bapak/Ibu guru dimohon melakukan absensi kehadiran menggunakan foto selfie di area sekolah sebelum memulai jam mengajar di kelas.',
                    date: new Date().toISOString().split('T')[0],
                    readBy: []
                }
            ],
            gpsMode: 'auto',
            manualCoords: { lat: -7.4726, lng: 112.4385 }
        };

        function mergeWithDefaultDB(raw) {
            if (!raw || typeof raw !== 'object') return JSON.parse(JSON.stringify(defaultDB));
            return {
                ...JSON.parse(JSON.stringify(defaultDB)),
                ...raw,
                school: { ...defaultDB.school, ...(raw.school || {}) },
                sppdTemplate: { ...defaultDB.sppdTemplate, ...(raw.sppdTemplate || {}) },
                manualCoords: { ...defaultDB.manualCoords, ...(raw.manualCoords || {}) },
                classes: Array.isArray(raw.classes) ? raw.classes : defaultDB.classes,
                users: Array.isArray(raw.users) && raw.users.length > 0 ? raw.users : defaultDB.users,
                attendance: Array.isArray(raw.attendance) ? raw.attendance : defaultDB.attendance,
                teachingLogs: Array.isArray(raw.teachingLogs) ? raw.teachingLogs : defaultDB.teachingLogs,
                dinasLuar: Array.isArray(raw.dinasLuar) ? raw.dinasLuar : defaultDB.dinasLuar,
                leaves: Array.isArray(raw.leaves) ? raw.leaves : defaultDB.leaves,
                announcements: Array.isArray(raw.announcements) ? raw.announcements : defaultDB.announcements
            };
        }

        let db = mergeWithDefaultDB(JSON.parse(localStorage.getItem(STORAGE_KEY)));
        let currentUser = null;
        let activeTab = 'beranda';
        let cameraStream = null;
        let capturedSelfieData = null;
        let cloudDocRef = null;
        let cloudReady = false;
        let isApplyingRemoteSnapshot = false;
        let toastTimer = null;

        function refreshIcons() {
            if (window.lucide) {
                window.lucide.createIcons();
            }
        }

        function getTodayStr() {
            return new Date().toISOString().split('T')[0];
        }

        function getNowTimeStr() {
            const now = new Date();
            return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        }

        function updateLiveClock() {
            const el = document.getElementById('header-live-clock');
            if (!el) return;
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const datePart = now.toLocaleDateString('id-ID', options);
            const timePart = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            el.textContent = `${datePart} • ${timePart} WIB`;
        }
        setInterval(updateLiveClock, 1000);

        function showToast(message, type = 'success') {
            const el = document.getElementById('toast');
            if (!el) return;
            const isErr = type === 'error';
            el.className = `fixed top-4 right-4 left-4 sm:left-auto z-50 sm:max-w-sm rounded-2xl px-4 py-3.5 text-sm font-semibold shadow-2xl backdrop-blur-md transition-all flex items-center gap-3 border animate-page ${
                isErr
                    ? 'bg-rose-600/95 text-white border-rose-500'
                    : 'bg-emerald-600/95 text-white border-emerald-500'
            }`;
            el.innerHTML = `
                <i data-lucide="${isErr ? 'alert-circle' : 'check-circle-2'}" class="w-5 h-5 shrink-0"></i>
                <span>${message}</span>
            `;
            el.classList.remove('hidden');
            refreshIcons();
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                el.classList.add('hidden');
            }, 3200);
        }

        function openModal(title, htmlContent) {
            document.getElementById('modal-title').textContent = title;
            document.getElementById('modal-body').innerHTML = htmlContent;
            const backdrop = document.getElementById('modal-backdrop');
            backdrop.classList.remove('hidden');
            backdrop.classList.add('flex');
            refreshIcons();
        }

        function closeModal() {
            const backdrop = document.getElementById('modal-backdrop');
            backdrop.classList.add('hidden');
            backdrop.classList.remove('flex');
            document.getElementById('modal-body').innerHTML = '';
        }

        function viewSelfieModal(src, label = 'Bukti Foto') {
            openModal(label, `
                <div class="space-y-3">
                    <img src="${src}" alt="${label}" class="w-full max-h-[65vh] object-contain rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800" />
                </div>
            `);
        }

        function applySavedTheme() {
            const saved = localStorage.getItem(THEME_KEY) || 'light';
            const html = document.documentElement;
            if (saved === 'dark') {
                html.classList.add('dark');
            } else {
                html.classList.remove('dark');
            }
            updateThemeLabels();
        }

        function updateThemeLabels() {
            const isDark = document.documentElement.classList.contains('dark');
            document.querySelectorAll('.theme-label').forEach(el => {
                el.textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
            });
            document.querySelectorAll('.theme-icon').forEach(el => {
                el.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
            });
            refreshIcons();
        }

        function toggleTheme() {
            const html = document.documentElement;
            const nextDark = !html.classList.contains('dark');
            html.classList.toggle('dark', nextDark);
            localStorage.setItem(THEME_KEY, nextDark ? 'dark' : 'light');
            updateThemeLabels();
        }

        function toggleLoginPassword() {
            const input = document.getElementById('login-password');
            const icon = document.getElementById('login-eye-icon');
            if (!input || !icon) return;
            const isPass = input.type === 'password';
            input.type = isPass ? 'text' : 'password';
            icon.setAttribute('data-lucide', isPass ? 'eye-off' : 'eye');
            refreshIcons();
        }

        function toggleSidebar(forceState) {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebar-overlay');
            const isClosed = sidebar.classList.contains('-translate-x-full');
            const shouldOpen = typeof forceState === 'boolean' ? forceState : isClosed;
            sidebar.classList.toggle('-translate-x-full', !shouldOpen);
            overlay.classList.toggle('hidden', !shouldOpen);
        }

        function stopCamera() {
            if (cameraStream) {
                cameraStream.getTracks().forEach(track => track.stop());
                cameraStream = null;
            }
        }

        function calculateDistance(lat1, lon1, lat2, lon2) {
            const toRad = deg => (deg * Math.PI) / 180;
            const R = 6371000;
            const dLat = toRad(lat2 - lat1);
            const dLon = toRad(lon2 - lon1);
            const a =
                Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            return R * c;
        }

        function updateSchoolBranding() {
            const logoSrc = db.school.logo || 'https://placehold.co/96x96/2563eb/ffffff?text=LOGO';
            const loginLogo = document.getElementById('login-school-logo');
            const sideLogo = document.getElementById('sidebar-school-logo');
            const loginName = document.getElementById('login-school-name');
            const sideName = document.getElementById('sidebar-school-name');
            if (loginLogo) loginLogo.src = logoSrc;
            if (sideLogo) sideLogo.src = logoSrc;
            if (loginName) loginName.textContent = db.school.name;
            if (sideName) sideName.textContent = db.school.name;
            document.title = `E-Presensi Guru - ${db.school.name}`;
        }

        function saveDB() {
            const serialized = JSON.stringify(db);
            localStorage.setItem(STORAGE_KEY, serialized);
            if (!isApplyingRemoteSnapshot && cloudReady && cloudDocRef) {
                setDoc(cloudDocRef, { payload: serialized, updatedAt: Date.now() }).catch(err => {
                    console.error('Gagal menyimpan sinkronisasi data:', err);
                });
            }
        }

        async function initCloudSync() {
            try {
                if (typeof __firebase_config === 'undefined' || !__firebase_config) return;
                const firebaseConfig = JSON.parse(__firebase_config);
                const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
                const app = initializeApp(firebaseConfig);
                const auth = getAuth(app);
                const firestore = getFirestore(app);

                if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
                    await signInWithCustomToken(auth, __initial_auth_token);
                } else {
                    await signInAnonymously(auth);
                }

                if (!auth.currentUser) return;

                cloudDocRef = doc(firestore, 'artifacts', appId, 'public', 'data', 'epresensi_shared_state');
                const snap = await getDoc(cloudDocRef);

                if (!snap.exists()) {
                    await setDoc(cloudDocRef, { payload: JSON.stringify(db), updatedAt: Date.now() });
                } else if (snap.data()?.payload) {
                    db = mergeWithDefaultDB(JSON.parse(snap.data().payload));
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
                    updateSchoolBranding();
                    if (currentUser) refreshActiveViewAfterSync();
                }

                cloudReady = true;

                onSnapshot(cloudDocRef, docSnap => {
                    if (!docSnap.exists() || !docSnap.data()?.payload) return;
                    try {
                        const incoming = mergeWithDefaultDB(JSON.parse(docSnap.data().payload));
                        const currentSerialized = JSON.stringify(db);
                        const incomingSerialized = JSON.stringify(incoming);
                        if (currentSerialized === incomingSerialized) return;

                        isApplyingRemoteSnapshot = true;
                        db = incoming;
                        localStorage.setItem(STORAGE_KEY, incomingSerialized);
                        updateSchoolBranding();

                        if (currentUser) {
                            const updatedSelf = db.users.find(u => u.id === currentUser.id);
                            if (updatedSelf) {
                                if (!updatedSelf.active) {
                                    isApplyingRemoteSnapshot = false;
                                    showToast('Akun Anda telah dinonaktifkan oleh Administrator.', 'error');
                                    handleLogout();
                                    return;
                                }
                                currentUser = updatedSelf;
                                document.getElementById('header-user-name').textContent = currentUser.name;
                                document.getElementById('header-user-avatar').src = currentUser.avatar;
                            }
                            refreshActiveViewAfterSync();
                        }
                        isApplyingRemoteSnapshot = false;
                    } catch (err) {
                        isApplyingRemoteSnapshot = false;
                        console.error('Gagal memproses sinkronisasi data:', err);
                    }
                });
            } catch (err) {
                console.warn('Sinkronisasi cloud belum aktif, berjalan pada mode lokal:', err);
            }
        }

        function refreshActiveViewAfterSync() {
            const main = document.getElementById('main-content');
            if (!main || !currentUser) return;
            const activeEl = document.activeElement;
            if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.tagName === 'SELECT')) {
                return;
            }
            if (currentUser.role === 'admin') {
                if (activeTab === 'beranda') renderAdminBeranda(main);
                else if (activeTab === 'daftar-guru') renderAdminDaftarGuru(main);
                else if (activeTab === 'informasi') renderAdminInformasi(main);
                else if (activeTab === 'jam-mengajar') renderAdminJamMengajar(main);
                else if (activeTab === 'rekapitulasi') filterRekapTable();
                else if (activeTab === 'surat-tugas') renderAdminSuratTugas(main);
                else if (activeTab === 'kelas-rombel') renderAdminKelasRombel(main);
            } else if (currentUser.role === 'guru') {
                if (activeTab === 'beranda') renderGuruBeranda(main);
                else if (activeTab === 'absen-mengajar') renderGuruAbsenMengajar(main);
                else if (activeTab === 'dinas-luar') renderGuruDinasLuar(main);
                else if (activeTab === 'ijin-cuti') renderGuruIjinCuti(main);
                else if (activeTab === 'rekap-guru') renderGuruRekap(main);
                else if (activeTab === 'informasi-guru') renderGuruInformasi(main);
            } else if (currentUser.role === 'kepsek') {
                if (activeTab === 'beranda') renderKepsekBeranda(main);
                else if (activeTab === 'monitoring') updateMonitoringTable();
                else if (activeTab === 'persetujuan-dl') renderKepsekPersetujuanDL(main);
                else if (activeTab === 'rekapitulasi') filterRekapTable();
                else if (activeTab === 'informasi') renderAdminInformasi(main);
            }
            refreshIcons();
        }

        function quickFill(u, p) {
            document.getElementById('login-username').value = u;
            document.getElementById('login-password').value = p;
            showToast(`Akun ${u} siap masuk`);
        }

        function handleLogin(e) {
            e.preventDefault();
            const u = document.getElementById('login-username').value.trim();
            const p = document.getElementById('login-password').value;
            const found = db.users.find(item => item.username === u && item.password === p);
            if (!found) {
                showToast('Username atau password salah!', 'error');
                return;
            }
            if (!found.active) {
                showToast('Akun Anda sedang dinonaktifkan oleh Admin.', 'error');
                return;
            }
            currentUser = found;
            activeTab = 'beranda';
            document.getElementById('login-view').classList.add('hidden');
            document.getElementById('app-shell').classList.remove('hidden');

            const roleMap = { admin: 'Portal Administrator', guru: 'Portal Guru', kepsek: 'Portal Kepala Sekolah' };
            document.getElementById('sidebar-role-badge').textContent = roleMap[currentUser.role] || 'Portal';
            document.getElementById('header-user-name').textContent = currentUser.name;
            document.getElementById('header-user-sub').textContent = currentUser.mapel || roleMap[currentUser.role];
            document.getElementById('header-user-avatar').src = currentUser.avatar;

            updateLiveClock();
            buildSidebarNav();
            navigateTo('beranda');
            showToast(`Selamat datang, ${currentUser.name}`);
        }

        function handleLogout() {
            stopCamera();
            currentUser = null;
            document.getElementById('app-shell').classList.add('hidden');
            document.getElementById('login-view').classList.remove('hidden');
            document.getElementById('login-password').value = '';
            refreshIcons();
        }

        function getMenusForRole(role) {
            if (role === 'admin') {
                return [
                    { id: 'beranda', label: 'Beranda', short: 'Beranda', icon: 'layout-dashboard', mobile: true },
                    { id: 'daftar-guru', label: 'Daftar Guru', short: 'Guru', icon: 'users', mobile: true },
                    { id: 'rekapitulasi', label: 'Rekapitulasi Absensi', short: 'Rekap', icon: 'bar-chart-3', mobile: true },
                    { id: 'surat-tugas', label: 'Surat Tugas & SPPD', short: 'SPPD', icon: 'file-text', mobile: true },
                    { id: 'informasi', label: 'Informasi', short: 'Info', icon: 'megaphone', mobile: false },
                    { id: 'pengaturan-sekolah', label: 'Pengaturan Sekolah', short: 'Sekolah', icon: 'settings', mobile: false },
                    { id: 'jam-mengajar', label: 'Jam Mengajar & Libur', short: 'Jadwal', icon: 'clock', mobile: false },
                    { id: 'kelas-rombel', label: 'Kelas & Rombel', short: 'Kelas', icon: 'school', mobile: false },
                    { id: 'pengaturan-admin', label: 'Akun & Password Admin', short: 'Akun', icon: 'shield', mobile: false }
                ];
            }
            if (role === 'guru') {
                return [
                    { id: 'beranda', label: 'Beranda', short: 'Beranda', icon: 'home', mobile: true },
                    { id: 'absen-kehadiran', label: 'Absen Kehadiran', short: 'Absen', icon: 'camera', mobile: true },
                    { id: 'absen-mengajar', label: 'Absen Mengajar', short: 'Mengajar', icon: 'book-open', mobile: true },
                    { id: 'rekap-guru', label: 'Rekap Absensi', short: 'Rekap', icon: 'bar-chart-2', mobile: true },
                    { id: 'dinas-luar', label: 'Dinas Luar', short: 'Dinas', icon: 'briefcase', mobile: false },
                    { id: 'ijin-cuti', label: 'Ijin / Cuti', short: 'Ijin', icon: 'file-pen', mobile: false },
                    { id: 'informasi-guru', label: 'Informasi', short: 'Info', icon: 'bell', mobile: false },
                    { id: 'pengaturan-guru', label: 'Pengaturan Akun', short: 'Profil', icon: 'user-cog', mobile: false },
                    { id: 'pengaturan-gps', label: 'Pengaturan GPS', short: 'GPS', icon: 'map-pin', mobile: false }
                ];
            }
            return [
                { id: 'beranda', label: 'Beranda', short: 'Beranda', icon: 'layout-dashboard', mobile: true },
                { id: 'monitoring', label: 'Monitoring Guru', short: 'Monitor', icon: 'eye', mobile: true },
                { id: 'persetujuan-dl', label: 'Persetujuan Dinas Luar', short: 'Ijin DL', icon: 'check-square', mobile: true },
                { id: 'rekapitulasi', label: 'Download Rekap', short: 'Rekap', icon: 'download', mobile: true },
                { id: 'informasi', label: 'Informasi', short: 'Info', icon: 'megaphone', mobile: false }
            ];
        }

        function buildSidebarNav() {
            const nav = document.getElementById('sidebar-nav');
            const mobileNav = document.getElementById('mobile-bottom-nav');
            const menus = getMenusForRole(currentUser.role);
            
            nav.innerHTML = menus.map(m => `
                <button type="button" id="nav-btn-${m.id}" onclick="navigateTo('${m.id}')" class="w-full flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left font-medium transition text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                    <i data-lucide="${m.icon}" class="w-4 h-4 shrink-0"></i>
                    <span class="truncate">${m.label}</span>
                </button>
            `).join('');

            const mobileMenus = menus.filter(m => m.mobile);
            mobileNav.innerHTML = mobileMenus.map(m => `
                <button type="button" id="mob-btn-${m.id}" onclick="navigateTo('${m.id}')" class="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl text-slate-500 dark:text-slate-400 transition min-w-[60px]">
                    <i data-lucide="${m.icon}" class="w-5 h-5 mb-0.5"></i>
                    <span class="text-[10px] font-semibold">${m.short}</span>
                </button>
            `).join('') + `
                <button type="button" onclick="toggleSidebar(true)" class="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-blue-600 transition min-w-[60px]">
                    <i data-lucide="grid" class="w-5 h-5 mb-0.5"></i>
                    <span class="text-[10px] font-semibold">Lainnya</span>
                </button>
            `;
            refreshIcons();
        }

        function highlightActiveNav(tabId) {
            const menus = getMenusForRole(currentUser.role);
            menus.forEach(m => {
                const btn = document.getElementById(`nav-btn-${m.id}`);
                if (btn) {
                    if (m.id === tabId) {
                        btn.className = 'w-full flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left font-bold transition bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20';
                    } else {
                        btn.className = 'w-full flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left font-medium transition text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800';
                    }
                }
                const mobBtn = document.getElementById(`mob-btn-${m.id}`);
                if (mobBtn) {
                    if (m.id === tabId) {
                        mobBtn.className = 'flex flex-col items-center justify-center py-1.5 px-2 rounded-xl text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/60 transition min-w-[60px]';
                    } else {
                        mobBtn.className = 'flex flex-col items-center justify-center py-1.5 px-2 rounded-xl text-slate-500 dark:text-slate-400 transition min-w-[60px]';
                    }
                }
            });
            const activeMenu = menus.find(m => m.id === tabId);
            document.getElementById('header-page-title').textContent = activeMenu ? activeMenu.label : 'Beranda';
        }

        function navigateTo(tabId) {
            stopCamera();
            capturedSelfieData = null;
            activeTab = tabId;
            toggleSidebar(false);
            highlightActiveNav(tabId);

            const main = document.getElementById('main-content');
            main.innerHTML = '';
            
            const wrapper = document.createElement('div');
            wrapper.className = 'space-y-6 animate-page';
            main.appendChild(wrapper);

            if (currentUser.role === 'admin') {
                if (tabId === 'beranda') renderAdminBeranda(wrapper);
                else if (tabId === 'daftar-guru') renderAdminDaftarGuru(wrapper);
                else if (tabId === 'informasi') renderAdminInformasi(wrapper);
                else if (tabId === 'pengaturan-sekolah') renderAdminPengaturanSekolah(wrapper);
                else if (tabId === 'jam-mengajar') renderAdminJamMengajar(wrapper);
                else if (tabId === 'rekapitulasi') renderRekapitulasi(wrapper);
                else if (tabId === 'surat-tugas') renderAdminSuratTugas(wrapper);
                else if (tabId === 'kelas-rombel') renderAdminKelasRombel(wrapper);
                else if (tabId === 'pengaturan-admin') renderAdminPengaturanAkun(wrapper);
            } else if (currentUser.role === 'guru') {
                if (tabId === 'beranda') renderGuruBeranda(wrapper);
                else if (tabId === 'absen-kehadiran') renderGuruAbsenKehadiran(wrapper);
                else if (tabId === 'absen-mengajar') renderGuruAbsenMengajar(wrapper);
                else if (tabId === 'dinas-luar') renderGuruDinasLuar(wrapper);
                else if (tabId === 'ijin-cuti') renderGuruIjinCuti(wrapper);
                else if (tabId === 'rekap-guru') renderGuruRekap(wrapper);
                else if (tabId === 'informasi-guru') renderGuruInformasi(wrapper);
                else if (tabId === 'pengaturan-guru') renderGuruPengaturanAkun(wrapper);
                else if (tabId === 'pengaturan-gps') renderGuruPengaturanGPS(wrapper);
            } else if (currentUser.role === 'kepsek') {
                if (tabId === 'beranda') renderKepsekBeranda(wrapper);
                else if (tabId === 'monitoring') renderKepsekMonitoring(wrapper);
                else if (tabId === 'persetujuan-dl') renderKepsekPersetujuanDL(wrapper);
                else if (tabId === 'rekapitulasi') renderRekapitulasi(wrapper);
                else if (tabId === 'informasi') renderAdminInformasi(wrapper);
            }
            refreshIcons();
        }

        /* ============================================================================
         * PORTAL ADMIN
         * ============================================================================ */
        function renderAdminBeranda(container) {
            const gurus = db.users.filter(u => u.role === 'guru');
            const today = getTodayStr();
            const hadirToday = db.attendance.filter(a => a.date === today).length;
            const totalJP = db.teachingLogs.reduce((acc, item) => acc + Number(item.jp || 0), 0);
            const academicYear = db.school.academicYear || '2026/2027 - Semester Ganjil';

            container.innerHTML = `
                <!-- Banner Sambutan Modern -->
                <div class="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-6 sm:p-7 text-white shadow-lg relative overflow-hidden">
                    <div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div class="flex flex-wrap items-center gap-2 mb-2">
                                <span class="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold">Dashboard Administrator</span>
                                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-bold">
                                    <i data-lucide="calendar-days" class="w-3.5 h-3.5"></i>
                                    <span>TA: ${academicYear}</span>
                                </span>
                            </div>
                            <h3 class="font-display text-xl sm:text-2xl font-extrabold">Halo, ${currentUser.name}</h3>
                            <p class="text-xs sm:text-sm text-blue-100 mt-1">Pantau kehadiran guru, jurnal mengajar, dan surat tugas secara real-time.</p>
                        </div>
                        <button type="button" onclick="navigateTo('rekapitulasi')" class="self-start sm:self-center inline-flex items-center gap-2 rounded-2xl bg-white text-blue-700 hover:bg-blue-50 px-4 py-2.5 text-xs font-bold shadow-sm transition">
                            <i data-lucide="file-spreadsheet" class="w-4 h-4"></i>
                            <span>Unduh Laporan</span>
                        </button>
                    </div>
                </div>

                <!-- Kartu Statistik -->
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft">
                        <div class="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
                            <i data-lucide="users" class="w-5 h-5"></i>
                        </div>
                        <p class="text-xs font-medium text-slate-500">Total Guru Terdaftar</p>
                        <p class="font-display text-2xl font-extrabold mt-1">${gurus.length}</p>
                    </div>
                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft">
                        <div class="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                            <i data-lucide="user-check" class="w-5 h-5"></i>
                        </div>
                        <p class="text-xs font-medium text-slate-500">Hadir Hari Ini</p>
                        <p class="font-display text-2xl font-extrabold mt-1 text-emerald-600">${hadirToday}</p>
                    </div>
                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft">
                        <div class="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
                            <i data-lucide="book-open-check" class="w-5 h-5"></i>
                        </div>
                        <p class="text-xs font-medium text-slate-500">Total JP Terlaksana</p>
                        <p class="font-display text-2xl font-extrabold mt-1 text-indigo-600">${totalJP} <span class="text-xs font-semibold">JP</span></p>
                    </div>
                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft">
                        <div class="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
                            <i data-lucide="school" class="w-5 h-5"></i>
                        </div>
                        <p class="text-xs font-medium text-slate-500">Kelas / Rombel</p>
                        <p class="font-display text-2xl font-extrabold mt-1 text-amber-600">${db.classes.length}</p>
                    </div>
                </div>

                <!-- Tabel Riwayat Absensi Terbaru -->
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                    <div class="flex items-center justify-between">
                        <div>
                            <h3 class="font-display font-bold text-base">Riwayat Absensi Terbaru</h3>
                            <p class="text-xs text-slate-500">Log kehadiran masuk & pulang guru terkini</p>
                        </div>
                        <button type="button" onclick="navigateTo('rekapitulasi')" class="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700">
                            <span>Lihat Semua</span>
                            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                        </button>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left text-xs sm:text-sm">
                            <thead class="border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase text-[11px]">
                                <tr>
                                    <th class="py-3 pr-3">Tanggal</th>
                                    <th class="py-3 pr-3">Nama Guru</th>
                                    <th class="py-3 pr-3">Masuk</th>
                                    <th class="py-3 pr-3">Pulang</th>
                                    <th class="py-3 pr-3">Status</th>
                                    <th class="py-3">Selfie</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                                ${db.attendance.slice().reverse().slice(0, 8).map(a => `
                                    <tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition">
                                        <td class="py-3 pr-3 whitespace-nowrap">${a.date}</td>
                                        <td class="py-3 pr-3 font-semibold">${a.userName}</td>
                                        <td class="py-3 pr-3 font-mono text-xs">${a.timeIn || '-'}</td>
                                        <td class="py-3 pr-3 font-mono text-xs">${a.timeOut || '-'}</td>
                                        <td class="py-3 pr-3">
                                            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${a.status === 'Terlambat' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'}">${a.status}</span>
                                        </td>
                                        <td class="py-3">
                                            ${a.selfieIn ? `<button type="button" onclick="viewSelfieModal('${a.selfieIn}', 'Selfie Masuk - ${a.userName}')" class="inline-flex items-center gap-1 text-blue-600 hover:underline font-semibold text-xs"><i data-lucide="image" class="w-3.5 h-3.5"></i> Lihat</button>` : '-'}
                                        </td>
                                    </tr>
                                `).join('') || `<tr><td colspan="6" class="py-6 text-center text-slate-400">Belum ada data absensi</td></tr>`}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
        }

        function renderAdminDaftarGuru(container) {
            const gurus = db.users.filter(u => u.role === 'guru');
            container.innerHTML = `
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h3 class="font-display font-bold text-base sm:text-lg">Daftar Akun Guru</h3>
                            <p class="text-xs text-slate-500">Kelola data guru, impor Excel, status aktif, dan reset password</p>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <button type="button" onclick="downloadTemplateGuruExcel()" class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                                <i data-lucide="download" class="w-3.5 h-3.5"></i>
                                <span>Template</span>
                            </button>
                            <label class="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 text-xs font-semibold transition shadow-xs">
                                <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                                <span>Impor Excel</span>
                                <input type="file" accept=".xlsx,.xls,.csv" onchange="importGuruExcel(event)" class="hidden" />
                            </label>
                            <button type="button" onclick="openAddGuruModal()" class="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 text-xs font-semibold transition shadow-xs">
                                <i data-lucide="user-plus" class="w-3.5 h-3.5"></i>
                                <span>Tambah Guru</span>
                            </button>
                        </div>
                    </div>

                    <div class="overflow-x-auto">
                        <table class="w-full text-left text-xs sm:text-sm">
                            <thead class="border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase text-[11px]">
                                <tr>
                                    <th class="py-3 pr-3">Nama & NIP/NIK/NIY</th>
                                    <th class="py-3 pr-3">Mapel</th>
                                    <th class="py-3 pr-3">Username</th>
                                    <th class="py-3 pr-3">Status</th>
                                    <th class="py-3">Aksi</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                                ${gurus.map(g => `
                                    <tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition">
                                        <td class="py-3 pr-3">
                                            <div class="flex items-center gap-2.5">
                                                <img src="${g.avatar}" alt="${g.name}" class="w-8 h-8 rounded-full object-cover shrink-0" />
                                                <div>
                                                    <div class="font-bold text-slate-800 dark:text-slate-100">${g.name}</div>
                                                    <div class="text-[11px] text-slate-400">NIP/NIK/NIY: ${g.nip || '-'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="py-3 pr-3">${g.mapel || '-'}</td>
                                        <td class="py-3 pr-3 font-mono text-xs">${g.username}</td>
                                        <td class="py-3 pr-3">
                                            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${g.active ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'}">${g.active ? 'Aktif' : 'Nonaktif'}</span>
                                        </td>
                                        <td class="py-3">
                                            <div class="flex flex-wrap gap-1.5">
                                                <button type="button" onclick="toggleGuruStatus('${g.id}')" class="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition">${g.active ? 'Nonaktifkan' : 'Aktifkan'}</button>
                                                <button type="button" onclick="resetGuruPassword('${g.id}')" class="rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 hover:bg-amber-100 px-2.5 py-1 text-xs font-semibold transition">Reset Pass</button>
                                                <button type="button" onclick="confirmDeleteGuru('${g.id}')" class="rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 px-2.5 py-1 text-xs font-semibold transition">Hapus</button>
                                            </div>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
        }

        function openAddGuruModal() {
            openModal('Tambah Guru Manual', `
                <form onsubmit="saveNewGuru(event)" class="space-y-4 text-sm">
                    <div>
                        <label class="block text-xs font-bold mb-1.5">Nama Lengkap & Gelar</label>
                        <input id="new-guru-name" type="text" required placeholder="Contoh: Drs. Budi Santoso, M.Pd." class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5" />
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-bold mb-1.5">NIP/NIK/NIY</label>
                            <input id="new-guru-nip" type="text" placeholder="Isi NIP / NIK / NIY" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1.5">Mata Pelajaran</label>
                            <input id="new-guru-mapel" type="text" placeholder="Matematika" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5" />
                        </div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-bold mb-1.5">Username</label>
                            <input id="new-guru-user" type="text" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1.5">Password</label>
                            <input id="new-guru-pass" type="text" value="guru123" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5" />
                        </div>
                    </div>
                    <button type="submit" class="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 shadow-md transition">Simpan Akun Guru</button>
                </form>
            `);
        }

        function saveNewGuru(e) {
            e.preventDefault();
            const username = document.getElementById('new-guru-user').value.trim();
            if (db.users.some(u => u.username === username)) {
                showToast('Username sudah digunakan!', 'error');
                return;
            }
            const name = document.getElementById('new-guru-name').value.trim();
            const initials = name.split(' ').slice(0, 2).map(w => w[0] || '').join('').toUpperCase() || 'GR';
            db.users.push({
                id: `u_guru_${Date.now()}`,
                username,
                password: document.getElementById('new-guru-pass').value,
                role: 'guru',
                name,
                nip: document.getElementById('new-guru-nip').value.trim() || '-',
                mapel: document.getElementById('new-guru-mapel').value.trim() || 'Umum',
                active: true,
                avatar: `https://placehold.co/150x150/2563eb/ffffff?text=${initials}`,
                jamHarian: 6,
                jamMingguan: 24,
                jamBulanan: 96,
                hariLibur: ['Sabtu']
            });
            saveDB();
            closeModal();
            showToast('Akun guru berhasil ditambahkan!');
            navigateTo('daftar-guru');
        }

        function toggleGuruStatus(id) {
            const g = db.users.find(u => u.id === id);
            if (!g) return;
            g.active = !g.active;
            saveDB();
            showToast(`Status ${g.name} diubah menjadi ${g.active ? 'Aktif' : 'Nonaktif'}`);
            navigateTo('daftar-guru');
        }

        function resetGuruPassword(id) {
            const g = db.users.find(u => u.id === id);
            if (!g) return;
            g.password = 'guru123';
            saveDB();
            showToast(`Password ${g.name} direset menjadi: guru123`);
        }

        function confirmDeleteGuru(id) {
            const g = db.users.find(u => u.id === id && u.role === 'guru');
            if (!g) return;
            openModal('Konfirmasi Hapus Guru', `
                <div class="space-y-4 text-sm">
                    <p class="text-slate-600 dark:text-slate-300">
                        Apakah Anda yakin ingin menghapus akun guru <strong class="text-slate-900 dark:text-white">${g.name}</strong> (<span class="font-mono text-xs">${g.username}</span>)?
                    </p>
                    <p class="text-xs text-rose-600 dark:text-rose-400">
                        Tindakan ini akan menghapus akun guru tersebut secara permanen.
                    </p>
                    <div class="flex justify-end gap-2 pt-2">
                        <button type="button" onclick="closeModal()" class="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800">Batal</button>
                        <button type="button" onclick="deleteGuru('${g.id}')" class="rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 text-xs font-semibold">Ya, Hapus Guru</button>
                    </div>
                </div>
            `);
        }

        function deleteGuru(id) {
            const target = db.users.find(u => u.id === id && u.role === 'guru');
            if (!target) return;
            db.users = db.users.filter(u => u.id !== id);
            saveDB();
            closeModal();
            showToast(`Akun guru ${target.name} berhasil dihapus.`);
            navigateTo('daftar-guru');
        }

        function renderAdminPengaturanAkun(container) {
            const admins = db.users.filter(u => u.role === 'admin');
            container.innerHTML = `
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Form Ubah Akun & Password Admin Saat Ini -->
                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-7 shadow-soft space-y-5">
                        <div>
                            <h3 class="font-display font-bold text-base sm:text-lg">Akun & Password Saya</h3>
                            <p class="text-xs text-slate-500">Ubah nama tampilan, username, atau password Portal Administrator Anda</p>
                        </div>
                        <form onsubmit="saveAdminProfile(event)" class="space-y-4">
                            <div>
                                <label class="block text-xs font-bold mb-1.5">Nama Administrator</label>
                                <input id="adm-prof-name" type="text" value="${currentUser.name}" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1.5">Username Admin</label>
                                <input id="adm-prof-user" type="text" value="${currentUser.username}" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1.5">Password Baru</label>
                                <input id="adm-prof-pass" type="password" placeholder="Masukkan password baru" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1.5">Konfirmasi Password Baru</label>
                                <input id="adm-prof-pass-confirm" type="password" placeholder="Ulangi password baru" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                            </div>
                            <button type="submit" class="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 text-sm shadow-md transition">Simpan Perubahan Akun Saya</button>
                        </form>
                    </div>

                    <!-- Daftar Admin & Menu Tambah Admin Lain -->
                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-7 shadow-soft space-y-5">
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 class="font-display font-bold text-base sm:text-lg">Daftar Administrator</h3>
                                <p class="text-xs text-slate-500">Kelola akun admin lain yang memiliki akses portal</p>
                            </div>
                            <button type="button" onclick="openAddAdminModal()" class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 text-xs font-bold shadow-xs transition">
                                <i data-lucide="user-plus" class="w-3.5 h-3.5"></i>
                                <span>Tambah Admin</span>
                            </button>
                        </div>

                        <div class="space-y-3 max-h-[420px] overflow-y-auto scrollbar-thin pr-1">
                            ${admins.map(a => {
                                const isSelf = a.id === currentUser.id;
                                return `
                                    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div class="flex items-center gap-3 min-w-0">
                                            <img src="${a.avatar}" alt="${a.name}" class="w-10 h-10 rounded-full object-cover shrink-0 border border-slate-200 dark:border-slate-700" />
                                            <div class="min-w-0">
                                                <div class="flex items-center gap-2">
                                                    <span class="font-bold text-sm truncate">${a.name}</span>
                                                    ${isSelf ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">Anda</span>` : ''}
                                                </div>
                                                <div class="text-xs text-slate-500 font-mono">@${a.username} • <span class="${a.active ? 'text-emerald-600' : 'text-rose-600'} font-sans font-semibold">${a.active ? 'Aktif' : 'Nonaktif'}</span></div>
                                            </div>
                                        </div>
                                        ${isSelf ? '' : `
                                            <div class="flex flex-wrap gap-1.5 shrink-0">
                                                <button type="button" onclick="toggleAdminStatus('${a.id}')" class="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition">${a.active ? 'Nonaktifkan' : 'Aktifkan'}</button>
                                                <button type="button" onclick="resetAdminPassword('${a.id}')" class="rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 hover:bg-amber-100 px-2.5 py-1 text-xs font-semibold transition">Reset Pass</button>
                                                <button type="button" onclick="confirmDeleteAdmin('${a.id}')" class="rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 px-2.5 py-1 text-xs font-semibold transition">Hapus</button>
                                            </div>
                                        `}
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        function openAddAdminModal() {
            openModal('Tambah Administrator Baru', `
                <form onsubmit="saveNewAdmin(event)" class="space-y-4 text-sm">
                    <div>
                        <label class="block text-xs font-bold mb-1.5">Nama Lengkap Admin</label>
                        <input id="new-adm-name" type="text" required placeholder="Contoh: Admin Tata Usaha" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5" />
                    </div>
                    <div>
                        <label class="block text-xs font-bold mb-1.5">Username Login</label>
                        <input id="new-adm-user" type="text" required placeholder="Contoh: admin2" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5" />
                    </div>
                    <div>
                        <label class="block text-xs font-bold mb-1.5">Password</label>
                        <input id="new-adm-pass" type="text" value="admin123" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5" />
                    </div>
                    <button type="submit" class="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 shadow-md transition">Simpan Admin Baru</button>
                </form>
            `);
        }

        function saveNewAdmin(e) {
            e.preventDefault();
            const username = document.getElementById('new-adm-user').value.trim();
            const password = document.getElementById('new-adm-pass').value;
            const name = document.getElementById('new-adm-name').value.trim();

            if (password.length < 4) {
                showToast('Password minimal 4 karakter!', 'error');
                return;
            }
            if (db.users.some(u => u.username === username)) {
                showToast('Username sudah digunakan akun lain!', 'error');
                return;
            }

            const initials = name.split(' ').slice(0, 2).map(w => w[0] || '').join('').toUpperCase() || 'AD';
            db.users.push({
                id: `u_admin_${Date.now()}`,
                username,
                password,
                role: 'admin',
                name,
                nip: '-',
                mapel: 'Tata Usaha / Admin',
                active: true,
                avatar: `https://placehold.co/150x150/0f172a/ffffff?text=${initials}`,
                jamHarian: 8,
                jamMingguan: 40,
                jamBulanan: 160,
                hariLibur: ['Sabtu']
            });

            saveDB();
            closeModal();
            showToast(`Admin baru "${name}" berhasil ditambahkan!`);
            navigateTo('pengaturan-admin');
        }

        function toggleAdminStatus(id) {
            if (id === currentUser.id) return;
            const adm = db.users.find(u => u.id === id && u.role === 'admin');
            if (!adm) return;
            adm.active = !adm.active;
            saveDB();
            showToast(`Status ${adm.name} diubah menjadi ${adm.active ? 'Aktif' : 'Nonaktif'}`);
            navigateTo('pengaturan-admin');
        }

        function resetAdminPassword(id) {
            const adm = db.users.find(u => u.id === id && u.role === 'admin');
            if (!adm) return;
            adm.password = 'admin123';
            saveDB();
            showToast(`Password ${adm.name} direset menjadi: admin123`);
        }

        function confirmDeleteAdmin(id) {
            if (id === currentUser.id) return;
            const adm = db.users.find(u => u.id === id && u.role === 'admin');
            if (!adm) return;
            openModal('Konfirmasi Hapus Admin', `
                <div class="space-y-4 text-sm">
                    <p class="text-slate-600 dark:text-slate-300">
                        Apakah Anda yakin ingin menghapus akun administrator <strong class="text-slate-900 dark:text-white">${adm.name}</strong> (<span class="font-mono text-xs">@${adm.username}</span>)?
                    </p>
                    <div class="flex justify-end gap-2 pt-2">
                        <button type="button" onclick="closeModal()" class="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800">Batal</button>
                        <button type="button" onclick="deleteAdmin('${adm.id}')" class="rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 text-xs font-semibold">Ya, Hapus Admin</button>
                    </div>
                </div>
            `);
        }

        function deleteAdmin(id) {
            if (id === currentUser.id) return;
            const target = db.users.find(u => u.id === id && u.role === 'admin');
            if (!target) return;
            db.users = db.users.filter(u => u.id !== id);
            saveDB();
            closeModal();
            showToast(`Akun administrator ${target.name} berhasil dihapus.`);
            navigateTo('pengaturan-admin');
        }

        function saveAdminProfile(e) {
            e.preventDefault();
            const newName = document.getElementById('adm-prof-name').value.trim();
            const newUser = document.getElementById('adm-prof-user').value.trim();
            const newPass = document.getElementById('adm-prof-pass').value;
            const confirmPass = document.getElementById('adm-prof-pass-confirm').value;

            if (newPass !== confirmPass) {
                showToast('Konfirmasi password tidak cocok!', 'error');
                return;
            }
            if (newPass.length < 4) {
                showToast('Password minimal 4 karakter!', 'error');
                return;
            }
            const duplicate = db.users.some(u => u.id !== currentUser.id && u.username === newUser);
            if (duplicate) {
                showToast('Username sudah digunakan oleh akun lain!', 'error');
                return;
            }

            currentUser.name = newName;
            currentUser.username = newUser;
            currentUser.password = newPass;

            const adminInDB = db.users.find(u => u.id === currentUser.id);
            if (adminInDB) {
                adminInDB.name = newName;
                adminInDB.username = newUser;
                adminInDB.password = newPass;
            }

            saveDB();
            document.getElementById('header-user-name').textContent = currentUser.name;
            document.getElementById('adm-prof-pass').value = '';
            document.getElementById('adm-prof-pass-confirm').value = '';
            showToast('Akun dan password Admin berhasil diperbarui!');
        }

        function downloadTemplateGuruExcel() {
            const sampleRows = [
                { Nama: 'Ahmad Hidayat, S.Pd.', 'NIP/NIK/NIY': '198701012015031002', Mapel: 'Fisika', Username: 'ahmad', Password: 'guru123' },
                { Nama: 'Dewi Lestari, M.Pd.', 'NIP/NIK/NIY': '199004122018012004', Mapel: 'Biologi', Username: 'dewi', Password: 'guru123' }
            ];
            const ws = XLSX.utils.json_to_sheet(sampleRows);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'TemplateGuru');
            XLSX.writeFile(wb, 'Template_Impor_Guru.xlsx');
        }

        function importGuruExcel(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(evt) {
                try {
                    const data = new Uint8Array(evt.target.result);
                    const wb = XLSX.read(data, { type: 'array' });
                    const sheet = wb.Sheets[wb.SheetNames[0]];
                    const rows = XLSX.utils.sheet_to_json(sheet);
                    let added = 0;
                    rows.forEach((row, idx) => {
                        const name = String(row.Nama || row.nama || '').trim();
                        const username = String(row.Username || row.username || '').trim();
                        if (!name || !username) return;
                        if (db.users.some(u => u.username === username)) return;
                        db.users.push({
                            id: `u_guru_imp_${Date.now()}_${idx}`,
                            username,
                            password: String(row.Password || row.password || 'guru123'),
                            role: 'guru',
                            name,
                            nip: String(row['NIP/NIK/NIY'] || row.NIP || row.nip || row.NIK || row.nik || row.NIY || row.niy || '-'),
                            mapel: String(row.Mapel || row.mapel || 'Umum'),
                            active: true,
                            avatar: 'https://placehold.co/150x150/2563eb/ffffff?text=GR',
                            jamHarian: 6,
                            jamMingguan: 24,
                            jamBulanan: 96,
                            hariLibur: ['Sabtu']
                        });
                        added++;
                    });
                    saveDB();
                    showToast(`${added} data guru berhasil diimpor!`);
                    navigateTo('daftar-guru');
                } catch (err) {
                    showToast('Gagal membaca file Excel!', 'error');
                }
            };
            reader.readAsArrayBuffer(file);
        }

        function renderAdminInformasi(container) {
            const gurus = db.users.filter(u => u.role === 'guru');
            container.innerHTML = `
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <form onsubmit="sendAnnouncement(event)" class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                        <h3 class="font-display font-bold text-base">Kirim Informasi / Pengumuman</h3>
                        <div>
                            <label class="block text-xs font-bold mb-1.5">Tujuan Penerima</label>
                            <select id="ann-target" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                                <option value="all">Semua Guru</option>
                                ${gurus.map(g => `<option value="${g.id}">${g.name} (${g.mapel})</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1.5">Judul Informasi</label>
                            <input id="ann-title" type="text" required placeholder="Contoh: Rapat Dewan Guru" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1.5">Isi Pesan</label>
                            <textarea id="ann-content" rows="4" required placeholder="Tuliskan detail pengumuman di sini..." class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm"></textarea>
                        </div>
                        <button type="submit" class="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 text-sm shadow-sm transition">
                            <i data-lucide="send" class="w-4 h-4"></i>
                            <span>Kirim Informasi</span>
                        </button>
                    </form>

                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                        <h3 class="font-display font-bold text-base">Riwayat & Status Konfirmasi Baca</h3>
                        <div class="space-y-3 max-h-[460px] overflow-y-auto scrollbar-thin pr-1">
                            ${db.announcements.slice().reverse().map(a => {
                                const targetLabel = a.target === 'all' ? 'Semua Guru' : (db.users.find(u => u.id === a.target)?.name || 'Guru Tertentu');
                                const readers = (a.readBy || []).map(uid => db.users.find(u => u.id === uid)?.name || uid);
                                return `
                                    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2 bg-slate-50/50 dark:bg-slate-800/30">
                                        <div class="flex items-center justify-between gap-2">
                                            <span class="font-bold text-sm">${a.title}</span>
                                            <span class="text-[11px] text-slate-400 shrink-0">${a.date}</span>
                                        </div>
                                        <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${a.content}</p>
                                        <div class="text-[11px] font-medium text-blue-600 dark:text-blue-400">Pengirim: ${a.sender} • Kepada: ${targetLabel}</div>
                                        <div class="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">Dibaca (${readers.length}): ${readers.length ? readers.join(', ') : 'Belum ada'}</div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        function sendAnnouncement(e) {
            e.preventDefault();
            db.announcements.push({
                id: `ann_${Date.now()}`,
                sender: currentUser.name,
                senderRole: currentUser.role,
                target: document.getElementById('ann-target').value,
                title: document.getElementById('ann-title').value.trim(),
                content: document.getElementById('ann-content').value.trim(),
                date: getTodayStr(),
                readBy: []
            });
            saveDB();
            showToast('Informasi berhasil dikirim!');
            navigateTo('informasi');
        }

        function renderAdminPengaturanSekolah(container) {
            const s = db.school;
            const logoPreview = s.logo || 'https://placehold.co/120x120/2563eb/ffffff?text=LOGO';
            container.innerHTML = `
                <form onsubmit="saveSchoolSettings(event)" class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 shadow-soft space-y-6">
                    <div>
                        <h3 class="font-display font-bold text-base sm:text-lg">Pengaturan Profil Sekolah, Lokasi & Jam Absensi</h3>
                        <p class="text-xs text-slate-500">Sesuaikan identitas instansi, titik koordinat GPS sekolah, dan batas jam kehadiran</p>
                    </div>

                    <div class="flex flex-wrap items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                        <img id="school-logo-preview" src="${logoPreview}" alt="Logo Sekolah" class="w-20 h-20 rounded-2xl object-cover border border-slate-300 dark:border-slate-600 shadow-xs" />
                        <div class="space-y-1.5">
                            <p class="text-xs font-bold">Logo Sekolah / Instansi</p>
                            <label class="inline-flex items-center gap-1.5 cursor-pointer rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 text-xs font-semibold transition">
                                <i data-lucide="image-plus" class="w-3.5 h-3.5"></i>
                                <span>Ganti Logo Sekolah</span>
                                <input type="file" accept="image/*" onchange="handleSchoolLogoUpload(event)" class="hidden" />
                            </label>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-bold mb-1.5">Nama Sekolah</label>
                            <input id="sch-name" type="text" value="${s.name}" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1.5">NPSN</label>
                            <input id="sch-npsn" type="text" value="${s.npsn}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div class="sm:col-span-2">
                            <label class="block text-xs font-bold mb-1.5">Tahun Ajaran / Periode Akademik</label>
                            <input id="sch-academic-year" type="text" value="${s.academicYear || '2026/2027 - Semester Ganjil'}" placeholder="Contoh: 2026/2027 - Semester Ganjil" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div class="sm:col-span-2">
                            <label class="block text-xs font-bold mb-1.5">Alamat Sekolah</label>
                            <input id="sch-address" type="text" value="${s.address}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1.5">Nama Kepala Sekolah</label>
                            <input id="sch-hm" type="text" value="${s.headmaster}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1.5">NIP Kepala Sekolah</label>
                            <input id="sch-hmnip" type="text" value="${s.headmasterNip}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                    </div>

                    <div class="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="text-sm font-bold">Koordinat & Radius Lokasi Sekolah</h4>
                            <button type="button" onclick="detectSchoolGPS()" class="inline-flex items-center gap-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold transition">
                                <i data-lucide="crosshair" class="w-3.5 h-3.5"></i>
                                <span>Ambil GPS Saat Ini</span>
                            </button>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                                <label class="block text-xs font-bold mb-1">Latitude</label>
                                <input id="sch-lat" type="number" step="any" value="${s.lat}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1">Longitude</label>
                                <input id="sch-lng" type="number" step="any" value="${s.lng}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1">Radius Toleransi (meter)</label>
                                <input id="sch-radius" type="number" value="${s.radius}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                            </div>
                        </div>
                    </div>

                    <div class="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-3">
                        <h4 class="text-sm font-bold">Pengaturan Jam Masuk & Pulang</h4>
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div>
                                <label class="block text-xs font-bold mb-1">Awal Jam Masuk</label>
                                <input id="sch-tin-start" type="time" value="${s.timeInStart}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1">Batas Terlambat</label>
                                <input id="sch-tin-late" type="time" value="${s.timeInLate}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1">Awal Jam Pulang</label>
                                <input id="sch-tout-start" type="time" value="${s.timeOutStart}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1">Akhir Absen Pulang</label>
                                <input id="sch-tout-end" type="time" value="${s.timeOutEnd}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm" />
                            </div>
                        </div>
                    </div>

                    <button type="submit" class="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 text-sm shadow-md transition">
                        <i data-lucide="save" class="w-4 h-4"></i>
                        <span>Simpan Pengaturan Sekolah</span>
                    </button>
                </form>
            `;
        }

        function handleSchoolLogoUpload(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(evt) {
                db.school.logo = evt.target.result;
                const prev = document.getElementById('school-logo-preview');
                if (prev) prev.src = evt.target.result;
                updateSchoolBranding();
                saveDB();
                showToast('Logo sekolah diperbarui!');
            };
            reader.readAsDataURL(file);
        }

        function detectSchoolGPS() {
            if (!navigator.geolocation) {
                showToast('Browser tidak mendukung GPS', 'error');
                return;
            }
            navigator.geolocation.getCurrentPosition(pos => {
                document.getElementById('sch-lat').value = pos.coords.latitude.toFixed(6);
                document.getElementById('sch-lng').value = pos.coords.longitude.toFixed(6);
                showToast('Koordinat GPS perangkat berhasil diambil');
            }, () => {
                showToast('Gagal mengambil lokasi GPS', 'error');
            });
        }

        function saveSchoolSettings(e) {
            e.preventDefault();
            db.school = {
                ...db.school,
                name: document.getElementById('sch-name').value.trim(),
                npsn: document.getElementById('sch-npsn').value.trim(),
                academicYear: document.getElementById('sch-academic-year').value.trim() || '2026/2027 - Semester Ganjil',
                address: document.getElementById('sch-address').value.trim(),
                headmaster: document.getElementById('sch-hm').value.trim(),
                headmasterNip: document.getElementById('sch-hmnip').value.trim(),
                lat: parseFloat(document.getElementById('sch-lat').value) || db.school.lat,
                lng: parseFloat(document.getElementById('sch-lng').value) || db.school.lng,
                radius: parseFloat(document.getElementById('sch-radius').value) || db.school.radius,
                timeInStart: document.getElementById('sch-tin-start').value,
                timeInLate: document.getElementById('sch-tin-late').value,
                timeOutStart: document.getElementById('sch-tout-start').value,
                timeOutEnd: document.getElementById('sch-tout-end').value
            };
            updateSchoolBranding();
            saveDB();
            showToast('Pengaturan sekolah tersimpan!');
        }

        function renderAdminJamMengajar(container) {
            const gurus = db.users.filter(u => u.role === 'guru');
            const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
            container.innerHTML = `
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-5">
                    <div>
                        <h3 class="font-display font-bold text-base sm:text-lg">Pengaturan Jam Mengajar (JP) & Hari Libur Guru</h3>
                        <p class="text-xs text-slate-500">Atur target JP harian, mingguan, bulanan dan hari libur khusus tiap guru</p>
                    </div>
                    <div class="space-y-4">
                        ${gurus.map(g => `
                            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 bg-slate-50/50 dark:bg-slate-800/30">
                                <div class="font-bold text-sm">${g.name} <span class="text-xs font-normal text-slate-400">(${g.mapel || 'Guru'})</span></div>
                                <div class="grid grid-cols-3 gap-3">
                                    <div>
                                        <label class="block text-[11px] font-semibold text-slate-500 mb-1">Target JP / Hari</label>
                                        <input id="jp-h-${g.id}" type="number" value="${g.jamHarian || 6}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs" />
                                    </div>
                                    <div>
                                        <label class="block text-[11px] font-semibold text-slate-500 mb-1">Target JP / Minggu</label>
                                        <input id="jp-m-${g.id}" type="number" value="${g.jamMingguan || 24}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs" />
                                    </div>
                                    <div>
                                        <label class="block text-[11px] font-semibold text-slate-500 mb-1">Target JP / Bulan</label>
                                        <input id="jp-b-${g.id}" type="number" value="${g.jamBulanan || 96}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs" />
                                    </div>
                                </div>
                                <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
                                    <div class="flex flex-wrap gap-2.5">
                                        ${days.map(d => {
                                            const checked = (g.hariLibur || []).includes(d);
                                            return `<label class="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer"><input type="checkbox" class="rounded text-blue-600 libur-chk-${g.id}" value="${d}" ${checked ? 'checked' : ''} /> ${d}</label>`;
                                        }).join('')}
                                    </div>
                                    <button type="button" onclick="saveGuruSchedule('${g.id}')" class="rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 text-xs font-bold transition">Simpan</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        function saveGuruSchedule(userId) {
            const g = db.users.find(u => u.id === userId);
            if (!g) return;
            g.jamHarian = parseInt(document.getElementById(`jp-h-${userId}`).value, 10) || 0;
            g.jamMingguan = parseInt(document.getElementById(`jp-m-${userId}`).value, 10) || 0;
            g.jamBulanan = parseInt(document.getElementById(`jp-b-${userId}`).value, 10) || 0;
            g.hariLibur = Array.from(document.querySelectorAll(`.libur-chk-${userId}:checked`)).map(el => el.value);
            saveDB();
            showToast(`Jadwal & target JP ${g.name} tersimpan!`);
        }

        function getFilteredRekapData() {
            const periode = document.getElementById('rekap-periode')?.value || 'all';
            const guruId = document.getElementById('rekap-guru')?.value || 'all';
            const now = new Date();
            const todayStr = getTodayStr();
            const weekAgo = new Date(now.getTime() - 7 * 86400000).toISOString().split('T')[0];
            const monthPrefix = todayStr.slice(0, 7);

            const matchDate = d => {
                if (periode === 'harian') return d === todayStr;
                if (periode === 'mingguan') return d >= weekAgo && d <= todayStr;
                if (periode === 'bulanan') return d.startsWith(monthPrefix);
                return true;
            };

            const logs = db.teachingLogs.filter(tl => {
                const okGuru = guruId === 'all' || tl.userId === guruId;
                return okGuru && matchDate(tl.date);
            });

            const totalJP = logs.reduce((sum, item) => sum + Number(item.jp || 0), 0);

            const attRows = db.attendance.filter(a => {
                const okGuru = guruId === 'all' || a.userId === guruId;
                return okGuru && matchDate(a.date);
            }).map(a => {
                const jpHariItu = logs
                    .filter(tl => tl.userId === a.userId && tl.date === a.date)
                    .reduce((s, item) => s + Number(item.jp || 0), 0);
                return {
                    Tanggal: a.date,
                    Nama_Guru: a.userName,
                    Masuk: a.timeIn || '-',
                    Pulang: a.timeOut || '-',
                    Status: a.status,
                    Jumlah_JP: jpHariItu
                };
            });

            return { attRows, logs, totalJP };
        }

        function renderRekapitulasi(container) {
            const gurus = db.users.filter(u => u.role === 'guru');
            container.innerHTML = `
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                            <h3 class="font-display font-bold text-base sm:text-lg">Rekapitulasi Absensi & Jumlah JP</h3>
                            <p class="text-xs text-slate-500">Filter harian, mingguan, bulanan, per guru, dan unduh laporan Excel/PDF</p>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <button type="button" onclick="exportRekapExcel()" class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 text-xs font-bold shadow-xs transition">
                                <i data-lucide="file-spreadsheet" class="w-4 h-4"></i>
                                <span>Excel</span>
                            </button>
                            <button type="button" onclick="exportRekapPDF()" class="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-2 text-xs font-bold shadow-xs transition">
                                <i data-lucide="file-text" class="w-4 h-4"></i>
                                <span>PDF</span>
                            </button>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                            <label class="block text-xs font-bold mb-1">Periode</label>
                            <select id="rekap-periode" onchange="filterRekapTable()" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                                <option value="all">Semua Waktu</option>
                                <option value="harian">Harian (Hari Ini)</option>
                                <option value="mingguan">Mingguan (7 Hari Terakhir)</option>
                                <option value="bulanan">Bulanan (Bulan Ini)</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">Filter Guru</label>
                            <select id="rekap-guru" onchange="filterRekapTable()" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                                <option value="all">Semua Guru</option>
                                ${gurus.map(g => `<option value="${g.id}">${g.name}</option>`).join('')}
                            </select>
                        </div>
                        <div class="rounded-2xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 p-3.5 flex items-center justify-between">
                            <span class="text-xs font-bold text-blue-700 dark:text-blue-300">Total JP Terlaksana:</span>
                            <span id="rekap-total-jp" class="font-display text-lg font-extrabold text-blue-700 dark:text-blue-300">0 JP</span>
                        </div>
                    </div>

                    <div id="rekap-table-wrap" class="overflow-x-auto"></div>
                </div>
            `;
            filterRekapTable();
        }

        function filterRekapTable() {
            const wrap = document.getElementById('rekap-table-wrap');
            if (!wrap) return;
            const { attRows, totalJP } = getFilteredRekapData();
            const totalEl = document.getElementById('rekap-total-jp');
            if (totalEl) totalEl.textContent = `${totalJP} JP`;

            wrap.innerHTML = `
                <table class="w-full text-left text-xs sm:text-sm">
                    <thead class="border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase text-[11px]">
                        <tr>
                            <th class="py-3 pr-3">Tanggal</th>
                            <th class="py-3 pr-3">Nama Guru</th>
                            <th class="py-3 pr-3">Masuk</th>
                            <th class="py-3 pr-3">Pulang</th>
                            <th class="py-3 pr-3">Status</th>
                            <th class="py-3">Jumlah JP</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        ${attRows.map(r => `
                            <tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition">
                                <td class="py-3 pr-3 whitespace-nowrap">${r.Tanggal}</td>
                                <td class="py-3 pr-3 font-semibold">${r.Nama_Guru}</td>
                                <td class="py-3 pr-3 font-mono text-xs">${r.Masuk}</td>
                                <td class="py-3 pr-3 font-mono text-xs">${r.Pulang}</td>
                                <td class="py-3 pr-3">${r.Status}</td>
                                <td class="py-3 font-bold text-blue-600">${r.Jumlah_JP} JP</td>
                            </tr>
                        `).join('') || `<tr><td colspan="6" class="py-6 text-center text-slate-400">Tidak ada data pada filter ini</td></tr>`}
                    </tbody>
                </table>
            `;
        }

        function exportRekapExcel() {
            const { attRows, totalJP } = getFilteredRekapData();
            const rowsWithTotal = [...attRows, { Tanggal: 'TOTAL', Nama_Guru: '', Masuk: '', Pulang: '', Status: '', Jumlah_JP: totalJP }];
            const ws = XLSX.utils.json_to_sheet(rowsWithTotal);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'RekapAbsensi');
            XLSX.writeFile(wb, `Rekap_Absensi_${getTodayStr()}.xlsx`);
        }

        function exportRekapPDF() {
            const { attRows, totalJP } = getFilteredRekapData();
            const { jsPDF } = window.jspdf;
            const docPdf = new jsPDF();
            docPdf.setFontSize(14);
            docPdf.text(`Rekapitulasi Absensi - ${db.school.name}`, 14, 16);
            docPdf.setFontSize(10);
            docPdf.text(`Tanggal Cetak: ${getTodayStr()} | Total JP Terlaksana: ${totalJP} JP`, 14, 23);

            docPdf.autoTable({
                startY: 28,
                head: [['Tanggal', 'Nama Guru', 'Masuk', 'Pulang', 'Status', 'Jumlah JP']],
                body: attRows.map(r => [r.Tanggal, r.Nama_Guru, r.Masuk, r.Pulang, r.Status, `${r.Jumlah_JP} JP`]),
                foot: [['', '', '', '', 'Total JP', `${totalJP} JP`]]
            });
            docPdf.save(`Rekap_Absensi_${getTodayStr()}.pdf`);
        }

        function renderAdminSuratTugas(container) {
            const kopSrc = db.school.kopSurat || 'https://placehold.co/600x120/f1f5f9/334155?text=KOP+SURAT+SEKOLAH';
            container.innerHTML = `
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                        <h3 class="font-display font-bold text-base">KOP Surat & Format Surat Tugas / SPPD</h3>
                        <div>
                            <img id="kop-preview" src="${kopSrc}" alt="KOP Surat" class="w-full h-24 object-contain rounded-2xl border border-slate-200 dark:border-slate-700 bg-white mb-2.5" />
                            <label class="inline-flex items-center gap-1.5 cursor-pointer rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-3.5 py-2 text-xs font-semibold transition">
                                <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                                <span>Upload Gambar KOP Surat</span>
                                <input type="file" accept="image/*" onchange="uploadKopSurat(event)" class="hidden" />
                            </label>
                        </div>
                        <form onsubmit="saveSppdTemplate(event)" class="space-y-3">
                            <div>
                                <label class="block text-xs font-bold mb-1">Jenis Surat Default</label>
                                <select id="sppd-type" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm">
                                    <option value="Surat Tugas" ${(db.sppdTemplate.defaultType || 'Surat Tugas') === 'Surat Tugas' ? 'selected' : ''}>Surat Tugas</option>
                                    <option value="SPPD" ${db.sppdTemplate.defaultType === 'SPPD' ? 'selected' : ''}>SPPD (Dilampiri Lembar Laporan)</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1">Judul Surat</label>
                                <input id="sppd-header" type="text" value="${db.sppdTemplate.header}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1">Format Nomor Surat (gunakan {NO})</label>
                                <input id="sppd-no" type="text" value="${db.sppdTemplate.nomorPrefix}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1">Dasar Penugasan</label>
                                <textarea id="sppd-dasar" rows="2" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm">${db.sppdTemplate.dasar}</textarea>
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1">Kalimat Penutup</label>
                                <textarea id="sppd-penutup" rows="2" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm">${db.sppdTemplate.penutup}</textarea>
                            </div>
                            <button type="submit" class="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 text-sm shadow-xs transition">Simpan Template Surat</button>
                        </form>
                    </div>

                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                        <h3 class="font-display font-bold text-base">Daftar Pengajuan Dinas Luar & Laporan Guru</h3>
                        <div class="space-y-3 max-h-[520px] overflow-y-auto scrollbar-thin pr-1">
                            ${db.dinasLuar.slice().reverse().map(dl => `
                                <div class="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2 text-xs bg-slate-50/50 dark:bg-slate-800/30">
                                    <div class="flex items-center justify-between gap-2">
                                        <span class="font-bold text-sm">${dl.userName}</span>
                                        <span class="px-2.5 py-0.5 rounded-full font-bold ${dl.status === 'Disetujui' ? 'bg-emerald-100 text-emerald-700' : dl.status === 'Ditolak' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}">${dl.status}</span>
                                    </div>
                                    <div><strong>Kegiatan:</strong> ${dl.title} (${dl.location})</div>
                                    <div><strong>Tanggal:</strong> ${dl.dateStart} s.d. ${dl.dateEnd} | <strong>Undangan:</strong> ${dl.invitationFile || '-'}</div>
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="font-bold">Jenis Surat:</span>
                                        <select onchange="updateDLType('${dl.id}', this.value)" class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1 text-xs font-semibold">
                                            <option value="Surat Tugas" ${(dl.suratType || db.sppdTemplate.defaultType || 'Surat Tugas') === 'Surat Tugas' ? 'selected' : ''}>Surat Tugas</option>
                                            <option value="SPPD" ${(dl.suratType || db.sppdTemplate.defaultType) === 'SPPD' ? 'selected' : ''}>SPPD + Lembar Laporan</option>
                                        </select>
                                    </div>
                                    ${dl.status === 'Ditolak' && dl.rejectReason ? `
                                        <div class="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 p-2.5 text-rose-700 dark:text-rose-300">
                                            <strong>Alasan Penolakan${dl.rejectedBy ? ` (${dl.rejectedBy})` : ''}:</strong> ${dl.rejectReason}
                                        </div>
                                    ` : ''}
                                    ${dl.reportText ? `<div class="rounded-xl bg-white dark:bg-slate-800 p-2.5 border border-slate-200/60 dark:border-slate-700"><strong>Laporan Guru:</strong> ${dl.reportText}</div>` : ''}
                                    <div class="flex flex-wrap gap-2 pt-1.5">
                                        <button type="button" onclick="updateStatusDL('${dl.id}', 'Disetujui')" class="rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 font-semibold transition">Setujui</button>
                                        <button type="button" onclick="openRejectDLModal('${dl.id}')" class="rounded-lg bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 font-semibold transition">${dl.status === 'Ditolak' ? 'Edit Alasan Tolak' : 'Tolak'}</button>
                                        <button type="button" onclick="generateSuratTugasPDF('${dl.id}')" class="rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 font-semibold transition">Cetak PDF</button>
                                        ${dl.reportPhoto ? `<button type="button" onclick="viewSelfieModal('${dl.reportPhoto}', 'Foto Kegiatan - ${dl.userName}')" class="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 font-semibold">Foto Laporan</button>` : ''}
                                    </div>
                                </div>
                            `).join('') || `<p class="text-slate-400 text-xs">Belum ada pengajuan dinas luar.</p>`}
                        </div>
                    </div>
                </div>
            `;
        }

        function uploadKopSurat(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(evt) {
                db.school.kopSurat = evt.target.result;
                const prev = document.getElementById('kop-preview');
                if (prev) prev.src = evt.target.result;
                saveDB();
                showToast('KOP surat berhasil diunggah!');
            };
            reader.readAsDataURL(file);
        }

        function saveSppdTemplate(e) {
            e.preventDefault();
            db.sppdTemplate = {
                defaultType: document.getElementById('sppd-type').value,
                header: document.getElementById('sppd-header').value.trim(),
                nomorPrefix: document.getElementById('sppd-no').value.trim(),
                dasar: document.getElementById('sppd-dasar').value.trim(),
                penutup: document.getElementById('sppd-penutup').value.trim()
            };
            saveDB();
            showToast('Template Surat Tugas / SPPD disimpan!');
        }

        function updateDLType(id, type) {
            const dl = db.dinasLuar.find(item => item.id === id);
            if (!dl) return;
            dl.suratType = type;
            saveDB();
            showToast(`Jenis surat diubah menjadi: ${type}`);
        }

        function openRejectDLModal(id) {
            const dl = db.dinasLuar.find(item => item.id === id);
            if (!dl) return;
            openModal('Alasan Penolakan Dinas Luar', `
                <form onsubmit="submitRejectDL(event, '${id}')" class="space-y-4 text-sm">
                    <p class="text-xs text-slate-600 dark:text-slate-300">
                        Pengajuan atas nama <strong>${dl.userName}</strong> untuk kegiatan <strong>${dl.title}</strong>.
                    </p>
                    <div>
                        <label class="block text-xs font-bold mb-1.5">Keterangan / Alasan Penolakan <span class="text-rose-500">*</span></label>
                        <textarea id="dl-reject-reason" rows="3" required placeholder="Tuliskan alasan penolakan pengajuan dinas luar..." class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5">${dl.rejectReason || ''}</textarea>
                    </div>
                    <div class="flex justify-end gap-2">
                        <button type="button" onclick="closeModal()" class="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800">Batal</button>
                        <button type="submit" class="rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 text-xs font-bold">Simpan & Tolak</button>
                    </div>
                </form>
            `);
        }

        function submitRejectDL(e, id) {
            e.preventDefault();
            const dl = db.dinasLuar.find(item => item.id === id);
            if (!dl) return;
            const reason = document.getElementById('dl-reject-reason').value.trim();
            if (!reason) {
                showToast('Alasan penolakan wajib diisi!', 'error');
                return;
            }
            dl.status = 'Ditolak';
            dl.rejectReason = reason;
            dl.rejectedBy = currentUser.role === 'kepsek' ? 'Kepala Sekolah' : 'Administrator';
            saveDB();
            closeModal();
            showToast('Pengajuan dinas luar ditolak beserta alasan.');
            if (currentUser.role === 'kepsek') navigateTo('persetujuan-dl');
            else navigateTo('surat-tugas');
        }

        function updateStatusDL(id, status) {
            const dl = db.dinasLuar.find(item => item.id === id);
            if (!dl) return;
            dl.status = status;
            if (status === 'Disetujui') {
                dl.rejectReason = '';
                dl.rejectedBy = '';
                if (!dl.nomorSurat) {
                    const idx = String(db.dinasLuar.filter(x => x.status === 'Disetujui').length).padStart(3, '0');
                    dl.nomorSurat = (db.sppdTemplate.nomorPrefix || '800/{NO}/SPPD').replace('{NO}', idx);
                }
            }
            saveDB();
            showToast(`Status pengajuan dinas luar: ${status}`);
            if (currentUser.role === 'kepsek') navigateTo('persetujuan-dl');
            else navigateTo('surat-tugas');
        }

        function generateSuratTugasPDF(id) {
            const dl = db.dinasLuar.find(item => item.id === id);
            if (!dl) return;
            const guru = db.users.find(u => u.id === dl.userId) || {};
            const jenisSurat = dl.suratType || db.sppdTemplate.defaultType || 'Surat Tugas';
            const isSPPD = jenisSurat === 'SPPD';
            const { jsPDF } = window.jspdf;
            const docPdf = new jsPDF();

            let y = 18;
            if (db.school.kopSurat) {
                try {
                    docPdf.addImage(db.school.kopSurat, 'PNG', 15, 10, 180, 28);
                    y = 46;
                } catch (_) {
                    y = 20;
                }
            } else {
                docPdf.setFontSize(13);
                docPdf.text(db.school.name.toUpperCase(), 105, y, { align: 'center' });
                y += 6;
                docPdf.setFontSize(9);
                docPdf.text(db.school.address, 105, y, { align: 'center' });
                y += 10;
            }

            docPdf.setFontSize(12);
            docPdf.text(isSPPD ? 'SURAT PERINTAH PERJALANAN DINAS (SPPD)' : (db.sppdTemplate.header || 'SURAT PERINTAH TUGAS'), 105, y, { align: 'center' });
            y += 6;
            docPdf.setFontSize(10);
            docPdf.text(`Nomor: ${dl.nomorSurat || '-'}`, 105, y, { align: 'center' });
            y += 10;

            docPdf.text(`Dasar: ${db.sppdTemplate.dasar}`, 15, y, { maxWidth: 180 });
            y += 16;

            docPdf.text('Menugaskan kepada:', 15, y);
            y += 7;
            docPdf.text(`Nama / NIP/NIK/NIY : ${dl.userName} / ${guru.nip || '-'}`, 20, y);
            y += 6;
            docPdf.text(`Kegiatan           : ${dl.title}`, 20, y);
            y += 6;
            docPdf.text(`Tempat / Tujuan    : ${dl.location}`, 20, y);
            y += 6;
            docPdf.text(`Tanggal            : ${dl.dateStart} s.d. ${dl.dateEnd}`, 20, y);
            y += 12;

            docPdf.text(db.sppdTemplate.penutup, 15, y, { maxWidth: 180 });
            y += 22;

            docPdf.text(`${db.school.name}, ${getTodayStr()}`, 125, y);
            y += 6;
            docPdf.text('Kepala Sekolah,', 125, y);
            y += 20;
            docPdf.text(db.school.headmaster, 125, y);
            y += 5;
            docPdf.text(`NIP/NIK/NIY. ${db.school.headmasterNip}`, 125, y);

            // Jika jenis surat adalah SPPD, tambahkan Halaman 2: Lembar Laporan Perjalanan Dinas
            if (isSPPD) {
                docPdf.addPage();
                let ly = 20;
                docPdf.setFontSize(12);
                docPdf.text('LEMBAR LAPORAN PERJALANAN DINAS', 105, ly, { align: 'center' });
                ly += 6;
                docPdf.setFontSize(9.5);
                docPdf.text(`Lampiran SPPD Nomor: ${dl.nomorSurat || '-'}`, 105, ly, { align: 'center' });
                ly += 10;

                docPdf.autoTable({
                    startY: ly,
                    theme: 'grid',
                    styles: { fontSize: 9.5, cellPadding: 4 },
                    columnStyles: { 0: { cellWidth: 55, fontStyle: 'bold' }, 1: { cellWidth: 125 } },
                    body: [
                        ['Nama / NIP/NIK/NIY', `${dl.userName} / ${guru.nip || '-'}`],
                        ['Tanggal Pelaksanaan', `${dl.dateStart} s.d. ${dl.dateEnd}`],
                        ['Tujuan / Lokasi', dl.location || '-'],
                        ['Nama Kegiatan', dl.title || '-'],
                        ['Pejabat yang Ditemui', '................................................................'],
                        ['Ringkasan Hasil Kegiatan', dl.reportText || '\n\n\n'],
                        ['Tindak Lanjut', '\n\n'],
                        ['Catatan', '\n']
                    ]
                });

                const signY = docPdf.lastAutoTable.finalY + 18;
                docPdf.text('Mengetahui,', 20, signY);
                docPdf.text('Kepala Sekolah,', 20, signY + 6);
                docPdf.text(db.school.headmaster, 20, signY + 26);
                docPdf.text(`NIP/NIK/NIY. ${db.school.headmasterNip}`, 20, signY + 31);

                docPdf.text(`${db.school.name}, ${getTodayStr()}`, 125, signY);
                docPdf.text('Pelaksana Perjalanan Dinas,', 125, signY + 6);
                docPdf.text(dl.userName, 125, signY + 26);
                docPdf.text(`NIP/NIK/NIY. ${guru.nip || '-'}`, 125, signY + 31);
            }

            const filePrefix = isSPPD ? 'SPPD_Laporan' : 'Surat_Tugas';
            docPdf.save(`${filePrefix}_${dl.userName.replace(/\s+/g, '_')}.pdf`);
        }

        function renderAdminKelasRombel(container) {
            container.innerHTML = `
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-5">
                    <div>
                        <h3 class="font-display font-bold text-base sm:text-lg">Pengaturan Kelas & Rombel</h3>
                        <p class="text-xs text-slate-500">Tambahkan atau kelola daftar kelas yang digunakan pada jurnal absen mengajar</p>
                    </div>
                    <form onsubmit="addNewClass(event)" class="flex gap-2 max-w-md">
                        <input id="new-class-name" type="text" required placeholder="Contoh: XII-IPA-2" class="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        <button type="submit" class="rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 text-sm font-bold shadow-xs transition">Tambah</button>
                    </form>
                    <div class="flex flex-wrap gap-2.5">
                        ${db.classes.map(cls => `
                            <span class="inline-flex items-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-xs font-bold">
                                <span>${cls}</span>
                                <button type="button" onclick="deleteClass('${cls}')" class="text-rose-500 hover:text-rose-700 p-0.5 rounded-md hover:bg-rose-100 dark:hover:bg-rose-950 transition">
                                    <i data-lucide="x" class="w-3.5 h-3.5"></i>
                                </button>
                            </span>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        function addNewClass(e) {
            e.preventDefault();
            const val = document.getElementById('new-class-name').value.trim();
            if (!val) return;
            if (!db.classes.includes(val)) {
                db.classes.push(val);
                saveDB();
                showToast(`Kelas ${val} ditambahkan!`);
                navigateTo('kelas-rombel');
            }
        }

        function deleteClass(cls) {
            db.classes = db.classes.filter(c => c !== cls);
            saveDB();
            showToast(`Kelas ${cls} dihapus`);
            navigateTo('kelas-rombel');
        }

        /* ============================================================================
         * PORTAL GURU
         * ============================================================================ */
        function renderGuruBeranda(container) {
            const today = getTodayStr();
            const todayAtt = db.attendance.find(a => a.userId === currentUser.id && a.date === today);
            const todayJP = db.teachingLogs
                .filter(tl => tl.userId === currentUser.id && tl.date === today)
                .reduce((s, item) => s + Number(item.jp || 0), 0);

            const unreadCount = db.announcements.filter(a => {
                const isForMe = a.target === 'all' || a.target === currentUser.id;
                return isForMe && !(a.readBy || []).includes(currentUser.id);
            }).length;

            const icons = [
                { id: 'absen-kehadiran', label: 'Absen Kehadiran', icon: 'scan-face', color: 'blue', desc: 'Selfie di lokasi sekolah' },
                { id: 'absen-mengajar', label: 'Absen Mengajar', icon: 'graduation-cap', color: 'indigo', desc: 'Input jurnal & JP kelas' },
                { id: 'dinas-luar', label: 'Dinas Luar', icon: 'plane-takeoff', color: 'amber', desc: 'Ajukan tugas & laporan' },
                { id: 'ijin-cuti', label: 'Ijin / Cuti', icon: 'calendar-clock', color: 'rose', desc: 'Pengajuan ijin / cuti' },
                { id: 'rekap-guru', label: 'Rekap Absensi', icon: 'pie-chart', color: 'emerald', desc: 'Riwayat hadir & JP' },
                { id: 'informasi-guru', label: 'Informasi', icon: 'megaphone', color: 'violet', desc: unreadCount > 0 ? `${unreadCount} pesan belum dibaca` : 'Pesan admin/kepsek' }
            ];

            const colorMap = {
                blue: 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30',
                indigo: 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30',
                amber: 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/30',
                rose: 'bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-lg shadow-rose-500/30',
                emerald: 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30',
                violet: 'bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-lg shadow-violet-500/30'
            };

            container.innerHTML = `
                <!-- Kartu Profil & Status Hari Ini -->
                <div class="rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-800 p-6 text-white shadow-lg relative overflow-hidden">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                        <div class="flex items-center gap-4">
                            <img src="${currentUser.avatar}" alt="Profil" class="w-16 h-16 rounded-2xl object-cover border-2 border-white/40 shadow-md shrink-0" />
                            <div>
                                <div class="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-xs px-2.5 py-0.5 text-[11px] font-bold mb-1">
                                    <i data-lucide="calendar-days" class="w-3 h-3"></i>
                                    <span>TA: ${db.school.academicYear || '2026/2027 - Semester Ganjil'}</span>
                                </div>
                                <h3 class="font-display text-lg sm:text-xl font-extrabold">${currentUser.name}</h3>
                                <p class="text-xs text-blue-100 mt-0.5">NIP/NIK/NIY: ${currentUser.nip || '-'} • ${currentUser.mapel || 'Guru'}</p>
                                <div class="mt-2 inline-flex items-center gap-2 rounded-xl bg-white/15 backdrop-blur-xs px-3 py-1 text-xs font-semibold">
                                    <i data-lucide="clock" class="w-3.5 h-3.5 text-blue-200"></i>
                                    <span>${todayAtt ? `Masuk ${todayAtt.timeIn}${todayAtt.timeOut ? ` • Pulang ${todayAtt.timeOut}` : ''}` : 'Menunggu Presensi'} • ${todayJP} JP</span>
                                </div>
                            </div>
                        </div>

                        <!-- Status Absensi Kanan Atas & Tombol Aksi -->
                        <div class="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2.5 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/15">
                            <div class="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-extrabold shadow-xs ${todayAtt ? 'bg-emerald-500/25 text-emerald-100 border border-emerald-300/40' : 'bg-rose-500/30 text-rose-100 border border-rose-300/40'}">
                                <span class="w-2.5 h-2.5 rounded-full ${todayAtt ? 'bg-emerald-400' : 'bg-rose-400 animate-ping'}"></span>
                                <span>${todayAtt ? 'Sudah Absen' : 'Belum Absen'}</span>
                            </div>
                            <button type="button" onclick="navigateTo('absen-kehadiran')" class="inline-flex items-center gap-2 rounded-2xl bg-white text-blue-700 hover:bg-blue-50 px-4 py-2 text-xs font-bold shadow-sm transition">
                                <i data-lucide="camera" class="w-4 h-4"></i>
                                <span>${todayAtt && !todayAtt.timeOut ? 'Absen Pulang' : 'Absen Sekarang'}</span>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Grid Menu Cepat Responsif (2 kolom di HP, 3 kolom di Laptop) -->
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                    ${icons.map(item => `
                        <button type="button" onclick="navigateTo('${item.id}')" class="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 p-4 sm:p-5 text-left transition shadow-soft hover:shadow-md active:scale-[0.98]">
                            <div class="w-12 h-12 rounded-2xl ${colorMap[item.color]} flex items-center justify-center mb-3.5 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-200">
                                <i data-lucide="${item.icon}" class="w-6 h-6"></i>
                            </div>
                            <div class="font-display font-bold text-sm text-slate-900 dark:text-white">${item.label}</div>
                            <div class="text-xs text-slate-500 mt-1 line-clamp-1">${item.desc}</div>
                        </button>
                    `).join('')}
                </div>
            `;
        }

        function getActiveCoords(cb) {
            if (db.gpsMode === 'manual') {
                cb({
                    lat: Number(db.manualCoords.lat),
                    lng: Number(db.manualCoords.lng),
                    modeLabel: 'GPS Manual'
                });
                return;
            }
            if (!navigator.geolocation) {
                showToast('GPS otomatis tidak tersedia, gunakan GPS Manual di pengaturan.', 'error');
                return;
            }
            navigator.geolocation.getCurrentPosition(pos => {
                cb({
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                    modeLabel: 'GPS Otomatis'
                });
            }, () => {
                showToast('Gagal mengakses GPS perangkat. Periksa izin lokasi atau pakai GPS Manual.', 'error');
            });
        }

        function checkGuruLocation() {
            const box = document.getElementById('gps-status-box');
            if (box) box.textContent = 'Mengecek koordinat lokasi...';
            getActiveCoords(coords => {
                const dist = calculateDistance(coords.lat, coords.lng, db.school.lat, db.school.lng);
                const inside = dist <= Number(db.school.radius || 500);
                if (box) {
                    box.className = `rounded-2xl p-3.5 text-xs font-semibold border ${inside ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-300' : 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/40 dark:border-amber-900 dark:text-amber-300'}`;
                    box.textContent = `${coords.modeLabel}: ${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)} • Jarak: ${Math.round(dist)}m (Radius: ${db.school.radius}m) — ${inside ? 'Dalam Area Sekolah' : 'Di Luar Radius Sekolah'}`;
                }
            });
        }

        function renderGuruAbsenKehadiran(container) {
            const today = getTodayStr();
            const existing = db.attendance.find(a => a.userId === currentUser.id && a.date === today);
            const mode = existing && existing.timeIn && !existing.timeOut ? 'pulang' : 'masuk';

            container.innerHTML = `
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 shadow-soft space-y-5 max-w-xl mx-auto">
                    <div class="flex items-center justify-between gap-2">
                        <div>
                            <h3 class="font-display font-bold text-base sm:text-lg">Absen Kehadiran (${mode === 'masuk' ? 'Masuk' : 'Pulang'})</h3>
                            <p class="text-xs text-slate-500">Ambil foto selfie dan pastikan berada dalam radius sekolah</p>
                        </div>
                        <button type="button" onclick="checkGuruLocation()" class="inline-flex items-center gap-1 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 px-3 py-1.5 text-xs font-bold hover:bg-blue-100 transition">
                            <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i>
                            <span>Cek GPS</span>
                        </button>
                    </div>

                    <div id="gps-status-box" class="rounded-2xl p-3.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        Mengecek koordinat GPS perangkat...
                    </div>

                    <div class="space-y-4">
                        <div class="grid grid-cols-3 gap-2">
                            <button type="button" onclick="startSelfieCamera()" class="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-3 py-2.5 text-xs font-bold transition">
                                <i data-lucide="video" class="w-4 h-4"></i>
                                <span>Kamera</span>
                            </button>
                            <button type="button" onclick="captureSelfie()" class="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2.5 text-xs font-bold transition">
                                <i data-lucide="aperture" class="w-4 h-4"></i>
                                <span>Jepret</span>
                            </button>
                            <label class="cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2.5 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                                <i data-lucide="upload" class="w-4 h-4"></i>
                                <span>Galeri</span>
                                <input type="file" accept="image/*" capture="user" onchange="handleManualSelfieUpload(event)" class="hidden" />
                            </label>
                        </div>

                        <video id="selfie-video" autoplay playsinline class="w-full max-h-72 rounded-2xl bg-slate-950 object-cover hidden"></video>
                        <canvas id="selfie-canvas" class="hidden"></canvas>
                        <img id="selfie-preview" src="" alt="Preview Selfie" class="w-48 h-48 mx-auto rounded-3xl object-cover border-2 border-blue-500/40 shadow-md hidden" />
                    </div>

                    <button type="button" onclick="submitAbsenKehadiran('${mode}')" class="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3.5 text-sm shadow-lg shadow-blue-600/20 transition">
                        <i data-lucide="check-circle" class="w-4 h-4"></i>
                        <span>Kirim ${mode === 'masuk' ? 'Absen Masuk' : 'Absen Pulang'}</span>
                    </button>
                </div>
            `;
            checkGuruLocation();
        }

        async function startSelfieCamera() {
            try {
                stopCamera();
                cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
                const video = document.getElementById('selfie-video');
                if (video) {
                    video.srcObject = cameraStream;
                    video.classList.remove('hidden');
                }
            } catch (err) {
                showToast('Kamera tidak dapat diakses. Gunakan tombol Galeri / Upload.', 'error');
            }
        }

        function captureSelfie() {
            const video = document.getElementById('selfie-video');
            const canvas = document.getElementById('selfie-canvas');
            const prev = document.getElementById('selfie-preview');
            if (!video || !canvas || video.classList.contains('hidden')) {
                showToast('Buka kamera terlebih dahulu atau gunakan tombol Galeri.', 'error');
                return;
            }
            canvas.width = video.videoWidth || 320;
            canvas.height = video.videoHeight || 240;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            capturedSelfieData = canvas.toDataURL('image/jpeg', 0.8);
            if (prev) {
                prev.src = capturedSelfieData;
                prev.classList.remove('hidden');
            }
            stopCamera();
            video.classList.add('hidden');
            showToast('Foto selfie berhasil diambil');
        }

        function handleManualSelfieUpload(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(evt) {
                capturedSelfieData = evt.target.result;
                const prev = document.getElementById('selfie-preview');
                if (prev) {
                    prev.src = capturedSelfieData;
                    prev.classList.remove('hidden');
                }
                showToast('Foto selfie berhasil dipilih');
            };
            reader.readAsDataURL(file);
        }

        function submitAbsenKehadiran(mode) {
            if (!capturedSelfieData) {
                showToast('Foto selfie wajib disertakan sebelum absen!', 'error');
                return;
            }
            getActiveCoords(coords => {
                const dist = calculateDistance(coords.lat, coords.lng, db.school.lat, db.school.lng);
                if (dist > Number(db.school.radius || 500)) {
                    showToast(`Anda berada di luar radius sekolah (${Math.round(dist)}m > ${db.school.radius}m).`, 'error');
                    return;
                }

                const today = getTodayStr();
                const nowTime = getNowTimeStr();
                const locLabel = `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)} (${coords.modeLabel})`;

                if (mode === 'masuk') {
                    const isLate = nowTime > db.school.timeInLate;
                    db.attendance.push({
                        id: `att_${Date.now()}`,
                        userId: currentUser.id,
                        userName: currentUser.name,
                        date: today,
                        timeIn: nowTime,
                        timeOut: '',
                        status: isLate ? 'Terlambat' : 'Hadir',
                        location: locLabel,
                        selfieIn: capturedSelfieData,
                        selfieOut: null
                    });
                    saveDB();
                    showToast('Absen kehadiran masuk berhasil!');
                    navigateTo('beranda');
                } else {
                    const rec = db.attendance.find(a => a.userId === currentUser.id && a.date === today);
                    if (rec) {
                        rec.timeOut = nowTime;
                        rec.selfieOut = capturedSelfieData;
                    }
                    saveDB();
                    showToast('Absen pulang berhasil!');
                    navigateTo('beranda');
                }
            });
        }

        function renderGuruAbsenMengajar(container) {
            const today = getTodayStr();
            const hasAttended = db.attendance.some(a => a.userId === currentUser.id && a.date === today);

            if (!hasAttended) {
                container.innerHTML = `
                    <div class="rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 p-7 text-center space-y-4 max-w-lg mx-auto shadow-soft">
                        <div class="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/60 text-amber-600 dark:text-amber-300 flex items-center justify-center mx-auto">
                            <i data-lucide="lock" class="w-7 h-7"></i>
                        </div>
                        <h3 class="font-display font-bold text-base sm:text-lg text-amber-900 dark:text-amber-200">Absen Mengajar Terkunci</h3>
                        <p class="text-xs sm:text-sm text-amber-700 dark:text-amber-400">Anda wajib melakukan Absen Kehadiran terlebih dahulu sebelum mengisi jurnal absen mengajar di kelas.</p>
                        <button type="button" onclick="navigateTo('absen-kehadiran')" class="inline-flex items-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 text-xs font-bold shadow-sm transition">
                            <i data-lucide="camera" class="w-4 h-4"></i>
                            <span>Ke Absen Kehadiran</span>
                        </button>
                    </div>
                `;
                return;
            }

            container.innerHTML = `
                <form onsubmit="submitAbsenMengajar(event)" class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 shadow-soft space-y-4 max-w-xl mx-auto">
                    <div>
                        <h3 class="font-display font-bold text-base sm:text-lg">Input Jurnal & Absen Mengajar</h3>
                        <p class="text-xs text-slate-500">Catat kelas yang diajar serta jumlah Jam Pelajaran (JP)</p>
                    </div>
                    <div>
                        <label class="block text-xs font-bold mb-1.5">Pilih Kelas / Rombel</label>
                        <select id="teach-class" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                            <option value="">-- Pilih Kelas --</option>
                            ${db.classes.map(c => `<option value="${c}">${c}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold mb-1.5">Mata Pelajaran</label>
                        <input id="teach-subject" type="text" value="${currentUser.mapel || ''}" required placeholder="Contoh: Matematika" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                    </div>
                    <div>
                        <label class="block text-xs font-bold mb-1.5">Jumlah Jam Pelajaran (JP)</label>
                        <div class="grid grid-cols-4 gap-2 mb-2.5">
                            ${[1, 2, 3, 4].map(n => `<button type="button" onclick="document.getElementById('teach-jp').value=${n}" class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-2 text-xs font-bold hover:border-blue-500 hover:text-blue-600 transition">${n} JP</button>`).join('')}
                        </div>
                        <input id="teach-jp" type="number" min="1" max="12" value="2" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                    </div>
                    <button type="submit" class="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 text-sm shadow-md transition">Simpan Absen Mengajar</button>
                </form>
            `;
        }

        function submitAbsenMengajar(e) {
            e.preventDefault();
            db.teachingLogs.push({
                id: `tl_${Date.now()}`,
                userId: currentUser.id,
                userName: currentUser.name,
                date: getTodayStr(),
                time: getNowTimeStr(),
                className: document.getElementById('teach-class').value,
                subject: document.getElementById('teach-subject').value.trim(),
                jp: Number(document.getElementById('teach-jp').value) || 1
            });
            saveDB();
            showToast('Absen mengajar di kelas berhasil disimpan!');
            navigateTo('beranda');
        }

        function renderGuruDinasLuar(container) {
            const myDL = db.dinasLuar.filter(d => d.userId === currentUser.id);
            container.innerHTML = `
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <form onsubmit="submitDinasLuar(event)" class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                        <h3 class="font-display font-bold text-base">Ajukan Tugas Luar / Dinas Luar</h3>
                        <div>
                            <label class="block text-xs font-bold mb-1">Nama Kegiatan / Tugas</label>
                            <input id="dl-title" type="text" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">Lokasi / Instansi Tujuan</label>
                            <input id="dl-location" type="text" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div class="grid grid-cols-2 gap-3">
                            <div>
                                <label class="block text-xs font-bold mb-1">Tanggal Mulai</label>
                                <input id="dl-start" type="date" value="${getTodayStr()}" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1">Tanggal Selesai</label>
                                <input id="dl-end" type="date" value="${getTodayStr()}" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm" />
                            </div>
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">File Undangan (Foto / PDF)</label>
                            <input id="dl-file" type="file" accept="image/*,.pdf" class="w-full text-xs file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                        </div>
                        <button type="submit" class="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 text-sm shadow-xs transition">Kirim Pengajuan</button>
                    </form>

                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                        <h3 class="font-display font-bold text-base">Status Dinas Luar & Laporan Kegiatan</h3>
                        <div class="space-y-3">
                            ${myDL.slice().reverse().map(dl => `
                                <div class="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2 text-xs bg-slate-50/50 dark:bg-slate-800/30">
                                    <div class="flex items-center justify-between gap-2">
                                        <span class="font-bold text-sm">${dl.title}</span>
                                        <span class="px-2.5 py-0.5 rounded-full font-bold ${dl.status === 'Disetujui' ? 'bg-emerald-100 text-emerald-700' : dl.status === 'Ditolak' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}">${dl.status}</span>
                                    </div>
                                    <div class="text-slate-500">${dl.location} • ${dl.dateStart} s.d. ${dl.dateEnd}</div>
                                    <div class="text-slate-500"><strong>Jenis Surat:</strong> ${dl.suratType || db.sppdTemplate.defaultType || 'Surat Tugas'}</div>
                                    ${dl.status === 'Ditolak' && dl.rejectReason ? `
                                        <div class="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 p-3 text-rose-700 dark:text-rose-300">
                                            <strong>Ditolak oleh ${dl.rejectedBy || 'Pimpinan'}:</strong> ${dl.rejectReason}
                                        </div>
                                    ` : ''}
                                    ${dl.reportText ? `<div class="rounded-xl bg-white dark:bg-slate-800 p-2.5 border border-slate-200/60 dark:border-slate-700">Laporan: ${dl.reportText}</div>` : ''}
                                    <div class="flex flex-wrap gap-2 pt-1.5">
                                        ${dl.status === 'Disetujui' ? `<button type="button" onclick="generateSuratTugasPDF('${dl.id}')" class="rounded-lg bg-blue-600 text-white px-3 py-1.5 font-semibold">Unduh ${dl.suratType === 'SPPD' ? 'SPPD & Laporan' : 'Surat Tugas'} PDF</button>` : ''}
                                        <button type="button" onclick="openLaporanDLModal('${dl.id}')" class="rounded-lg bg-emerald-600 text-white px-3 py-1.5 font-semibold">Isi Laporan & Selfie</button>
                                    </div>
                                </div>
                            `).join('') || `<p class="text-xs text-slate-400">Belum ada pengajuan dinas luar.</p>`}
                        </div>
                    </div>
                </div>
            `;
        }

        function submitDinasLuar(e) {
            e.preventDefault();
            const fileInput = document.getElementById('dl-file');
            const fileName = fileInput.files[0]?.name || 'Lampiran_Undangan';
            db.dinasLuar.push({
                id: `dl_${Date.now()}`,
                userId: currentUser.id,
                userName: currentUser.name,
                title: document.getElementById('dl-title').value.trim(),
                location: document.getElementById('dl-location').value.trim(),
                dateStart: document.getElementById('dl-start').value,
                dateEnd: document.getElementById('dl-end').value,
                invitationFile: fileName,
                status: 'Menunggu',
                suratType: db.sppdTemplate.defaultType || 'Surat Tugas',
                nomorSurat: '',
                rejectReason: '',
                rejectedBy: '',
                reportText: '',
                reportPhoto: null
            });
            saveDB();
            showToast('Pengajuan dinas luar berhasil dikirim!');
            navigateTo('dinas-luar');
        }

        function openLaporanDLModal(dlId) {
            const dl = db.dinasLuar.find(x => x.id === dlId);
            if (!dl) return;
            openModal('Laporan Kegiatan Dinas Luar', `
                <form onsubmit="submitLaporanDL(event, '${dlId}')" class="space-y-4 text-sm">
                    <div>
                        <label class="block text-xs font-bold mb-1.5">Catatan / Laporan Kegiatan</label>
                        <textarea id="dl-rep-text" rows="3" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5">${dl.reportText || ''}</textarea>
                    </div>
                    <div>
                        <label class="block text-xs font-bold mb-1.5">Foto Selfie di Lokasi Kegiatan</label>
                        <input id="dl-rep-photo" type="file" accept="image/*" capture="user" class="w-full text-xs" />
                    </div>
                    <button type="submit" class="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3">Simpan Laporan</button>
                </form>
            `);
        }

        function submitLaporanDL(e, dlId) {
            e.preventDefault();
            const dl = db.dinasLuar.find(x => x.id === dlId);
            if (!dl) return;
            dl.reportText = document.getElementById('dl-rep-text').value.trim();
            const file = document.getElementById('dl-rep-photo').files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(evt) {
                    dl.reportPhoto = evt.target.result;
                    saveDB();
                    closeModal();
                    showToast('Laporan & foto kegiatan tersimpan!');
                    navigateTo('dinas-luar');
                };
                reader.readAsDataURL(file);
            } else {
                saveDB();
                closeModal();
                showToast('Laporan kegiatan tersimpan!');
                navigateTo('dinas-luar');
            }
        }

        function renderGuruIjinCuti(container) {
            const myLeaves = db.leaves.filter(l => l.userId === currentUser.id);
            container.innerHTML = `
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <form onsubmit="submitIjinCuti(event)" class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                        <h3 class="font-display font-bold text-base">Ajukan Ijin / Cuti</h3>
                        <div>
                            <label class="block text-xs font-bold mb-1">Jenis Pengajuan</label>
                            <select id="lv-type" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                                <option value="Ijin">Ijin</option>
                                <option value="Sakit">Sakit</option>
                                <option value="Cuti">Cuti</option>
                            </select>
                        </div>
                        <div class="grid grid-cols-2 gap-3">
                            <div>
                                <label class="block text-xs font-bold mb-1">Tanggal Mulai</label>
                                <input id="lv-start" type="date" value="${getTodayStr()}" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm" />
                            </div>
                            <div>
                                <label class="block text-xs font-bold mb-1">Tanggal Selesai</label>
                                <input id="lv-end" type="date" value="${getTodayStr()}" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm" />
                            </div>
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">Keterangan / Alasan</label>
                            <textarea id="lv-reason" rows="3" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm"></textarea>
                        </div>
                        <button type="submit" class="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 text-sm shadow-xs transition">Kirim Pengajuan</button>
                    </form>

                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                        <h3 class="font-display font-bold text-base">Riwayat Ijin / Cuti Saya</h3>
                        <div class="space-y-2.5 text-xs">
                            ${myLeaves.slice().reverse().map(lv => `
                                <div class="rounded-2xl border border-slate-200 dark:border-slate-800 p-3.5 bg-slate-50/50 dark:bg-slate-800/30">
                                    <div class="font-bold text-sm">${lv.type} (${lv.dateStart} s.d. ${lv.dateEnd})</div>
                                    <div class="text-slate-600 dark:text-slate-300 mt-1">${lv.reason}</div>
                                </div>
                            `).join('') || `<p class="text-slate-400">Belum ada pengajuan ijin/cuti.</p>`}
                        </div>
                    </div>
                </div>
            `;
        }

        function submitIjinCuti(e) {
            e.preventDefault();
            db.leaves.push({
                id: `lv_${Date.now()}`,
                userId: currentUser.id,
                userName: currentUser.name,
                type: document.getElementById('lv-type').value,
                dateStart: document.getElementById('lv-start').value,
                dateEnd: document.getElementById('lv-end').value,
                reason: document.getElementById('lv-reason').value.trim()
            });
            saveDB();
            showToast('Pengajuan ijin/cuti terkirim!');
            navigateTo('ijin-cuti');
        }

        function renderGuruRekap(container) {
            const myLogs = db.teachingLogs.filter(tl => tl.userId === currentUser.id);
            const todayStr = getTodayStr();
            const weekAgoStr = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0];
            const monthPrefix = todayStr.slice(0, 7);

            const jpHariIni = myLogs
                .filter(tl => tl.date === todayStr)
                .reduce((s, item) => s + Number(item.jp || 0), 0);
            const jpMingguIni = myLogs
                .filter(tl => tl.date >= weekAgoStr && tl.date <= todayStr)
                .reduce((s, item) => s + Number(item.jp || 0), 0);
            const jpBulanIni = myLogs
                .filter(tl => (tl.date || '').startsWith(monthPrefix))
                .reduce((s, item) => s + Number(item.jp || 0), 0);
            const totalJP = myLogs.reduce((s, item) => s + Number(item.jp || 0), 0);

            container.innerHTML = `
                <div class="space-y-6">
                    <!-- Tabel Absen Kehadiran + Filter & Download -->
                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                                <h3 class="font-display font-bold text-base sm:text-lg">Rekap Absen Kehadiran</h3>
                                <p class="text-xs text-slate-500">Pilih periode (harian, mingguan, bulanan) lalu unduh dalam format Excel atau PDF</p>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                <select id="guru-rekap-periode" onchange="filterGuruRekapTable()" class="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-semibold">
                                    <option value="all">Semua Waktu</option>
                                    <option value="harian">Harian (Hari Ini)</option>
                                    <option value="mingguan">Mingguan (7 Hari Terakhir)</option>
                                    <option value="bulanan">Bulanan (Bulan Ini)</option>
                                </select>
                                <button type="button" onclick="exportGuruRekapExcel()" class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 text-xs font-bold shadow-xs transition">
                                    <i data-lucide="file-spreadsheet" class="w-4 h-4"></i>
                                    <span>Excel</span>
                                </button>
                                <button type="button" onclick="exportGuruRekapPDF()" class="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-2 text-xs font-bold shadow-xs transition">
                                    <i data-lucide="file-text" class="w-4 h-4"></i>
                                    <span>PDF</span>
                                </button>
                            </div>
                        </div>
                        <div id="guru-rekap-att-wrap" class="overflow-x-auto"></div>
                    </div>

                    <!-- Bagian Rekap Jumlah Jam Mengajar -->
                    <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-5">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 class="font-display font-bold text-base sm:text-lg">Rekap Jumlah Jam</h3>
                                <p class="text-xs text-slate-500">Ringkasan dan riwayat jurnal jam mengajar (JP) di kelas</p>
                            </div>
                            <span id="guru-rekap-filtered-jp" class="rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3.5 py-1.5 text-xs font-extrabold">Total Periode: ${totalJP} JP</span>
                        </div>

                        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
                            <div class="rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-900/60 p-4">
                                <p class="text-[11px] font-semibold text-blue-700 dark:text-blue-300">Hari Ini</p>
                                <p class="font-display text-xl font-extrabold text-blue-700 dark:text-blue-200 mt-1">${jpHariIni} <span class="text-xs font-semibold">JP</span></p>
                            </div>
                            <div class="rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-900/60 p-4">
                                <p class="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">7 Hari Terakhir</p>
                                <p class="font-display text-xl font-extrabold text-indigo-700 dark:text-indigo-200 mt-1">${jpMingguIni} <span class="text-xs font-semibold">JP</span></p>
                            </div>
                            <div class="rounded-2xl bg-violet-50 dark:bg-violet-950/40 border border-violet-200/70 dark:border-violet-900/60 p-4">
                                <p class="text-[11px] font-semibold text-violet-700 dark:text-violet-300">Bulan Ini</p>
                                <p class="font-display text-xl font-extrabold text-violet-700 dark:text-violet-200 mt-1">${jpBulanIni} <span class="text-xs font-semibold">JP</span></p>
                            </div>
                            <div class="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-900/60 p-4">
                                <p class="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">Keseluruhan</p>
                                <p class="font-display text-xl font-extrabold text-emerald-700 dark:text-emerald-200 mt-1">${totalJP} <span class="text-xs font-semibold">JP</span></p>
                            </div>
                        </div>

                        <div id="guru-rekap-log-wrap" class="overflow-x-auto"></div>
                    </div>
                </div>
            `;
            filterGuruRekapTable();
        }

        function getFilteredGuruRekapData() {
            const periode = document.getElementById('guru-rekap-periode')?.value || 'all';
            const now = new Date();
            const todayStr = getTodayStr();
            const weekAgo = new Date(now.getTime() - 7 * 86400000).toISOString().split('T')[0];
            const monthPrefix = todayStr.slice(0, 7);

            const matchDate = d => {
                if (!d) return false;
                if (periode === 'harian') return d === todayStr;
                if (periode === 'mingguan') return d >= weekAgo && d <= todayStr;
                if (periode === 'bulanan') return d.startsWith(monthPrefix);
                return true;
            };

            const myAtt = db.attendance
                .filter(a => a.userId === currentUser.id && matchDate(a.date))
                .slice()
                .reverse();

            const myLogs = db.teachingLogs
                .filter(tl => tl.userId === currentUser.id && matchDate(tl.date))
                .slice()
                .reverse();

            const totalJP = myLogs.reduce((s, item) => s + Number(item.jp || 0), 0);

            const attRows = myAtt.map(a => ({
                Tanggal: a.date,
                Masuk: a.timeIn || '-',
                Pulang: a.timeOut || '-',
                Status: a.status
            }));

            const logRows = myLogs.map(tl => ({
                Tanggal: tl.date,
                Jam: tl.time || '-',
                Kelas: tl.className || '-',
                Mapel: tl.subject || '-',
                Jumlah_JP: Number(tl.jp || 0)
            }));

            const labelMap = {
                all: 'Semua Waktu',
                harian: `Harian (${todayStr})`,
                mingguan: `Mingguan (${weekAgo} s.d. ${todayStr})`,
                bulanan: `Bulanan (${monthPrefix})`
            };

            return {
                myAtt,
                myLogs,
                attRows,
                logRows,
                totalJP,
                periode,
                periodeLabel: labelMap[periode] || 'Semua Waktu'
            };
        }

        function filterGuruRekapTable() {
            const attWrap = document.getElementById('guru-rekap-att-wrap');
            const logWrap = document.getElementById('guru-rekap-log-wrap');
            const jpBadge = document.getElementById('guru-rekap-filtered-jp');
            if (!attWrap || !logWrap) return;

            const { myAtt, myLogs, totalJP } = getFilteredGuruRekapData();
            if (jpBadge) jpBadge.textContent = `Total Periode: ${totalJP} JP`;

            attWrap.innerHTML = `
                <table class="w-full text-left text-xs sm:text-sm">
                    <thead class="border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase text-[11px]">
                        <tr>
                            <th class="py-3 pr-3">Tanggal</th>
                            <th class="py-3 pr-3">Masuk</th>
                            <th class="py-3 pr-3">Pulang</th>
                            <th class="py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        ${myAtt.map(a => `
                            <tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition">
                                <td class="py-3 pr-3 whitespace-nowrap">${a.date}</td>
                                <td class="py-3 pr-3 font-mono text-xs">${a.timeIn || '-'}</td>
                                <td class="py-3 pr-3 font-mono text-xs">${a.timeOut || '-'}</td>
                                <td class="py-3">
                                    <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${a.status === 'Terlambat' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'}">${a.status}</span>
                                </td>
                            </tr>
                        `).join('') || `<tr><td colspan="4" class="py-6 text-center text-slate-400">Belum ada data kehadiran pada periode ini</td></tr>`}
                    </tbody>
                </table>
            `;

            logWrap.innerHTML = `
                <table class="w-full text-left text-xs sm:text-sm">
                    <thead class="border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase text-[11px]">
                        <tr>
                            <th class="py-3 pr-3">Tanggal</th>
                            <th class="py-3 pr-3">Jam</th>
                            <th class="py-3 pr-3">Kelas</th>
                            <th class="py-3 pr-3">Mata Pelajaran</th>
                            <th class="py-3">Jumlah JP</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        ${myLogs.map(tl => `
                            <tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition">
                                <td class="py-3 pr-3 whitespace-nowrap">${tl.date}</td>
                                <td class="py-3 pr-3 font-mono text-xs">${tl.time || '-'}</td>
                                <td class="py-3 pr-3 font-semibold">${tl.className || '-'}</td>
                                <td class="py-3 pr-3">${tl.subject || '-'}</td>
                                <td class="py-3 font-bold text-blue-600 dark:text-blue-400">${tl.jp} JP</td>
                            </tr>
                        `).join('') || `<tr><td colspan="5" class="py-6 text-center text-slate-400">Belum ada data jam mengajar pada periode ini</td></tr>`}
                    </tbody>
                </table>
            `;
        }

        function exportGuruRekapExcel() {
            const { attRows, logRows, totalJP, periode, periodeLabel } = getFilteredGuruRekapData();
            const wb = XLSX.utils.book_new();

            const wsAtt = XLSX.utils.json_to_sheet(attRows.length ? attRows : [{ Tanggal: '-', Masuk: '-', Pulang: '-', Status: 'Tidak ada data' }]);
            XLSX.utils.book_append_sheet(wb, wsAtt, 'Kehadiran');

            const logWithTotal = [
                ...logRows,
                { Tanggal: 'TOTAL', Jam: '', Kelas: '', Mapel: periodeLabel, Jumlah_JP: totalJP }
            ];
            const wsLog = XLSX.utils.json_to_sheet(logWithTotal);
            XLSX.utils.book_append_sheet(wb, wsLog, 'JumlahJam');

            const safeName = (currentUser.name || 'Guru').replace(/[^a-zA-Z0-9]/g, '_');
            XLSX.writeFile(wb, `Rekap_Absensi_${safeName}_${periode}_${getTodayStr()}.xlsx`);
            showToast(`Rekap Excel (${periodeLabel}) berhasil diunduh!`);
        }

        function exportGuruRekapPDF() {
            const { myAtt, myLogs, totalJP, periode, periodeLabel } = getFilteredGuruRekapData();
            const { jsPDF } = window.jspdf;
            const docPdf = new jsPDF();

            docPdf.setFontSize(14);
            docPdf.text(`Rekap Absensi Guru - ${db.school.name}`, 14, 16);
            docPdf.setFontSize(10);
            docPdf.text(`Nama: ${currentUser.name} | NIP/NIK/NIY: ${currentUser.nip || '-'}`, 14, 23);
            docPdf.text(`Periode: ${periodeLabel} | Total JP: ${totalJP} JP | Tanggal Cetak: ${getTodayStr()}`, 14, 29);

            docPdf.setFontSize(11);
            docPdf.text('1. Rekap Absen Kehadiran', 14, 38);
            docPdf.autoTable({
                startY: 42,
                head: [['Tanggal', 'Masuk', 'Pulang', 'Status']],
                body: myAtt.length
                    ? myAtt.map(a => [a.date, a.timeIn || '-', a.timeOut || '-', a.status])
                    : [['-', '-', '-', 'Tidak ada data']]
            });

            const nextY = (docPdf.lastAutoTable?.finalY || 60) + 10;
            docPdf.setFontSize(11);
            docPdf.text('2. Rekap Jumlah Jam Mengajar', 14, nextY);
            docPdf.autoTable({
                startY: nextY + 4,
                head: [['Tanggal', 'Jam', 'Kelas', 'Mata Pelajaran', 'Jumlah JP']],
                body: myLogs.length
                    ? myLogs.map(tl => [tl.date, tl.time || '-', tl.className || '-', tl.subject || '-', `${tl.jp} JP`])
                    : [['-', '-', '-', 'Tidak ada data', '0 JP']],
                foot: [['', '', '', 'Total JP', `${totalJP} JP`]]
            });

            const safeName = (currentUser.name || 'Guru').replace(/[^a-zA-Z0-9]/g, '_');
            docPdf.save(`Rekap_Absensi_${safeName}_${periode}_${getTodayStr()}.pdf`);
            showToast(`Rekap PDF (${periodeLabel}) berhasil diunduh!`);
        }

        function renderGuruInformasi(container) {
            const list = db.announcements.filter(a => a.target === 'all' || a.target === currentUser.id);
            container.innerHTML = `
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                    <h3 class="font-display font-bold text-base sm:text-lg">Informasi dari Admin & Kepala Sekolah</h3>
                    <div class="space-y-3">
                        ${list.slice().reverse().map(a => {
                            const isRead = (a.readBy || []).includes(currentUser.id);
                            return `
                                <div class="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2 bg-slate-50/50 dark:bg-slate-800/30">
                                    <div class="flex items-center justify-between gap-2">
                                        <span class="font-bold text-sm">${a.title}</span>
                                        <span class="text-xs text-slate-400 shrink-0">${a.date}</span>
                                    </div>
                                    <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${a.content}</p>
                                    <div class="flex flex-wrap items-center justify-between gap-2 pt-1.5">
                                        <span class="text-xs text-slate-400">Dari: ${a.sender}</span>
                                        ${isRead
                                            ? `<span class="inline-flex items-center gap-1 text-xs font-bold text-emerald-600"><i data-lucide="check-check" class="w-4 h-4"></i> Sudah Dibaca</span>`
                                            : `<button type="button" onclick="confirmReadAnnouncement('${a.id}')" class="rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 text-xs font-bold transition">Konfirmasi Sudah Dibaca</button>`
                                        }
                                    </div>
                                </div>
                            `;
                        }).join('') || `<p class="text-xs text-slate-400">Belum ada informasi.</p>`}
                    </div>
                </div>
            `;
        }

        function confirmReadAnnouncement(annId) {
            const a = db.announcements.find(item => item.id === annId);
            if (!a) return;
            a.readBy = a.readBy || [];
            if (!a.readBy.includes(currentUser.id)) {
                a.readBy.push(currentUser.id);
                saveDB();
                showToast('Konfirmasi sudah dibaca terkirim!');
                navigateTo('informasi-guru');
            }
        }

        function renderGuruPengaturanAkun(container) {
            container.innerHTML = `
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 shadow-soft space-y-5 max-w-xl mx-auto">
                    <h3 class="font-display font-bold text-base sm:text-lg">Pengaturan Profil & Akun</h3>
                    <div class="flex items-center gap-4">
                        <img id="preview-avatar" src="${currentUser.avatar}" alt="Avatar" class="w-16 h-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-700" />
                        <label class="cursor-pointer rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs font-bold transition">
                            Ganti Foto Profil
                            <input type="file" accept="image/*" onchange="changeGuruAvatar(event)" class="hidden" />
                        </label>
                    </div>
                    <form onsubmit="saveGuruProfile(event)" class="space-y-3.5">
                        <div>
                            <label class="block text-xs font-bold mb-1">Nama Lengkap</label>
                            <input id="prof-name" type="text" value="${currentUser.name}" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">NIP/NIK/NIY</label>
                            <input id="prof-nip" type="text" value="${currentUser.nip || ''}" placeholder="Isi NIP / NIK / NIY" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">Username</label>
                            <input id="prof-user" type="text" value="${currentUser.username}" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">Password</label>
                            <input id="prof-pass" type="text" value="${currentUser.password}" required class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <button type="submit" class="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 text-sm shadow-xs transition">Simpan Perubahan</button>
                    </form>
                </div>
            `;
        }

        function changeGuruAvatar(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(evt) {
                currentUser.avatar = evt.target.result;
                const userInDB = db.users.find(u => u.id === currentUser.id);
                if (userInDB) userInDB.avatar = evt.target.result;
                const prev = document.getElementById('preview-avatar');
                if (prev) prev.src = evt.target.result;
                document.getElementById('header-user-avatar').src = evt.target.result;
                saveDB();
                showToast('Foto profil diperbarui!');
            };
            reader.readAsDataURL(file);
        }

        function saveGuruProfile(e) {
            e.preventDefault();
            const newName = document.getElementById('prof-name').value.trim();
            const newNip = document.getElementById('prof-nip').value.trim() || '-';
            const newUser = document.getElementById('prof-user').value.trim();
            const newPass = document.getElementById('prof-pass').value.trim();

            const duplicate = db.users.some(u => u.id !== currentUser.id && u.username === newUser);
            if (duplicate) {
                showToast('Username sudah dipakai akun lain!', 'error');
                return;
            }

            currentUser.name = newName;
            currentUser.nip = newNip;
            currentUser.username = newUser;
            currentUser.password = newPass;

            const userInDB = db.users.find(u => u.id === currentUser.id);
            if (userInDB) {
                userInDB.name = newName;
                userInDB.nip = newNip;
                userInDB.username = newUser;
                userInDB.password = newPass;
                userInDB.avatar = currentUser.avatar;
            }

            saveDB();
            document.getElementById('header-user-name').textContent = currentUser.name;
            showToast('Profil dan password berhasil diperbarui!');
        }

        function renderGuruPengaturanGPS(container) {
            container.innerHTML = `
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 shadow-soft space-y-5 max-w-xl mx-auto">
                    <div>
                        <h3 class="font-display font-bold text-base sm:text-lg">Pengaturan Lokasi GPS Perangkat</h3>
                        <p class="text-xs text-slate-500">Pilih mode GPS otomatis dari sensor HP/Laptop atau gunakan koordinat manual</p>
                    </div>
                    <div class="flex gap-3">
                        <button type="button" onclick="setGpsMode('auto')" class="flex-1 rounded-2xl border px-3 py-3 text-xs font-bold transition ${db.gpsMode === 'auto' ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'border-slate-300 dark:border-slate-700'}">GPS Otomatis</button>
                        <button type="button" onclick="setGpsMode('manual')" class="flex-1 rounded-2xl border px-3 py-3 text-xs font-bold transition ${db.gpsMode === 'manual' ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'border-slate-300 dark:border-slate-700'}">GPS Manual</button>
                    </div>
                    <form onsubmit="saveManualGpsCoords(event)" class="space-y-3.5">
                        <div>
                            <label class="block text-xs font-bold mb-1">Latitude Manual</label>
                            <input id="man-lat" type="number" step="any" value="${db.manualCoords.lat}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">Longitude Manual</label>
                            <input id="man-lng" type="number" step="any" value="${db.manualCoords.lng}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                        </div>
                        <button type="submit" class="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 text-sm shadow-xs transition">Simpan Koordinat Manual</button>
                    </form>
                </div>
            `;
        }

        function setGpsMode(mode) {
            db.gpsMode = mode;
            saveDB();
            showToast(`Mode GPS diubah ke: ${mode === 'auto' ? 'Otomatis' : 'Manual'}`);
            navigateTo('pengaturan-gps');
        }

        function saveManualGpsCoords(e) {
            e.preventDefault();
            db.manualCoords = {
                lat: parseFloat(document.getElementById('man-lat').value) || db.school.lat,
                lng: parseFloat(document.getElementById('man-lng').value) || db.school.lng
            };
            db.gpsMode = 'manual';
            saveDB();
            showToast('Koordinat GPS manual disimpan!');
        }

        /* ============================================================================
         * PORTAL KEPALA SEKOLAH
         * ============================================================================ */
        function renderKepsekBeranda(container) {
            const gurus = db.users.filter(u => u.role === 'guru');
            const pendingDL = db.dinasLuar.filter(d => d.status === 'Menunggu').length;
            const totalJP = db.teachingLogs.reduce((s, x) => s + Number(x.jp || 0), 0);

            const menuIcons = [
                { id: 'monitoring', label: 'Monitoring Guru', icon: 'eye', color: 'blue', desc: 'Pantau aktivitas guru' },
                { id: 'persetujuan-dl', label: 'Persetujuan Dinas Luar', icon: 'check-square', color: 'emerald', desc: `${pendingDL} menunggu persetujuan` },
                { id: 'rekapitulasi', label: 'Download Rekap', icon: 'download', color: 'indigo', desc: 'Rekap Excel & PDF + JP' },
                { id: 'informasi', label: 'Kirim Informasi', icon: 'megaphone', color: 'amber', desc: 'Pengumuman ke guru' }
            ];

            const colorMap = {
                blue: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400',
                emerald: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400',
                indigo: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400',
                amber: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
            };

            container.innerHTML = `
                <div class="rounded-3xl bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-800 p-6 text-white shadow-lg">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div class="flex items-center gap-4">
                            <img src="${currentUser.avatar}" alt="Kepsek" class="w-16 h-16 rounded-2xl object-cover border-2 border-white/40 shadow-md shrink-0" />
                            <div>
                                <div class="flex flex-wrap items-center gap-2 mb-1">
                                    <span class="inline-block px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-semibold">Portal Kepala Sekolah</span>
                                    <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold">
                                        <i data-lucide="calendar-days" class="w-3 h-3"></i>
                                        <span>TA: ${db.school.academicYear || '2026/2027 - Semester Ganjil'}</span>
                                    </span>
                                </div>
                                <h3 class="font-display text-lg sm:text-xl font-extrabold">${currentUser.name}</h3>
                                <p class="text-xs text-teal-100 mt-0.5">${db.school.name} • Total Guru: ${gurus.length} • Total JP: ${totalJP} JP</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                    ${menuIcons.map(m => `
                        <button type="button" onclick="navigateTo('${m.id}')" class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 p-4 sm:p-5 text-left transition shadow-soft">
                            <div class="w-11 h-11 rounded-2xl ${colorMap[m.color]} flex items-center justify-center mb-3">
                                <i data-lucide="${m.icon}" class="w-5 h-5"></i>
                            </div>
                            <div class="font-display font-bold text-sm">${m.label}</div>
                            <div class="text-xs text-slate-500 mt-1">${m.desc}</div>
                        </button>
                    `).join('')}
                </div>
            `;
        }

        function renderKepsekMonitoring(container) {
            const gurus = db.users.filter(u => u.role === 'guru');
            container.innerHTML = `
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-5">
                    <h3 class="font-display font-bold text-base sm:text-lg">Monitoring Aktivitas Guru</h3>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-bold mb-1">Periode</label>
                            <select id="mon-periode" onchange="updateMonitoringTable()" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                                <option value="harian">Harian</option>
                                <option value="mingguan">Mingguan</option>
                                <option value="bulanan">Bulanan</option>
                                <option value="all">Semua</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">Pilih Guru</label>
                            <select id="mon-guru" onchange="updateMonitoringTable()" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                                <option value="all">Seluruh Guru</option>
                                ${gurus.map(g => `<option value="${g.id}">${g.name}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                    <div id="mon-table-wrap" class="overflow-x-auto"></div>
                </div>
            `;
            updateMonitoringTable();
        }

        function updateMonitoringTable() {
            const wrap = document.getElementById('mon-table-wrap');
            if (!wrap) return;
            const periode = document.getElementById('mon-periode')?.value || 'all';
            const guruId = document.getElementById('mon-guru')?.value || 'all';
            const todayStr = getTodayStr();
            const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0];
            const monthPrefix = todayStr.slice(0, 7);

            const matchDate = d => {
                if (periode === 'harian') return d === todayStr;
                if (periode === 'mingguan') return d >= weekAgo && d <= todayStr;
                if (periode === 'bulanan') return d.startsWith(monthPrefix);
                return true;
            };

            const rows = db.attendance.filter(a => (guruId === 'all' || a.userId === guruId) && matchDate(a.date));
            wrap.innerHTML = `
                <table class="w-full text-left text-xs sm:text-sm">
                    <thead class="border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase text-[11px]">
                        <tr>
                            <th class="py-3 pr-3">Tanggal</th>
                            <th class="py-3 pr-3">Guru</th>
                            <th class="py-3 pr-3">Masuk - Pulang</th>
                            <th class="py-3 pr-3">Status</th>
                            <th class="py-3">JP Mengajar</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        ${rows.map(a => {
                            const jp = db.teachingLogs.filter(tl => tl.userId === a.userId && tl.date === a.date).reduce((s, x) => s + Number(x.jp || 0), 0);
                            return `
                                <tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition">
                                    <td class="py-3 pr-3 whitespace-nowrap">${a.date}</td>
                                    <td class="py-3 pr-3 font-semibold">${a.userName}</td>
                                    <td class="py-3 pr-3 font-mono text-xs">${a.timeIn || '-'} - ${a.timeOut || '-'}</td>
                                    <td class="py-3 pr-3">${a.status}</td>
                                    <td class="py-3 font-bold text-blue-600">${jp} JP</td>
                                </tr>
                            `;
                        }).join('') || `<tr><td colspan="5" class="py-6 text-center text-slate-400">Tidak ada data aktivitas</td></tr>`}
                    </tbody>
                </table>
            `;
        }

        function renderKepsekPersetujuanDL(container) {
            container.innerHTML = `
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-soft space-y-4">
                    <h3 class="font-display font-bold text-base sm:text-lg">Persetujuan Pengajuan Dinas Luar Guru</h3>
                    <div class="space-y-3">
                        ${db.dinasLuar.slice().reverse().map(dl => `
                            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2 text-xs bg-slate-50/50 dark:bg-slate-800/30">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="font-bold text-sm">${dl.userName}</span>
                                    <span class="px-2.5 py-0.5 rounded-full font-bold ${dl.status === 'Disetujui' ? 'bg-emerald-100 text-emerald-700' : dl.status === 'Ditolak' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}">${dl.status}</span>
                                </div>
                                <div><strong>Kegiatan:</strong> ${dl.title} (${dl.location})</div>
                                <div><strong>Tanggal:</strong> ${dl.dateStart} s.d. ${dl.dateEnd} • <strong>Undangan:</strong> ${dl.invitationFile || '-'}</div>
                                <div><strong>Jenis Surat:</strong> ${dl.suratType || db.sppdTemplate.defaultType || 'Surat Tugas'}</div>
                                ${dl.status === 'Ditolak' && dl.rejectReason ? `
                                    <div class="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 p-2.5 text-rose-700 dark:text-rose-300">
                                        <strong>Alasan Penolakan${dl.rejectedBy ? ` (${dl.rejectedBy})` : ''}:</strong> ${dl.rejectReason}
                                    </div>
                                ` : ''}
                                <div class="flex flex-wrap gap-2 pt-1.5">
                                    <button type="button" onclick="updateStatusDL('${dl.id}', 'Disetujui')" class="rounded-lg bg-emerald-600 text-white px-3 py-1.5 font-semibold">Setujui</button>
                                    <button type="button" onclick="openRejectDLModal('${dl.id}')" class="rounded-lg bg-rose-600 text-white px-3 py-1.5 font-semibold">${dl.status === 'Ditolak' ? 'Edit Alasan Tolak' : 'Tolak'}</button>
                                    <button type="button" onclick="generateSuratTugasPDF('${dl.id}')" class="rounded-lg bg-blue-600 text-white px-3 py-1.5 font-semibold">Unduh Surat PDF</button>
                                </div>
                            </div>
                        `).join('') || `<p class="text-xs text-slate-400">Belum ada pengajuan dinas luar.</p>`}
                    </div>
                </div>
            `;
        }

        // Inisialisasi Awal
        applySavedTheme();
        updateSchoolBranding();
        initCloudSync();
        refreshIcons();

        Object.assign(window, {
            quickFill, handleLogin, handleLogout, toggleTheme, toggleLoginPassword, toggleSidebar,
            navigateTo, closeModal, viewSelfieModal, openAddGuruModal, saveNewGuru,
            toggleGuruStatus, resetGuruPassword, confirmDeleteGuru, deleteGuru,
            saveAdminProfile, openAddAdminModal, saveNewAdmin, toggleAdminStatus, resetAdminPassword, confirmDeleteAdmin, deleteAdmin,
            downloadTemplateGuruExcel, importGuruExcel,
            sendAnnouncement, handleSchoolLogoUpload, saveSchoolSettings, detectSchoolGPS,
            saveGuruSchedule, filterRekapTable, exportRekapExcel, exportRekapPDF,
            uploadKopSurat, saveSppdTemplate, updateDLType, openRejectDLModal, submitRejectDL, updateStatusDL, generateSuratTugasPDF,
            addNewClass, deleteClass, checkGuruLocation, startSelfieCamera,
            captureSelfie, handleManualSelfieUpload, submitAbsenKehadiran,
            submitAbsenMengajar, submitDinasLuar, openLaporanDLModal, submitLaporanDL,
            submitIjinCuti, confirmReadAnnouncement, changeGuruAvatar, saveGuruProfile,
            setGpsMode, saveManualGpsCoords, updateMonitoringTable,
            filterGuruRekapTable, exportGuruRekapExcel, exportGuruRekapPDF
        });