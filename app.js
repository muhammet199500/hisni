
// الآيات (٧٥، ٧٦) بالرسم العثماني من المكتبة الشاملة (رواية حفص)، وسائر النص من الكتاب.
// مصدر النص العربي: حصن المسلم من أذكار الكتاب والسنة — سعيد بن علي بن وهف القحطاني، الباب ٢٧ (المكتبة الشاملة، كتاب 31307)، مقابَل بـ hisnmuslim.com/api/ar/27.json
// مصدر التركي: Hisnu'l-Muslim (Kur'an ve Sünnetteki Zikirlerden Müslümanın Sığınağı) — Message of the Two Holy Mosques (risala.prh.gov.sa)، IslamHouse 2846936، ص٤٩–٦٤
// list: m = الصباح، e = المساء، b = كلاهما
const ITEMS = [
{ id:75, list:'b', count:1,
  ar:"أَعُوذُ بِاللَّهِ مِنَ الشَّيطَانِ الرَّجِيمِ ﴿ٱللَّهُ لَاۤ إِلَٰهَ إِلَّا هُوَ ٱلۡحَیُّ ٱلۡقَیُّومُۚ لَا تَأۡخُذُهُۥ سِنَةࣱ وَلَا نَوۡمࣱۚ لَّهُۥ مَا فِی ٱلسَّمَٰوَٰتِ وَمَا فِی ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِی یَشۡفَعُ عِندَهُۥۤ إِلَّا بِإِذۡنِهِۦۚ یَعۡلَمُ مَا بَیۡنَ أَیۡدِیهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا یُحِیطُونَ بِشَیۡءࣲ مِّنۡ عِلۡمِهِۦۤ إِلَّا بِمَا شَاۤءَۚ وَسِعَ كُرۡسِیُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَا یَءُودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِیُّ ٱلۡعَظِیمُ ۝٢٥٥﴾",
  tr:"Eûzu billâhi mine’ş-şeytâni’r-racîm (Kovulmuş Şeytan'ın şerrinden Allah'a sığınırım.)\n(Allah; O'ndan başka hakkıyla ibadete layık hiçbir hak ilâh olmayandır; Hayy'dır (diridir); Kayyûm'dur. (kendi zâtıyla kâimdir.) O'nu ne bir uyuklama, ne de bir uyku tutar. Göklerde ve yerde ne varsa hepsi O'nundur. İzni olmadan, O'nun yanında kim şefaat edebilir? Onların önünde ve arkasında olan her şeyi bilir. Onlar ise, O'nun dilediği kadarından başka ilminden hiçbir şey kavrayamazlar. O'nun Kürsü'sü gökleri ve yeri kaplamıştır. Onların her ikisini de görüp gözetmek O'na ağır gelmez. O; çok yücedir, çok büyüktür.) [Bakara Suresi: 255]",
  fadlAr:'من قالها حين يصبح أُجير من الجن حتى يمسي، ومن قالها حين يمسي أُجير منهم حتى يصبح.',
  srcAr:'سورة البقرة، الآية: ٢٥٥. أخرجه الحاكم، ١/ ٥٦٢، وصححه الألباني في صحيح الترغيب والترهيب، ١/ ٢٧٣، وعزاه إلى النسائي، والطبراني، وقال: ((إسناد الطبراني جيد)).',
  fadlTr:'Her kim bunu sabaha ulaştığı vakit söylerse, akşam oluncaya kadar cinlerden korunur. Yine her kim bunu akşama ulaştığı vakit söylerse, sabah oluncaya kadar onlardan korunur.',
  srcTr:'Hâkim rivayet etmiştir (1/562). El-Elbânî, Sahîhu’t-Tergîb ve’t-Terhîb’de (1/273) hadisin sahih olduğunu belirtmiş, onu Nesâî ve Taberânî’ye nispet etmiş ve şöyle demiştir: "Taberânî’nin isnadı ceyyiddir."' },

{ id:76, list:'b', count:3,
  arParts:["⟦بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِیمِ⟧ ﴿قُلۡ هُوَ ٱللَّهُ أَحَدٌ ۝١ ٱللَّهُ ٱلصَّمَدُ ۝٢ لَمۡ یَلِدۡ وَلَمۡ یُولَدۡ ۝٣ وَلَمۡ یَكُن لَّهُۥ كُفُوًا أَحَدُۢ ۝٤﴾", "⟦بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِیمِ⟧ ﴿قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ ۝١ مِن شَرِّ مَا خَلَقَ ۝٢ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝٣ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِی ٱلۡعُقَدِ ۝٤ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ۝٥﴾", "⟦بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِیمِ⟧ ﴿قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝١ مَلِكِ ٱلنَّاسِ ۝٢ إِلَٰهِ ٱلنَّاسِ ۝٣ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ۝٤ ٱلَّذِی یُوَسۡوِسُ فِی صُدُورِ ٱلنَّاسِ ۝٥ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ ۝٦﴾"],
  noteAr:'(ثلاثَ مرَّاتٍ)', noteTr:'(Üç kere okunur.)',
  trParts:[
   "(De ki: O Allah birdir. 1 Allah Samed'dir. 2 Doğurmamıştır, doğurulmamıştır. 3 O'nun hiçbir dengi yoktur. 4) [İhlâs Suresi: 1-4 Ayetler].",
   "(De ki: Ben, sabahın Rabbine sığınırım. 1 Yarattığı varlıkların şerrinden. 2 Karanlığı çöktüğü zaman gecenin şerrinden. 3 Düğümlere üfleyenlerin şerrinden. 4 Haset ettiği zaman hasetçinin şerrinden. 5) [Felâk Suresi: 1-5 Ayetler].",
   "(De ki: İnsanların Rabbine sığınırım. 1 İnsanların hükümdarına. 2 İnsanların ilahına. 3 Sinsi/(Allah anıldığında geri kaçan) vesvesecinin şerrinden. 4 Ki o, insanların göğüslerine vesvese verir. 5 Gerek cinlerden, gerek insanlardan (olur). 6) [Nâs Suresi: 1-6 Ayetler]"],
  fadlAr:'من قالها ثلاث مرات حين يصبح وحين يمسي كفته من كل شيء.',
  srcAr:'أخرجه أبو داود، ٤/ ٣٢٢، برقم ٥٠٨٢، والترمذي، ٥/ ٥٦٧، برقم ٣٥٧٥، وانظر: صحيح الترمذي، ٣/ ١٨٢.',
  fadlTr:'Kim bunları sabahladığı ve akşamladığı zaman üç defa söylerse, ona her şeye karşı yeterli gelir.',
  srcTr:"Ebû Dâvûd, (4/322), hadis no: (5082); Tirmizî, (5/567), hadis no: (3575). Bkz: Sahîhu't-Tirmizî, (3/182)." },

{ id:77, list:'b', count:1,
  arM:'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
  arE:'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ، وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ، وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
  trM:"Biz Allah'ın kulu olarak sabahladık. Bütün mülk de Allah’ın olarak sabahladı. Hamt Allah’a mahsustur. Allah’tan başka hak ilah yoktur. O tektir, O’nun ortağı yoktur. Mülk O’nundur. Hamt O’nadır. O her şeye kadirdir. Rabbim! Bu günde bulunanın hayırlısını ve bundan sonra olacak olanın da hayırlısını senden isterim. Bu günde olanın şerrinden ve bundan sonra olacak olanın da şerrinden sana sığınırım. Rabbim! Tembellikten, kocamaktan ve bunamaktan sana sığınırım. Rabbim! Cehennem'deki azaptan ve kabirdeki azaptan sana sığınırım.",
  trE:"Biz Allah'ın kulu olarak geceledik. Bütün mülk de Allah’ın olarak geceledi. Hamt Allah’a mahsustur. Allah’tan başka hak ilah yoktur. O tektir, O’nun ortağı yoktur. Mülk O’nundur. Hamt O’nadır. O her şeye kadirdir. Rabbim! Senden bu gecedeki hayrı ve bundan sonraki gecelerdeki hayrı isterim. Bu gecedeki şerden ve bundan sonraki gecelerdeki şerden Sana sığınırım. Rabbim! Tembellikten, kocamaktan ve bunamaktan sana sığınırım. Rabbim! Cehennem'deki azaptan ve kabirdeki azaptan sana sığınırım.",
  srcAr:'مسلم، ٤/ ٢٠٨٨، برقم ٢٧٢٣.', srcTr:'Müslim (4/2088), hadis no: (2723) rivayet etmiştir.' },

{ id:78, list:'b', count:1,
  arM:'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
  arE:'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ',
  trM:"Allah'ım! Senin lütfunla sabaha ulaştık, senin lütfunla akşama erdik.. Sen isteyince dirilir, bizi yaşatan da öldüren de sensin, diriliş sonrası dönüş sanadır.",
  trE:"Allah'ım! Senin lütfunla akşama ulaştık, senin lütfunla sabaha erdik. Bizi yaşatan da öldüren de sensin, dönüş sanadır.",
  srcAr:'الترمذي، ٥/ ٤٦٦، برقم ٣٣٩١، وانظر: صحيح الترمذي ٣/ ١٤٢.', srcTr:'Tirmizî (5/466), hadis no: (3391). Bkz: Sahîh-i Tirmizî (3/142).' },

{ id:79, list:'b', count:1,
  ar:'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنوبَ إِلاَّ أَنْتَ',
  tr:"Allah’ım! Sen benim Rabbimsin. Senden başka hak ilah yoktur. Beni sen yarattın ve ben senin kulunum. Gücüm yettiğince sana verdiğim söz ve vaat üzereyim. Yaptıklarımın şerrinden sana sığınırım. Üzerime olan nimetini, günahlarımı kabul ve itiraf ediyorum. Beni bağışla. Şüphesiz günahları ancak sen bağışlarsın.",
  fadlAr:'من قالها موقناً بها حين يمسي، فمات من ليلته دخل الجنة، وكذلك إذا أصبح.',
  srcAr:'أبوء: أقر وأعترف. — أخرجه البخاري، ٧/ ١٥٠، برقم ٦٣٠٦.',
  fadlTr:"Her kim bunu akşamleyin gönülden inanarak okur da o gece ölürse Cennet'e girer. Sabahleyin de durum böyledir.",
  srcTr:'“Kabul ve itiraf ediyorum”: İkrar ve itiraf ediyorum. — Buhârî, (7/150), hadis no: (6306).' },

{ id:80, list:'b', count:4,
  arM:'اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتِكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ',
  arE:'اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتِكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ',
  noteAr:'(أربعَ مَرَّاتٍ)', noteTr:'Dört kere okunur.',
  trM:"Allah'ım! Senden başka hak ilah olmadığına, tek olup ortağının da bulunmadığına ve Muhammed'in de senin kulun ve rasûlün olduğuna; seni, Arş'ını taşıyanları, meleklerini ve tüm yarattıklarını şahit tutarak sabahladım.",
  trE:"Allah'ım! Senden başka hak ilah olmadığına, tek olup ortağının da bulunmadığına ve Muhammed'in de senin kulun ve rasûlün olduğuna; seni, Arş'ını taşıyanları, meleklerini ve tüm yarattıklarını şahit tutarak akşamladım.",
  fadlAr:'من قالها حين يصبح، أو يمسي أربع مرات، أعتقه اللَّه من النار.',
  srcAr:'أخرجه أبو داود، ٤/ ٣١٧، برقم ٥٠٧١، والبخاري في الأدب المفرد، برقم ١٢٠١، والنسائي في عمل اليوم والليلة، برقم ٩، وابن السني، برقم ٧٠، وحسّن سماحة الشيخ ابن باز ﵀ إسناد النسائي، وأبي داود، في تحفة الأخيار، ص٢٣.',
  fadlTr:'Kim bu zikri sabaha veya akşama ulaştığı vakit dört kere söylerse, Allah onu ateşten azat eder.',
  srcTr:"Ebû Dâvûd (4/317), hadis no: (5071), Buhârî el-Edebü'l-Müfred'de hadis no: (1201), Nesâî Amelü'l-Yevm ve'l-Leyle'de hadis no: (9) ve İbnü's-Sünnî hadis no: (70) rivayet etmiştir. Faziletli Şeyh İbn Bâz -rahimehullah- Tuhfetü'l-Ahyâr'da (s. 23) Nesâî ve Ebû Dâvûd'un isnadını hasen kabul etmiştir." },

{ id:81, list:'b', count:1,
  arM:'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ',
  arE:'اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ',
  trM:"Allah'ım! Benimle veya mahlukatından herhangi biriyle hangi nimet sabaha ermişse bu sadece sendendir. Senin ortağın yoktur, hamt sanadır, şükür sanadır.",
  trE:"Allah'ım! Bu akşama benimle veya yaratmış olduğun kullarından herhangi biriyle ulaşan her nimet yalnızca sendendir. Senin hiçbir ortağın yoktur, hamt sana mahsustur, şükür de sanadır.",
  fadlAr:'من قالها حين يصبح فقد أدَّى شكر يومه، ومن قالها حين يمسي فقد أدَّى شكر ليلته.',
  srcAr:'أخرجه أبو داود، ٤/ ٣١٨، برقم ٥٠٧٥، والنسائي في عمل اليوم والليلة، برقم ٧، وابن السني، برقم ٤١، وابن حبان، ((موارد)) برقم ٢٣٦١، وحسّن ابن باز ﵀ إسناده في تحفة الأخيار، ص٢٤.',
  fadlTr:'Kim bunu sabaha erdiği zaman söylerse, o günkü şükür borcunu ödemiş olur. Kim de bunu akşama erince söylerse, o da o geceki şükür borcunu eda etmiş olur.',
  srcTr:'Ebû Dâvûd, (4/318), hadis no: (5075); en-Nesâî, Amelu’l-Yevm ve’l-Leyle, hadis no: (7); İbnu’s-Sünnî, hadis no: (41); İbn Hibbân, ((Mevârid)), hadis no: (2361). İbn Bâz -rahimehullah- Tuhfetu’l-Ahyâr’da (s. 24) senedini hasen kabul etmiştir.' },

{ id:82, list:'b', count:3,
  ar:'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ القَبْرِ، لاَ إِلَهَ إِلاَّ أَنْتَ',
  noteAr:'(ثلاثَ مرَّاتٍ)', noteTr:'Üç kere okunur.',
  tr:"Allah'ım! Bedenime afiyet ver. Allah'ım! Kulağıma afiyet ver. Allah'ım! Gözüme afiyet ver. Senden başka hak ilah yoktur. Allah'ım! Küfürden ve fakirlikten sana sığınırım. Kabir azabından da sana sığınırım. Senden başka hak ilah yoktur.",
  srcAr:'أبو داود، ٤/ ٣٢٤، برقم ٥٠٩٢، وأحمد، ٥/ ٤٢، برقم ٢٠٤٣٠، والنسائي في عمل اليوم والليلة، برقم ٢٢، وابن السني، برقم ٦٩، والبخاري في الأدب المفرد، برقم ٧٠١، وحسّن العلامة ابن باز ﵀ إسناده في تحفة الأخيار، ص٢٦.',
  srcTr:"Ebû Dâvûd (4/324), hadis no: (5092), İmam Ahmed (5/42), hadis no: (20430), Nesâî, Amelü'l-Yevm ve'l-Leyle'de, hadis no: (22), İbnü's-Sünnî, hadis no: (69) ve Buhârî, el-Edebü'l-Müfred'de, hadis no: (701) rivayet etmişlerdir ve büyük âlim İbn Bâz rahimehullah, Tuhfetü'l-Ahyâr isimli eserinde (s.26) isnadının hasen olduğunu söylemiştir." },

{ id:83, list:'b', count:7,
  ar:'حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيهِ تَوَكَّلتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
  noteAr:'(سَبْعَ مَرّاتٍ)', noteTr:'Yedi defa.',
  tr:"Allah bana yeter. O'ndan başka hak ilah yoktur. Ben sadece O'na güvenip dayanırım. O yüce Arş'ın sahibidir.",
  fadlAr:'من قالها حين يصبح وحين يمسي سبع مرات كفاه اللَّه ما أهمّه من أمر الدنيا والآخرة.',
  srcAr:'أخرجه ابن السني، برقم ٧١ مرفوعاً، وأبو داود موقوفاً، ٤/ ٣٢١، برقم ٥٠٨١، وصحّح إسناده شعيب وعبد القادر الأرناؤوط. انظر: زاد المعاد ٢/ ٣٧٦.',
  fadlTr:'Kim bunu sabaha ve akşama eriştiği vakit yedişer defa söylerse, Allah ona sıkıntı olan dünya ve ahiret işlerinde ona yeter.',
  srcTr:"İbn Sünnî merfû olarak hadis no: (71) ve Ebû Dâvûd mevkuf olarak (4/321), hadis no: (5081) rivayet etmiştir. Şuayb ve Abdulkadir el-Arnaût, isnadının sahih olduğunu söylemişlerdir. Bkz: Zâdü'l-Meâd (2/376)." },

{ id:84, list:'b', count:1,
  ar:'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ: فِي دِينِي وَدُنْيَايَ وَأَهْلِي، وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَينِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي',
  tr:"Allah'ım! Dünya ve ahirette senden af ve âfiyet dilerim. Allahım! Dinim, dünyam, ailem ve malım hakkında senden af ve âfiyet dilerim. Allah'ım! Ayıplarımı gizle ve beni korkularımdan emin kıl. Allah'ım! Beni önümden, arkamdan, sağımdan, solumdan ve üstümden (gelecek belâlara karşı) koru. Altımdan yere batırılarak helak edilmekten senin azametine sığınırım.",
  srcAr:'أبو داود، برقم ٥٠٧٤، وابن ماجه، برقم ٣٨٧١، وانظر: صحيح ابن ماجه، ٢/ ٣٣٢.', srcTr:'Ebû Dâvûd, hadis no: (5074), İbn Mâce, hadis no: (3871). Bkz: Sahîh-i İbn Mâce (2/332).' },

{ id:85, list:'b', count:1,
  ar:'اللَّهُمَّ عَالِمَ الغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطانِ وَشَرَكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ',
  tr:"Ey gizliyi ve açığı bilen, göklerin ve yerin yaratıcısı, her şeyin Rabbi ve sahibi olan Allah'ım! Senden başka hiçbir hak ilah olmadığına şahitlik ederim. Nefsimin şerrinden, Şeytan'ın şerrinden ve tuzağından, nefsime kötülük etmekten veya o kötülüğü bir Müslümana götürmekten sana sığınırım.",
  srcAr:'الترمذي، برقم ٣٣٩٢، وأبو داود، برقم ٥٠٦٧. وانظر: صحيح الترمذي، ٣/ ١٤٢.', srcTr:"Tirmizî hadis no: (3392) ve Ebû Dâvûd hadis no: (5067) rivayet etmiştir. Bkz: Sahîh-i Tirmizî'ye (3/142)." },

{ id:86, list:'b', count:3,
  ar:'بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلاَ فِي السّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
  noteAr:'(ثلاثَ مرَّاتٍ)', noteTr:'Üç kere okunur.',
  tr:'Yerde de gökte de O’nun ismiyle birlikte hiçbir şeyin zarar veremeyeceği Allah’ın adıyla. O, her şeyi işitendir, her şeyi bilendir.',
  fadlAr:'من قالها ثلاثاً إذا أصبح، وثلاثاً إذا أمسى لم يضره شيء.',
  srcAr:'أخرجه أبو داود، ٤/ ٣٢٣، برقم، ٥٠٨٨، والترمذي، ٥/ ٤٦٥، برقم ٣٣٨٨، وابن ماجه، برقم ٣٨٦٩، وأحمد، برقم ٤٤٦. وانظر: صحيح ابن ماجه، ٢/ ٣٣٢، وحسّن إسناده العلامة ابن باز ﵀ في تحفة الأخيار، ص٣٩.',
  fadlTr:'Kim bu zikri sabaha ulaştığı vakit üç kere ve akşama ulaştığı vakit üç kere söylerse, ona hiçbir şey zarar veremez.',
  srcTr:"Ebû Dâvûd (4/323), hadis no: (5088), Tirmizî (5/465), hadis no: (3388), İbn Mâce, hadis no: (3869) ve Ahmed, hadis no: (446) rivayet etmişlerdir. Bkz: Sahih-i İbn Mâce (2/332). Allâme İbn Bâz -rahimehullah- Tuhfetu'l-Ahyâr'da (s. 39) isnadının hasen olduğunu söylemiştir." },

{ id:87, list:'b', count:3,
  ar:'رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ ﷺ نَبِيّاً',
  noteAr:'(ثلاثَ مرَّاتٍ)', noteTr:'Üç kere okunur.',
  tr:"Rab olarak Allah'tan razı oldum, din olarak İslam'dan razı oldum, Peygamber olarak Muhammed -sallallahu aleyhi ve sellem-'den razı oldum.",
  fadlAr:'من قالها ثلاثاً حين يصبح وثلاثاً حين يمسي كان حقاً على اللَّه أن يرضيه يوم القيامة.',
  srcAr:'أحمد، ٤/ ٣٣٧، برقم ١٨٩٦٧، والنسائي في عمل اليوم والليلة، برقم ٤، وابن السني، برقم ٦٨، وأبو داود، ٤/ ٣١٨، برقم ١٥٣١، والترمذي، ٥/ ٤٦٥، برقم، ٣٣٨٩، وحسّنه ابن باز ﵀ في تحفة الأخيار ص٣٩.',
  fadlTr:"Her kim sabaha ulaştığı zaman üç defa ve akşama ulaştığı zaman üç defa bunu söylerse, kıyamet günü Allah Teâlâ'nın onu razı etmesi Allah üzerine bir hak olur.",
  srcTr:"Ahmed, (4/337), hadis no: (18967), Nesâî, Amelü'l-Yevm ve'l-Leyle, hadis no: (4), İbnü's-Sünnî, hadis no: (68), Ebû Dâvûd, (4/318), hadis no: (1531) ve Tirmizî (5/465) hadis no: (3389) rivayet etmiştir. İbn Bâz (Allah ona rahmet etsin) Tuhfetu'l-Ahyâr (s. 39)'da hasen olduğunu söylemiştir." },

{ id:88, list:'b', count:1,
  ar:'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغيثُ أَصْلِحْ لِي شَأْنِيَ كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
  tr:'Ey Hayy, Ey Kayyûm! Rahmetinle senden yardım dilerim. Benim bütün işlerimi ıslah eyle ve beni göz açıp kapayıncaya kadar bile nefsimle baş başa bırakma.',
  srcAr:'الحاكم وصححه، ووافقه الذهبي، ١/ ٥٤٥، وانظر: صحيح الترغيب والترهيب، ١/ ٢٧٣.', srcTr:"Hâkim, sahih olduğunu söylemiş ve Zehebî de (1/545) ona muvafakat etmiştir. Bkz: Sahîhu't-Tergîb ve't-Terhîb (1/273)." },

{ id:89, list:'b', count:1,
  arM:'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ: فَتْحَهُ، وَنَصْرَهُ، وَنُورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ',
  arE:'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ: فَتْحَهَا، وَنَصْرَهَا، وَنُورَهَا، وَبَرَكَتَهَا، وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا، وَشَرِّ مَا بَعْدَهَا',
  trM:"Biz sabahladık ve bütün mülk de âlemlerin Rabbi olan Allah'a ait olarak sabahladı. Allah'ım! Senden bu günün hayrını, fethini, zaferini, nurunu, bereketini ve hidayetini isterim. Ve onun içindeki şerden ve ondan sonrasının şerrinden sana sığınırım.",
  trE:"Biz Allah'ın (kulu) olarak akşamladık, bütün mülk de âlemlerin Rabbi olan Allah'ın olarak akşamladı. Allah'ım! Senden bu gecenin fethini, zaferini, nurunu, bereketini ve hidayetini isterim. Onda bulunan şerden ve ondan sonra gelecek şerden sana sığınırım.",
  srcAr:'أبو داود، ٤/ ٣٢٢، برقم ٥٠٨٤، وحسن إسناده شعيب وعبد القادر الأرناؤوط في تحقيق زاد المعاد، ٢/ ٣٧٣.', srcTr:"Ebû Dâvûd (4/322), hadis no: (5084) rivayet etmiştir. Ve Şuayb ve Abdülkadir el-Arnaût, Zâdü'l-Me'âd tahkikinde (2/373) isnadının hasen olduğunu söylemişlerdir." },

{ id:90, list:'b', count:1,
  arM:'أَصْبَحْنا عَلَى فِطْرَةِ الْإِسْلاَمِ، وَعَلَى كَلِمَةِ الْإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشرِكِينَ',
  arE:'أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلاَمِ، وَعَلَى كَلِمَةِ الْإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشرِكِينَ',
  trM:"Biz, İslâm fıtratı üzere, ihlâs kelimesi üzere, Peygamberimiz Muhammed -sallallahu aleyhi ve sellem-'in dini üzere ve hanîf bir Müslüman olup müşriklerden olmayan atamız İbrahim'in dini üzere sabaha ulaştık.",
  trE:"Biz, İslâm fıtratı üzere, ihlâs kelimesi üzere, Peygamberimiz Muhammed -sallallahu aleyhi ve sellem-'in dini üzere ve hanîf bir Müslüman olup müşriklerden olmayan atamız İbrahim'in dini üzere akşama erdik.",
  srcAr:'أحمد، ٣/ ٤٠٦، و٤٠٧، برقم ١٥٣٦٠، ورقم ١٥٥٦٣، وابن السني في عمل اليوم والليلة، برقم ٣٤، وانظر: صحيح الجامع، ٤/ ٢٠٩.', srcTr:'Ahmed (3/406) ve (407), hadis no: (15360) ve (15563) ve İbnü’s-Sünnî, Amelü’l-Yevm ve’l-Leyle’de, hadis no: (34) rivayet etmiştir. Bkz: Sahîhu’l-Câmi‘ (4/209).' },

{ id:91, list:'b', count:100,
  ar:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
  noteAr:'(مائة مرَّةٍ)', noteTr:'Yüz kere söylenir.',
  tr:"Allah'a hamt ederek, O'nu bütün eksiklik ve noksanlıklardan tenzih ederim.",
  fadlAr:'من قالها مائة مرة حين يصبح وحين يمسي لم يأت أحد يوم القيامة بأفضل مما جاء به إلا أحد قال مثل ما قال أو زاد عليه.',
  srcAr:'مسلم، ٤/ ٢٠٧١ برقم ٢٦٩٢.',
  fadlTr:'Her kim bunu sabahladığı ve akşamladığı zaman yüz defa derse, Kıyamet Günü hiçbir kimse onun getirdiğinden daha fazla sevap getiremez. Ancak onun dediğinin aynısını söyleyen ya da ondan daha fazla söyleyen kimse müstesna.',
  srcTr:'Müslim, (4/2071) hadis no: (2692).' },

{ id:92, list:'b', count:10,
  ar:'لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
  noteAr:'(عشرَ مرَّات)، أَوْ (مرَّةً واحدةً عندَ الكَسَلِ)', noteTr:'On kere ya da tembellik anında bir kere okunur.',
  tr:"Allah'tan başka hak ilah yoktur. O birdir, hiçbir ortağı yoktur. Hamt yalnızca O'nadır ve O'nun her şeye gücü yeter.",
  fadlAr:'((مَنْ قَالَ لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ عَشْرَ مِرَارٍ، كَانَ كَمَنْ أَعْتَقَ أَرْبَعَةَ أَنْفُسٍ مِنْ وَلَدِ إِسْمَاعِيلَ)).',
  srcAr:'النسائي في عمل اليوم والليلة، برقم ٢٤، وانظر: صحيح الترغيب والترهيب، ١/ ٢٧٢، وتحفة الأخيار لابن باز ﵀، ص٤٤، وانظر فضلها في: ص١٤٦، حديث، رقم ٢٥٥. — الحديث ٢٥٥: البخاري، ٧/ ٦٧، برقم ٦٤٠٤، ومسلم بلفظه، ٤/ ٢٠٧١، برقم ٢٦٩٣. — (مرة واحدة عند الكسل): أبو داود، برقم ٥٠٧٧، وابن ماجه، برقم ٣٧٩٨، وأحمد، برقم ٨٧١٩، وانظر: صحيح الترغيب والترهيب، ١/ ٢٧٠، وصحيح أبي داود، ٣/ ٩٥٧، وصحيح ابن ماجه، ٢/ ٣٣١، وزاد المعاد، ٢/ ٣٧٧.',
  fadlTr:"Kim şöyle derse: “Allah'tan başka hak ilah yoktur. O birdir, hiçbir ortağı yoktur. Mülk O'nundur. Hamt yalnızca O'nadır ve O'nun her şeye gücü yeter” on kere derse, İsmail neslinden dört kişi azat etmiş gibi olur.",
  srcTr:"Kitap, fazileti için (255) numaralı hadise gönderir: Buhârî (7/67) hadis no: (6404) Müslim (4/2071) hadis no: (2693), lafız Müslim'e aittir. — Nesâî Amelü’l-Yevm ve’l-Leyle’de, hadis no: (24)’te rivayet etmiştir. Bkz: Sahîhu’t-Tergîb ve’t-Terhîb (1/272) ve İbn Bâz'ın (rahimehullâh) Tuhfetü’l-Ahyâr'ı (s. 44). Tembellik anında bir kere: Ebû Dâvûd, hadis no: (5077), İbn Mâce, hadis no: (3798) ve Ahmed, hadis no: (8719) rivayet etmişlerdir. Bkz: Sahîhu't-Tergîb ve't-Terhîb, (1/270), Sahîh-i Ebî Dâvûd, (3/957), Sahîh-i İbn Mâce, (2/331) ve Zâdu'l-Me'âd, (2/377)." },

{ id:93, list:'m', count:100,
  ar:'لاَ إِلَهَ إِلاَّ اللَّهُ، وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
  noteAr:'(مائةَ مرَّةٍ إذا أصبحَ)', noteTr:'Sabah olduğunda yüz kere söylenir.',
  tr:"Allah'tan başka hak ilah yoktur. O birdir, hiçbir ortağı yoktur. Hamt yalnızca O'nadır ve O'nun her şeye gücü yeter.",
  fadlAr:'من قالها مائة مرة في يوم كانت له عدل عشر رقاب، وكُتِبَ له مائة حسنة، ومُحيت عنه مائة سيئة، وكانت له حرزاً من الشيطان يومه ذلك حتى يمسي، ولم يأت أحد بأفضل مما جاء به إلا أحد عمل أكثر من ذلك.',
  srcAr:'البخاري، ٤/ ٩٥، برقم ٣٢٩٣، ومسلم، ٤/ ٢٠٧١، برقم ٢٦٩١.',
  fadlTr:"Kim bunu bir günde yüz defa söylerse, kendisine on köle azat etmiş sevabı verilir, ona yüz sevap yazılır, yüz günahı silinir ve bu, o gün akşam olana kadar onu Şeytan'a karşı muhafaza eder. Ondan daha fazlasını yapan bir kimse dışında hiç kimse, ondan daha faziletli bir amel getiremez.",
  srcTr:'Buhârî, (4/95), hadis no: (3293) ve Müslim, (4/2071), hadis no: (2691).' },

{ id:94, list:'m', count:3,
  ar:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ',
  noteAr:'(ثلاثَ مرَّاتٍ إذا أصبحَ)', noteTr:'Sabahlayınca üç kere okunur.',
  tr:"Yarattıklarının sayısınca, kendisinin razı olacağı kadar, arşının ağırlığınca ve kelimelerinin çokluğunca Allah'a hamt ederek O'nu tüm noksanlıklardan tenzih ederim",
  srcAr:'مسلم، ٤/ ٢٠٩٠، برقم ٢٧٢٦.', srcTr:'Müslim (4/2090), hadis no: (2726) rivayet etmiştir.' },

{ id:95, list:'m', count:1,
  ar:'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً',
  noteAr:'(إذا أصبحَ)', noteTr:'Sabahladığı zaman.',
  tr:"Allah'ım! Senden faydalı ilim, helal rızık ve kabul olunan amel dilerim.",
  srcAr:'أخرجه ابن السني في عمل اليوم والليلة، برقم ٥٤، وابن ماجه، برقم ٩٢٥، وحسّن إسناده عبد القادر وشعيب الأرناؤوط في تحقيق زاد المعاد، ٢/ ٣٧٥، وتقدم برقم ٧٣.', srcTr:"İbnü's-Sünnî, Amelü'l-Yevm ve'l-Leyle'de (54), İbn Mâce de (925) rivayet etmiş, Abdulkadir ve Şuayb el-Arnaût, Zâdü'l-Meâd tahkikinde (2/375) isnadının hasen olduğunu söylemişlerdir." },

{ id:96, list:'b', count:100,
  ar:'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
  noteAr:'(مِائَةَ مَرَّةٍ فِي الْيَوْمِ)', noteTr:'Günde yüz kere söylenir.',
  tr:"Allah’tan beni bağışlamasını diler ve O'na tövbe ederim",
  srcAr:'البخاري مع الفتح، ١١/ ١٠١، برقم ٦٣٠٧، ومسلم، / ٢٠٧٥، برقم ٢٧٠٢.', srcTr:"Buhârî Fethu'l-Bârî ile beraber, (11/101), hadis no: (6307) ve Müslim, (4/2075), hadis no: (2702) rivayet etmiştir." },

{ id:97, list:'e', count:3,
  ar:'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
  noteAr:'(ثلاثَ مرَّاتٍ إذا أمسى)', noteTr:'Akşama ulaşınca üç kere okunur.',
  tr:'Allah’ın yarattığı mahlukatın şerrinden, Allah’ın eksiksiz kelimelerine sığınırım.',
  fadlAr:'من قالها حين يمسي ثلاث مرات لم تضرّه حُمَة تلك الليلة.',
  srcAr:'أخرجه أحمد، ٢/ ٢٩٠، برقم ٧٨٩٨، والنسائي في عمل اليوم والليلة، برقم ٥٩٠، وابن السني، برقم ٦٨، وانظر: صحيح الترمذي، ٣/ ١٨٧، وصحيح ابن ماجه، ٢/ ٢٦٦، وتحفة الأخيار لابن باز، ص٤٥.',
  fadlTr:'Kim akşama ulaştığı vakit bunu üç kere söylerse, o gece ona zehirli bir hayvan sokması zarar vermez.',
  srcTr:'Ahmed, (2/290), hadis no: (7898), Nesâî, Amelü’l-Yevmi ve’l-Leyle, hadis no: (590) ve İbnü’s-Sünnî, hadis no: (68) rivayet etmiştir. Bkz: Sahîh-i Tirmizî, (3/187), Sahîh-i İbn Mâce, (2/266) ve İbn Bâz, Tuhfetü’l-Ahyâr, (s. 45).' },

{ id:98, list:'b', count:10,
  ar:'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
  noteAr:'(عشرَ مرَّاتٍ)', noteTr:'On kere.',
  tr:"Allah'ım Peygamberimiz Muhammed'e -salat ve selam eyle",
  fadlAr:'((من صلّى عليَّ حين يصبح عشراً، وحين يمسي عشراً، أدركته شفاعتي يوم القيامة)).',
  srcAr:'أخرجه الطبراني بإسنادين: أحدهما جيد، انظر: مجمع الزوائد، ١٠/ ١٢٠، وصحيح الترغيب والترهيب، ١/ ٢٧٣.',
  fadlTr:'Kim sabahleyin on kere ve akşamleyin on defa bana salât ve selâm getirirse, Kıyamet günü şefaatime nail olur.',
  srcTr:"Taberânî, bunu biri ceyyid olan iki isnadla rivayet etmiştir. Bkz. Mecmau'z-Zevâid (10/120) ve Sahîhu't-Tergîb ve't-Terhîb (1/273)." },
];


