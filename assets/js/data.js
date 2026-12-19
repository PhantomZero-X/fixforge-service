/* FixForge DEMO data.
   CUSTOMIZE HERE when this becomes a real business:
   - CONFIG.brand / tagline
   - CONFIG.whatsappNumber: leave "" for demo. Later fill digits only,
     e.g. country code + number, then wire the copy button to WhatsApp.
   - All prices below are SAMPLE estimates in IDR, not real quotes. */
const CONFIG = {
  brand: "FixForge",
  tagline: "Service laptop, PC, HP, MacBook, iPhone & lainnya",
  demo: true,
  whatsappNumber: "",
  canonical: "https://phantomzero-x.github.io/fixforge-service/"
};

const DEVICES = [
  { id: "laptop", name: "Laptop", icon: "laptop", tagline: "Windows & Chromebook", examples: "Asus, Lenovo, HP, Acer, Dell, MSI" },
  { id: "pc", name: "PC Desktop", icon: "pc", tagline: "Office, gaming & workstation", examples: "Rakitan, AIO, mini PC" },
  { id: "android", name: "HP Android", icon: "phone", tagline: "Semua merek Android", examples: "Samsung, Xiaomi, Oppo, Vivo, Realme" },
  { id: "iphone", name: "iPhone", icon: "phone", tagline: "Layar, baterai & kamera", examples: "iPhone 8 sampai seri terbaru" },
  { id: "macbook", name: "MacBook", icon: "laptop", tagline: "Air & Pro, Intel / Apple Silicon", examples: "MacBook Air, MacBook Pro, iMac" },
  { id: "tablet", name: "Tablet / iPad", icon: "tablet", tagline: "Layar besar, baterai awet", examples: "iPad, Galaxy Tab, Xiaomi Pad" },
  { id: "printer", name: "Printer", icon: "printer", tagline: "Inkjet, laser & thermal", examples: "Epson, Canon, HP, Brother" },
  { id: "konsol", name: "Konsol Game", icon: "gamepad", tagline: "Stick, HDMI & overheating", examples: "PS4, PS5, Xbox, Nintendo Switch" }
];

const CATEGORIES = ["Semua", "Layar", "Baterai & Daya", "Performa", "Software", "Hardware", "Data", "Perawatan"];

