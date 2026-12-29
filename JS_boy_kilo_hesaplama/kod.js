let boy = 0;
let kilo = 0;
let sonuc = "";

function hesapla() {
    boy = Number(document.getElementById("boy").value);
    kilo = Number(document.getElementById("kilo").value);

    const sonucAlani = document.getElementById("sonuc");
    sonucAlani.className = "";

    if (boy <= 0 || kilo <= 0 || !Number.isFinite(boy) || !Number.isFinite(kilo)) {
        sonucAlani.innerText = "Lütfen boy ve kilo alanlarına geçerli değerler girin.";
        sonucAlani.className = "uyari";
        return;
    }

    const boyMetre = boy / 100;
    const vki = kilo / (boyMetre * boyMetre);
    sonuc = "Vücut kitle indeksi: " + vki.toFixed(2);

    sonucAlani.innerText = sonuc;
    sonucAlani.className = "sonuc";
}