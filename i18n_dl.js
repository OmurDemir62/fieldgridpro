// Download notes (Windows installer is not code-signed yet).
(function (I) {
  const rows = {
    tr: ['Kurulum dosyaları yalnızca uygulamayı içerir; kayıtlarınız cihazınızda saklanır. Windows ilk açılışta “Windows bilgisayarınızı korudu” derse “Ek bilgi → Yine de çalıştır” seçin.', 'Windows 10 / 11 • 64 bit • kurulum sihirbazı (.exe, 36 MB)'],
    en: ['Installers contain only the app; your records stay on your device. If Windows shows “Windows protected your PC” on first run, choose “More info → Run anyway”.', 'Windows 10 / 11 • 64-bit • setup wizard (.exe, 36 MB)'],
    ru: ['Установщики содержат только приложение; ваши записи хранятся на устройстве. Если Windows покажет «Система Windows защитила ваш компьютер», выберите «Подробнее → Выполнить в любом случае».', 'Windows 10 / 11 • 64 бит • мастер установки (.exe, 36 МБ)'],
    fr: ['Les installateurs ne contiennent que l’application ; vos enregistrements restent sur votre appareil. Si Windows affiche « Windows a protégé votre ordinateur », choisissez « Informations complémentaires → Exécuter quand même ».', 'Windows 10 / 11 • 64 bits • assistant d’installation (.exe, 36 Mo)'],
    de: ['Die Installationsprogramme enthalten nur die App; Ihre Aufzeichnungen bleiben auf Ihrem Gerät. Zeigt Windows „Der Computer wurde durch Windows geschützt“, wählen Sie „Weitere Informationen → Trotzdem ausführen“.', 'Windows 10 / 11 • 64 Bit • Setup-Assistent (.exe, 36 MB)'],
    hi: ['इंस्टॉलर में केवल ऐप है; आपके रिकॉर्ड आपके डिवाइस पर रहते हैं। पहली बार चलाने पर Windows “Windows ने आपके PC की सुरक्षा की” दिखाए तो “अधिक जानकारी → फिर भी चलाएँ” चुनें।', 'Windows 10 / 11 • 64-बिट • सेटअप विज़ार्ड (.exe, 36 MB)'],
  };
  for (const [l, [note, win]] of Object.entries(rows)) Object.assign(I[l], { 'dl.note': note, 'dl.win': win });
})(window.I18N);