/* priceMin/priceMax: sample IDR range, parts + labor unless noted. */
const SERVICES = [
  // Laptop
  { id:"lap-layar", device:"laptop", category:"Layar", name:"Ganti layar laptop", desc:"Layar retak, bergaris, blank, atau flicker. Termasuk kalibrasi engsel dan tes dead pixel.", priceMin:650000, priceMax:1800000, duration:"2–4 jam", notes:"Harga tergantung ukuran, resolusi, dan panel IPS/OLED." },
  { id:"lap-baterai", device:"laptop", category:"Baterai & Daya", name:"Ganti baterai laptop", desc:"Baterai cepat habis, tidak mau charge, atau mulai mengembung.", priceMin:450000, priceMax:1100000, duration:"1–2 jam", notes:"Baterai mengembung: berhenti charge dan jangan ditekan." },
  { id:"lap-ssd-ram", device:"laptop", category:"Performa", name:"Upgrade SSD + RAM", desc:"Laptop lemot jadi responsif. Termasuk migrasi data/cloning bila drive lama masih terbaca.", priceMin:550000, priceMax:1600000, duration:"2–3 jam", notes:"Cek slot & tipe RAM/SSD dulu sebelum beli part." },
  { id:"lap-cleaning", device:"laptop", category:"Perawatan", name:"Cleaning + repaste thermal", desc:"Bersihkan kipas & heatsink, ganti pasta termal, cek suhu sebelum/sesudah.", priceMin:150000, priceMax:350000, duration:"1–2 jam", notes:"Disarankan tiap 12–18 bulan untuk laptop kerja harian." },
  { id:"lap-windows", device:"laptop", category:"Software", name:"Install ulang Windows + driver", desc:"Windows bersih, driver resmi, update, dan aplikasi dasar. Backup data dulu wajib.", priceMin:150000, priceMax:300000, duration:"2–4 jam", notes:"Lisensi Windows mengikuti lisensi asli perangkat." },
  { id:"lap-keyboard", device:"laptop", category:"Hardware", name:"Ganti keyboard / touchpad", desc:"Tombol mati, mengetik sendiri, atau touchpad tidak responsif.", priceMin:300000, priceMax:850000, duration:"1–3 jam", notes:"Model tertentu keyboard menyatu dengan palmrest." },
  // PC
  { id:"pc-nodisplay", device:"pc", category:"Hardware", name:"Diagnosis PC no display", desc:"PC menyala tapi monitor kosong: cek RAM, GPU, PSU, kabel, dan motherboard.", priceMin:100000, priceMax:300000, duration:"1–2 jam", notes:"Biaya diagnosis contoh; part pengganti dihitung terpisah." },
  { id:"pc-rakit", device:"pc", category:"Hardware", name:"Rakit PC + cable management", desc:"Rakit dari part pilihanmu, BIOS update, stress test, dan rapikan kabel.", priceMin:250000, priceMax:500000, duration:"3–5 jam", notes:"Kompatibilitas part dicek sebelum rakit." },
  { id:"pc-psu", device:"pc", category:"Baterai & Daya", name:"Ganti PSU", desc:"PC mati mendadak, restart saat gaming, atau PSU berbau gosong.", priceMin:450000, priceMax:1400000, duration:"1–2 jam", notes:"Jangan buka casing PSU: kapasitor menyimpan muatan berbahaya." },
  { id:"pc-upgrade", device:"pc", category:"Performa", name:"Upgrade GPU / CPU / storage", desc:"Naik performa gaming atau editing, termasuk cek bottleneck dan daya PSU.", priceMin:200000, priceMax:600000, duration:"2–3 jam", notes:"Harga jasa contoh; part mengikuti pilihan & stok." },
  { id:"pc-cleaning", device:"pc", category:"Perawatan", name:"Deep cleaning PC", desc:"Bersihkan debu, ganti pasta CPU/GPU, atur airflow dan kurva kipas.", priceMin:200000, priceMax:450000, duration:"2–3 jam", notes:"Foto kondisi sebelum/sesudah untuk transparansi." },
  // Android
  { id:"and-layar", device:"android", category:"Layar", name:"Ganti layar Android", desc:"LCD/OLED retak, touchscreen mati, atau layar bergaris. Tes sentuh menyeluruh.", priceMin:350000, priceMax:2200000, duration:"1–3 jam", notes:"Panel OLED flagship jauh lebih mahal dari LCD entry-level." },
  { id:"and-baterai", device:"android", category:"Baterai & Daya", name:"Ganti baterai Android", desc:"Baterai boros, drop tiba-tiba, atau backdoor terangkat karena mengembung.", priceMin:200000, priceMax:650000, duration:"45–90 menit", notes:"Baterai mengembung jangan dicharge atau ditusuk." },
  { id:"and-port", device:"android", category:"Baterai & Daya", name:"Perbaikan port charging", desc:"Charge longgar, hanya masuk di posisi tertentu, atau tidak fast charging.", priceMin:150000, priceMax:450000, duration:"1–2 jam", notes:"Cek dulu kabel/adaptor dan kotoran di port." },
  { id:"and-software", device:"android", category:"Software", name:"Perbaikan software / bootloop", desc:"Stuck logo, aplikasi crash, update gagal. Data diusahakan aman, backup tetap wajib.", priceMin:150000, priceMax:400000, duration:"2–5 jam", notes:"Tidak melayani bypass kunci layar/FRP/IMEI." },
  { id:"and-kamera", device:"android", category:"Hardware", name:"Ganti kamera / speaker / mic", desc:"Kamera blur, speaker sember, mic tidak menangkap suara.", priceMin:200000, priceMax:900000, duration:"1–2 jam", notes:"Tes fokus, OIS, dan rekaman suara setelah ganti." },
  // iPhone
  { id:"iph-layar", device:"iphone", category:"Layar", name:"Ganti layar iPhone", desc:"Layar retak atau touchscreen bermasalah. True Tone & Face ID dicek setelahnya.", priceMin:700000, priceMax:4500000, duration:"1–2 jam", notes:"Part non-resmi bisa memunculkan peringatan part & memengaruhi garansi." },
  { id:"iph-baterai", device:"iphone", category:"Baterai & Daya", name:"Ganti baterai iPhone", desc:"Battery health turun, shutdown mendadak, atau baterai mengembung.", priceMin:450000, priceMax:1500000, duration:"45–90 menit", notes:"Baterai non-resmi mungkin tidak menampilkan battery health." },
  { id:"iph-backglass", device:"iphone", category:"Hardware", name:"Ganti back glass / housing", desc:"Kaca belakang retak, frame bengkok, tombol rusak.", priceMin:400000, priceMax:1800000, duration:"2–4 jam", notes:"Wireless charging & MagSafe dites ulang." },
  { id:"iph-air", device:"iphone", category:"Hardware", name:"Penanganan kena air iPhone", desc:"Bongkar, bersihkan korosi, keringkan dengan benar, lalu diagnosis board.", priceMin:300000, priceMax:1200000, duration:"1–2 hari", notes:"Matikan & jangan charge. Beras bukan solusi." },
  // MacBook
  { id:"mac-baterai", device:"macbook", category:"Baterai & Daya", name:"Ganti baterai MacBook", desc:"Service recommended, cycle count tinggi, atau trackpad terangkat.", priceMin:900000, priceMax:2400000, duration:"2–4 jam", notes:"Trackpad terangkat = tanda baterai mengembung, segera tangani." },
  { id:"mac-layar", device:"macbook", category:"Layar", name:"Ganti layar MacBook", desc:"Retak, garis vertikal, backlight mati (stage light).", priceMin:2500000, priceMax:7500000, duration:"1–2 hari", notes:"Satu set top case/layar; harga sangat tergantung model." },
  { id:"mac-macos", device:"macbook", category:"Software", name:"Install ulang macOS + migrasi", desc:"macOS bersih, migrasi data via Time Machine, cek kesehatan SSD.", priceMin:250000, priceMax:500000, duration:"3–5 jam", notes:"Backup Time Machine sebelum mulai, tanpa kecuali." },
  { id:"mac-cleaning", device:"macbook", category:"Perawatan", name:"Cleaning + repaste MacBook", desc:"Kipas berisik, throttling, suhu tinggi saat render.", priceMin:300000, priceMax:600000, duration:"2–3 jam", notes:"Model Apple Silicon umumnya tanpa kipas (Air) — diagnosis dulu." },
  // Tablet
  { id:"tab-layar", device:"tablet", category:"Layar", name:"Ganti layar tablet / iPad", desc:"Digitizer retak, LCD bergaris, sentuhan lompat-lompat.", priceMin:600000, priceMax:3500000, duration:"2–4 jam", notes:"Apple Pencil & palm rejection dites setelah ganti." },
  { id:"tab-baterai", device:"tablet", category:"Baterai & Daya", name:"Ganti baterai tablet", desc:"Cepat habis atau layar terangkat dari frame.", priceMin:400000, priceMax:1200000, duration:"2–3 jam", notes:"Layar terangkat biasanya baterai mengembung." },
  { id:"tab-port", device:"tablet", category:"Hardware", name:"Perbaikan port & tombol tablet", desc:"Port charge rusak, tombol power/volume tidak berfungsi.", priceMin:250000, priceMax:800000, duration:"2–3 jam", notes:"Cek kabel & adaptor dulu, sering itu biang masalahnya." },
  // Printer
  { id:"prt-jam", device:"printer", category:"Hardware", name:"Atasi paper jam & roller", desc:"Kertas nyangkut, narik miring, atau double feed. Ganti roller bila aus.", priceMin:100000, priceMax:350000, duration:"1–2 jam", notes:"Jangan tarik kertas paksa melawan arah roller." },
  { id:"prt-head", device:"printer", category:"Perawatan", name:"Cleaning / ganti printhead", desc:"Hasil bergaris, warna hilang, nozzle mampet.", priceMin:150000, priceMax:900000, duration:"2–4 jam", notes:"Cleaning berulang menguras tinta; diagnosis dulu." },
  { id:"prt-wifi", device:"printer", category:"Software", name:"Setup printer Wi-Fi & driver", desc:"Printer tidak terdeteksi, antrian print macet, sharing jaringan.", priceMin:100000, priceMax:250000, duration:"1 jam", notes:"Siapkan nama & password Wi-Fi saat pengerjaan." },
  // Konsol
  { id:"kon-stick", device:"konsol", category:"Hardware", name:"Perbaikan stick drift", desc:"Analog bergerak sendiri di PS/Xbox/Switch. Ganti modul analog + kalibrasi.", priceMin:150000, priceMax:450000, duration:"1–2 jam", notes:"Kalibrasi ulang wajib setelah ganti modul." },
  { id:"kon-hdmi", device:"konsol", category:"Hardware", name:"Ganti port HDMI konsol", desc:"Tidak ada gambar, port longgar atau pin bengkok.", priceMin:350000, priceMax:900000, duration:"2–4 jam", notes:"Pekerjaan solder mikroskop, bukan DIY pemula." },
  { id:"kon-cleaning", device:"konsol", category:"Perawatan", name:"Cleaning + repaste konsol", desc:"Overheating, kipas seperti pesawat, mati saat gaming.", priceMin:250000, priceMax:550000, duration:"2–3 jam", notes:"PS5 memakai liquid metal — penanganan khusus." },
  { id:"data-recovery", device:"laptop", category:"Data", name:"Recovery data dasar", desc:"Drive masih terbaca tapi file hilang/terformat. Salin ke media tujuanmu.", priceMin:300000, priceMax:1500000, duration:"1–3 hari", notes:"Berhenti memakai drive itu sekarang; menimpa data = peluang hilang." }
];

