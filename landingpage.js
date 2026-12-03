// toggle
const navbarNav = document.querySelector(".navbar-nav");
//ketika menu di klik
document.querySelector("#hamburgermenu").onclick = () => {
  navbarNav.classList.toggle("active");
};

/*outlet*/
function pilihOutlet(kota) {
  alert("Kamu memilih outlet " + kota);
}

/*menu*/
let gambar = [
  "Plus - Gajahmada Menu - Anak Panah Kopi_files/6D4V7pk0rA.webp",
  "fotoslide2.jpg",
];
let judul = ["MENU PALING APPROVED!", "LITEBITES"];
let deskripsi = [
  "Bukan rahasia lagi kalau menu ini yang paling dicari. Kombinasi rasa yang proper buat melengkapi hari-hari kamu.",
  "Buat nemenin momen deep talk atau sekadr bonding tipis-tipis",
];
let nomor = 0;
function gantiSlide() {
  nomor = nomor + 1;
  if (nomor > 1) {
    nomor = 0;
  }
  document.getElementById("foto").src = gambar[nomor];
  document.getElementById("judul").innerHTML = judul[nomor];
  document.getElementById("deskripsi").innerHTML = deskripsi[nomor];
}
setInterval(gantiSlide, 5000);

function bukaDetail(produk) {
  let nama = "";
  let harga = "";
  let deskripsi = "";
  let gambar = "";

  if (produk === "avocado") {
    nama = "AVOCADO COFFE";
    harga = "Rp.45.000";
    deskripsi =
      "Paduan creamy alpukat dan espresso dengan toping ice cream vanilla.";
    gambar = "apk signature.jpg.jpeg";
  } else if (produk === "hansel") {
    nama = "HANSEL & GRETEL";
    harga = "Rp.43.000";
    deskripsi =
      "Creamy taro cookies dan ice cream vanilla, marshmallow dan stik biscuit.";
    gambar = "apk signature2.jpg.jpeg";
  } else if (produk === "chocop") {
    nama = "CHOCO PRESSO";
    harga = "Rp.43.000";
    deskripsi = "Kombinasi cokelat dan espresso.";
    gambar = "apk signature3.jpg.jpeg";
  } else if (produk === "saltedCaramel") {
    nama = "SALTED CARAMEL AFFOGATO";
    harga = "Rp.40.000";
    deskripsi =
      "Perpaduan ice cream vanilla dan espresso dengan sauce salted caramel.";
    gambar = "apk signature4.jpg";
  } else if (produk === "chocoor") {
    nama = "CHOCO ORANGE";
    harga = "Rp.43.000";
    deskripsi = "Kombinasi cokelat dan rasa jeruk.";
    gambar = "apk signature5.jpg";
  } else if (produk === "americano") {
    nama = "AMERICANO";
    harga = "Rp.25.000";
    deskripsi =
      "Espresso yang disajikan dengan air panas, atau dengan air dingin dan es batu";
    gambar = "classic coffe.jpg";
  } else if (produk === "magic") {
    nama = "MAGIC";
    harga = "Rp.28.000";
    deskripsi =
      "Minuman Kopi Susu dengan rasio khusus, menghasilkan rasa kopi yang lebih kuat namun tetap lembut.";
    gambar = "classic coffe2.jpg";
  } else if (produk === "moochacino") {
    nama = "MOOCHACINO";
    harga = "Rp.30.000";
    deskripsi =
      "Perpaduan espressodan cokelat menghasilkan rasa manis dan kaya.";
    gambar = "classic coffe3.jpg";
  } else if (produk === "irishl") {
    nama = "IRISH LATTE";
    harga = "Rp.35.000";
    deskripsi =
      "Latte dengan aroma dan rasa khas yang berbeda dari varian lainnya";
    gambar = "classic coffe4.jpg";
  } else if (produk === "komalsu") {
    nama = "KOMALSU";
    harga = "Rp.25.000";
    deskripsi = "Basic Kopi susu dengan rasa manis dan balance.";
    gambar = "kopi susu.jpg";
  } else if (produk === "komalsubgt") {
    nama = "KOMALSU BANGET";
    harga = "Rp.30.000";
    deskripsi = "Kopi susu bold dengan rasa lebih tebal, creamy, dan intens.";
    gambar = "kopi susu2.jpg";
  } else if (produk === "kpsusupandan") {
    nama = "ES KOPI SUSU PANDAN";
    harga = "Rp.30.000";
    deskripsi = "Kopi susu dengan sentuhan rasa pandan yang khas dan seimbang.";
    gambar = "kopi susu3.jpg";
  } else if (produk === "rum") {
    nama = "CHOCO RUM";
    harga = "Rp.38.000";
    deskripsi = "Minuman coklat yang dipadukan dengan susu dan perisa rum";
    gambar = "cream n sweet.jpg";
  } else if (produk === "redvel") {
    nama = "RED VELVET";
    harga = "Rp.35.000";
    deskripsi = "Perpaduan rasa red velvet dengan susu yang creamy.";
    gambar = "cream n sweet2.jpg";
  } else if (produk === "matcha") {
    nama = "MATCHA LATTE";
    harga = "Rp.35.000";
    deskripsi = "Minuman matcha dengan susu yang creamy.";
    gambar = "cream n sweet3.jpg";
  } else if (produk === "choocolatte") {
    nama = "CHOCOLATTE";
    harga = "Rp.35.000";
    deskripsi = "Minuman coklat dengan susu yang creamy.";
    gambar = "cream n sweet4.jpg";
  } else if (produk === "amarena") {
    nama = "AMARENA CHOIR";
    harga = "Rp.30.000";
    deskripsi = "Minuman segar dengan paduan amarena, apel, dan butterfly pea.";
    gambar =
      "Plus - Gajahmada Menu - Anak Panah Kopi_files/01KQCDTVWW42Q80FTZKSYS0YZV.webp";
  } else if (produk === "marigold") {
    nama = "MARIGOLD";
    harga = "Rp.30.000";
    deskripsi = "Chamommile tea dengan rasa mangga dan peach.";
    gambar =
      "Plus - Gajahmada Menu - Anak Panah Kopi_files/01KQCDVM3GVKWJ2PRHFH121CXA.webp";
  } else if (produk === "scarlet") {
    nama = "SCARLET";
    harga = "Rp.30.000";
    deskripsi = "Hibiscus tea dengan rasa stoberi";
    gambar =
      "Plus - Gajahmada Menu - Anak Panah Kopi_files/01KQCDWART8NCEKD1W1BYEMKZD.webp";
  } else if (produk === "lychee") {
    nama = "LYCHEE TEA";
    harga = "Rp.30.000";
    deskripsi = "Earl grey tea dengan rasa lychee dan buah lychee";
    gambar =
      "Plus - Gajahmada Menu - Anak Panah Kopi_files/01KQCDWY2MKRWTJ5ES64E4BXHR.webp";
  } else if (produk === "matchaberry") {
    nama = "MATCHA BERRY CREAM";
    harga = "Rp.45.000";
    deskripsi =
      "Matcha dan krim stroberi, disajikan dengan topping marshmallow.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/FLUFFY.webp";
  } else if (produk === "buttercloud") {
    nama = "BUTTER CLOUD LATTE";
    harga = "Rp.45.000";
    deskripsi =
      "Latte creamy butterscotch dan salty cream, disajikan dengan topping marshmallow.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/FLUFFY2.webp";
  } else if (produk === "rv") {
    nama = "RV CHEWY";
    harga = "Rp.45.000";
    deskripsi =
      "Red Velvet dengan salty cream, disajikan dengan topping marshmallow.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/FLUFFY3.webp";
  } else if (produk === "chicken") {
    nama = "CHICKEN DRUMSTICK";
    harga = "Rp.45.000";
    deskripsi =
      "Paha ayam goreng renyah disajikan dengan saus Bangkok manis pedas.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/LITE.webp";
  } else if (produk === "nachos") {
    nama = "NOACHOS CHEESE";
    harga = "Rp.35.000";
    deskripsi =
      "Tortilla chips renyah dengan lelehan keju mozzarella, saus bechamel, tomato salsa, dan taburan bubuk.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/LITE2.webp";
  } else if (produk === "cassava") {
    nama = "CASSAVA FRIES";
    harga = "Rp.28.000";
    deskripsi =
      "Singkong goreng renyah disajikan dengan saus lemon herb mayo dan cheese sauce yang creamy.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/LITE3.webp";
  } else if (produk === "friench") {
    nama = "FRIENCH FRIES";
    harga = "Rp.25.000";
    deskripsi =
      "Kentang goreng crispy dengan bubuk khas, disajikan dengan saus tartar";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/LITE5.webp";
  } else if (produk === "corn") {
    nama = "BBQ CORN RIBS";
    harga = "Rp.23.000";
    deskripsi = "Potongan jagung panggang dengan balutan saus BBQ manis gurih.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/LITE6.webp";
  } else if (produk === "hamburg") {
    nama = "APK HAMBURG OMURICE";
    harga = "Rp.55.000";
    deskripsi =
      "Paket sarapan lengkap dengan roti panggang, sosis, telur, jamur, kentang goreng, dan sayuran segar.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/BEEF.webp";
  } else if (produk === "kemangi") {
    nama = "BEEF BALADO KEMANGI";
    harga = "Rp.48.000";
    deskripsi =
      "Paket sarapan lengkap dengan roti panggang, sosis, telur, jamur, kentang goreng, dan sayuran segar.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/BEEF2.webp";
  } else if (produk === "loco") {
    nama = "LOCO MOCO";
    harga = "Rp.48.000";
    deskripsi =
      "Paket sarapan lengkap dengan roti panggang, sosis, telur, jamur, kentang goreng, dan sayuran segar.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/BEEF3.webp";
  } else if (produk === "soto") {
    nama = "SOTO BETAWI";
    harga = "Rp.50.000";
    deskripsi =
      "Paket sarapan lengkap dengan roti panggang, sosis, telur, jamur, kentang goreng, dan sayuran segar.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/BEEF4.webp";
  } else if (produk === "daging") {
    nama = "ASEM-ASEM DAGING";
    harga = "Rp.50.000";
    deskripsi =
      "Paket sarapan lengkap dengan roti panggang, sosis, telur, jamur, kentang goreng, dan sayuran segar.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/BEEF5.webp";
  } else if (produk === "nashville") {
    nama = "APK CHICKEN NASHVILLE";
    harga = "Rp.40.000";
    deskripsi =
      "Paket sarapan lengkap dengan roti panggang, sosis, telur, jamur, kentang goreng, dan sayuran segar.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/BURGER.webp";
  } else if (produk === "cheesebg") {
    nama = "APK CHEESE BURGER";
    harga = "Rp.53.000";
    deskripsi =
      "Paket sarapan lengkap dengan roti panggang, sosis, telur, jamur, kentang goreng, dan sayuran segar.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/BURGER2.webp";
  } else if (produk === "aglio") {
    nama = "AGLIO E OLIO";
    harga = "Rp.35.000";
    deskripsi =
      "Paket sarapan lengkap dengan roti panggang, sosis, telur, jamur, kentang goreng, dan sayuran segar.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/PASTA.webp";
  } else if (produk === "pasta") {
    nama = "BAKED PASTA";
    harga = "Rp.38.000";
    deskripsi =
      "Paket sarapan lengkap dengan roti panggang, sosis, telur, jamur, kentang goreng, dan sayuran segar.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/PASTA2.webp";
  } else if (produk === "carbonara") {
    nama = "FETTUCINE CARBONARA";
    harga = "Rp.43.000";
    deskripsi =
      "Paket sarapan lengkap dengan roti panggang, sosis, telur, jamur, kentang goreng, dan sayuran segar.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/PASTA3.webp";
  } else if (produk === "matah") {
    nama = "MEE TELUR GORENG SAMBAL MATAH";
    harga = "Rp.25.000";
    deskripsi = "Mie dengan sambal mata segar, telur, dan sawi hijau.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/MIE.webp";
  } else if (produk === "chilio") {
    nama = "MEE AYAM GORENG CHILI OIL";
    harga = "Rp.28.000";
    deskripsi =
      "Mie goreng dengan ayam merah pedas, kulit pangsit renyah, sayuran, dan bawang goreng.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/MIE2.webp";
  } else if (produk === "keju") {
    nama = "MEE KUAH KEJU";
    harga = "Rp.25.000";
    deskripsi =
      "Mie kuah creamy dengan keju cheddar, smoke beef, dan sawi hijau.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/MIE3.webp";
  } else if (produk === "tomy") {
    nama = "MEE TOM YUM";
    harga = "Rp.28.000";
    deskripsi =
      "Mie kuah tomyam pedas dan asem, bakso ikan, crab stick, dan sayuran segar.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/MIE4.webp";
  } else if (produk === "blackpapper") {
    nama = "BLACKPAPPER PIZZA";
    harga = "Rp.58.000";
    deskripsi =
      "Pizza topping pepperoni, smoked beef sosis sapi, paprika dengan saus blackpepper.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/PIZZA.webp";
  } else if (produk === "margherita") {
    nama = "MARGHERITA";
    harga = "Rp.50.000";
    deskripsi = "Pizza topping mozarella dan cheese sauce.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/PIZZA2.webp";
  } else if (produk === "meat") {
    nama = "MEAT LOVERS";
    harga = "Rp.58.000";
    deskripsi = "Pizza topping pepperoni, smoked beef dengan white sauce.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/PIZZA3.webp";
  } else if (produk === "roasted") {
    nama = "ROASTED CHICKEN ALA AFRICA";
    harga = "Rp.55.000";
    deskripsi =
      "Roasted chicken dengan pisang raja goreng, sambal merah, dan nasi putih.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/POULTRY.webp";
  } else if (produk === "merah") {
    nama = "NASGOR AYAM MERAH";
    harga = "Rp.42.000";
    deskripsi =
      "Nasi goreng dengan ayam merah, sambal Hongkong, tomat, timun, dan selada.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/POULTRY2.webp";
  } else if (produk === "katsudon") {
    nama = "KATSUDON";
    harga = "Rp.40.000";
    deskripsi =
      "Ayam katsu renyah, telur, sayuran segar, disiram saus teriyaki.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/POULTRY3.webp";
  } else if (produk === "terasi") {
    nama = "NASI GORENG AYAM KREMES SAMBEL TERASI";
    harga = "Rp.38.000";
    deskripsi =
      "Ayam kremes renyah dengan sambal terasi, nasi putih, lalapan, dan kremesan.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/POULTRY4.webp";
  } else if (produk === "parmegiana") {
    nama = "CHICKEN PARMEGIANA";
    harga = "Rp.50.000";
    deskripsi =
      "Chicken parmegiana dengan saus tomato concasse, keju mozzarella, kentang goreng, dan salad.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/POULTRY5.webp";
  } else if (produk === "c1") {
    nama = "AYAM SAMBEL MATAH NASI DAUN JERUK";
    harga = "Rp.38.000";
    deskripsi =
      "Nasi daun jeruk dengan ayam crispy sambal matah, telur setengah matang, dan sayuran.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/COMFORT.webp";
  } else if (produk === "c2") {
    nama = "NASHVILLE CHICKEN NASI DAUN JERUK";
    harga = "Rp.38.000";
    deskripsi =
      "Nasi daun jeruk dengan ayam goreng tepung dan saus nashville pedas dilengkapi telur scrambled.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/COMFORT2.webp";
  } else if (produk === "c3") {
    nama = "AYAM LADA HITAM NASI GARLIC BUTTER";
    harga = "Rp.38.000";
    deskripsi =
      "Nasi garlic butter dengan ayam, saus lada hitam pedas, telur setengah matang, dan sayuran.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/COMFORT3.webp";
  } else if (produk === "c4") {
    nama = "BEEF MARANGI NASI DAUN JERUK";
    harga = "Rp.45.000";
    deskripsi =
      "Nasi garlic butter dengan ayam, saus lada hitam pedas, telur setengah matang, dan sayuran.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/COMFORT4.webp";
  } else if (produk === "c5") {
    nama = "AYAM SAUS JAMUR NASI GARLIC BUTTER";
    harga = "Rp.38.000";
    deskripsi =
      "Nasi garlic butter dengan ayam goreng tepung dan saus jamur creamy dilengkapi telur scrambled.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/COMFORT5.webp";
  } else if (produk === "s1") {
    nama = "RANCH SALAD";
    harga = "Rp.30.000";
    deskripsi =
      "Salad segar dengan ayam panggang, timun, jamur, tomat ceri, dan saus ranch, ditaburi keju parmesan.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/SALAD.webp";
  } else if (produk === "s2") {
    nama = "POKE BOWL SALAD";
    harga = "Rp.33.000";
    deskripsi =
      "Salad gaya Hawaii dengan edamame, chuka wakame, jagung manis, ayam panggang, dan saus mentai gurih.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/SALAD2.webp";
  } else if (produk === "s3") {
    nama = "TOKYO BEEF SALAD";
    harga = "Rp.30.000";
    deskripsi =
      "Sayuran segar seperti selada, kol ungu, wortel, tomat cherry, irisan daging sapi panggang, dan saus wijen khas Jepang.";
    gambar = "Plus - Gajahmada Menu - Anak Panah Kopi_files/SALAD3.webp";
  }

  document.getElementById("detailNama").innerText = nama;
  document.getElementById("detailHarga").innerText = harga;
  document.getElementById("detailDeskripsi").innerText = deskripsi;
  document.getElementById("detailGambar").src = gambar;

  document.getElementById("detailPopup").style.display = "flex";
}

