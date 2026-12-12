
// Hayvan bilgileri
const hayvanlar = [
    {
        id: 1,
        ad: "Mimoza",
        tur: "Kedi",
        yas: "5 aylık",
        cinsiyet: "Dişi",
        resim: "images/mimoza.jpg",
        aciklama: "Oyuncu, meraklı ve insanlara kolay alışan bir yavru."
    },
    {
        id: 2,
        ad: "Pamuk",
        tur: "Köpek",
        yas: "2 yaşında",
        cinsiyet: "Erkek",
        resim: "images/pamuk.jpg",
        aciklama: "Enerjik ve açık havada vakit geçirmeyi seviyor."
    },
    {
        id: 3,
        ad: "Boncuk",
        tur: "Kedi",
        yas: "4 yaşında",
        cinsiyet: "Dişi",
        resim: "images/boncuk.jpg",
        aciklama: "Sakin, uyumlu ve güneşte uyumaktan hoşlanıyor."
    },
    {
        id: 4,
        ad: "Benekli",
        tur: "Köpek",
        yas: "6 yaşında",
        cinsiyet: "Erkek",
        resim: "images/benekli.jpg",
        aciklama: "İnsanlarla iyi anlaşan, yürüyüş yapmayı seven bir dost."
    },
    {
        id: 5,
        ad: "Duman",
        tur: "Kedi",
        yas: "2 yaşında",
        cinsiyet: "Erkek",
        resim: "images/duman.jpg",
        aciklama: "Biraz çekingen ancak alıştığında oldukça sevecen."
    },
    {
        id: 6,
        ad: "Tarçın",
        tur: "Köpek",
        yas: "7 yaşında",
        cinsiyet: "Dişi",
        resim: "images/tarcin.jpg",
        aciklama: "Sakin, uysal ve huzurlu bir ev ortamı arıyor."
    },
    {
        id: 7,
        ad: "Çilek",
        tur: "Kedi",
        yas: "3 yaşında",
        cinsiyet: "Dişi",
        resim: "images/cilek.jpg",
        aciklama: "İnsanlarla vakit geçirmeyi ve ilgi görmeyi seviyor."
    },
    {
        id: 8,
        ad: "Zeytin",
        tur: "Köpek",
        yas: "4 yaşında",
        cinsiyet: "Erkek",
        resim: "images/zeytin.jpg",
        aciklama: "Sadık, oyuncu ve uzun yürüyüşlerden hoşlanan bir dost."
    },
    {
        id: 9,
        ad: "Maviş",
        tur: "Kuş",
        yas: "1 yaşında",
        cinsiyet: "Erkek",
        resim: "images/mavis.jpg",
        aciklama: "Hareketli, meraklı ve ötüşleriyle neşe katan bir muhabbet kuşu."
    },
    {
        id: 10,
        ad: "Limon",
        tur: "Kuş",
        yas: "2 yaşında",
        cinsiyet: "Dişi",
        resim: "images/limon.jpg",
        aciklama: "İnsanlara alışkın, sakin ve sosyal bir sultan papağanı."
    },
    {
        id: 11,
        ad: "Fındık",
        tur: "Tavşan",
        yas: "8 aylık",
        cinsiyet: "Dişi",
        resim: "images/findik.jpg",
        aciklama: "Meraklı, uysal ve özgürce hareket edebileceği bir yuva arıyor."
    },
    {
        id: 12,
        ad: "Bisküvi",
        tur: "Hamster",
        yas: "6 aylık",
        cinsiyet: "Erkek",
        resim: "images/biskuvi.jpg",
        aciklama: "Keşfetmeyi, tünellerde gezinmeyi ve oyun oynamayı seviyor."
    }

];

// Kaydedilmiş favorileri getir
let favoriler = [];

try {
    const kayit = JSON.parse(
        localStorage.getItem("patiYuvaFavoriler")
    );

    if (Array.isArray(kayit)) {
        favoriler = kayit;
    }
} catch (hata) {
    favoriler = [];
}