/* Damage checker: device + symptom -> diagnosis. */
const DIAGNOSES = [
  { device:"laptop", symptom:"Tidak mau menyala sama sekali", causes:["Adaptor/charger rusak","Baterai habis total atau rusak","Kerusakan jalur daya di motherboard","Tombol power / kabel fleksibel bermasalah"], urgency:"Sedang", priceMin:150000, priceMax:900000, duration:"Diagnosis 1–2 jam", safeChecks:["Coba adaptor lain yang spesifikasinya sama","Lepas semua USB, tahan tombol power 20 detik, lalu charge 30 menit","Perhatikan lampu indikator charge"], redFlags:["Bau gosong atau percikan","Baterai mengembung","Adaptor sangat panas"], serviceId:"lap-baterai" },
  { device:"laptop", symptom:"Panas, kipas berisik, lalu lemot/mati", causes:["Debu menumpuk di kipas & heatsink","Pasta termal kering","Ventilasi tertutup"], urgency:"Sedang", priceMin:150000, priceMax:350000, duration:"1–2 jam", safeChecks:["Pakai di permukaan keras & rata","Bersihkan ventilasi luar dengan kuas lembut","Pantau suhu dengan aplikasi monitoring"], redFlags:["Mati mendadak berulang","Casing sampai tidak nyaman disentuh"], serviceId:"lap-cleaning" },
  { device:"laptop", symptom:"Layar retak / bergaris / flicker", causes:["Panel LCD/OLED rusak","Kabel fleksibel layar longgar/aus","Engsel menekan kabel"], urgency:"Rendah", priceMin:650000, priceMax:1800000, duration:"2–4 jam", safeChecks:["Sambungkan ke monitor eksternal untuk memastikan GPU sehat","Jangan tekan area retak"], redFlags:["Retakan menyebar","Bau/percikan dari area engsel"], serviceId:"lap-layar" },
  { device:"laptop", symptom:"Sangat lemot saat booting & buka aplikasi", causes:["Masih HDD mekanik","RAM penuh","SSD hampir penuh / health menurun","Terlalu banyak startup app"], urgency:"Rendah", priceMin:550000, priceMax:1600000, duration:"2–3 jam", safeChecks:["Kosongkan storage sampai sisa >20%","Nonaktifkan startup app yang tidak perlu","Backup data penting sekarang"], redFlags:["Bunyi klik dari HDD","File sering korup"], serviceId:"lap-ssd-ram" },
  { device:"pc", symptom:"Menyala tapi tidak ada tampilan (no display)", causes:["RAM kotor/tidak duduk sempurna","GPU atau kabel display bermasalah","PSU lemah","Motherboard bermasalah"], urgency:"Sedang", priceMin:100000, priceMax:600000, duration:"Diagnosis 1–2 jam", safeChecks:["Pastikan monitor di input yang benar","Coba kabel/port display lain","Matikan & cabut listrik sebelum menyentuh komponen dalam"], redFlags:["Bau gosong dari PSU","Kapasitor motherboard mengembung/bocor"], serviceId:"pc-nodisplay" },
  { device:"pc", symptom:"Restart / mati saat gaming", causes:["PSU tidak kuat / mulai rusak","CPU/GPU overheating","Driver GPU bermasalah"], urgency:"Tinggi", priceMin:200000, priceMax:1400000, duration:"Diagnosis 1–2 jam", safeChecks:["Pantau suhu CPU/GPU saat beban","Turunkan setting grafis untuk tes","Pastikan airflow casing tidak terhalang"], redFlags:["Bau gosong","Suara letupan dari PSU"], serviceId:"pc-psu" },
  { device:"pc", symptom:"Blue screen (BSOD) berulang", causes:["RAM tidak stabil","Driver bermasalah","Storage mulai rusak","Overclock tidak stabil"], urgency:"Sedang", priceMin:150000, priceMax:500000, duration:"2–4 jam", safeChecks:["Catat kode error BSOD","Hapus overclock, kembali ke default","Backup data"], redFlags:["BSOD makin sering + file korup"], serviceId:"pc-nodisplay" },
  { device:"android", symptom:"Layar retak, sentuhan bermasalah", causes:["Panel layar/digitizer rusak","Konektor layar longgar"], urgency:"Sedang", priceMin:350000, priceMax:2200000, duration:"1–3 jam", safeChecks:["Backup data selagi sentuhan masih bisa","Pasang tempered glass sementara agar serpihan tidak melukai"], redFlags:["Serpihan kaca lepas","Layar menghitam menyebar (OLED bocor)"], serviceId:"and-layar" },
  { device:"android", symptom:"Baterai boros / backdoor terangkat", causes:["Baterai aus","Baterai mengembung","Aplikasi latar rakus daya"], urgency:"Tinggi", priceMin:200000, priceMax:650000, duration:"45–90 menit", safeChecks:["Cek statistik pemakaian baterai","Turunkan refresh rate untuk tes"], redFlags:["Backdoor/layar terangkat = mengembung: berhenti charge, jangan ditekan/ditusuk"], serviceId:"and-baterai" },
  { device:"android", symptom:"Tidak bisa charge / longgar", causes:["Port kotor","Kabel/adaptor rusak","Port charging rusak"], urgency:"Sedang", priceMin:150000, priceMax:450000, duration:"1–2 jam", safeChecks:["Coba kabel & adaptor lain","Bersihkan port dengan tusuk kayu/plastik, bukan logam"], redFlags:["Port panas berlebihan","Bau gosong saat charge"], serviceId:"and-port" },
  { device:"android", symptom:"Stuck di logo / bootloop", causes:["Update gagal","Storage penuh/rusak","Sistem korup"], urgency:"Sedang", priceMin:150000, priceMax:400000, duration:"2–5 jam", safeChecks:["Charge sampai >50%","Coba restart paksa sesuai kombinasi tombol merekmu"], redFlags:["Panas berlebihan saat bootloop"], serviceId:"and-software" },
  { device:"iphone", symptom:"Layar retak / touchscreen loncat", causes:["Panel layar rusak","Kerusakan setelah jatuh/tertekan"], urgency:"Sedang", priceMin:700000, priceMax:4500000, duration:"1–2 jam", safeChecks:["Backup ke iCloud/komputer selagi bisa","Catat apakah Face ID & True Tone masih normal"], redFlags:["Serpihan kaca","Garis hijau/putih menyebar"], serviceId:"iph-layar" },
  { device:"iphone", symptom:"Battery health turun / mati mendadak", causes:["Baterai aus (cycle tinggi)","Baterai mengembung"], urgency:"Sedang", priceMin:450000, priceMax:1500000, duration:"45–90 menit", safeChecks:["Cek Settings > Battery > Battery Health","Aktifkan Optimized Charging"], redFlags:["Layar terangkat dari frame = mengembung, berhenti charge"], serviceId:"iph-baterai" },
  { device:"iphone", symptom:"Kena air / kehujanan", causes:["Air masuk lewat speaker/port/seal aus","Korosi pada konektor & board"], urgency:"Darurat", priceMin:300000, priceMax:1200000, duration:"1–2 hari", safeChecks:["Matikan sekarang juga","Keringkan bagian luar, keluarkan SIM tray","Jangan charge, jangan pakai beras, jangan hair dryer panas"], redFlags:["Sudah terlanjur dicharge saat basah","Layar berkedip / panas"], serviceId:"iph-air" },
  { device:"macbook", symptom:"Trackpad terangkat / klik keras", causes:["Baterai mengembung menekan trackpad","Kotoran di mekanisme trackpad"], urgency:"Tinggi", priceMin:900000, priceMax:2400000, duration:"2–4 jam", safeChecks:["Cek System Settings > Battery > Battery Health","Backup Time Machine"], redFlags:["Bottom case menggembung: berhenti charge, jangan ditekan"], serviceId:"mac-baterai" },
  { device:"macbook", symptom:"Layar garis / backlight tidak rata", causes:["Panel rusak","Kabel fleksibel layar aus (flexgate)","Kerusakan engsel"], urgency:"Sedang", priceMin:2500000, priceMax:7500000, duration:"1–2 hari", safeChecks:["Tes monitor eksternal","Foto pola garis untuk diagnosis"], redFlags:["Garis bertambah saat layar digerakkan"], serviceId:"mac-layar" },
  { device:"macbook", symptom:"Kipas berisik & throttling", causes:["Debu & pasta kering (model Intel)","Beban latar berat","Ventilasi tertutup"], urgency:"Rendah", priceMin:300000, priceMax:600000, duration:"2–3 jam", safeChecks:["Cek Activity Monitor untuk proses rakus CPU","Pakai di permukaan keras"], redFlags:["Mati mendadak karena panas"], serviceId:"mac-cleaning" },
  { device:"tablet", symptom:"Layar retak / sentuhan mati sebagian", causes:["Digitizer/panel rusak","Konektor longgar"], urgency:"Sedang", priceMin:600000, priceMax:3500000, duration:"2–4 jam", safeChecks:["Backup data","Tes stylus bila ada"], redFlags:["Serpihan kaca lepas"], serviceId:"tab-layar" },
  { device:"tablet", symptom:"Charge lama / baterai cepat habis", causes:["Baterai aus/mengembung","Adaptor watt terlalu kecil","Port rusak"], urgency:"Sedang", priceMin:400000, priceMax:1200000, duration:"2–3 jam", safeChecks:["Pakai adaptor sesuai watt bawaan","Coba kabel lain"], redFlags:["Layar terangkat dari frame"], serviceId:"tab-baterai" },
  { device:"printer", symptom:"Kertas nyangkut terus (paper jam)", causes:["Roller aus/kotor","Kertas lembap atau tidak rata","Ada benda asing di jalur kertas"], urgency:"Rendah", priceMin:100000, priceMax:350000, duration:"1–2 jam", safeChecks:["Matikan & cabut listrik sebelum mengambil kertas","Tarik kertas searah jalur keluar, perlahan","Pakai kertas kering & rata"], redFlags:["Sobekan kertas tertinggal di dalam","Bunyi gerinda kasar"], serviceId:"prt-jam" },
  { device:"printer", symptom:"Hasil bergaris / warna hilang", causes:["Nozzle printhead mampet","Tinta habis/angin di selang","Printhead aus"], urgency:"Rendah", priceMin:150000, priceMax:900000, duration:"2–4 jam", safeChecks:["Cetak nozzle check pattern","Jalankan cleaning maksimal 2x, lalu diamkan"], redFlags:["Tinta bocor di dalam printer"], serviceId:"prt-head" },
  { device:"printer", symptom:"Tidak terdeteksi komputer / Wi-Fi", causes:["Driver bermasalah","Printer beda jaringan Wi-Fi","Antrian print macet"], urgency:"Rendah", priceMin:100000, priceMax:250000, duration:"1 jam", safeChecks:["Restart printer & router","Pastikan satu jaringan Wi-Fi yang sama","Hapus antrian print yang macet"], redFlags:["Lampu error berkedip pola tidak biasa — catat polanya"], serviceId:"prt-wifi" },
  { device:"konsol", symptom:"Analog bergerak sendiri (stick drift)", causes:["Modul analog aus/kotor","Debu di potentiometer"], urgency:"Rendah", priceMin:150000, priceMax:450000, duration:"1–2 jam", safeChecks:["Kalibrasi ulang di pengaturan konsol","Bersihkan sekeliling analog dengan udara tekan lembut"], redFlags:["Drift makin parah setelah kalibrasi"], serviceId:"kon-stick" },
  { device:"konsol", symptom:"Tidak ada gambar ke TV", causes:["Port HDMI rusak","Kabel HDMI bermasalah","Pengaturan resolusi tidak cocok"], urgency:"Sedang", priceMin:350000, priceMax:900000, duration:"2–4 jam", safeChecks:["Coba kabel & port TV lain","Boot ke safe mode untuk reset resolusi"], redFlags:["Pin HDMI bengkok/patah di dalam port"], serviceId:"kon-hdmi" },
  { device:"konsol", symptom:"Overheating / mati saat main", causes:["Debu menumpuk","Pasta termal/liquid metal bermasalah","Ventilasi tertutup"], urgency:"Sedang", priceMin:250000, priceMax:550000, duration:"2–3 jam", safeChecks:["Beri ruang napas di sekeliling konsol","Bersihkan ventilasi luar"], redFlags:["Peringatan suhu muncul terus","Bau gosong"], serviceId:"kon-cleaning" }
];

