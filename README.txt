GÜNAY DESIGN STUDIO
Texniki Rəsmdən Veb-İnterfeys Dizaynı və Prototipləşdirmə Platforması
====================================================================

1. LAYİHƏ HAQQINDA
Günay Design Studio — texniki çertyojları, eskizləri və ekran planlarını müasir veb-interfeys maketlərinə və kliklənə bilən interaktiv prototiplərə çevirmək üçün hazırlanmış brauzer əsaslı dizayn studiyasıdır.

Əlaqəli tədris modulları:
- Texniki rəsm (çertyoj yükləmə, ölçü vahidləri px/mm/cm, miqyas kalibrləməsi, xətkeş, grid, ölçü xətləri)
- Dizayna giriş (10 dizayn prinsipi, yoxlama siyahısı, 8px Grid, 12 sütunlu Layout Grid, Tipoqrafiya və Spacing sistemləri)
- Xromotologiya (HEX/RGB/HSL çevirici, 6 rəng harmoniyası, qradient generatoru, 8 hazır palitra, WCAG kontrast yoxlayıcısı)
- Adobe Photoshop (köməkçi Şəkil Redaktə Studiyası: parlaqlıq, kontrast, doyğunluq, ağ-qara, bulanıqlıq, şəffaflıq, çevirmə, kəsmə, ölçü dəyişmə)

2. FAYL STRUKTURU
Gunay_Design_Studio/
├── index.html   (Əsas interfeys, iş sahəsi, panellər və modallar)
├── style.css    (6 tema, glassmorphism dizayn, animasiyalar, mobil/planşet optimizasiyası)
├── app.js       (Bütün interaktiv funksiyalar, canvas mühərriki, prototip, Undo/Redo, ixrac)
└── README.txt   (İstifadə təlimatı)

3. İŞƏ SALMA
Heç bir server, quraşdırma və ya build prosesi tələb olunmur:
1. Bütün faylları eyni qovluqda saxlayın (və ya Gunay_Design_Studio.zip arxivini çıxarın).
2. index.html faylını istənilən müasir brauzerdə (Chrome, Edge, Firefox, Safari) açın.

4. KLAVİATURA QISAYOLLARI
- Ctrl / Cmd + Z         : Geri al (Undo)
- Ctrl / Cmd + Shift + Z : Təkrarla (Redo)
- Ctrl / Cmd + S         : Yadda saxla (LocalStorage)
- Ctrl / Cmd + C / V     : Kopyala / Yapışdır
- Ctrl / Cmd + D         : Elementi dublikat et
- Delete / Backspace     : Seçilmiş elementi sil
- V / H / M / K          : Seçim / Əl (Pan) / Ölçü / Miqyas kalibrləmə aləti
- Ox düymələri           : Elementi 1px (Shift ilə 10px) sürüşdür
- Ctrl + Siçan təkəri    : Canvas Zoom In / Out
- Esc                    : Modalları və ya aktiv rejimi bağla

5. MƏLUMATLARIN SAXLANMASI VƏ İXRAC
- Bütün layihələr, şəxsi palitralar və tema seçimləri avtomatik olaraq brauzerin LocalStorage yaddaşında saxlanılır.
- Dizaynlarınızı PNG (2x rastr), SVG (vektor) və JSON (tam layihə ehtiyat nüsxəsi) formatlarında ixrac edə və JSON faylı ilə geri idxal edə bilərsiniz.
