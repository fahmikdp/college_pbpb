const nim: string = "051075227";


function nomor1(): void {
    
    let tinggi: number = parseInt(nim[nim.length - 1]);

    // Cetak pola segitiga
    for (let i = 1; i <= tinggi; i++) {
    let baris: string = "";
    for (let j = 1; j <= i; j++) {
        baris += j + " ";
    }
    console.log(baris.trim());
    }
    
}

function nomor2(): void {

    // Ambil 2 digit terakhir (angka awal)
    let start: number = parseInt(nim.slice(-2));

    // Ambil digit ke-3 dari belakang (beda + 1)
    let beda: number = parseInt(nim.charAt(nim.length - 3)) + 1;

    // Cetak 10 angka pertama
    let hasil: number[] = [];
    for (let i = 0; i < 10; i++) {
    hasil.push(start + i * beda);
    }

    console.log("NIM:", nim);
    console.log("Angka awal:", start);
    console.log("Beda:", beda);
    console.log("Deret aritmatika:", hasil.join(", "));

}

function nomor3(): void {

    // Ambil 2 digit terakhir dan tambahkan 10
    let duaDigitTerakhir: number = parseInt(nim.slice(-2));
    let batas: number = duaDigitTerakhir + 10;

    console.log("NIM:", nim);
    console.log("Batas akhir:", batas);

    // Fungsi untuk cek bilangan prima
    function isPrima(angka: number): boolean {
    if (angka < 2) return false;
    for (let i = 2; i <= Math.sqrt(angka); i++) {
        if (angka % i === 0) return false;
    }
    return true;
    }

    // Cetak semua bilangan prima
    let hasil: number[] = [];
    for (let i = 1; i <= batas; i++) {
    if (isPrima(i)) hasil.push(i);
    }

    console.log("Bilangan prima dari 1 sampai", batas, "adalah:");
    console.log(hasil.join(", "));

}

nomor1()
nomor2()
nomor3()