/* Repair guides. difficulty: Mudah | Sedang | Sulit | Profesional */
const GUIDES = [
  { id:"g-laptop-mati", device:"laptop", title:"Laptop tidak mau menyala: diagnosis bertahap", difficulty:"Sedang", time:"30–60 menit", summary:"Bedakan masalah adaptor, baterai, RAM, dan motherboard sebelum bongkar besar.",
    tools:["Multimeter (opsional)","Obeng presisi","Adaptor cadangan se-spesifikasi"], parts:["Adaptor/baterai pengganti bila terbukti rusak"],
    warnings:["Cabut adaptor sebelum membuka casing.","Jangan pakai adaptor watt/voltase berbeda untuk 'coba-coba'."],
    steps:["Cek stopkontak & lampu indikator adaptor; coba adaptor lain yang spesifikasinya sama persis.","Lepas semua perangkat USB, tahan tombol power 20 detik untuk buang sisa muatan, lalu charge 30 menit dan coba nyalakan.","Bila ada lampu/kipas tapi layar kosong, sambungkan monitor eksternal dan coba RAM satu keping bergantian (setelah baterai dilepas).","Perhatikan kode beep / pola lampu LED, cocokkan dengan manual model laptopmu.","Bila tidak ada tanda daya sama sekali dengan adaptor sehat, kemungkinan jalur daya motherboard — berhenti di sini."],
    tests:["Boot normal 3x berturut-turut","Charge naik dan indikator normal","Tidak ada bau/panas abnormal di area adaptor"],
    stop:["Bau gosong, percikan, atau baterai mengembung","Tidak ada daya sama sekali setelah adaptor & baterai terbukti sehat (level board)"] },
  { id:"g-laptop-repaste", device:"laptop", title:"Cleaning & repaste laptop overheating", difficulty:"Sedang", time:"60–90 menit", summary:"Turunkan suhu CPU/GPU dengan membersihkan heatsink dan mengganti pasta termal.",
    tools:["Obeng presisi + wadah baut","Kuas lembut / udara tekan","Alkohol isopropil 90%+ & tisu bebas serat","Spatula plastik"], parts:["Pasta termal berkualitas","Thermal pad bila yang lama sobek"],
    warnings:["Cabut adaptor DAN lepas konektor baterai sebelum menyentuh board.","Grounding diri (sentuh benda logam) untuk hindari ESD.","Catat posisi & panjang baut; baut salah tempat bisa menembus board."],
    steps:["Backup data, matikan laptop, cabut adaptor.","Buka bottom case perlahan dengan pry tool plastik, lepas konektor baterai pertama kali.","Foto posisi kabel & baut sebelum melepas heatsink.","Lepas kipas dan heatsink; bersihkan debu dari sirip & bilah kipas.","Bersihkan sisa pasta lama di CPU/GPU dan heatsink dengan isopropil sampai bersih.","Oles pasta baru sebesar biji beras di tengah die; jangan berlebihan.","Pasang heatsink, kencangkan baut menyilang bertahap, sambungkan kipas & baterai, tutup casing."],
    tests:["Suhu idle & beban turun dibanding sebelum","Kipas berputar normal tanpa bunyi gesekan","Stress test 10 menit tanpa throttling parah/mati"],
    stop:["Konektor/kabel fleksibel sobek","Baut heatsink dol atau dudukan patah","Suhu tetap ekstrem setelah repaste (kemungkinan heatpipe rusak)"] },
  { id:"g-laptop-upgrade", device:"laptop", title:"Upgrade SSD & RAM laptop dengan aman", difficulty:"Mudah", time:"45–90 menit", summary:"Cara paling efektif bikin laptop lemot terasa baru, tanpa kehilangan data.",
    tools:["Obeng presisi","Pry tool plastik","Enclosure USB untuk cloning (opsional)"], parts:["SSD sesuai slot (SATA/NVMe, cek generasi)","RAM sesuai tipe & kecepatan (DDR4/DDR5, SODIMM)"],
    warnings:["Cek kompatibilitas dulu: slot, tipe, dan batas kapasitas dari manual.","Backup data sebelum cloning/ganti drive.","Lepas baterai sebelum pasang komponen."],
    steps:["Cek spek saat ini (Task Manager / CPU-Z) dan manual untuk slot kosong.","Backup data penting ke media lain.","Bila cloning: sambungkan SSD baru via enclosure, clone dengan software resmi pabrikan SSD.","Matikan laptop, cabut adaptor & baterai, buka casing.","Pasang RAM miring 30 derajat lalu tekan sampai klip mengunci; pasang SSD dan bautnya.","Tutup casing, nyalakan, masuk BIOS untuk memastikan RAM/SSD terbaca penuh."],
    tests:["Kapasitas RAM & SSD terbaca benar","Boot & buka aplikasi terasa jauh lebih cepat","Tes memori (Windows Memory Diagnostic) tanpa error"],
    stop:["RAM/SSD tidak terbaca setelah dipasang ulang dengan benar","Klip slot RAM patah"] },
  { id:"g-windows-reinstall", device:"laptop", title:"Install ulang Windows tanpa kehilangan data", difficulty:"Sedang", time:"2–4 jam", summary:"Windows bersih, driver resmi, dan data tetap aman karena backup yang benar.",
    tools:["Flashdisk 8GB+","PC lain untuk buat installer (bila perlu)"], parts:["Lisensi Windows asli perangkat (biasanya tertanam di BIOS)"],
    warnings:["Backup dokumen, foto, dan file di Desktop/Downloads — bukan cuma Drive C folder lain.","Catat lisensi aplikasi berbayar sebelum hapus.","Jangan install dari sumber tidak resmi."],
    steps:["Backup data dan verifikasi backup bisa dibuka.","Unduh Media Creation Tool resmi Microsoft, buat flashdisk installer.","Boot dari flashdisk (menu boot F12/Esc/Del tergantung merek).","Pilih partisi sistem lama untuk diinstall ulang; jangan sentuh partisi data bila terpisah.","Selesaikan setup, sambungkan internet, jalankan Windows Update sampai tuntas.","Install driver dari situs resmi pabrikan laptop, terutama chipset, GPU, dan Wi-Fi.","Pulihkan data dan install aplikasi dari sumber resmi."],
    tests:["Semua perangkat di Device Manager tanpa tanda seru","Wi-Fi, suara, kamera, dan touchpad normal","Restart 2x tanpa error"],
    stop:["Installer tidak melihat SSD (perlu driver storage / SSD rusak)","Data belum ter-backup dan drive menunjukkan tanda rusak"] },
  { id:"g-pc-nodisplay", device:"pc", title:"PC no display: urutan cek yang benar", difficulty:"Sedang", time:"45–90 menit", summary:"Dari kabel sampai motherboard, tanpa asal ganti part.",
    tools:["Obeng plus","Kabel display cadangan","Speaker motherboard / debug LED (bila ada)"], parts:["RAM/GPU pinjaman untuk tes silang (opsional)"],
    warnings:["Matikan PSU & cabut kabel listrik sebelum menyentuh komponen.","Jangan pernah buka casing PSU — kapasitor menyimpan muatan berbahaya walau sudah dicabut.","Buang muatan statis tubuh sebelum pegang RAM/GPU."],
    steps:["Pastikan monitor menyala dan inputnya benar; coba kabel & port lain.","Perhatikan debug LED/beep motherboard: CPU, DRAM, VGA, BOOT — catat yang menyala.","Cabut listrik, lepas-pasang RAM sampai klip mengunci; coba satu keping di slot utama.","Bila ada GPU diskrit, coba output display motherboard (jika CPU punya iGPU) untuk isolasi.","Lepas semua yang tidak perlu (drive, USB, kartu tambahan), nyalakan konfigurasi minimal.","Bila tetap kosong dan PSU dicurigai, tes dengan PSU sehat — jangan bongkar PSU lama."],
    tests:["Tampil POST/BIOS stabil","RAM terbaca penuh di BIOS","Boot ke OS dan stress test ringan lolos"],
    stop:["Bau gosong dari PSU/motherboard","Kapasitor mengembung atau bocor","Tidak ada tanda daya sama sekali"] },
  { id:"g-android-layar", device:"android", title:"Ganti layar HP Android", difficulty:"Sulit", time:"60–120 menit", summary:"Pekerjaan presisi: lem, kabel fleksibel, dan risiko retak saat membuka.",
    tools:["Heat gun / heating pad","Pry tool plastik & suction cup","Obeng presisi","Pinset"], parts:["Layar pengganti sesuai model persis","Lem B-7000 / adhesive frame","Seal tahan air baru (bila ada)"],
    warnings:["Matikan HP dan lepas SIM tray sebelum mulai.","Baterai mengembung = berhenti, jangan panaskan area baterai.","Layar OLED sangat rapuh terhadap tekukan; jangan congkel paksa."],
    steps:["Backup data selagi layar lama masih bisa dipakai.","Panaskan tepi layar/backdoor secukupnya untuk melunakkan lem, buka perlahan dengan pry plastik.","Lepas konektor baterai lebih dulu, baru konektor layar.","Tes layar baru sebelum dilem: sentuh, warna, kecerahan, fingerprint bila di layar.","Pasang layar baru, tekan merata, jepit ringan sampai lem mengering sesuai petunjuk lem.","Rakit kembali dan pasang seal baru bila modelmu tahan air (ketahanan air tidak dijamin kembali)."],
    tests:["Sentuh merespons di semua sudut","Tidak ada garis/dead pixel","Fingerprint, kamera depan, earpiece normal"],
    stop:["Frame bengkok sehingga layar baru tidak rata","Konektor di board rusak/terangkat"] },
  { id:"g-android-baterai", device:"android", title:"Ganti baterai Android (termasuk mengembung)", difficulty:"Sedang", time:"45–90 menit", summary:"Baterai baru, aman, tanpa merusak kabel fleksibel di bawahnya.",
    tools:["Heat gun / heating pad","Pry tool plastik","Kartu plastik tipis","Obeng presisi"], parts:["Baterai sesuai model","Adhesive strip baterai baru"],
    warnings:["Baterai mengembung: jangan charge, jangan ditekan, jangan ditusuk, jauhkan dari panas.","Jangan pakai benda logam untuk mencongkel baterai.","Baterai bekas buang ke drop box e-waste, bukan sampah rumah."],
    steps:["Matikan HP, lepas SIM tray.","Buka backdoor dengan panas lembut dan pry plastik.","Lepas konektor baterai sebelum menyentuh komponen lain.","Tarik adhesive strip perlahan; bila putus, gunakan sedikit isopropil di tepi baterai dan kartu plastik.","Pasang baterai baru dengan adhesive baru, sambungkan konektor, tes nyala sebelum tutup.","Tutup backdoor dengan lem/seal baru."],
    tests:["Charge naik normal, tidak panas berlebihan","Persentase baterai turun wajar saat dipakai","Backdoor rata, tidak terangkat"],
    stop:["Baterai tertusuk/berasap — jauhi, ventilasi ruangan, jangan siram air","Kabel fleksibel di bawah baterai sobek"] },
  { id:"g-iphone-layar", device:"iphone", title:"Ganti layar iPhone & peringatan part", difficulty:"Sulit", time:"60–120 menit", summary:"Termasuk hal yang jarang dijelaskan: True Tone, Face ID, dan part pairing.",
    tools:["Pentalobe & tri-point screwdriver","Suction cup + pry plastik","Heat pad","Pinset & wadah baut berlabel"], parts:["Layar pengganti sesuai model","Adhesive layar baru"],
    warnings:["Baut iPhone beda-beda panjang; baut salah lubang bisa merusak board (long screw damage).","Part layar non-resmi dapat memunculkan peringatan 'part tidak dikenal' dan True Tone bisa hilang tanpa alat kalibrasi.","Membuka iPhone dapat membatalkan garansi & ketahanan air."],
    steps:["Backup ke iCloud/komputer; catat kondisi Face ID & True Tone sebelum bongkar.","Matikan iPhone, lepas dua baut pentalobe, panaskan tepi layar, angkat perlahan dari sisi bawah.","Lepas bracket & konektor baterai dulu, lalu konektor layar dan sensor.","Pindahkan earpiece/sensor assembly ke layar baru dengan hati-hati bila modelmu memerlukannya.","Sambungkan layar baru, tes sentuh, warna, Face ID, True Tone sebelum dilem.","Pasang adhesive baru, tutup layar, pasang baut pentalobe."],
    tests:["Sentuh & 3D/Haptic Touch normal","Face ID berfungsi","Tidak ada garis, kecerahan otomatis normal"],
    stop:["Kabel sensor Face ID sobek (Face ID tidak bisa diganti sembarangan)","Frame bengkok berat"] },
  { id:"g-iphone-baterai", device:"iphone", title:"Ganti baterai iPhone dengan aman", difficulty:"Sedang", time:"45–90 menit", summary:"Adhesive strip, konektor rapuh, dan soal battery health yang mungkin tidak tampil.",
    tools:["Pentalobe & tri-point screwdriver","Suction cup + pry plastik","Pinset"], parts:["Baterai sesuai model","Adhesive strip baterai & layar baru"],
    warnings:["Baterai non-resmi mungkin tidak menampilkan Battery Health dan memunculkan peringatan part.","Jangan congkel baterai dengan logam; jangan tekuk baterai lithium.","Layar terangkat = baterai mengembung; berhenti charge."],
    steps:["Backup dan matikan iPhone.","Buka layar seperti panduan layar, lepas konektor baterai.","Tarik adhesive strip baterai perlahan sejajar permukaan; siapkan isopropil bila strip putus.","Pasang baterai baru dengan adhesive baru, sambungkan, tes nyala & charge.","Tutup layar dengan adhesive baru."],
    tests:["Charge normal tanpa panas berlebih","Tidak shutdown mendadak di persentase rendah","Layar rata menempel"],
    stop:["Adhesive sangat keras dan baterai mulai tertekuk","Baterai berasap/berbau manis menyengat"] },
  { id:"g-macbook-baterai", device:"macbook", title:"Ganti baterai MacBook (Air & Pro)", difficulty:"Sulit", time:"90–150 menit", summary:"Banyak baut, adhesive kuat, dan trackpad yang jadi korban baterai mengembung.",
    tools:["Pentalobe P5 / Torx T3-T5 sesuai model","Pry plastik","Isopropil & kartu plastik"], parts:["Baterai sesuai model persis (cek nomor model Axxxx)","Adhesive baterai baru"],
    warnings:["Backup Time Machine sebelum bongkar.","Baterai mengembung jangan ditekan trackpad-nya; berhenti charge.","Model tertentu baterai menyatu top case — cek modelmu dulu."],
    steps:["Matikan MacBook, cabut charger, buka bottom case.","Lepas konektor baterai dari logic board sebelum apa pun.","Lepas baut/speaker/trackpad yang menghalangi sesuai model, foto tiap tahap.","Lunakkan adhesive dengan isopropil di tepi sel baterai, angkat perlahan tanpa menekuk sel.","Pasang baterai baru, sambungkan, tes nyala sebelum tutup casing.","Kalibrasi sederhana: charge penuh, pakai normal, pantau Battery Health beberapa hari."],
    tests:["Battery Health / condition Normal","Trackpad klik rata di semua sudut","Charge & sleep/wake normal"],
    stop:["Sel baterai tertusuk/tertekuk","Konektor logic board rusak"] },
  { id:"g-kena-air", device:"android", title:"HP kena air: pertolongan pertama yang benar", difficulty:"Mudah", time:"15 menit + pengeringan", summary:"Yang menyelamatkan HP bukan beras, tapi kecepatan mematikan dan tidak men-charge.",
    tools:["Kain kering","Kipas angin / ruangan ber-AC"], parts:["Tidak ada untuk tahap darurat"],
    warnings:["Jangan charge HP basah — itu yang paling sering membunuh board.","Beras tidak menyerap air di dalam HP dan debunya memperparah.","Jangan hair dryer panas; panas merusak seal & baterai."],
    steps:["Matikan HP sekarang juga bila masih menyala.","Lepas casing, SIM tray, dan kartu memori; keringkan bagian luar.","Tepuk-tepuk perlahan dengan port menghadap bawah agar air keluar.","Diamkan di ruangan kering berventilasi 24–48 jam; silica gel membantu, beras tidak.","Setelah benar-benar kering, coba nyalakan sekali. Bila gagal/panas/berkedip, jangan ulangi — bawa ke teknisi untuk bongkar & bersihkan korosi."],
    tests:["Booting normal tanpa panas","Speaker, mic, kamera, dan charge normal","Tidak ada embun di lensa kamera"],
    stop:["Sudah terlanjur dicharge saat basah","Ada bau gosong / baterai mengembung","Data sangat penting: jangan coba-coba nyalakan, langsung ke teknisi"] },
  { id:"g-printer-jam", device:"printer", title:"Printer paper jam & hasil bergaris", difficulty:"Mudah", time:"30–60 menit", summary:"Dua masalah printer paling umum dan cara menanganinya tanpa merusak roller.",
    tools:["Senter kecil","Kain bebas serat","Air suling secukupnya (untuk roller)"], parts:["Roller pengganti bila aus","Tinta/cartridge sesuai tipe"],
    warnings:["Matikan & cabut listrik sebelum mengambil kertas nyangkut.","Jangan tarik kertas melawan arah jalur keluar.","Jangan sentuh printhead dengan tangan/tisu kasar."],
    steps:["Matikan printer, buka cover, cari kertas nyangkut dengan senter.","Tarik kertas perlahan searah jalur keluar dengan dua tangan merata.","Periksa sisa sobekan kecil di roller dan jalur kertas.","Untuk hasil bergaris: cetak nozzle check, jalankan head cleaning maksimal 2x lalu diamkan 30 menit.","Bersihkan roller penarik kertas dengan kain lembap air suling, keringkan.","Tes cetak dokumen dan foto."],
    tests:["Menarik kertas lurus, satu per satu","Nozzle check lengkap tanpa garis hilang","Tidak ada bunyi gesekan kasar"],
    stop:["Sobekan kertas tidak terjangkau","Tinta bocor di dalam bodi","Printhead tetap mampet setelah cleaning wajar (perlu ganti)"] },
  { id:"g-port-charging", device:"android", title:"Port charging longgar / tidak mengisi", difficulty:"Sedang", time:"30–90 menit", summary:"Mulai dari kotoran dan kabel dulu sebelum vonis ganti port.",
    tools:["Senter","Tusuk kayu/plastik tipis","Kabel & adaptor lain untuk tes"], parts:["Board port charging pengganti bila rusak"],
    warnings:["Jangan bersihkan port dengan jarum logam saat HP menyala.","Port panas/bau gosong = berhenti charge."],
    steps:["Tes kabel & adaptor lain yang diketahui sehat.","Matikan HP, senter port: cari serat kain/kotoran memadati dasar port.","Keluarkan kotoran perlahan dengan tusuk kayu/plastik, jangan congkel pin tengah.","Coba charge dan perhatikan apakah konektor duduk penuh & tidak goyang.","Bila tetap longgar, port/board charging perlu diganti — pekerjaan bongkar + kadang solder."],
    tests:["Fast charging terdeteksi","Konektor tidak goyang, charge tidak putus saat kabel disentuh ringan","Port tidak panas berlebihan"],
    stop:["Pin port bengkok/patah","Ada bekas gosong di port"] },
  { id:"g-data-recovery", device:"laptop", title:"Recovery data dasar: file hilang / drive bermasalah", difficulty:"Sedang", time:"1–3 hari (proses salin)", summary:"Aturan emas: berhenti memakai drive itu, salin dulu, utak-atik belakangan.",
    tools:["Drive tujuan kosong lebih besar dari data","Enclosure USB / adapter SATA-NVMe","Software recovery tepercaya"], parts:["Media tujuan backup"],
    warnings:["Jangan install software recovery di drive yang sama dengan data hilang.","Jangan format drive yang meminta format — itu menghancurkan struktur data.","Drive berbunyi klik/gesekan: matikan, itu kerusakan mekanik, bukan software."],
    steps:["Berhenti memakai drive sumber; jangan simpan file baru di sana.","Sambungkan drive sebagai eksternal ke komputer sehat.","Bila terbaca, salin file terpenting dulu (dokumen/foto), bukan seluruh drive sekaligus.","Bila file terhapus/terformat, scan dengan software recovery dan pulihkan KE drive tujuan lain.","Verifikasi file hasil recovery bisa dibuka, lalu buat backup rutin (3-2-1)."],
    tests:["File hasil salinan terbuka normal","Jumlah & ukuran file masuk akal","Backup baru terverifikasi"],
    stop:["Drive tidak terdeteksi sama sekali / berbunyi klik","Data bisnis/hukum kritis: gunakan jasa recovery profesional"] }
];