const PAGE_URL='https://azkar.tevhidim.com/';
const UI={
 ar:{title:'حصني',subtitle:'أذكار الصباح والمساء',morning:'أذكار الصباح',evening:'أذكار المساء',
  cont:'تابع من حيث توقّفت',doneToday:'أتممتها اليوم',prev:'السابق',next:'التالي',fadl:'فضله:',src:'التخريج',fromBook:'من «حصن المسلم»',
  inT:'ثبّت «حصني» على هاتفك',inS:'يُفتح كتطبيق، والأذكار تعمل دون إنترنت',inGo:'تثبيت',inIos:'اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية»',inOk:'حسنًا',lang:'اللغة',voice:'القارئ',v1:'القارئ الأول',v2:'القارئ الثاني',theme:'المظهر',auto:'تلقائي',day:'نهار',night:'ليل',view:'العرض',one:'ذكر واحد',seq:'متتابعة',size:'حجم الخط',calm:'القراءة الهادئة',on:'تشغيل',off:'إيقاف',
  shareOne:'مشاركة هذا الذكر عبر واتساب',sharePage:'مشاركة رابط الصفحة عبر واتساب',home:'الرئيسية',restart:'ابدأ هذه القائمة من جديد',accept:'تقبّل الله منك',
  book:n=>'حصن المسلم من أذكار الكتاب والسنة، الذكر رقم '+n,
  credits:'منصة Tevhidim · وتواصوا بالحق',
  shareTail:'— حصني',pageMsg:'حصني — أذكار الصباح والمساء'},
 tr:{title:'Kalkanım',subtitle:'Sabah ve Akşam Zikirleri',morning:'Sabah Zikirleri',evening:'Akşam Zikirleri',
  cont:'Kaldığın yerden devam et',doneToday:'Bugün tamamlandı',prev:'Önceki',next:'Sonraki',fadl:'Fazileti:',src:'Kaynak',fromBook:"Hisnu'l-Muslim'den",
  inT:'Kalkanım’ı telefonuna kur',inS:'Uygulama gibi açılır; zikirler internetsiz çalışır',inGo:'Kur',inIos:'Paylaş düğmesine, sonra «Ana Ekrana Ekle»ye dokun',inOk:'Tamam',lang:'Dil',voice:'Okuyucu',v1:'Birinci okuyucu',v2:'İkinci okuyucu',theme:'Görünüm',auto:'Otomatik',day:'Gündüz',night:'Gece',view:'Görünüm şekli',one:'Tek zikir',seq:'Art arda',size:'Yazı boyutu',calm:'Sakin okuma',on:'Açık',off:'Kapalı',
  shareOne:"Bu zikri WhatsApp'ta paylaş",sharePage:"Sayfa bağlantısını WhatsApp'ta paylaş",home:'Ana sayfa',restart:'Bu listeyi baştan başlat',accept:'Allah kabul etsin',
  book:n=>"Hisnu'l-Muslim, zikir no: "+n,
  credits:'Tevhidim · Ve Tevâsav bi’l-Hak',
  shareTail:'— Kalkanım',pageMsg:'Kalkanım — Sabah ve akşam zikirleri'}
};
function toAr(n){return String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])}
const LISTS={m:ITEMS.filter(x=>x.list!=='e'),e:ITEMS.filter(x=>x.list!=='m')};
const SIZES=[.85,1,1.15,1.3,1.45];
const R2_ON=true;    // أُعيد بقرار المالك 2026-12-16 قبل اكتمال الفحص؛ مقطع 81 مساءً مستثنى لأنه معروف الخطأ
const KEY='hisni-v1';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
let S={theme:'auto',lang:'ar',voice:'d',view:'one',size:1,calm:false,m:{date:'',idx:0,c:{},fin:false},e:{date:'',idx:0,c:{},fin:false}};
try{const r=localStorage.getItem(KEY); if(r) S=Object.assign(S,JSON.parse(r));}catch(e){}
if(!['ar','tr','both'].includes(S.mode)) S.mode=S.lang;
if(!R2_ON) S.voice='d';
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function fresh(l){if(S[l].date!==today()) S[l]={date:today(),idx:0,c:{},fin:false}}
const $=id=>document.getElementById(id), B=document.body;
const t=k=>UI[S.lang][k];
const recommended=()=>{const h=new Date().getHours(); return (h>=3&&h<14)?'m':'e'};
let cur=recommended(), seqBuilt='';