// Hayvan kartlarını listeleme
function hayvanlariListele(liste) {

    const alan = document.getElementById("hayvanListesi");
    const sonuc = document.getElementById("sonucSayisi");

    if (!alan) return;

    alan.innerHTML = "";

    if (sonuc) {
        sonuc.textContent = liste.length + " hayvan listeleniyor.";
    }

    if (liste.length === 0) {
        alan.innerHTML = "<p>Aramanıza uygun hayvan bulunamadı.</p>";
        return;
    }

    liste.forEach(function(hayvan) {

        const favoriMi = favoriler.includes(hayvan.id);

        alan.innerHTML += `
            <article class="hayvan-kart">

                <div class="kart-fotograf">
                     <img src="${hayvan.resim}" alt="${hayvan.ad}">
                </div>

                <div class="kart-icerik">

                    <div class="kart-baslik">

                        <h3>${hayvan.ad}</h3>

                        <button type="button"
                                class="favori-buton ${favoriMi ? 'secili' : ''}"
                                onclick="favoriDegistir(${hayvan.id})"
                                aria-label="${hayvan.ad} favori durumunu değiştir"
                                aria-pressed="${favoriMi}">
                            ${favoriMi ? '♥' : '♡'}
                        </button>

                    </div>

                    <span class="tur-etiket">
                        ${hayvan.tur}
                    </span>

                    <p class="hayvan-bilgi">
                        ${hayvan.yas} · ${hayvan.cinsiyet}
                    </p>

                    <p class="hayvan-aciklama">
                        ${hayvan.aciklama}
                    </p>

                    <a class="sahiplen-buton"
                       href="basvuru.html?hayvan=${hayvan.id}">
                        Sahiplen
                    </a>

                </div>

            </article>
        `;
    });
}

// Sayfalama ayarları
let aktifSayfa = 1;
const sayfaBasinaHayvan = 6;


function filtrele(event) {

    if (event) {
        aktifSayfa = 1;
    }

    const arama = document.getElementById("arama")
        .value.toLocaleLowerCase("tr-TR").trim();

    const tur = document.getElementById("turFiltre").value;

    const cinsiyet = document.getElementById("cinsiyetFiltre").value;

    const yas = document.getElementById("yasFiltre").value;

    const filtrelenen = hayvanlar.filter(function(hayvan) {

        const isimUygun = hayvan.ad
            .toLocaleLowerCase("tr-TR").includes(arama);

        const turUygun =
            tur === "hepsi" || hayvan.tur === tur;

        const cinsiyetUygun =
            cinsiyet === "hepsi" || hayvan.cinsiyet === cinsiyet;

        let yasAy = parseInt(hayvan.yas);

        if (hayvan.yas.includes("yaşında")) {
            yasAy = yasAy * 12;
        }

        const yasUygun =
            yas === "hepsi" ||
            (yas === "yavru" && yasAy < 12) ||
            (yas === "genc" && yasAy >= 12 && yasAy < 48) ||
            (yas === "yetiskin" && yasAy >= 48);

        return isimUygun && turUygun &&
               cinsiyetUygun && yasUygun;
    });

    const toplamSayfa = Math.ceil(
        filtrelenen.length / sayfaBasinaHayvan
    );

    if (aktifSayfa > toplamSayfa) {
        aktifSayfa = Math.max(1, toplamSayfa);
    }

    const baslangic = (aktifSayfa - 1) * sayfaBasinaHayvan;
    const bitis = baslangic + sayfaBasinaHayvan;

    const gosterilecek = filtrelenen.slice(baslangic, bitis);

    hayvanlariListele(gosterilecek);

    document.getElementById("sonucSayisi").textContent =
        filtrelenen.length + " hayvan bulundu.";

    sayfalamaOlustur(toplamSayfa);
}


// Sayfa butonlarını oluşturma
function sayfalamaOlustur(toplamSayfa) {

    const alan = document.getElementById("sayfalama");

    alan.innerHTML = "";

    if (toplamSayfa <= 1) return;

    alan.innerHTML += `
        <button onclick="sayfaDegistir(${aktifSayfa - 1})"
            ${aktifSayfa === 1 ? "disabled" : ""}>
            Önceki
        </button>
    `;

    for (let i = 1; i <= toplamSayfa; i++) {

        alan.innerHTML += `
            <button onclick="sayfaDegistir(${i})"
                class="${aktifSayfa === i ? 'secili-sayfa' : ''}">
                ${i}
            </button>
        `;
    }

    alan.innerHTML += `
        <button onclick="sayfaDegistir(${aktifSayfa + 1})"
            ${aktifSayfa === toplamSayfa ? "disabled" : ""}>
            Sonraki
        </button>
    `;
}

// Sayfa değiştirme
function sayfaDegistir(sayfa) {

    aktifSayfa = sayfa;

    filtrele();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}