function tutupDetail() {
  document.getElementById("detailPopup").style.display = "none";
}

const daftarMenuKopi = [
  {
    nama: "ESPRESSO",
    deskripsi: "Kopi hitam pekat dengan rasa kuat dan intens",
    harga: "Rp 18.000",
    kolom: "kiri",
  },
  {
    nama: "CAPPUCINO",
    deskripsi:
      "Campuran espresso dan susu dengan lapisan foam lembut di atasnya.",
    harga: "Rp 28.000",
    kolom: "kiri",
  },
  {
    nama: "SPANISH LATTE",
    deskripsi: "Espresso dan susu dengan tambahan rasa manis yang khas",
    harga: "Rp 30.000",
    kolom: "kiri",
  },
  {
    nama: "CARAMEL LATTE",
    deskripsi: "Latte dengan tambahan rasa karamel yang lembut.",
    harga: "Rp 35.000",
    kolom: "kiri",
  },
  {
    nama: "MOCHA LATTE",
    deskripsi:
      "Latte dengan tambahan cokelat menyatukan rasa kopi dan cokelat.",
    harga: "Rp 35.000",
    kolom: "kiri",
  },
  {
    nama: "FLAT WHITE",
    deskripsi:
      "Espresso dan susu dengan tekstur halus rasa kopi lebih terasa dibanding latte",
    harga: "Rp 28.000",
    kolom: "kanan",
  },
  {
    nama: "COFFFE LATTE",
    deskripsi:
      "Perpaduan espresso dengan susu hangat, atau dengan susu dingin dan es batu sesuai selera.",
    harga: "Rp 28.000",
    kolom: "kanan",
  },
  {
    nama: "VANILLA LATTE",
    deskripsi: "Latte dengan tambahan rasa vanila yang ringan dan halus.",
    harga: "Rp 35.000",
    kolom: "kanan",
  },
  {
    nama: "HAZELNUT LATTE",
    deskripsi: "Latte dengan sentuhan rasa hazelnut dan ringan.",
    harga: "Rp 35.000",
    kolom: "kanan",
  },
];