/* ===== المظهر واللغة ===== */
function applyTheme(){
  const th = S.theme==='auto' ? (B.dataset.sec==='e'?'dark':'light') : S.theme;
  B.dataset.theme=th;
  document.querySelector('meta[name=theme-color]').content = th==='dark'?'#121310':'#F4F1E8';
  sel('seg-theme',S.theme);
}
function sel(id,v){document.querySelectorAll('#'+id+' button').forEach(b=>b.classList.toggle('sel',b.dataset.v===String(v)))}
function applyLang(){
  const L=S.lang; B.dataset.lang=L; document.documentElement.lang=L; document.documentElement.dir=L==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(el=>{const v=UI[L][el.dataset.t]; if(typeof v==='string') el.textContent=v;});
  document.title = L==='ar' ? 'حصني — أذكار الصباح والمساء' : 'Kalkanım — Sabah ve Akşam Zikirleri';
  const NV=k=>'<span class="ic"><svg><use href="#i-chev"/></svg></span><span class="lb">'+t(k)+'</span>'; $('prev').innerHTML=NV('prev'); $('next').innerHTML=NV('next');
  const A=L==='ar'?{more:'الإعدادات',s:['أصغر','الأصل','أكبر']}:{more:'Ayarlar',s:['Küçült','Varsayılan','Büyüt']};
  document.querySelectorAll('.more').forEach(b=>b.setAttribute('aria-label',A.more));
  document.querySelectorAll('#seg-size button').forEach((b,i)=>b.setAttribute('aria-label',A.s[i]));
  $('listen').setAttribute('aria-label',L==='ar'?'استمع':'Dinle');
  $('all').setAttribute('aria-label',L==='ar'?'استمع للأذكار كلها متتابعة':'Tüm zikirleri art arda dinle');
  sel('seg-lang',S.mode); sel('seg-voice',S.voice); if(!R2_ON) $('opt-voice').style.display='none'; B.dataset.mode=S.mode; hints();
}
function applyOpts(){
  B.classList.toggle('calm',!!S.calm); sel('seg-calm',S.calm?1:0);
  B.classList.toggle('seq',S.view==='seq'); sel('seg-view',S.view);
  document.documentElement.style.setProperty('--scale',SIZES[S.size]);
}
function hints(){
  const rec=recommended();
  ['m','e'].forEach(l=>{
    const s=S[l],h=$('hint-'+l); document.querySelector('.choice[data-list="'+l+'"]').classList.toggle('rec',l===rec);
    h.textContent = s.date!==today() ? '' : (s.fin ? t('doneToday') : ((s.idx>0||Object.keys(s.c).length) ? t('cont') : ''));
  });
}
function setSec(l){
  if(l==='e'){ const n=document.querySelector('.land-n'); if(n&&!n.src) n.src=n.dataset.src; }
  B.dataset.sec=l; applyTheme();
}
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function placeGlow(){ const h=document.querySelector('.hero'), f=document.querySelector('.frame'); if(!h||!f) return;
  const hr=h.getBoundingClientRect(), fr=f.getBoundingClientRect(); h.style.setProperty('--cy',((fr.top-hr.top)+fr.height*0.56)+'px'); }