// Favorilere ekleme ve çıkarma
function favoriDegistir(id) {

    if (favoriler.includes(id)) {

        favoriler = favoriler.filter(function(favoriId) {
            return favoriId !== id;
        });

    } else {

        favoriler.push(id);

    }

    localStorage.setItem(
        "patiYuvaFavoriler",
        JSON.stringify(favoriler)
    );

    if (document.getElementById("favoriSayfasi")) {
        favorileriListele();
    } else if (document.getElementById("arama")) {
        filtrele();
    }
}

// Favori hayvanları listeleme
function favorileriListele() {

    const liste = hayvanlar.filter(function(hayvan) {
        return favoriler.includes(hayvan.id);
    });

    hayvanlariListele(liste);

    document.getElementById("sonucSayisi").textContent =
        liste.length + " hayvan favorilerinizde.";

    if (liste.length === 0) {

        document.getElementById("hayvanListesi").innerHTML = `
            <div class="favori-bos">

                <span class="bos-kalp">♡</span>

                <h3>Henüz favoriniz yok.</h3>

                <p>Beğendiğiniz hayvanları kalp butonuna
                basarak favorilerinize ekleyebilirsiniz.</p>

                <a href="hayvanlar.html">
                    Hayvanları Keşfet
                </a>

            </div>
        `;
    }
}

// HTML sayfası yüklendiğinde çalıştır
document.addEventListener("DOMContentLoaded", function() {

    const arama = document.getElementById("arama");
    const turFiltre = document.getElementById("turFiltre");

    if (document.getElementById("favoriSayfasi")) {

        favorileriListele();

    } else if (document.getElementById("hayvanListesi")) {

        filtrele();

        if (arama) {
            arama.addEventListener("input", filtrele);
        }

        if (turFiltre) {
            turFiltre.addEventListener("change", filtrele);
        }

        document.getElementById("cinsiyetFiltre")
    .addEventListener("change", filtrele);

        document.getElementById("yasFiltre")
    .addEventListener("change", filtrele);
    }
});


// Başvuru sayfası işlemleri
document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("basvuruFormu");

    if (!form) return;

    const hayvanSecim = document.getElementById("hayvanSecim");

    // Hayvanları seçim kutusuna ekle
    hayvanlar.forEach(function(hayvan) {

        const secenek = document.createElement("option");

        secenek.value = hayvan.id;
        secenek.textContent = hayvan.ad + " - " + hayvan.tur;

        hayvanSecim.appendChild(secenek);
    });

    // Sahiplen butonundan gelen hayvanı seç
    const parametreler = new URLSearchParams(window.location.search);

    const secilenHayvan = parametreler.get("hayvan");

    if (secilenHayvan) {
        hayvanSecim.value = secilenHayvan;
    }

    // Form doğrulama
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const adSoyad = document.getElementById("adSoyad");
        const email = document.getElementById("email");
        const yasamAlani = document.getElementById("yasamAlani");
        const neden = document.getElementById("neden");
        const onay = document.getElementById("onay");

        const deneyim = document.querySelector(
            'input[name="deneyim"]:checked'
        );

        const mesaj = document.getElementById("formMesaj");

        mesaj.className = "hata";

        if (adSoyad.value.trim().length < 3) {

            mesaj.textContent = "Lütfen geçerli bir ad soyad giriniz.";
            adSoyad.focus();

        } else if (email.value.trim() === "" || !email.validity.valid) {

            mesaj.textContent = "Lütfen geçerli bir e-posta adresi giriniz.";
            email.focus();

        } else if (hayvanSecim.value === "") {

            mesaj.textContent = "Lütfen sahiplenmek istediğiniz hayvanı seçiniz.";
            hayvanSecim.focus();

        } else if (yasamAlani.value === "") {

            mesaj.textContent = "Lütfen yaşam alanınızı seçiniz.";
            yasamAlani.focus();

        } else if (!deneyim) {

            mesaj.textContent = "Lütfen evcil hayvan deneyiminizi belirtiniz.";

        } else if (neden.value.trim().length < 10) {

            mesaj.textContent = "Sahiplenme nedeninizi en az 10 karakterle açıklayınız.";
            neden.focus();

        } else if (!onay.checked) {

            mesaj.textContent = "Lütfen bakım sorumluluklarını kabul ediniz.";
            onay.focus();

        } else {

            mesaj.className = "basarili";

            mesaj.textContent =
                "Form başarıyla doğrulandı. Bilgileriniz gönderilmedi.";
            

            form.reset();
        }
    });
});