const FAQS = [
  { q: "Ini website demo atau toko beneran?", a: "Demo. Semua harga adalah contoh estimasi, tidak ada nomor WhatsApp, alamat, atau testimoni asli. Booking hanya tersimpan di browser kamu sendiri (localStorage) dan tidak terkirim ke mana pun." },
  { q: "Harga di katalog itu harga pasti?", a: "Bukan. Itu rentang contoh (part + jasa) untuk gambaran. Harga nyata tergantung model persis, tipe part (resmi/OEM/aftermarket), dan kondisi unit setelah diagnosis." },
  { q: "Data saya aman saat service?", a: "Selalu backup sebelum service apa pun, terutama install ulang dan perbaikan board. Teknisi yang benar tidak butuh password/PIN kamu untuk kebanyakan perbaikan hardware; untuk tes fungsi cukup buka kunci di tempat." },
  { q: "Bisa bypass kunci layar / FRP / iCloud?", a: "Tidak. FixForge demo tidak menyediakan panduan atau layanan bypass kunci, FRP, IMEI, atau activation lock. Gunakan jalur resmi: akun pemilik, bukti pembelian, dan service center resmi." },
  { q: "Baterai mengembung, masih boleh dipakai?", a: "Berhenti charge dan berhenti memakai. Jangan ditekan, ditusuk, atau dipanaskan. Simpan di tempat sejuk jauh dari benda mudah terbakar, lalu bawa ke teknisi/drop box e-waste secepatnya." },
  { q: "HP kena air, masukkan beras?", a: "Tidak. Matikan, jangan charge, keringkan luar, diamkan di ruangan kering. Beras tidak menarik air dari dalam HP. Peluang selamat terbesar adalah bongkar & bersihkan korosi oleh teknisi secepatnya." },
  { q: "Garansi part bagaimana?", a: "Di demo ini tidak ada garansi karena tidak ada transaksi. Di bisnis nyata, minta garansi tertulis: durasi, cakupan (part/jasa), dan syaratnya sebelum unit dibongkar." }
];

