// Writes the terms of use: one page for each app (<folder>/terms/index.html) from the one text below, and terms/index.html,
// which lists them. Change the text or an app's note here, then run: node terms.mjs
// Researched from statutes and rulings on 30 Dec 2026, not checked by a lawyer. The liability section excludes only what
// German law lets a provider exclude (§ 276 (3), § 309 Nr. 7 BGB): a wider sentence would be invalid as a whole (§ 306 BGB).
import fs from 'node:fs';

const SITE = 'https://habboubah.github.io/privacy-policy/';
const DATE = '30.12.2026';
const EMAIL = 'ahmad.habboubah@gmail.com';

// folder, the app's name in German, English and Arabic (one string when it is the same), and its note in the three languages.
// An app can add sections of its own after the note (OWN, by folder) and the date of its own text (OWN_DATE).
const APPS = [
  ['landlord', 'Nebenkosten Vermieter-App', [
    'Die App ist eine Rechenhilfe für die Betriebskostenabrechnung. Sie prüft nicht, was dein Mietvertrag wirksam vereinbart, ob eine Kostenart in deinem Fall umlagefähig ist oder ob eine Frist gewahrt ist. Heiz- und Warmwasserkosten berechnet sie nicht. Du verschickst jede Abrechnung in eigener Verantwortung. Die Regeln der App haben wir aus Gesetzen und Urteilen zusammengetragen; eine Anwältin oder ein Anwalt hat die App nicht geprüft.',
    'The app is a calculation aid for the service charge statement (Betriebskostenabrechnung). It doesn’t check what your lease validly agrees, whether a cost can be charged in your case or whether a deadline is met. It doesn’t calculate heating and hot water. You send every statement on your own responsibility. We gathered the app’s rules from statutes and court rulings; no lawyer has checked the app.',
    'التطبيق أداة حساب لكشف التكاليف التشغيلية (Betriebskostenabrechnung). لا يتحقق مما اتُّفق عليه في عقد الإيجار اتفاقًا صحيحًا، ولا من جواز تحميل نوع من التكاليف في حالتك، ولا من الالتزام بمهلة. ولا يحسب تكاليف التدفئة والماء الساخن. ترسل كل كشف على مسؤوليتك. جمعنا قواعد التطبيق من القوانين وأحكام المحاكم، ولم يراجع التطبيقَ محامٍ.']],
  ['briefwerk', 'Briefwerk', [
    'Die Vorlagen sind Muster. Ob ein Brief zu deinem Fall passt, eine Frist wahrt und richtig ankommt, prüfst du selbst.',
    'The templates are samples. Whether a letter fits your case, meets a deadline and arrives properly is for you to check.',
    'القوالب نماذج. عليك أنت أن تتحقق من أن الرسالة تناسب حالتك وتحفظ المهلة وتصل كما يجب.']],
  ['spartopf', 'Spartopf', [
    'Die App ist ein Haushaltsbuch, keine Finanz-, Anlage- oder Steuerberatung. Kurse und Preise, etwa für Gold, kommen von anderen und können vom Preis abweichen, den du beim Kauf oder Verkauf bekommst.',
    'The app is a budget book, not financial, investment or tax advice. Rates and prices, such as for gold, come from others and can differ from the price you get when you buy or sell.',
    'التطبيق دفتر ميزانية، وليس استشارة مالية أو استثمارية أو ضريبية. الأسعار، مثل سعر الذهب، تأتي من جهات أخرى وقد تختلف عن السعر الذي تحصل عليه عند الشراء أو البيع.']],
  ['password-app', 'KeeHaven', [
    'Deine Passwortdateien liegen bei dir, nicht bei uns. Die App lädt sie nirgends hoch, und wir können nichts wiederherstellen: Ohne Master-Passwort und Schlüsseldatei kommt niemand an deine Daten, auch wir nicht. Mach eigene Sicherungen deiner Datei. Die App arbeitet mit dem KeePass-Dateiformat (KDBX 3.1 und 4.x). Sie ist unabhängig und weder mit KeePass, KeePassXC, KeePassDX, KeePassium oder Strongbox verbunden noch von ihnen empfohlen. Öffnen, Bearbeiten, Speichern, Entsperren mit Biometrie und die automatische Sperre kosten nie etwas.',
    'Your password files are with you, not with us. The app uploads them nowhere, and we can’t restore anything: without your master password and key file nobody gets to your data, not even we. Make your own backups of your file. The app works with the KeePass file format (KDBX 3.1 and 4.x). It is independent and not affiliated with or endorsed by KeePass, KeePassXC, KeePassDX, KeePassium or Strongbox. Opening, editing, saving, biometric unlock and auto-lock are never paid.',
    'ملفات كلمات مرورك عندك لا عندنا. لا يرفعها التطبيق إلى أي مكان، ولا نستطيع استعادة شيء: من دون كلمة المرور الرئيسية وملف المفتاح لا يصل أحد إلى بياناتك، ولا نحن. أعدّ نسخك الاحتياطية من ملفك. يعمل التطبيق بصيغة ملفات KeePass (KDBX 3.1 و 4.x). وهو مستقل، ولا علاقة له بـ KeePass أو KeePassXC أو KeePassDX أو KeePassium أو Strongbox ولا توصية منها. الفتح والتعديل والحفظ والفتح بالبصمة أو الوجه والقفل التلقائي تبقى مجانية دائمًا.']],
  ['codetide', 'Simple 2FA Codes', [
    'Deine Codes und Schlüssel liegen auf deinem Gerät, nicht bei uns. Wir können nichts wiederherstellen. Mach eigene Sicherungen, wo die App das anbietet, und bewahre die Wiederherstellungscodes deiner Konten getrennt vom Handy auf.',
    'Your codes and keys are on your device, not with us. We can’t restore anything. Make your own backups where the app offers them, and keep the recovery codes of your accounts apart from your phone.',
    'رموزك ومفاتيحك على جهازك لا عندنا. لا نستطيع استعادة شيء. أعدّ نسخك الاحتياطية حيث يتيح التطبيق ذلك، واحتفظ برموز الاسترداد لحساباتك بعيدًا عن الهاتف.']],
  ['dabina', 'Family on the Map', [
    'Standorte und Nachrichten können ungenau sein, spät oder gar nicht ankommen, etwa ohne Netz, bei leerem Akku oder wegen der Einstellungen des Handys. Die App ist kein Notruf und kein Sicherheitsdienst und ersetzt keine Aufsicht. Im Notfall ruf 112 oder 110.',
    'Locations and messages can be inaccurate, late or missing, for example without a connection, with an empty battery or because of the phone’s settings. The app is not an emergency service or a security service and doesn’t replace supervision. In an emergency call 112 or 110.',
    'قد تكون المواقع والرسائل غير دقيقة أو متأخرة أو لا تصل، مثلًا عند انقطاع الشبكة أو فراغ البطارية أو بسبب إعدادات الهاتف. التطبيق ليس خدمة طوارئ ولا خدمة أمن ولا يغني عن الإشراف. في الطوارئ اتصل بـ 112 أو 110.']],
  ['augentag', 'Augentag', [
    'Die App ist ein Planer und Tagebuch für den Plan, den die Augenärztin oder der Augenarzt vorgegeben hat. Sie ist kein Medizinprodukt, keine Diagnose, keine Behandlung und kein ärztlicher Rat. Es gilt, was die Praxis sagt.',
    'The app is a planner and diary for the plan your eye doctor set. It is not a medical device, not a diagnosis, not a treatment and not medical advice. What the practice says is what counts.',
    'التطبيق مخطِّط ومفكرة للخطة التي حدّدها طبيب العيون. ليس جهازًا طبيًّا ولا تشخيصًا ولا علاجًا ولا نصيحة طبية. العبرة بما تقوله العيادة.']],
  ['u-kalender', 'U-Kalender', [
    'Die Termine folgen den hinterlegten Empfehlungen mit ihrem Stand. Sie können sich ändern oder für dein Kind anders sein. Es gilt, was die Kinderarztpraxis, das Untersuchungsheft und der Impfpass sagen. Die App ist keine medizinische Beratung.',
    'The dates follow the stored recommendations as of their date. They can change or be different for your child. What the paediatric practice, the check-up booklet and the vaccination record say is what counts. The app is not medical advice.',
    'المواعيد تتبع التوصيات المخزَّنة بتاريخها. قد تتغيّر أو تختلف لطفلك. العبرة بما تقوله عيادة طبيب الأطفال ودفتر الفحوصات ودفتر التطعيم. التطبيق ليس استشارة طبية.']],
  ['tonnenplan', 'Tonnenplan', [
    'Die Termine stammen aus deiner Datei oder deiner Eingabe. Verschiebt die Stadt oder das Entsorgungsunternehmen einen Termin, gilt deren Angabe.',
    'The dates come from your file or your entries. If the town or the waste company moves a date, their information counts.',
    'المواعيد من ملفك أو مما أدخلته. إذا غيّرت البلدية أو شركة النفايات موعدًا فالعبرة بما تعلنه.']],
  ['nofara', 'Syria Flights', [
    'Preise, Zeiten und Verfügbarkeit kommen von anderen und ändern sich laufend. Es gilt das Angebot beim Anbieter im Moment der Buchung. Einreise- und Reisebestimmungen prüfst du selbst.',
    'Prices, times and availability come from others and change all the time. What counts is the provider’s offer at the moment you book. Entry and travel rules are for you to check.',
    'الأسعار والأوقات والتوفر تأتي من جهات أخرى وتتغيّر باستمرار. العبرة بعرض المزوِّد لحظة الحجز. وعليك أن تتحقق بنفسك من شروط الدخول والسفر.']],
  ['fuelapp', 'Tankenblick', [
    'Preise und Öffnungszeiten kommen von anderen und ändern sich laufend. Es gilt der Preis an der Zapfsäule. Bedien die App nicht während der Fahrt.',
    'Prices and opening hours come from others and change all the time. What counts is the price at the pump. Don’t use the app while driving.',
    'الأسعار وأوقات العمل تأتي من جهات أخرى وتتغيّر باستمرار. العبرة بالسعر عند المضخة. لا تستخدم التطبيق أثناء القيادة.']],
  ['pizza-driver-log', 'Fahrtwerk', [
    'Die App hält Aufzeichnungen für dich selbst fest. Sie ist kein Fahrtenbuch im Sinne des Steuerrechts und keine Lohn- oder Steuerabrechnung.',
    'The app keeps records for yourself. It is not a logbook in the sense of German tax law (Fahrtenbuch) and not a payroll or tax statement.',
    'التطبيق يحفظ سجلات لك أنت. ليس دفتر رحلات بالمعنى الضريبي الألماني (Fahrtenbuch) ولا كشف رواتب أو ضرائب.']],
  ['bildklar', 'Bildklar', [
    'Die App schlägt vor, was gelöscht werden könnte. Du entscheidest. Sieh dir die Auswahl vor dem Löschen an: Was gelöscht und nicht mehr im Papierkorb des Geräts ist, lässt sich nicht zurückholen.',
    'The app suggests what could be deleted. You decide. Look at the selection before you delete: what is deleted and no longer in the device’s bin can’t be brought back.',
    'التطبيق يقترح ما يمكن حذفه، والقرار لك. راجع الاختيار قبل الحذف: ما حُذف ولم يعد في سلة الجهاز لا يمكن استرجاعه.']],
  ['storage-analyser', 'Speicherklar', [
    'Die App schlägt vor, was gelöscht werden könnte. Du entscheidest. Sieh dir die Auswahl vor dem Löschen an: Was gelöscht und nicht mehr im Papierkorb des Geräts ist, lässt sich nicht zurückholen.',
    'The app suggests what could be deleted. You decide. Look at the selection before you delete: what is deleted and no longer in the device’s bin can’t be brought back.',
    'التطبيق يقترح ما يمكن حذفه، والقرار لك. راجع الاختيار قبل الحذف: ما حُذف ولم يعد في سلة الجهاز لا يمكن استرجاعه.']],
  ['imagescan-pdf', 'ImageScan PDF', [
    'Texterkennung und Übersetzung können Fehler enthalten. Prüf ein Dokument, bevor du es verschickst, und heb wichtige Originale auf. Eine Unterschrift, die du in der App zeichnest, ist ein Bild und keine qualifizierte elektronische Signatur.',
    'Text recognition and translation can contain errors. Check a document before you send it, and keep important originals. A signature you draw in the app is a picture, not a qualified electronic signature.',
    'قد يخطئ التعرّف على النص والترجمة. راجع المستند قبل إرساله واحتفظ بالأصول المهمة. التوقيع الذي ترسمه في التطبيق صورة وليس توقيعًا إلكترونيًّا مؤهَّلًا.']],
  ['markdown-app', 'Mdheft', [
    'Texte, die die KI-Funktion schreibt, können falsch sein. Prüf sie, bevor du sie verwendest.',
    'Texts written by the AI feature can be wrong. Check them before you use them.',
    'النصوص التي تكتبها ميزة الذكاء الاصطناعي قد تكون خاطئة. راجعها قبل استخدامها.']],
  ['shopping-list', ['Einkaufsliste – ganz einfach', 'Shopping List – Nice & Easy', 'قائمة مشتريات التسوق البسيطة'], null],
  ['proof-of-love', 'Proof of Love', [
    'Die App dient der Unterhaltung. Die „Urteile“ sind Spaß und kein Beweis für irgendetwas.',
    'The app is entertainment. The “verdicts” are fun and prove nothing.',
    'التطبيق للتسلية. «الأحكام» مزاح ولا تثبت شيئًا.']],
];