/* ===== التنقّل بين الشاشات ===== */
// ===== التثبيت كتطبيق =====
let instEv=null;
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>{const ua=navigator.userAgent; const dev=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1); return dev&&/Safari\//.test(ua)&&!/FBAN|FBAV|Instagram|Line\/|GSA\//.test(ua);};
function instSnoozed(){try{const t=+localStorage.getItem('hisni-inst')||0;return Date.now()-t<7*864e5}catch(e){return false}}
function instShow(){
  if(isStandalone()||instSnoozed()) return;
  const ios=isIOS()&&!instEv; if(!instEv&&!ios) return;
  $('inst-t').textContent=t('inT'); $('inst-s').textContent=ios?t('inIos'):t('inS');
  $('inst-go').textContent=ios?t('inOk'):t('inGo'); $('inst').dataset.ios=ios?1:0; $('inst').classList.add('on');
}
function instHide(snooze){$('inst').classList.remove('on'); if(snooze){try{localStorage.setItem('hisni-inst',String(Date.now()))}catch(e){}}}
addEventListener('beforeinstallprompt',e=>{e.preventDefault(); instEv=e; setTimeout(instShow,1200);});
addEventListener('appinstalled',()=>{instEv=null; instHide(true);});
function show(id){if(advT){clearTimeout(advT);advT=0;} if(id!=='read') stopAudio(); if(id==='home') stopAll(); document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id)); B.classList.toggle('reading',id!=='home');}
function openList(l){
  cur=l; fresh(l); if(S[l].fin){S[l].fin=false; S[l].idx=LISTS[l].length-1;}
  save(); setSec(l); $('ftitle').textContent = l==='m'?t('morning'):t('evening');
  buildDots(); renderRead(false); show('read');
  try{history.pushState({r:1},'')}catch(e){}
}
function goHome(){closeSheets(); setSec(recommended()); hints(); show('home');}
function back(){ if(history.state&&history.state.r) history.back(); else goHome(); }