const daftarMenu = document.getElementById("daftarMenu");

daftarMenu.innerHTML = `
    <div class="daftar-kolom">
        ${daftarMenuKopi
          .filter((item) => item.kolom === "kiri")
          .map(
            (item) => `
                <div class="menu-item">
                    <div>
                        <h4>${item.nama}</h4>
                        <p>${item.deskripsi}</p>
                    </div>
                    <strong>${item.harga}</strong>
                </div>
            `,
          )
          .join("")}
    </div>

    <div class="daftar-kolom">
        ${daftarMenuKopi
          .filter((item) => item.kolom === "kanan")
          .map(
            (item) => `
                <div class="menu-item">
                    <div>
                        <h4>${item.nama}</h4>
                        <p>${item.deskripsi}</p>
                    </div>
                    <strong>${item.harga}</strong>
                </div>
            `,
          )
          .join("")}
    </div>
`;

document.addEventListener("DOMContentLoaded", function () {
  const viewMaps = document.querySelectorAll(".view-maps");
  const outletMap = document.querySelector("#outletMap");

  viewMaps.forEach((button) => {
    button.addEventListener("click", function (event) {
      event.preventDefault();

      const lokasi = this.getAttribute("data-location");

      if (outletMap && lokasi) {
        outletMap.src =
          "https://www.google.com/maps?q=" +
          encodeURIComponent(lokasi) +
          "&z=16&output=embed";

        console.log("Tombol peta:", viewMaps.length);
        console.log("Elemen peta:", outletMap);
      }
    });
  });
});