// Family on the Map shares where children are: who may use it, what parents look after and what the app can't do.
// Written on 31 Dec 2026 from the app as it is (0.1.5), statutes and the stores' rules; not checked by a lawyer.
const OWN_DATE = { dabina: '01.01.2027' };
const ul = (items) => `<ul>\n${items.map((x) => `<li>${x}</li>`).join('\n')}\n</ul>`;
const OWN = {
  dabina: {
    de: [
      ['Wer die App nutzen darf', ul([
        'Eine Familie anlegen darfst du nur, wenn du mindestens 18 Jahre alt bist und Mutter, Vater oder Vormund jedes Kindes bist, das du hinzufügst. Hat noch jemand das Sorgerecht für das Kind, sorgst du dafür, dass diese Person einverstanden ist.',
        'Du nimmst diese Bedingungen an, wenn du eine Familie anlegst oder ihr als Elternteil beitrittst. Für ein Kind nehmen die Eltern sie an.',
        'Die App ist nur für Eltern und ihre eigenen Kinder da. Nutz sie nie, um zu sehen, wo ein anderer Erwachsener ist, etwa eine Partnerin, ein Ex-Partner oder Beschäftigte, und nie ohne das Wissen der Person, deren Standort geteilt wird. Das kann strafbar sein.',
        'Versteck die App nicht, und installier sie nur auf dem Handy deines eigenen Kindes.',
        'Kinder nutzen die App nur, weil ein Elternteil sie hinzugefügt hat. Als Elternteil stimmst du diesen Bedingungen auch für dein Kind zu und erklärst ihm, was die App tut. Dein Kind wird auf seinem Handy selbst gefragt und kann das Teilen jederzeit pausieren oder die Familie verlassen. Das ist so gewollt.',
        'Erfahren wir, dass eine Familie gegen diese Regeln verstößt, dürfen wir sie von unserem Server entfernen.',
      ])],
      ['Worauf du als Elternteil achtest', ul([
        'Die Aufsicht über dein Kind bleibt bei dir. Die App nimmt sie dir nicht ab.',
        'Bewahr den Wiederherstellungscode sicher auf, und sperr die Handys der Familie. Wer ein entsperrtes Handy der Familie oder den Code hat, sieht, was die Familie teilt. Wir können nichts davon lesen, keinen verlorenen Code ersetzen und niemanden für dich aussperren: Ein verlorenes Handy entfernst du selbst in der App aus der Familie.',
        'Füg nur Handys hinzu, die du kennst, und vergleich dabei das Wort, das beide Handys zeigen.',
        'Bevor du die App löschst, verlass die Familie in der App. Sonst bleiben die verschlüsselten Daten deines Handys auf unserem Server.',
      ])],
      ['Was die App nicht kann', ul([
        'Ein Standort kann falsch, alt oder gar nicht da sein, und eine Nachricht kann spät, doppelt oder gar nicht ankommen. Das passiert zum Beispiel ohne Netz, bei leerem Akku, im Stromsparmodus, in Gebäuden, wenn die App ganz beendet oder das Handy aus ist oder wenn eine Erlaubnis fehlt. Darum zeigt jeder Standort sein Alter. Sieh darauf.',
        'Straßennamen, die Karte und Routen kommen von Apple, Google und OpenStreetMap und können falsch sein.',
        'Unser Server und die Dienste von Apple, Google und Cloudflare können ausfallen. Wir sagen nicht zu, dass die App jederzeit erreichbar ist.',
        '„Hol mich ab“ und „Ich bin da“ sind Nachrichten an die Familie, kein Notruf. Die App ruft nie selbst jemanden an.',
        'Entscheide nie allein nach der App, ob es deinem Kind gut geht. Ruf im Zweifel dein Kind an oder sieh nach, und wähl im Notfall 112 oder 110.',
      ])],
      ['Kostenlos, Testversionen und das Ende des Dienstes', '<p>Die App kostet nichts. Du hast keinen Anspruch darauf, dass es sie oder einzelne Funktionen weiter gibt. Stellen wir den Dienst ein, sagen wir das vorher in der App oder auf ihrer Seite im Store, wenn möglich 30 Tage vorher, und löschen danach, was auf unserem Server liegt. Hat sich 12 Monate lang kein Handy einer Familie beim Server gemeldet, löschen wir die Familie mit allem, was dazugehört, vom Server. Testversionen, etwa über TestFlight oder einen Test bei Google Play, können mehr Fehler haben als die fertige App.</p>'],
      ['Wenn du gegen diese Regeln verstößt', '<p>Nutzt du die App entgegen diesen Bedingungen oder dem Gesetz und verlangt deshalb jemand etwas von uns, stellst du uns von diesen Ansprüchen und den angemessenen Kosten der Verteidigung frei, soweit du den Verstoß zu vertreten hast.</p>'],
    ],
    en: [
      ['Who may use the app', ul([
        'You may create a family only if you are at least 18 years old and the parent or legal guardian of every child you add. If someone else has parental responsibility for the child as well, you make sure that they agree.',
        'You accept these terms when you create a family or join one as a parent. For a child, the parents accept them.',
        'The app is only for parents and their own children. Never use it to see where another adult is, such as a partner, a former partner or an employee, and never without the knowledge of the person whose location is shared. That can be a criminal offence.',
        'Don’t hide the app, and install it only on your own child’s phone.',
        'Children use the app only because a parent added them. As a parent you accept these terms for your child as well, and you explain to your child what the app does. Your child is asked on their own phone and can pause sharing or leave the family at any time. That is intended.',
        'If we learn that a family breaks these rules, we may remove it from our server.',
      ])],
      ['What you look after as a parent', ul([
        'Supervising your child stays with you. The app doesn’t do it for you.',
        'Keep the recovery code safe, and lock the family’s phones. Whoever has an unlocked phone of the family, or the code, sees what the family shares. We can’t read any of it, can’t replace a lost code and can’t lock anyone out for you: you remove a lost phone from the family yourself, in the app.',
        'Add only phones you know, and compare the word that both phones show when you do.',
        'Before you delete the app, leave the family in the app. Otherwise your phone’s encrypted data stays on our server.',
      ])],
      ['What the app can’t do', ul([
        'A location can be wrong, old or missing, and a message can come late, twice or not at all. That happens, for example, without a connection, with an empty battery, in power saving mode, inside buildings, when the app was force-closed or the phone is off, or when a permission is missing. That is why every location shows its age. Look at it.',
        'Street names, the map and directions come from Apple, Google and OpenStreetMap and can be wrong.',
        'Our server and the services of Apple, Google and Cloudflare can fail. We don’t promise that the app can be reached at all times.',
        '“Pick me up” and “I’m here” are messages to the family, not an emergency call. The app never calls anyone by itself.',
        'Never decide by the app alone whether your child is all right. If in doubt, call your child or go and look, and in an emergency call 112 or 110, or the emergency number where you are.',
      ])],
      ['Free of charge, test versions and the end of the service', '<p>The app costs nothing. You have no claim that it, or any feature of it, goes on. If we end the service, we say so beforehand in the app or on its store page, 30 days before where possible, and then delete what is on our server. If no phone of a family has contacted the server for 12 months, we delete the family and everything that belongs to it from the server. Test versions, for example through TestFlight or a test on Google Play, can have more faults than the finished app.</p>'],
      ['If you break these rules', '<p>If you use the app against these terms or the law and someone makes a claim against us because of it, you free us from that claim and from the reasonable costs of defending against it, as far as you are responsible for the breach.</p>'],
    ],
    ar: [
      ['من يحق له استخدام التطبيق', ul([
        'لا يحق لك إنشاء عائلة إلا إذا كان عمرك 18 عامًا على الأقل وكنت والد كل طفل تضيفه أو والدته أو الوصي القانوني عليه. وإذا كان لشخص آخر حق الحضانة أو الولاية على الطفل أيضًا، فعليك أن تتأكد من موافقته.',
        'تقبل هذه الشروط عندما تنشئ عائلة أو تنضم إليها بصفتك أحد الوالدين. أما الطفل فيقبلها عنه والداه.',
        'التطبيق للوالدين وأطفالهما فقط. لا تستخدمه أبدًا لمعرفة مكان شخص بالغ آخر، مثل الزوج أو الزوجة أو شريك سابق أو موظف، ولا من دون علم الشخص الذي يُشارَك موقعه. قد يكون ذلك جريمة يعاقب عليها القانون.',
        'لا تُخفِ التطبيق، ولا تثبّته إلا على هاتف طفلك أنت.',
        'يستخدم الأطفال التطبيق فقط لأن أحد الوالدين أضافهم. وبصفتك أحد الوالدين فأنت توافق على هذه الشروط عن طفلك أيضًا، وتشرح له ما يفعله التطبيق. يُسأل طفلك على هاتفه هو، ويستطيع إيقاف المشاركة مؤقتًا أو مغادرة العائلة في أي وقت. وهذا مقصود.',
        'إذا علمنا أن عائلة تخالف هذه القواعد، يحق لنا حذفها من خادمنا.',
      ])],
      ['ما عليك الانتباه له بصفتك أحد الوالدين', ul([
        'رعاية طفلك والإشراف عليه يبقيان مسؤوليتك. التطبيق لا يقوم بذلك عنك.',
        'احفظ رمز الاسترداد في مكان آمن، واقفل هواتف العائلة. من يملك هاتفًا مفتوحًا من هواتف العائلة أو الرمز يرى ما تشاركه العائلة. لا نستطيع نحن قراءة أي شيء منه، ولا تعويض رمز مفقود، ولا منع أحد نيابةً عنك: الهاتف المفقود تزيله أنت من العائلة في التطبيق.',
        'أضف فقط الهواتف التي تعرفها، وقارن عند الإضافة الكلمة التي يعرضها الهاتفان.',
        'قبل أن تحذف التطبيق، غادر العائلة من داخل التطبيق. وإلا تبقى بيانات هاتفك المشفّرة على خادمنا.',
      ])],
      ['ما لا يستطيعه التطبيق', ul([
        'قد يكون الموقع خاطئًا أو قديمًا أو غير موجود، وقد تصل الرسالة متأخرة أو مرتين أو لا تصل أبدًا. يحدث ذلك مثلًا عند انقطاع الشبكة أو فراغ البطارية أو في وضع توفير الطاقة أو داخل المباني أو إذا أُغلق التطبيق نهائيًا أو كان الهاتف مطفأً أو كان أحد الأذونات ناقصًا. لذلك يظهر مع كل موقع وقته. انظر إليه.',
        'أسماء الشوارع والخريطة والطرق تأتي من Apple وGoogle وOpenStreetMap وقد تكون خاطئة.',
        'قد يتعطل خادمنا وخدمات Apple وGoogle وCloudflare. لا نَعِد بأن يكون التطبيق متاحًا في كل وقت.',
        '«أريد من يصطحبني» و«أنا هنا» رسالتان إلى العائلة وليستا نداء طوارئ. التطبيق لا يتصل بأحد من تلقاء نفسه أبدًا.',
        'لا تعتمد أبدًا على التطبيق وحده لتعرف هل طفلك بخير. عند الشك اتصل بطفلك أو اذهب لتتأكد، وفي الطوارئ اتصل بـ 112 أو 110 أو برقم الطوارئ في مكانك.',
      ])],
      ['مجاني، والإصدارات التجريبية، ونهاية الخدمة', '<p>التطبيق مجاني. ليس لك حق في أن يستمر التطبيق أو أي ميزة فيه. إذا أوقفنا الخدمة نعلن ذلك مسبقًا في التطبيق أو في صفحته في المتجر، قبل 30 يومًا إن أمكن، ثم نحذف ما على خادمنا. وإذا لم يتصل أي هاتف من هواتف العائلة بالخادم مدة 12 شهرًا، نحذف العائلة وكل ما يخصها من الخادم. الإصدارات التجريبية، مثلًا عبر TestFlight أو اختبار على Google Play، قد تحتوي على أخطاء أكثر من التطبيق النهائي.</p>'],
      ['إذا خالفت هذه القواعد', '<p>إذا استخدمت التطبيق بما يخالف هذه الشروط أو القانون وطالبنا أحد بشيء بسبب ذلك، فإنك تعفينا من هذه المطالبة ومن التكاليف المعقولة للدفاع ضدها، بقدر ما تكون مسؤولًا عن المخالفة.</p>'],
    ],
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const b = (name) => `<bdi>${esc(name)}</bdi>`;

// The one text: per language the title, the lead and the sections [heading, html]. `note` stands for the app's own section.
const TEXT = {
  de: (name, DATE) => ({
    title: `Nutzungsbedingungen für ${b(name)}`,
    lead: `Stand: ${DATE}. Diese Bedingungen gelten für die App ${b(name)}, die Ahmad Habboubah („wir“) in den App-Stores anbietet.`,
    sections: [
      ['Kurz gesagt', '<p>Die App ist ein Hilfsmittel. Sie hilft dir beim Rechnen, Ordnen, Speichern, Suchen oder Erinnern. Sie ersetzt keine Fachleute und nimmt dir keine Entscheidung ab. Was du mit einem Ergebnis machst, entscheidest und verantwortest du selbst. Prüf jedes Ergebnis, bevor du dich darauf verlässt oder es an andere weitergibst.</p>'],
      ['Keine Beratung', '<p>Die App ist keine Rechtsberatung, Steuerberatung, Finanz- oder Anlageberatung und keine medizinische Beratung, und sie ersetzt keine davon. Wir kennen deinen Einzelfall und deine Eingaben nicht und prüfen sie nicht. Wenn es für dich um viel geht, frag eine Fachperson, zum Beispiel eine Anwältin oder einen Anwalt, eine Steuerberatung, eine Ärztin oder einen Arzt.</p>'],
      ['Was du selbst tun musst', `<ul>
<li><strong>Eingaben prüfen.</strong> Die App arbeitet mit dem, was du eingibst. Ist eine Eingabe falsch oder fehlt etwas, ist auch das Ergebnis falsch.</li>
<li><strong>Ergebnisse prüfen.</strong> Lies durch, was die App berechnet, erstellt oder anzeigt, bevor du es verwendest oder verschickst. Ob etwas in deinem Fall rechtlich zulässig, vollständig und rechtzeitig ist, prüfst du selbst.</li>
<li><strong>Daten sichern.</strong> Speichert die App nur auf deinem Gerät, können die Daten weg sein, wenn das Gerät verloren geht oder du die App löschst. Heb Wichtiges zusätzlich an einem anderen Ort auf, zum Beispiel als Export, PDF oder Sicherungsdatei, wo die App das anbietet.</li>
<li><strong>Aktuell bleiben.</strong> Gesetze, Fristen, Empfehlungen, Termine und Preise ändern sich. Die App kann einen älteren Stand haben. Installiere Updates, und vergleich Wichtiges mit der amtlichen oder ursprünglichen Quelle.</li>
<li><strong>Nicht allein auf Erinnerungen verlassen.</strong> Mitteilungen der App können ausbleiben oder spät kommen, etwa wenn das Gerät sie einschränkt, stumm ist oder keinen Strom hat.</li>
</ul>`],
      ['Was wir zusagen und was nicht', '<p>Wir entwickeln die App sorgfältig und beschreiben sie so, wie sie ist. Wir sagen aber nicht zu, dass sie fehlerfrei ist, dass sie jederzeit läuft oder dass ein Ergebnis von einem Gericht, einer Behörde, dem Finanzamt, einer Versicherung, einem Vermieter, Mieter oder Arbeitgeber anerkannt wird. Kostenlose Funktionen dürfen wir ändern oder einstellen. Deine gesetzlichen Rechte bei Mängeln bleiben bestehen.</p>'],
      ['Daten und Dienste von anderen', '<p>Zeigt die App Angaben, die nicht von uns stammen, zum Beispiel Preise, Zeiten, Termine, Karten oder Empfehlungen von Behörden, können sie falsch, unvollständig oder veraltet sein, und der Dienst dahinter kann ausfallen. Es gilt, was der jeweilige Anbieter oder die jeweilige Stelle selbst sagt.</p>'],
      ['Haftung', `<p>(1) Wir haften ohne Einschränkung für Vorsatz und grobe Fahrlässigkeit, für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit, nach dem Produkthaftungsgesetz, für einen Mangel, den wir arglistig verschwiegen haben, und soweit wir eine Garantie übernommen haben.</p>
<p>(2) Bei leichter Fahrlässigkeit haften wir nur, wenn wir eine wesentliche Pflicht verletzt haben. Das ist eine Pflicht, ohne deren Erfüllung du die App gar nicht wie vereinbart nutzen könntest und auf deren Einhaltung du deshalb vertrauen darfst. Die Haftung ist dann auf den Schaden begrenzt, der bei einer solchen App typisch und vorhersehbar ist.</p>
<p>(3) Im Übrigen haften wir bei leichter Fahrlässigkeit nicht.</p>
<p>(4) Soweit du die App oder eine Funktion unentgeltlich nutzt, haften wir außerhalb der Fälle von Absatz 1 nur für Vorsatz und grobe Fahrlässigkeit.</p>
<p>(5) Bietet die App einen Export oder eine Sicherung an und gehen Daten durch leichte Fahrlässigkeit von uns verloren, haften wir höchstens für den Aufwand, der nötig wäre, um die Daten aus einer Sicherung wiederherzustellen, die du in sinnvollen Abständen selbst gemacht hast. Absatz 1 bleibt unberührt.</p>
<p>(6) Diese Regeln gelten auch für Personen, die uns bei der Arbeit helfen.</p>
<p>(7) Rechte, die dir das Gesetz zwingend gibt, bleiben in jedem Fall bestehen.</p>`],
      'note',
      ['Käufe', '<p>Bietet die App etwas zu kaufen an, läuft der Kauf über Apple oder Google und nach deren Bedingungen. Dort verwaltest, kündigst und widerrufst du ihn auch.</p>'],
      ['Zum Schluss', '<p>Es gilt deutsches Recht. Wohnst du als Verbraucherin oder Verbraucher in einem anderen Land der EU, behältst du den Schutz der zwingenden Vorschriften deines Landes. Ist eine Regel dieser Bedingungen unwirksam, bleiben die anderen gültig. Ändern wir die Bedingungen, ändern wir das Datum oben. Wie die App mit Daten umgeht, steht in ihrer <a href="../">Datenschutzerklärung</a>.</p>'],
    ],
    note: `Hinweis zu ${b(name)}`,
    provider: ['Anbieter', `Ahmad Habboubah. Anschrift und Kontakt stehen im <a href="${SITE}impressum/">Impressum</a>.`],
  }),
  en: (name, DATE) => ({
    title: `Terms of use for ${b(name)}`,
    lead: `Last updated: ${DATE}. These terms apply to the app ${b(name)}, which Ahmad Habboubah (“we”) offers in the app stores.`,
    sections: [
      ['In short', '<p>The app is an aid. It helps you calculate, organise, store, search or remember. It doesn’t replace a professional and it doesn’t make decisions for you. What you do with a result is your decision and your responsibility. Check every result before you rely on it or pass it on to someone else.</p>'],
      ['No advice', '<p>The app is not legal advice, tax advice, financial or investment advice or medical advice, and it replaces none of them. We don’t know your case or what you enter, and we don’t check it. If a lot depends on it, ask a professional, for example a lawyer, a tax adviser or a doctor.</p>'],
      ['What you have to do yourself', `<ul>
<li><strong>Check what you enter.</strong> The app works with what you enter. If an entry is wrong or something is missing, the result is wrong too.</li>
<li><strong>Check the results.</strong> Read what the app calculates, creates or shows before you use or send it. Whether something is lawful, complete and in time in your case is for you to check.</li>
<li><strong>Keep your own copies.</strong> If the app stores data only on your device, the data can be gone when the device is lost or you delete the app. Keep what matters in a second place as well, for example as an export, a PDF or a backup file, where the app offers one.</li>
<li><strong>Stay up to date.</strong> Laws, deadlines, recommendations, dates and prices change. The app can be behind. Install updates, and compare what matters with the official or original source.</li>
<li><strong>Don’t rely on reminders alone.</strong> The app’s notifications can fail or come late, for example when the device limits them, is muted or has no power.</li>
</ul>`],
      ['What we promise and what we don’t', '<p>We build the app with care and describe it as it is. We don’t promise that it is free of errors, that it runs at all times, or that a result will be accepted by a court, an authority, the tax office, an insurer, a landlord, a tenant or an employer. We may change or end free features. Your statutory rights in case of defects remain.</p>'],
      ['Data and services of others', '<p>If the app shows information that doesn’t come from us, for example prices, times, dates, maps or recommendations of authorities, it can be wrong, incomplete or out of date, and the service behind it can fail. What the provider or authority itself says is what counts.</p>'],
      ['Liability', `<p>(1) We are liable without limit for intent and gross negligence, for injury to life, body or health, under the German Product Liability Act (Produkthaftungsgesetz), for a defect we fraudulently concealed, and as far as we gave a guarantee.</p>
<p>(2) For slight negligence we are liable only if we breached an essential duty. That is a duty without which you couldn’t use the app as agreed at all, and on which you may therefore rely. Liability is then limited to the damage that is typical and foreseeable for such an app.</p>
<p>(3) Otherwise we are not liable for slight negligence.</p>
<p>(4) As far as you use the app or a feature free of charge, we are liable, outside the cases of paragraph 1, only for intent and gross negligence.</p>
<p>(5) If the app offers an export or a backup and data is lost through slight negligence on our side, we are liable at most for the effort it would take to restore the data from a backup that you made yourself at sensible intervals. Paragraph 1 remains unaffected.</p>
<p>(6) These rules also apply to people who help us with our work.</p>
<p>(7) Rights that the law gives you and that can’t be excluded remain in every case.</p>`],
      'note',
      ['Purchases', '<p>If the app offers something to buy, the purchase runs through Apple or Google and under their terms. That is also where you manage, cancel and withdraw from it.</p>'],
      ['Finally', '<p>German law applies. If you are a consumer living in another EU country, you keep the protection of the mandatory rules of your country. If one rule of these terms is invalid, the others stay valid. When we change the terms, we change the date above. How the app handles data is in its <a href="../">privacy policy</a>.</p>'],
    ],
    note: `Note on ${b(name)}`,
    provider: ['Provider', `Ahmad Habboubah. Address and contact are in the <a href="${SITE}impressum/">legal notice (Impressum)</a>.`],
  }),
  ar: (name, DATE) => ({
    title: `شروط استخدام ${b(name)}`,
    lead: `آخر تحديث: ${DATE}. تسري هذه الشروط على تطبيق ${b(name)} الذي يقدّمه Ahmad Habboubah («نحن») في متاجر التطبيقات.`,
    sections: [
      ['باختصار', '<p>التطبيق أداة مساعدة. يساعدك على الحساب أو التنظيم أو الحفظ أو البحث أو التذكّر. لا يغني عن المختصين ولا يتخذ القرار عنك. ما تفعله بالنتيجة قرارك ومسؤوليتك. راجع كل نتيجة قبل أن تعتمد عليها أو ترسلها إلى غيرك.</p>'],
      ['ليس استشارة', '<p>التطبيق ليس استشارة قانونية أو ضريبية أو مالية أو استثمارية أو طبية، ولا يغني عن أي منها. لا نعرف حالتك ولا ما تدخله، ولا نراجعه. إذا كان الأمر مهمًّا لك فاسأل مختصًّا، مثل محامٍ أو مستشار ضريبي أو طبيب.</p>'],
      ['ما عليك أن تفعله بنفسك', `<ul>
<li><strong>راجع ما تدخله.</strong> التطبيق يعمل بما تدخله. إذا كان الإدخال خاطئًا أو ناقصًا فالنتيجة خاطئة أيضًا.</li>
<li><strong>راجع النتائج.</strong> اقرأ ما يحسبه التطبيق أو ينشئه أو يعرضه قبل أن تستخدمه أو ترسله. وعليك أنت أن تتحقق من أن الأمر في حالتك قانوني وكامل وفي موعده.</li>
<li><strong>احتفظ بنسخك.</strong> إذا كان التطبيق يحفظ البيانات على جهازك فقط، فقد تضيع البيانات إذا ضاع الجهاز أو حذفت التطبيق. احفظ المهم في مكان آخر أيضًا، مثل ملف تصدير أو PDF أو نسخة احتياطية، حيث يتيح التطبيق ذلك.</li>
<li><strong>ابقَ على اطّلاع.</strong> القوانين والمهل والتوصيات والمواعيد والأسعار تتغيّر. قد يكون التطبيق على وضع أقدم. ثبّت التحديثات، وقارن المهم بالمصدر الرسمي أو الأصلي.</li>
<li><strong>لا تعتمد على التذكيرات وحدها.</strong> قد لا تصل إشعارات التطبيق أو تتأخر، مثلًا إذا قيّدها الجهاز أو كان صامتًا أو بلا شحن.</li>
</ul>`],
      ['ما نَعِد به وما لا نَعِد به', '<p>نطوّر التطبيق بعناية ونصفه كما هو. لكننا لا نَعِد بأن يكون خاليًا من الأخطاء، ولا بأن يعمل في كل وقت، ولا بأن تقبل النتيجةَ محكمةٌ أو جهة رسمية أو مصلحة الضرائب أو شركة تأمين أو مؤجّر أو مستأجر أو صاحب عمل. يحق لنا تغيير الميزات المجانية أو إيقافها. حقوقك القانونية عند وجود عيب تبقى قائمة.</p>'],
      ['بيانات وخدمات من جهات أخرى', '<p>إذا عرض التطبيق معلومات ليست منّا، مثل الأسعار والأوقات والمواعيد والخرائط وتوصيات الجهات الرسمية، فقد تكون خاطئة أو ناقصة أو قديمة، وقد تتعطل الخدمة التي تقدّمها. العبرة بما تقوله الجهة المقدِّمة نفسها.</p>'],
      ['المسؤولية', `<p>(1) نتحمّل المسؤولية دون حدّ عن العمد والإهمال الجسيم، وعن الأضرار الناتجة عن المساس بالحياة أو الجسد أو الصحة، وبموجب قانون المسؤولية عن المنتجات الألماني (Produkthaftungsgesetz)، وعن عيب أخفيناه بسوء نية، وبقدر ما قدّمنا ضمانًا.</p>
<p>(2) في حالة الإهمال البسيط لا نتحمّل المسؤولية إلا إذا أخللنا بالتزام أساسي، وهو التزام لا يمكنك من دونه أن تستخدم التطبيق كما اتُّفق عليه أصلًا، ولذلك يحق لك أن تعتمد على الوفاء به. وتقتصر المسؤولية عندئذ على الضرر المعتاد والمتوقَّع في تطبيق كهذا.</p>
<p>(3) فيما عدا ذلك لا نتحمّل المسؤولية عن الإهمال البسيط.</p>
<p>(4) بقدر ما تستخدم التطبيق أو ميزة فيه مجانًا، لا نتحمّل المسؤولية، خارج حالات الفقرة 1، إلا عن العمد والإهمال الجسيم.</p>
<p>(5) إذا كان التطبيق يتيح تصديرًا أو نسخة احتياطية وضاعت بيانات بسبب إهمال بسيط منّا، فمسؤوليتنا لا تتجاوز الجهد اللازم لاستعادة البيانات من نسخة احتياطية أعددتها بنفسك على فترات معقولة. وتبقى الفقرة 1 سارية.</p>
<p>(6) تسري هذه القواعد أيضًا على من يساعدنا في عملنا.</p>
<p>(7) الحقوق التي يمنحك إياها القانون ولا يجوز استبعادها تبقى قائمة في كل حال.</p>`],
      'note',
      ['المشتريات', '<p>إذا عرض التطبيق شيئًا للشراء، يتم الشراء عبر Apple أو Google ووفق شروطهما. وهناك أيضًا تديره وتلغيه وتتراجع عنه.</p>'],
      ['أخيرًا', '<p>يسري القانون الألماني. إذا كنت مستهلكًا تقيم في بلد آخر من الاتحاد الأوروبي فإنك تحتفظ بحماية القواعد الإلزامية في بلدك. إذا كان أحد هذه الشروط باطلًا بقيت البقية سارية. عند تغيير الشروط نغيّر التاريخ أعلاه. طريقة تعامل التطبيق مع البيانات مذكورة في <a href="../">سياسة الخصوصية</a> الخاصة به.</p>'],
    ],
    note: `ملاحظة على ${b(name)}`,
    provider: ['مقدّم التطبيق', `Ahmad Habboubah. العنوان وبيانات الاتصال في <a href="${SITE}impressum/">صفحة Impressum</a>.`],
  }),
};

const LANGS = ['de', 'en', 'ar'];
const HEAD = (title, description) => `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<!-- Written by terms.mjs: change the text there, then run node terms.mjs. -->
<style>
  :root { color-scheme: light dark; }
  body { margin: 0 auto; max-width: 42rem; padding: 1.5rem 1.25rem 3rem; font: 1rem/1.55 system-ui, -apple-system, "Segoe UI", sans-serif; overflow-wrap: anywhere; }
  nav { display: flex; flex-wrap: wrap; gap: .25rem 1.25rem; }
  nav a { padding: .7rem 0; }
  article { border-top: 1px solid #8886; margin-top: 2rem; padding-top: 1rem; }
  h2 { font-size: 1.5rem; line-height: 1.25; } h3 { font-size: 1.1rem; margin: 1.75rem 0 .5rem; }
  p { margin: .5rem 0; } li { margin: .35rem 0; }
</style>
</head>
<body>
<nav><a href="#de" lang="de">Deutsch</a><a href="#en" lang="en">English</a><a href="#ar" lang="ar">العربية</a></nav>
`;
const article = (lang, body) => `\n<article id="${lang}" lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">\n${body}\n</article>\n`;
const nameIn = (name, i) => (Array.isArray(name) ? name[i] : name);

function page(folder, name, notes) {
  const articles = LANGS.map((lang, i) => {
    const t = TEXT[lang](nameIn(name, i), OWN_DATE[folder] ?? DATE);
    let n = 0;
    const sections = t.sections
      .flatMap((s) => (s === 'note' ? [notes && [t.note, `<p>${esc(notes[i])}</p>`], ...(OWN[folder]?.[lang] ?? [])] : [s]))
      .filter(Boolean)
      .map(([heading, html]) => `<h3>${++n}. ${heading}</h3>\n${html}`);
    return article(lang, `<h2>${t.title}</h2>\n<p>${t.lead}</p>\n\n${sections.join('\n\n')}\n\n<h3>${t.provider[0]}</h3>\n<p>${t.provider[1]}</p>\n<p><a href="mailto:${EMAIL}">${EMAIL}</a></p>`);
  });
  const de = nameIn(name, 0), en = nameIn(name, 1);
  return `${HEAD(`${esc(de)}: Nutzungsbedingungen · Terms of use · شروط الاستخدام`, `Nutzungsbedingungen und Haftung für die App ${esc(de)}. Terms of use and liability for the app ${esc(en)}.`)}${articles.join('')}</body>\n</html>\n`;
}

for (const [folder, name, notes] of APPS) {
  fs.mkdirSync(`${folder}/terms`, { recursive: true });
  fs.writeFileSync(`${folder}/terms/index.html`, page(folder, name, notes));
}

// The page that lists them: the address older store texts and policies name.
const LIST = {
  de: ['Nutzungsbedingungen', `Stand: ${DATE}. Jede App von Ahmad Habboubah hat ihre eigenen Nutzungsbedingungen. Sie sagen, wofür die App da ist, was du selbst prüfen musst und wie weit wir haften.`],
  en: ['Terms of use', `Last updated: ${DATE}. Every app by Ahmad Habboubah has its own terms of use. They say what the app is for, what you have to check yourself and how far we are liable.`],
  ar: ['شروط الاستخدام', `آخر تحديث: ${DATE}. لكل تطبيق من تطبيقات Ahmad Habboubah شروط استخدام خاصة به. تبيّن الغرض من التطبيق، وما عليك أن تراجعه بنفسك، وحدود مسؤوليتنا.`],
};
const list = LANGS.map((lang, i) => article(lang, `<h2>${LIST[lang][0]}</h2>\n<p>${LIST[lang][1]}</p>\n<ul>\n${APPS.map(([folder, name]) => `<li><a href="../${folder}/terms/#${lang}">${b(nameIn(name, i))}</a></li>`).join('\n')}\n</ul>\n<p><a href="${SITE}impressum/">Impressum</a></p>`));
fs.writeFileSync('terms/index.html', `${HEAD('Nutzungsbedingungen · Terms of use · شروط الاستخدام — Ahmad Habboubah', 'Nutzungsbedingungen der Apps von Ahmad Habboubah. Terms of use of the apps by Ahmad Habboubah.')}${list.join('')}</body>\n</html>\n`);
console.log(`${APPS.length} terms pages and the list written.`);