/* ===== النص ===== */
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function fmtAr(s){
  return esc(s).replace(/(\S+) (\u06DD[٠-٩]+)/g,'<span class="nw">$1\u00A0$2</span>').replace(/﴿[^﴾]*﴾/g,m=>'<span class="q">'+m+'</span>').replace(/⟦([^⟧]*)⟧/g,'<span class="q">$1</span>');
}
function textOf(it,L){
  const ev=cur==='e'; L=L||S.lang;
  if(L==='ar') return it.arParts || it.ar || (ev?it.arE:it.arM);
  return it.trParts || it.tr || (ev?it.trE:it.trM);
}
function paras(it,L){const tx=textOf(it,L), parts=Array.isArray(tx)?tx:tx.split('\n'); return {h:parts.map(p=>'<p>'+(L==='ar'?fmtAr(p):esc(p))+'</p>').join(''), len:parts.join(' ').length};}
function dhikrHTML(it){
  if(S.mode==='both'){const a=paras(it,'ar'), b=paras(it,'tr');
    return {html:'<div class="ar'+(a.len>110?' long':'')+'" lang="ar">'+a.h+'</div><div class="tr" lang="tr">'+b.h+'</div>', len:0};}
  const L=S.mode==='tr'?'tr':'ar', d=paras(it,L); return {html:d.h, len:d.len};
}
function sideHTML(it){
  const f=S.lang==='ar'?it.fadlAr:it.fadlTr;
  return f ? {cls:'side',html:'<b>'+t('fadl')+'</b> '+esc(f)} : {cls:'side src',html:esc(t('src'))};
}
const curItem=()=>LISTS[cur][S[cur].idx];

