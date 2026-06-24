var nim = "051075227";
function nomor1() {
    nim = "20020";
    var tinggi = parseInt(nim[nim.length - 1]);
    // Cetak pola segitiga
    for (var i = 1; i <= tinggi; i++) {
        var baris = "";
        for (var j = 1; j <= i; j++) {
            baris += j + " ";
        }
        console.log(baris.trim());
    }
}
function nomor2() {
    // Ambil 2 digit terakhir (angka awal)
    var start = parseInt(nim.slice(-2));
    // Ambil digit ke-3 dari belakang (beda + 1)
    var beda = parseInt(nim.charAt(nim.length - 3)) + 1;
    // Cetak 10 angka pertama
    var hasil = [];
    for (var i = 0; i < 10; i++) {
        hasil.push(start + i * beda);
    }
    console.log("NIM:", nim);
    console.log("Angka awal:", start);
    console.log("Beda:", beda);
    console.log("Deret aritmatika:", hasil.join(", "));
}
function nomor3() {
    // Ambil 2 digit terakhir dan tambahkan 10
    var duaDigitTerakhir = parseInt(nim.slice(-2));
    var batas = duaDigitTerakhir + 10;
    console.log("NIM:", nim);
    console.log("Batas akhir:", batas);
    // Fungsi untuk cek bilangan prima
    function isPrima(angka) {
        if (angka < 2)
            return false;
        for (var i = 2; i <= Math.sqrt(angka); i++) {
            if (angka % i === 0)
                return false;
        }
        return true;
    }
    // Cetak semua bilangan prima
    var hasil = [];
    for (var i = 1; i <= batas; i++) {
        if (isPrima(i))
            hasil.push(i);
    }
    console.log("Bilangan prima dari 1 sampai", batas, "adalah:");
    console.log(hasil.join(", "));
}
nomor1();
nomor2();
nomor3();
