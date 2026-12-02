// Download notes: Windows ships through Microsoft Store; the unsigned .exe stays as a direct option.
(function (I) {
  const exe = (window.FGP && window.FGP.windowsExe) || '';
  const link = (text) => exe ? ` <a href="${exe}">${text}</a>` : '';
  const rows = {
    tr: ['Kurulum dosyaları yalnızca uygulamayı içerir; kayıtlarınız cihazınızda saklanır. Windows sürümü Microsoft Store’dan kurulur.' + link('Doğrudan kurulum dosyası (.exe, 36 MB)'), 'Windows 10 / 11 • 64 bit • Microsoft Store'],
    en: ['Installers contain only the app; your records stay on your device. The Windows version installs from Microsoft Store.' + link('Direct installer (.exe, 36 MB)'), 'Windows 10 / 11 • 64-bit • Microsoft Store'],
    ru: ['Установщики содержат только приложение; ваши записи хранятся на устройстве. Версия для Windows устанавливается из Microsoft Store.' + link('Прямой установщик (.exe, 36 МБ)'), 'Windows 10 / 11 • 64 бит • Microsoft Store'],
    fr: ['Les installateurs ne contiennent que l’application ; vos enregistrements restent sur votre appareil. La version Windows s’installe depuis le Microsoft Store.' + link('Installateur direct (.exe, 36 Mo)'), 'Windows 10 / 11 • 64 bits • Microsoft Store'],
    de: ['Die Installationsprogramme enthalten nur die App; Ihre Aufzeichnungen bleiben auf Ihrem Gerät. Die Windows-Version wird über den Microsoft Store installiert.' + link('Direktes Installationsprogramm (.exe, 36 MB)'), 'Windows 10 / 11 • 64 Bit • Microsoft Store'],
    hi: ['इंस्टॉलर में केवल ऐप है; आपके रिकॉर्ड आपके डिवाइस पर रहते हैं। Windows संस्करण Microsoft Store से इंस्टॉल होता है।' + link('सीधा इंस्टॉलर (.exe, 36 MB)'), 'Windows 10 / 11 • 64-बिट • Microsoft Store'],
  };
  for (const [l, [note, win]] of Object.entries(rows)) Object.assign(I[l], { 'dl.note': note, 'dl.win': win });
})(window.I18N);