/* ===== ذكر واحد ===== */
function buildDots(){const d=$('dots'); d.innerHTML=''; LISTS[cur].forEach(()=>d.appendChild(document.createElement('i')));}
function paintDots(){const st=S[cur]; [...$('dots').children].forEach((el,i)=>{const it=LISTS[cur][i]; el.className=i===st.idx?'now':((st.c[it.id]||0)>=it.count?'done':'');});}
function fillCard(){
  const it=curItem(), d=dhikrHTML(it), s=sideHTML(it);
  $('dhikr').innerHTML=d.html; $('dhikr').classList.toggle('long',d.len>110);
  let note=S.lang==='ar'?it.noteAr:it.noteTr;
  $('listen').style.visibility=hasAudio(it)?'':'hidden';
  if(S.voice!=='r2' && cur==='e' && AVAR.includes(it.id)) note=(note?note+' · ':'')+(S.lang==='ar'?'التسجيل الصوتي يقرأ صيغة الصباح ثم يذكر ما يتغيّر في المساء':'Ses kaydı sabah metnini okur, ardından akşamdaki farkı söyler');
  if(S.voice!=='r2' && cur==='e' && AMORN.includes(it.id)) note=(note?note+' · ':'')+(S.lang==='ar'?'التسجيل الصوتي بصيغة الصباح، وصيغة المساء في النص أعلاه':'Ses kaydı sabah metnini okur; akşam okunuşu yukarıdaki metindedir');
  $('note').textContent=note||''; $('note').style.display=note?'':'none';
  $('side').className=s.cls; $('side').innerHTML=s.html;
  fit();
}
function fit(){
  if(S.view!=='one') return;
  const wide=innerWidth>=960, stage=$('stage'), box=$('fit'), both=S.mode==='both', AR=both||S.mode==='ar', max=AR?(wide?46:34):(wide?32:24), min=both?(wide?30:23):(AR?14:12);
  let lo=min,hi=max,best=min; stage.style.overflowY='hidden'; stage.classList.remove('over');
  while(hi-lo>0.25){const mid=(lo+hi)/2; box.style.setProperty('--s',mid+'px'); if(box.scrollHeight<=stage.clientHeight){best=mid;lo=mid}else hi=mid;}
  const size=best*SIZES[S.size]; box.style.setProperty('--s',size+'px');
  const over=box.scrollHeight>stage.clientHeight+1;
  stage.classList.toggle('over',over);
  stage.style.overflowY=over?'auto':'hidden'; stage.style.justifyContent=over?'flex-start':'center'; if(over) stage.scrollTop=0;
  window.__fit={id:curItem().id,size:+size.toFixed(2),over};
}
function paintRing(btn,it){
  const n=S[cur].c[it.id]||0, C=2*Math.PI*62, arc=btn.querySelector('.arc');
  arc.style.strokeDasharray=C; arc.style.strokeDashoffset=C*(1-Math.min(n,it.count)/it.count);
  const left=Math.max(it.count-n,0); btn.querySelector('.num').textContent=left;   // الرقم = المتبقي
  const done=n>=it.count; btn.classList.toggle('complete',done); btn.setAttribute('aria-label',done?(S.lang==='ar'?'تمّ — اضغط للتالي':'Tamamlandı — sonraki'):(S.lang==='ar'?'المتبقي ':'Kalan ')+left);
  return done;
}
/* ===== الاستماع: يُحمَّل عند الطلب فقط، ولا يُشغَّل تلقائيًا، ولا يمسّ العدّاد ===== */
const AVAR=[77,78,89,90];   // في المساء: التسجيل الكامل (صيغة الصباح ثم «وإذا أمسى قال…»)
const AMORN=[80,81];        // تسجيل الدريهم بصيغة الصباح فقط
let AU=null, AUkey=null;
const R2={m:[75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],e:[75,76,77,78,79,80,82,83,84,85,86,87,88,89,90,91,92,96,97]};  // 81 مساءً: المقطع فيه جزء من الذكر 89
const hasAudio=it=>S.voice==='r2'?R2[cur].includes(it.id):true;
function audioSrc(it){
  if(S.voice==='r2') return 'audio/r2/'+it.id+(cur==='e'?'-e':'')+'.mp4';
  return 'audio/'+it.id+(cur==='e'&&AVAR.includes(it.id)?'-e':'')+'.mp4';}