const PROCESS = [
  { title: "Cek kerusakan", desc: "Pakai damage checker atau katalog untuk gambaran penyebab & estimasi contoh." },
  { title: "Booking & dapat tiket", desc: "Isi form, dapat kode tiket, salin pesan booking untuk WhatsApp toko tujuanmu." },
  { title: "Diagnosis & persetujuan", desc: "Teknisi memeriksa unit dan mengonfirmasi harga sebelum perbaikan dimulai." },
  { title: "Perbaikan", desc: "Part diganti/diperbaiki, part lama dikembalikan bila memungkinkan." },
  { title: "Uji kualitas", desc: "Fungsi terkait dites menyeluruh: layar, charge, kamera, suhu, koneksi." },
  { title: "Serah terima", desc: "Cek unit bersama, simpan nota & ketentuan garansi tertulis." }
];

const SEEDED_TICKET = {
  code: "FF-DEMO-001",
  name: "Pengunjung Demo",
  contact: "demo@example.com",
  device: "laptop",
  model: "Lenovo IdeaPad (contoh)",
  service: "Cleaning + repaste thermal",
  method: "Datang ke toko (demo)",
  date: "",
  description: "Contoh tiket demo: laptop panas dan kipas berisik saat meeting online.",
  stage: 2,
  createdAt: "Demo"
};

const TICKET_STAGES = ["Tiket dibuat", "Menunggu konfirmasi", "Diagnosis", "Perbaikan", "Uji kualitas", "Selesai"];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { CONFIG, DEVICES, CATEGORIES, SERVICES, DIAGNOSES, GUIDES, FAQS, PROCESS, SEEDED_TICKET, TICKET_STAGES };
}
if (typeof window !== "undefined") {
  window.FIXFORGE = { CONFIG, DEVICES, CATEGORIES, SERVICES, DIAGNOSES, GUIDES, FAQS, PROCESS, SEEDED_TICKET, TICKET_STAGES };
}
