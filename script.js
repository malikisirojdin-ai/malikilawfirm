window.onload = function() {
    muatDataDariMemori();
};

function simpanPerkara() {
    const nama = document.getElementById('namaKlien').value;
    const nomor = document.getElementById('noPerkara').value;

    if (nama === "" || nomor === "") {
        return alert("Mohon lengkapi Nama Klien dan Nomor Perkara!");
    }

    const perkaraBaru = {
        klien: nama,
        no_perkara: nomor
    };

    simpanKeMemori(perkaraBaru);
    tampilkanKeLayar(perkaraBaru);

    document.getElementById('namaKlien').value = "";
    document.getElementById('noPerkara').value = "";
}

function tampilkanKeLayar(perkara) {
    const tbody = document.getElementById('isiTabel');
    const tr = document.createElement('tr');

    tr.innerHTML = `
        <td>${perkara.no_perkara}</td>
        <td>${perkara.klien}</td>
    `;

    const tdAksi = document.createElement('td');
    const btnSelesai = document.createElement('button');
    btnSelesai.textContent = "Selesai";
    btnSelesai.style.padding = "5px 10px";
    btnSelesai.style.marginTop = "0"; // Memperbaiki posisi tombol di tabel
    
    btnSelesai.onclick = function() {
        tr.remove();
        hapusDariMemori(perkara.no_perkara);
    };

    tdAksi.appendChild(btnSelesai);
    tr.appendChild(tdAksi);
    tbody.appendChild(tr);
}

// Menggunakan nama memori baru agar datanya bersih
function simpanKeMemori(perkaraBaru) {
    let listPerkara = JSON.parse(localStorage.getItem('dataHukumFinal')) || [];
    listPerkara.push(perkaraBaru);
    localStorage.setItem('dataHukumFinal', JSON.stringify(listPerkara));
}

function muatDataDariMemori() {
    let listPerkara = JSON.parse(localStorage.getItem('dataHukumFinal')) || [];
    listPerkara.forEach(p => tampilkanKeLayar(p));
}

function hapusDariMemori(nomorDihapus) {
    let listPerkara = JSON.parse(localStorage.getItem('dataHukumFinal')) || [];
    let listBaru = listPerkara.filter(p => p.no_perkara !== nomorDihapus);
    localStorage.setItem('dataHukumFinal', JSON.stringify(listBaru));
}