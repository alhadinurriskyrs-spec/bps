// ============================
// SCRIPT UTAMA – BPS KOTA PARIAMAN
// ============================

document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi AOS (Scroll Animation)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100,
            easing: 'ease-in-out'
        });
    }

    // Elemen DOM
    const tableBody = document.getElementById('pegawaiTableBody');
    const searchInput = document.getElementById('searchInput');
    const formPegawai = document.getElementById('formPegawai');
    const infoJumlah = document.getElementById('infoJumlah');
    const detailPanel = document.getElementById('detailPanel');
    const detailInfo = document.getElementById('detailInfo');
    const closeDetail = document.getElementById('closeDetail');

    // ========== RENDER TABEL ==========
    function renderTable(data) {
        if (!data) data = pegawaiList;
        if (data.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:40px 0; color:#94a3b8;">Tidak ada data pegawai</td></tr>`;
            infoJumlah.textContent = 'Total: 0 pegawai';
            return;
        }

        let html = '';
        data.forEach((p, index) => {
            html += `
                <tr data-aos="fade-up" data-aos-delay="${index * 30}">
                    <td>${index + 1}</td>
                    <td>${p.nip || '-'}</td>
                    <td><span class="nama-pegawai" data-id="${p.id}">${p.nama}</span></td>
                    <td>${p.jabatan}</td>
                    <td>${p.pendidikan || '-'}</td>
                    <td>
                        <button class="btn-detail" data-id="${p.id}">Detail</button>
                        <button class="btn-hapus" data-id="${p.id}">&times;</button>
                    </td>
                </tr>
            `;
        });
        tableBody.innerHTML = html;
        infoJumlah.textContent = `Total: ${data.length} pegawai`;

        // Re-inisialisasi AOS untuk elemen baru
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }

        // Event listener untuk tombol detail
        document.querySelectorAll('.btn-detail').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const id = parseInt(this.dataset.id);
                const pegawai = pegawaiList.find(p => p.id === id);
                if (pegawai) {
                    // Animasi klik tombol
                    this.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                    showDetail(pegawai);
                }
            });
        });

        // Event listener untuk klik nama (dengan animasi)
        document.querySelectorAll('.nama-pegawai').forEach(el => {
            el.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                const pegawai = pegawaiList.find(p => p.id === id);
                if (pegawai) {
                    // Animasi klik nama
                    this.style.transform = 'scale(0.95)';
                    this.style.color = '#f7c948';
                    setTimeout(() => {
                        this.style.transform = '';
                        this.style.color = '';
                    }, 300);
                    showDetail(pegawai);
                }
            });
        });

        // Event listener untuk tombol hapus
        document.querySelectorAll('.btn-hapus').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const id = parseInt(this.dataset.id);
                if (confirm('Yakin ingin menghapus data pegawai ini?')) {
                    // Animasi hapus
                    const row = this.closest('tr');
                    row.style.transform = 'scale(0.9)';
                    row.style.opacity = '0';
                    setTimeout(() => {
                        hapusPegawai(id);
                        const keyword = searchInput.value;
                        const filtered = cariPegawai(keyword);
                        renderTable(filtered);
                    }, 300);
                }
            });
        });
    }

    // ========== TAMPILKAN DETAIL ==========
    function showDetail(pegawai) {
        detailInfo.innerHTML = `
            <div class="detail-item" data-aos="fade-right" data-aos-delay="100">
                <span class="detail-label">Nama</span>
                <span class="detail-value">${pegawai.nama}</span>
            </div>
            <div class="detail-item" data-aos="fade-right" data-aos-delay="150">
                <span class="detail-label">NIP</span>
                <span class="detail-value">${pegawai.nip || '-'}</span>
            </div>
            <div class="detail-item" data-aos="fade-right" data-aos-delay="200">
                <span class="detail-label">Jabatan</span>
                <span class="detail-value">${pegawai.jabatan}</span>
            </div>
            <div class="detail-item" data-aos="fade-right" data-aos-delay="250">
                <span class="detail-label">Pendidikan</span>
                <span class="detail-value">${pegawai.pendidikan || '-'}</span>
            </div>
            <div class="detail-item" data-aos="fade-right" data-aos-delay="300">
                <span class="detail-label">Wilayah</span>
                <span class="detail-value">${pegawai.wilayah || 'Kota Pariaman'}</span>
            </div>
            <div class="detail-item" data-aos="fade-right" data-aos-delay="350">
                <span class="detail-label">TMT Jabatan</span>
                <span class="detail-value">${pegawai.tmtJabatan || '-'}</span>
            </div>
            <div class="detail-item" data-aos="fade-right" data-aos-delay="400">
                <span class="detail-label">Golongan</span>
                <span class="detail-value">${pegawai.golongan || '-'}</span>
            </div>
            <div class="detail-item" data-aos="fade-right" data-aos-delay="450">
                <span class="detail-label">TMT Golongan</span>
                <span class="detail-value">${pegawai.tmtGolongan || '-'}</span>
            </div>
            <div class="detail-item" data-aos="fade-right" data-aos-delay="500">
                <span class="detail-label">Status</span>
                <span class="detail-value">${pegawai.status || 'PNS'}</span>
            </div>
            <div class="detail-item" data-aos="fade-right" data-aos-delay="550">
                <span class="detail-label">TMT CPNS</span>
                <span class="detail-value">${pegawai.tmtCpns || '-'}</span>
            </div>
            <div class="detail-item" data-aos="fade-right" data-aos-delay="600">
                <span class="detail-label">Masa Kerja</span>
                <span class="detail-value">${pegawai.masaKerja ? pegawai.masaKerja + ' tahun' : '-'}</span>
            </div>
        `;

        detailPanel.classList.remove('hidden');
        document.body.style.overflow = 'hidden';

        // Refresh AOS untuk detail
        if (typeof AOS !== 'undefined') {
            setTimeout(() => AOS.refresh(), 100);
        }
    }

    // ========== TUTUP DETAIL ==========
    function closeDetailPanel() {
        detailPanel.classList.add('hidden');
        document.body.style.overflow = '';
    }

    closeDetail.addEventListener('click', closeDetailPanel);
    detailPanel.addEventListener('click', function(e) {
        if (e.target === this) closeDetailPanel();
    });

    // ========== EVENT SEARCH ==========
    searchInput.addEventListener('input', function() {
        const keyword = this.value;
        const hasil = cariPegawai(keyword);
        renderTable(hasil);
    });

    // ========== EVENT TAMBAH DATA ==========
    formPegawai.addEventListener('submit', function(e) {
        e.preventDefault();
        const namaInput = document.getElementById('nama');
        const jabatanInput = document.getElementById('jabatan');
        const nipInput = document.getElementById('nip');
        const pendidikanInput = document.getElementById('pendidikan');

        const nama = namaInput.value.trim();
        const jabatan = jabatanInput.value.trim();

        if (!nama || !jabatan) {
            alert('Nama dan Jabatan wajib diisi!');
            // Animasi error pada input
            namaInput.style.borderColor = '#dc2626';
            jabatanInput.style.borderColor = '#dc2626';
            setTimeout(() => {
                namaInput.style.borderColor = '';
                jabatanInput.style.borderColor = '';
            }, 2000);
            return;
        }

        // Tambah pegawai
        const pegawaiBaru = tambahPegawai(nama, jabatan, nipInput.value.trim(), pendidikanInput.value.trim());

        // Reset form
        formPegawai.reset();

        // Refresh tampilan
        const keyword = searchInput.value;
        const filtered = cariPegawai(keyword);
        renderTable(filtered);

        // Notifikasi dengan animasi
        const btn = formPegawai.querySelector('.btn-primary');
        btn.innerHTML = '✅ Berhasil!';
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.innerHTML = '<span>+</span> Tambah Pegawai';
            btn.style.transform = '';
        }, 1500);

        // Scroll ke tabel
        document.querySelector('.list-section').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });

    // ========== INISIALISASI ==========
    renderTable(pegawaiList);
    console.log(`✅ BPS Kota Pariaman · ${pegawaiList.length} pegawai loaded.`);

    // ========== SCROLL ANIMATION EXTRA ==========
    // Animasi saat scroll (selain AOS)
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0.8';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // Setelah 100ms, semua card akan terlihat
    setTimeout(() => {
        cards.forEach(card => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        });
    }, 200);
});