function stopAudio(){
  if(AU){AU.pause(); AU.removeAttribute('src'); AU.load(); AU=null;} AUkey=null;
  const b=$('listen'), pr=$('aprog'); b.classList.remove('playing','loading','err'); pr.classList.remove('on'); pr.style.transform='scaleX(0)';
}
function listen(){
  const it=curItem(), b=$('listen'), pr=$('aprog'), key=cur+it.id;
  if(AU && AUkey===key){ AU.paused ? AU.play().catch(()=>{}) : AU.pause(); return; }
  stopAudio(); stopAll(); AUkey=key; AU=new Audio(); AU.preload='none'; AU.src=audioSrc(it); b.classList.add('loading');
  AU.onplaying=()=>{b.classList.remove('loading'); b.classList.add('playing'); pr.classList.add('on');};
  AU.onpause=()=>b.classList.remove('playing');
  AU.ontimeupdate=()=>{ if(AU && AU.duration) pr.style.transform='scaleX('+(AU.currentTime/AU.duration).toFixed(3)+')'; };
  AU.onended=()=>{b.classList.remove('playing'); pr.classList.remove('on'); pr.style.transform='scaleX(0)'; AU.currentTime=0;};
  AU.onerror=()=>{b.classList.remove('loading','playing'); b.classList.add('err');};
  AU.play().catch(()=>{});
}
/* ===== استمع للكل: يبدأ بضغطة المستخدم فقط، ويقرأ مقاطع القائمة متتابعة كما سُجّلت، ولا يمسّ العدّاد ولا الشاشة ===== */
let ALL=null;
function stopAll(){
  if(ALL){const el=ALL.el; ALL=null; el.pause(); el.removeAttribute('src'); el.load();}
  $('all').classList.remove('playing','loading','err');
  try{ if('mediaSession' in navigator) navigator.mediaSession.metadata=null; }catch(e){}
}
function playAll(){
  if(ALL && ALL.l===cur && ALL.v===S.voice){ ALL.el.paused ? ALL.el.play().catch(()=>{}) : ALL.el.pause(); return; }
  stopAudio(); stopAll();
  const list=LISTS[cur].filter(hasAudio); if(!list.length) return;
  const el=new Audio(), b=$('all'), me={el,list,i:0,l:cur,v:S.voice,bad:0}; ALL=me; el.preload='auto';
  const load=i=>{
    me.i=i; el.src=audioSrc(list[i]); b.classList.add('loading'); el.play().catch(()=>{});
    const nx=list[i+1]; if(nx && !isIOS()) fetch(audioSrc(nx)).catch(()=>{});   // تجهيز المقطع التالي لتقليل الفاصل
    try{ if('mediaSession' in navigator) navigator.mediaSession.metadata=new MediaMetadata({title:(me.l==='m'?t('morning'):t('evening'))+' · '+(i+1)+'/'+list.length,artist:t('title'),artwork:[{src:'icon-192.png',sizes:'192x192',type:'image/png'}]}); }catch(e){}
  };
  const step=()=>{ if(ALL!==me) return; if(me.i<list.length-1) load(me.i+1); else stopAll(); };
  el.onplaying=()=>{ if(ALL!==me) return; me.bad=0; b.classList.remove('loading','err'); b.classList.add('playing'); };
  el.onpause=()=>{ if(ALL===me && !el.ended) b.classList.remove('playing','loading'); };
  el.onended=step;
  el.onerror=()=>{ if(ALL!==me) return; if(++me.bad>=2){ stopAll(); b.classList.add('err'); return; } step(); };   // مقطع معطوب: يتخطاه، ومقطعان متتاليان: يتوقف
  load(0);
}
function renderRead(animate){
  stopAudio();
  if(S.view==='seq'){ buildFlow(); return; }
  const go=()=>{fillCard(); paintRing($('counter'),curItem()); paintDots(); $('prev').disabled=S[cur].idx===0;};
  if(animate && !matchMedia('(prefers-reduced-motion: reduce)').matches){ $('stage').classList.add('fade'); setTimeout(()=>{go(); $('stage').classList.remove('fade');},200); } else go();
}
let advT=0, lockUntil=0;
function move(dir){
  if(advT){clearTimeout(advT); advT=0;}
  const s=S[cur], n=LISTS[cur].length;
  if(dir>0 && s.idx===n-1){ finish(); return; }
  s.idx=Math.max(0,Math.min(n-1,s.idx+dir)); save(); renderRead(true);
}
function finish(){ S[cur].fin=true; save(); show('end'); }
function pulse(el){el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}
function tap(fromScreen){
  if(advT || Date.now()<lockUntil) return;   // أثناء الانتقال التلقائي لا تُحسب لمسة على الذكر التالي
  const it=curItem(), c=S[cur].c, n=c[it.id]||0;
  if(n>=it.count){ if(fromScreen) return; lockUntil=Date.now()+400; move(1); return; }   // ذكر مكتمل: لمس الشاشة لا ينقل، وزر العدّاد ينقل
  c[it.id]=n+1; save(); pulse($('counter')); paintRing($('counter'),it); paintDots();
  if(n+1>=it.count){ const l0=cur, i0=S[cur].idx;
    advT=setTimeout(()=>{advT=0; if(!$('read').classList.contains('on')||S.view!=='one'||cur!==l0||S[cur].idx!==i0) return; lockUntil=Date.now()+400; move(1);},650); }   // اكتمل العدد: ينتقل تلقائيًا
}
/* العدّ بلمس أي مكان في شاشة القراءة عدا الأزرار؛ السحب لتمرير النص وتحديد النص لا يُحسبان */
const selected=()=>{try{return String(getSelection())!==''}catch(e){return false}};
$('read').addEventListener('click',e=>{
  if(S.view!=='one' || !$('read').classList.contains('on') || document.querySelector('.sheet.on')) return;
  if(e.target.closest('button,a,[role=button],input,select,.sheet') || selected()) return;
  tap(true);
});

