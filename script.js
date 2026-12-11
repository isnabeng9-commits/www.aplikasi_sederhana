let users = JSON.parse(localStorage.getItem("users")) || [];
let jadwal = JSON.parse(localStorage.getItem("jadwal")) || [];
let user = "";

function daftar() {
    let email = $("email").value;
    let pass = $("pass").value;
    users.push({email, pass});
    localStorage.setItem("users", JSON.stringify(users));
    alert("Berhasil daftar!");
}

function masuk() {
    let email = $("email").value;
    let pass = $("pass").value;
    let akun = users.find(x => x.email == email && x.pass == pass);

    if (!akun) return alert("Login gagal!");

    user = email;
    $("login").classList.add("hidden");
    $("home").classList.remove("hidden");
    tampil();
}

$("form").onsubmit = function(e) {
    e.preventDefault();

    jadwal.push({
        matkul: $("matkul").value,
        dosen: $("dosen").value,
        hari: $("hari").value,
        jam: $("jam").value
    });

    localStorage.setItem("jadwal", JSON.stringify(jadwal));
    this.reset();
    tampil();
};

function tampil() {
    $("hasil").innerHTML = "";
    jadwal.forEach((x, i) => {
        $("hasil").innerHTML += `
        <div class="card">
        ${x.matkul}<br>${x.dosen}<br>
        ${x.hari} - ${x.jam}
        <button onclick="edit(${i})">Edit</button>
        <button onclick="hapus(${i})">Hapus</button>
        </div>`;
    });
}

function edit(i) {
    let x = jadwal[i];
    $("matkul").value = x.matkul;
    $("dosen").value = x.dosen;
    $("hari").value = x.hari;
    $("jam").value = x.jam;
    jadwal.splice(i, 1);
    simpan();
    tampil();
}

function hapus(i) {
    jadwal.splice(i, 1);
    simpan();
    tampil();
}

function simpan() {
    localStorage.setItem("jadwal", JSON.stringify(jadwal));
}

function keluar() {
    location.reload();
}

function $(id) {
    return document.getElementById(id);
}
