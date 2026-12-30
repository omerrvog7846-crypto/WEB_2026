const urunler = document.querySelectorAll(".urun");
const fisListesi = document.getElementById("fisListesi");
const toplamYazisi = document.getElementById("toplam");
const temizle = document.getElementById("temizle");

let toplam = 0;

urunler.forEach(function (buton) {
    buton.addEventListener("click", function () {
        const ad = buton.firstChild.textContent;
        const fiyat = parseInt(buton.querySelector("b").textContent);

        const satir = document.createElement("li");
        satir.textContent = ad + " - " + fiyat + " TL";
        fisListesi.appendChild(satir);

        toplam += fiyat;
        toplamYazisi.textContent = "Toplam: " + toplam + " TL";
    });
});

temizle.addEventListener("click", function () {
    fisListesi.innerHTML = "";
    toplam = 0;
    toplamYazisi.textContent = "Toplam: 0 TL";
});