/* ===== القراءة المتتابعة ===== */
const RING='<svg class="ring" viewBox="0 0 132 132" aria-hidden="true"><circle class="track" cx="66" cy="66" r="62" fill="none" stroke-width="4"/><circle class="arc" cx="66" cy="66" r="62" fill="none" stroke-width="6"/></svg><span class="num">0</span><svg class="check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function buildFlow(){
  const key=cur+S.lang; const f=$('flow');
  if(seqBuilt!==key){
    f.innerHTML=LISTS[cur].map((it,i)=>{const d=dhikrHTML(it), s=sideHTML(it), note=S.lang==='ar'?it.noteAr:it.noteTr;
      return '<article class="it" data-i="'+i+'">'+(note?'<div class="note">'+esc(note)+'</div>':'')+'<div class="dhikr'+(d.len>110?' long':'')+'">'+d.html+'</div><div class="'+s.cls+'" data-src="'+i+'" role="button" tabindex="0">'+s.html+'</div><div class="row"><button class="counter mc" data-c="'+i+'">'+RING+'</button></div></article>';}).join('')
      +'<div style="text-align:center;padding:10px 0 20px"><button class="pill" id="flow-end">'+esc(t('accept'))+'</button></div>';
    seqBuilt=key;
    const el=f.querySelector('.it[data-i="'+S[cur].idx+'"]'); f.style.scrollBehavior='auto'; f.scrollTop=0; if(el&&S[cur].idx>0) f.scrollTop=el.getBoundingClientRect().top-f.getBoundingClientRect().top-8; f.style.scrollBehavior='';
  }
  f.querySelectorAll('.it').forEach(a=>{const it=LISTS[cur][+a.dataset.i]; a.classList.toggle('finished',paintRing(a.querySelector('.mc'),it));});
}
$('flow').addEventListener('click',e=>{
  const b=e.target.closest('.mc'); const s=e.target.closest('[data-src]');
  if(e.target.id==='flow-end'){ finish(); return; }
  if(s){ openSource(LISTS[cur][+s.dataset.src]); return; }
  let btn=b;
  if(!btn){ const a=e.target.closest('.it'); if(!a || e.target.closest('button,a') || selected()) return; btn=a.querySelector('.mc'); }
  const i=+btn.dataset.c, it=LISTS[cur][i], c=S[cur].c, n=c[it.id]||0;
  if(n>=it.count) return;
  c[it.id]=n+1; S[cur].idx=i; save(); pulse(btn);
  btn.closest('.it').classList.toggle('finished',paintRing(btn,it));
  if(n+1>=it.count) setTimeout(()=>{   // اكتمل العدد: ينزل إلى الذكر التالي
    const f=$('flow'), nx=f.querySelector('.it[data-i="'+(i+1)+'"]')||$('flow-end'); if(!nx) return;
    const top=nx.getBoundingClientRect().top-f.getBoundingClientRect().top+f.scrollTop-8;
    f.scrollTo({top, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  },500);
});

/* ===== الأوراق والمشاركة ===== */
function openSheet(id){ if(id==='settings') setShare(); $('veil').classList.add('on'); $(id).classList.add('on');}
function closeSheets(){$('veil').classList.remove('on'); document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('on'));}
function openSource(it){
  it=it||curItem(); const L=S.lang, f=L==='ar'?it.fadlAr:it.fadlTr;
  $('src-fadl').textContent=f||''; $('src-fadl').style.display=f?'':'none';
  $('src-ref').textContent=L==='ar'?it.srcAr:it.srcTr; $('src-book').textContent=t('book')(it.id);
  openSheet('source');
}
function plain(it){
  const tx=textOf(it); const s=(Array.isArray(tx)?tx.join('\n'):tx).replace(/[⟦⟧]/g,'');
  const note=S.lang==='ar'?it.noteAr:it.noteTr;
  return s+(note?'\n'+note:'')+'\n\n'+t('shareTail')+'\n'+PAGE_URL;
}
const waURL=text=>'https://wa.me/?text='+encodeURIComponent(text);
function setShare(){ const it=S.view==='seq'?LISTS[cur][S[cur].idx]:curItem(); $('share-one').href=waURL(plain(it)); $('share-page').href=waURL(t('pageMsg')+'\n'+PAGE_URL); }

/* ===== الأحداث ===== */
document.querySelectorAll('[data-list]').forEach(b=>b.onclick=()=>{
  const l=b.dataset.list; if(B.dataset.sec===l||still()){ openList(l); return; }
  setSec(l); setTimeout(()=>openList(l),1100);   // الأجواء تتحول أولًا ثم يفتح القسم
});
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openSheet(b.dataset.open));
$('veil').onclick=closeSheets;
$('end-home').onclick=back;
$('go-home').onclick=()=>{closeSheets(); back();};
$('restart').onclick=()=>{closeSheets(); S[cur]={date:today(),idx:0,c:{},fin:false}; save(); seqBuilt=''; show('read'); renderRead(true);};
$('share-one').addEventListener('click',()=>setTimeout(closeSheets,50));
$('share-page').addEventListener('click',()=>setTimeout(closeSheets,50));
$('listen').onclick=listen; $('all').onclick=playAll;
$('seg-voice').onclick=e=>{const v=e.target.dataset.v; if(!v)return; if(v!==S.voice) stopAll(); S.voice=v; save(); sel('seg-voice',v); if(B.classList.contains('reading')) renderRead(false);};
$('seg-lang').onclick=e=>{const v=e.target.dataset.v; if(!v)return; S.mode=v; if(v!=='both') S.lang=v; save(); applyLang(); seqBuilt=''; if(B.classList.contains('reading')){$('ftitle').textContent=cur==='m'?t('morning'):t('evening'); renderRead(false);}};
$('seg-theme').onclick=e=>{const v=e.target.dataset.v; if(!v)return; S.theme=v; save(); applyTheme();};
$('seg-view').onclick=e=>{const v=e.target.dataset.v; if(!v)return; S.view=v; save(); applyOpts(); seqBuilt=''; closeSheets(); renderRead(false);};
$('seg-size').onclick=e=>{const v=e.target.dataset.v; if(v==null)return; S.size = v==='0'?1:Math.max(0,Math.min(SIZES.length-1,S.size+(+v))); save(); applyOpts(); if(S.view==='one') fit();};
$('seg-calm').onclick=e=>{const v=e.target.dataset.v; if(v==null)return; S.calm=v==='1'; save(); applyOpts(); if(S.view==='one'&&B.classList.contains('reading')) fit();};
$('counter').onclick=tap; $('prev').onclick=()=>move(-1); $('next').onclick=()=>move(1);
$('side').onclick=()=>openSource(); $('side').onkeydown=e=>{if(e.key==='Enter')openSource()};
window.addEventListener('popstate',goHome);
window.addEventListener('resize',()=>{if($('read').classList.contains('on')) fit();});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeSheets();return}
  if(!$('read').classList.contains('on')||S.view!=='one'||document.querySelector('.sheet.on')) return;
  if((e.key===' '||e.key==='Enter')&&e.target===document.body){e.preventDefault();tap();}
});
if(document.fonts){const refit=()=>{if($('read').classList.contains('on')) fit();}; document.fonts.ready.then(refit); document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',refit);}

applyOpts(); applyLang(); setSec(cur); hints(); placeGlow();
window.addEventListener('resize',placeGlow);
requestAnimationFrame(()=>requestAnimationFrame(()=>B.classList.add('lit')));
setTimeout(()=>{const n=document.querySelector('.land-n'); if(n&&!n.src) n.src=n.dataset.src;},2500);
$('inst-x').onclick=()=>instHide(true);
$('inst-go').onclick=async()=>{ if($('inst').dataset.ios==='1'){instHide(true);return;} if(!instEv) return; instEv.prompt(); try{const r=await instEv.userChoice; instHide(r&&r.outcome!=='accepted');}catch(e){instHide(false);} instEv=null; };
if(isIOS()) setTimeout(instShow,1500);
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')) navigator.serviceWorker.register('sw.js').catch(()=>{});
