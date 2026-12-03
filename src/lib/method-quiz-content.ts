/** Stable question and answer identifiers, with localized display copy. */
export type QuizCopy = readonly [tr: string, en: string, ru: string];

export const methodQuizQuestions = [
  {
    name: "purpose",
    title: [
      "Karbon fiberden beklentin nedir?",
      "What do you want from carbon fibre?",
      "Чего вы ждёте от карбона?",
    ],
    hint: [
      "Parçanın yalnızca görünümünü değiştirmek mi istiyorsun, yoksa ağırlığını ve fiziksel özelliklerini de geliştirmek mi? Birden fazla beklentin olabilir.",
      "Are you changing the look, reducing weight or improving how the part works? You can select several goals.",
      "Хотите изменить вид, снизить вес или улучшить рабочие свойства? Можно выбрать несколько целей.",
    ],
    multiple: true,
    options: {
      appearance: {
        label: ["Görsel dönüşüm", "Visual transformation", "Новый внешний вид"],
        description: [
          "Parçaya gerçek karbon fiber görünümü ve daha sportif bir karakter kazandırmak.",
          "Give the part a genuine carbon fibre finish and a sportier look.",
          "Придать детали вид настоящего карбона и более спортивный характер.",
        ],
      },
      weight: {
        label: ["Ağırlık azaltma", "Weight reduction", "Снижение веса"],
        description: [
          "Mevcut parçadan daha hafif bir parça elde etmek.",
          "Make the part lighter than the original.",
          "Получить деталь легче исходной.",
        ],
      },
      performance: {
        label: [
          "Mekanik performans",
          "Mechanical performance",
          "Механические характеристики",
        ],
        description: [
          "Parçanın yük taşıma, sertlik veya çalışma özelliklerini geliştirmek.",
          "Improve load capacity, stiffness or how the part works.",
          "Улучшить несущую способность, жёсткость или работу детали.",
        ],
      },
      durability: {
        label: ["Dayanıklılık", "Durability", "Долговечность"],
        description: [
          "Darbe, aşınma ve zorlu kullanım koşullarına karşı dayanımı artırmak.",
          "Improve resistance to impact, wear and demanding use.",
          "Повысить стойкость к ударам, износу и тяжёлым условиям.",
        ],
      },
    },
  },
  {
    name: "load",
    title: [
      "Parça herhangi bir yük taşıyor mu?",
      "Does the part carry any load?",
      "Несёт ли деталь нагрузку?",
    ],
    hint: [
      "Parçanın yalnızca bir alanı kapatıp kapatmadığını veya kullanım sırasında ağırlığa, baskıya ya da kuvvete karşı koyması gerekip gerekmediğini düşün.",
      "Think about whether the part simply covers something or also has to withstand weight, pressure or force.",
      "Подумайте, закрывает ли деталь что-то или выдерживает вес, давление или усилие.",
    ],
    options: {
      none: {
        label: ["Yük taşımıyor", "No load", "Без нагрузки"],
        description: [
          "Dekoratif kapak veya görünüm amaçlı bir parça.",
          "No, it is a cover or decorative part.",
          "Нет, это только крышка или декоративная деталь.",
        ],
      },
      light: {
        label: ["Hafif yük taşıyor", "Light load", "Небольшая нагрузка"],
        description: [
          "Düşük seviyede baskıya veya kuvvete maruz kalıyor.",
          "It carries a light load.",
          "Испытывает небольшую нагрузку.",
        ],
      },
      high: {
        label: [
          "Yüksek veya sürekli yük taşıyor",
          "Continuous or heavy load",
          "Постоянная или высокая нагрузка",
        ],
        description: [
          "Ağırlık taşıyor ya da düzenli olarak güçlü kuvvetlere maruz kalıyor.",
          "It carries a continuous or heavy load.",
          "Испытывает постоянную или высокую нагрузку.",
        ],
      },
      unsure: {
        label: ["Emin değilim", "I'm not sure.", "Не уверен."],
        description: [
          "Parçanın taşıdığı yükü bilmiyorum.",
          "I am unsure about this condition.",
          "Я не уверен в этом свойстве.",
        ],
      },
    },
  },
  {
    name: "safety",
    title: [
      "Parçanın hasar görmesi güvenliği etkiler mi?",
      "Could damage to the part affect safety?",
      "Может ли повреждение детали повлиять на безопасность?",
    ],
    hint: [
      "Parçanın kırılması veya yerinden çıkması durumunda aracın çalışmasının ya da sürüş güvenliğinin nasıl etkileneceğini düşün.",
      "Think about what would happen to the vehicle or rider if the part broke or came loose.",
      "Подумайте, что произойдёт с работой автомобиля или безопасностью, если деталь сломается или отсоединится.",
    ],
    options: {
      appearance: {
        label: [
          "Etkilemez",
          "Affects appearance only",
          "Влияет только на внешний вид",
        ],
        description: [
          "Hasar görmesi yalnızca görünümü etkiler; başka bir tehlike oluşturmaz.",
          "No, it would affect appearance only.",
          "Нет, это повлияет только на внешний вид.",
        ],
      },
      function: {
        label: [
          "Dolaylı olarak etkiler",
          "May affect other parts",
          "Может повлиять на работу других деталей",
        ],
        description: [
          "Çevresindeki parçaların çalışmasını veya korunmasını etkileyebilir.",
          "It could affect how other parts work.",
          "Может повлиять на работу других деталей.",
        ],
      },
      critical: {
        label: [
          "Doğrudan etkiler",
          "May directly affect rider or user safety",
          "Может напрямую повлиять на безопасность",
        ],
        description: [
          "Sürüş veya kullanıcı güvenliği açısından tehlike oluşturabilir.",
          "It could directly affect rider or user safety.",
          "Может напрямую повлиять на безопасность водителя или пользователя.",
        ],
      },
      unsure: {
        label: ["Emin değilim", "I'm not sure.", "Не уверен."],
        description: [
          "Parçanın güvenlik açısından önemini bilmiyorum.",
          "I am unsure about this condition.",
          "Я не уверен в этом свойстве.",
        ],
      },
    },
  },
  {
    name: "heat",
    title: [
      "Parça kullanım sırasında ne kadar ısınıyor?",
      "How hot does the part get in use?",
      "Насколько деталь нагревается при работе?",
    ],
    hint: [
      "Aracın normal kullanımı sırasında parçanın bulunduğu ortamı ve yakınındaki ısı kaynaklarını düşün.",
      "Consider the part’s surroundings and nearby heat sources during normal use.",
      "Учитывайте окружение детали и близкие источники тепла при обычной эксплуатации.",
    ],
    options: {
      ambient: {
        label: [
          "Normal sıcaklık",
          "Ambient temperature",
          "Обычная температура",
        ],
        description: [
          "Belirgin bir ısı kaynağına yakın değil.",
          "Normal ambient temperature.",
          "Обычная температура окружающей среды.",
        ],
      },
      mild: {
        label: [
          "Hafif sıcaklık",
          "Sunlight or mild engine heat",
          "Солнце или небольшой нагрев от двигателя",
        ],
        description: [
          "Güneş veya çevresindeki motor sıcaklığı nedeniyle ısınıyor.",
          "Sunlight or mild engine heat.",
          "Солнце или небольшой нагрев от двигателя.",
        ],
      },
      engine: {
        label: [
          "Yüksek sıcaklık",
          "Noticeable heat near the engine",
          "Заметный нагрев возле двигателя",
        ],
        description: [
          "Motor gibi güçlü ısı kaynaklarına yakın ve belirgin şekilde ısınıyor.",
          "It sits near the engine and gets noticeably hot.",
          "Расположена возле двигателя и заметно нагревается.",
        ],
      },
      extreme: {
        label: [
          "Çok yüksek sıcaklık",
          "Exhaust or very high heat",
          "Выхлоп или сильный нагрев",
        ],
        description: [
          "Egzoz gibi yoğun ısı kaynaklarına doğrudan veya çok yakın maruz kalıyor.",
          "It sits near the exhaust or in a very hot area.",
          "Расположена возле выхлопной системы или в очень горячей зоне.",
        ],
      },
      unsure: {
        label: ["Emin değilim", "I'm not sure.", "Не уверен."],
        description: [
          "Parçanın çalışma sıcaklığını bilmiyorum.",
          "I am unsure about this condition.",
          "Я не уверен в этом свойстве.",
        ],
      },
    },
  },
  {
    name: "flex",
    title: [
      "Parça kullanım sırasında esniyor mu?",
      "Does the part flex during use?",
      "Прогибается ли деталь при работе?",
    ],
    hint: [
      "Karbon fiber uygulanacak görünen dış yüzeyi düşün. Arka taraftaki montaj sırasında esneyen klipsleri değerlendirmeye dahil etme.",
      "Consider the visible surface that would be covered. Leave out rear clips that flex only during fitting.",
      "Оцените видимую поверхность для покрытия. Не учитывайте задние клипсы, которые гнутся только при монтаже.",
    ],
    options: {
      rigid: {
        label: ["Esnemiyor", "Rigid and stable", "Жёсткая и стабильная"],
        description: [
          "Sert bir yapıya sahip ve normal kullanımda şeklini koruyor.",
          "No, it is rigid and stays in shape.",
          "Нет, она жёсткая и сохраняет форму.",
        ],
      },
      mild: {
        label: ["Hafif esniyor", "Slight flex", "Небольшой прогиб"],
        description: [
          "Baskı veya hareket altında biraz bükülüyor.",
          "It flexes slightly.",
          "Слегка прогибается.",
        ],
      },
      marked: {
        label: [
          "Belirgin şekilde esniyor",
          "Noticeable flex",
          "Заметный прогиб",
        ],
        description: [
          "Kullanım sırasında gözle görülür şekilde biçim değiştiriyor.",
          "It flexes noticeably.",
          "Заметно прогибается.",
        ],
      },
      functional: {
        label: [
          "Esnek kalması gerekiyor",
          "Flex is needed for it to work",
          "Гибкость нужна для работы",
        ],
        description: [
          "Bükülmesi veya hareket etmesi parçanın görevini yerine getirmesi için gerekli.",
          "It needs to flex to work properly.",
          "Для работы детали необходима гибкость.",
        ],
      },
      unsure: {
        label: ["Emin değilim", "I'm not sure.", "Не уверен."],
        description: [
          "Parçanın kullanım sırasında nasıl hareket ettiğini bilmiyorum.",
          "I am unsure about this condition.",
          "Я не уверен в этом свойстве.",
        ],
      },
    },
  },
  {
    name: "impact",
    title: [
      "Parça ne sıklıkla darbe alıyor?",
      "How often is the part struck?",
      "Как часто деталь испытывает удары?",
    ],
    hint: [
      "Taş çarpması, sert cisimlerle temas veya günlük kullanım sırasında parçaya gelebilecek fiziksel darbeleri düşün.",
      "Think of stone chips, hard contact and everyday knocks.",
      "Учитывайте попадание камней, контакт с твёрдыми предметами и повседневные удары.",
    ],
    options: {
      none: {
        label: ["Darbe almıyor", "No impacts", "Без ударов"],
        description: [
          "Normal kullanımda darbelere maruz kalmıyor.",
          "It is not exposed to impacts.",
          "Ударов не бывает.",
        ],
      },
      rare: {
        label: [
          "Nadiren küçük darbeler",
          "Occasional minor impacts",
          "Редкие небольшие удары",
        ],
        description: [
          "Zaman zaman taş çarpması veya hafif temas yaşıyor.",
          "It occasionally gets minor knocks.",
          "Изредка испытывает небольшие удары.",
        ],
      },
      frequent: {
        label: [
          "Sık sık küçük darbeler",
          "Frequent minor impacts",
          "Частые небольшие удары",
        ],
        description: [
          "Günlük kullanımda düzenli olarak hafif darbe alıyor.",
          "It often gets minor knocks.",
          "Часто испытывает небольшие удары.",
        ],
      },
      strong: {
        label: [
          "Güçlü darbeler",
          "Strong or repeated impacts",
          "Сильные или повторяющиеся удары",
        ],
        description: [
          "Sert çarpmalara veya yüksek şiddette fiziksel darbelere maruz kalıyor.",
          "It is exposed to strong or repeated impacts.",
          "Испытывает сильные или повторяющиеся удары.",
        ],
      },
      unsure: {
        label: ["Emin değilim", "I'm not sure.", "Не уверен."],
        description: [
          "Parçanın karşılaştığı darbe koşullarını bilmiyorum.",
          "I am unsure about this condition.",
          "Я не уверен в этом свойстве.",
        ],
      },
    },
  },
  {
    name: "environment",
    title: [
      "Parça hangi dış koşullara maruz kalıyor?",
      "What conditions is the part exposed to?",
      "Каким условиям подвергается деталь?",
    ],
    hint: [
      "Parçanın günlük kullanımında karşılaştığı bütün çevresel koşulları seç. Birden fazla seçim yapabilirsin.",
      "Select all the conditions the part faces in normal use.",
      "Выберите все условия, с которыми деталь сталкивается при обычном использовании.",
    ],
    multiple: true,
    options: {
      vibration: {
        label: ["Titreşim", "Constant vibration", "Постоянная вибрация"],
        description: [
          "Motor veya hareket kaynaklı sürekli sarsıntı.",
          "Continuous vibration from the engine or motion.",
          "Постоянная вибрация от двигателя или движения.",
        ],
      },
      water: {
        label: ["Su ve nem", "Water and moisture", "Вода и влага"],
        description: [
          "Yağmur, araç yıkama veya nemli ortam.",
          "Rain, washing or humid surroundings.",
          "Дождь, мойка или влажная среда.",
        ],
      },
      sun: {
        label: ["Güneş ışığı", "Direct sunlight", "Прямой солнечный свет"],
        description: [
          "Düzenli olarak doğrudan güneşe maruz kalma.",
          "Regular exposure to direct sunlight.",
          "Регулярное попадание прямых солнечных лучей.",
        ],
      },
      chemicals: {
        label: [
          "Kimyasal temas",
          "Fuel, oil or chemicals",
          "Топливо, масло или химические вещества",
        ],
        description: [
          "Yakıt, yağ veya kimyasal maddelerin yüzeyle temas etmesi.",
          "Fuel, oil or chemicals contact the surface.",
          "Топливо, масло или химикаты контактируют с поверхностью.",
        ],
      },
      none: {
        label: ["Hiçbiri", "No notable exposure", "Нет заметных воздействий"],
        description: [
          "Belirtilen koşullara maruz kalmıyor.",
          "The part faces none of these conditions.",
          "Деталь не подвергается ни одному из этих воздействий.",
        ],
      },
      unsure: {
        label: ["Emin değilim", "I'm not sure", "Не уверен"],
        description: [
          "Parçanın karşılaştığı çevresel koşulları bilmiyorum.",
          "I am unsure about this condition.",
          "Я не уверен в этом свойстве.",
        ],
      },
    },
  },
  {
    name: "material",
    title: [
      "Mevcut parça hangi malzemeden yapılmış?",
      "What is the existing part made of?",
      "Из чего сделана исходная деталь?",
    ],
    hint: [
      "Karbon fiber görünümüne dönüştürmek veya yeniden üretmek istediğin parçanın mevcut ana malzemesini düşün.",
      "Think about the main material of the part you would like to coat or replace.",
      "Вспомните основной материал детали, которую хотите покрыть или заменить.",
    ],
    options: {
      rigidPlastic: {
        label: ["Sert plastik", "Rigid plastic", "Жёсткий пластик"],
        description: [
          "Normal koşullarda şeklini koruyan plastik parçalar.",
          "Plastic that holds its shape in normal use.",
          "Пластик, сохраняющий форму при обычном использовании.",
        ],
      },
      flexiblePlastic: {
        label: ["Esnek plastik", "Flexible plastic", "Гибкий пластик"],
        description: [
          "Kolayca bükülebilen plastik parçalar.",
          "Plastic that bends easily.",
          "Пластик, который легко гнётся.",
        ],
      },
      metal: {
        label: ["Metal", "Metal", "Металл"],
        description: [
          "Alüminyum, çelik veya benzeri metal parçalar.",
          "Aluminium, steel or a similar metal.",
          "Алюминий, сталь или другой металл.",
        ],
      },
      composite: {
        label: [
          "Cam elyaf veya kompozit",
          "Fibreglass or composite",
          "Стеклопластик или композит",
        ],
        description: [
          "Elyaf ve reçine kullanılarak üretilmiş parçalar.",
          "Made with fibre and resin.",
          "Изготовлена из волокна и смолы.",
        ],
      },
      other: {
        label: ["Diğer malzeme", "Other", "Другое"],
        description: [
          "Yukarıdakilerden farklı bir malzeme.",
          "A material outside the listed options.",
          "Материал вне списка.",
        ],
      },
      unsure: {
        label: ["Bilmiyorum", "I don't know", "Не знаю"],
        description: [
          "Parçanın hangi malzemeden üretildiğini bilmiyorum.",
          "I am unsure about this condition.",
          "Я не уверен в этом свойстве.",
        ],
      },
    },
  },
  {
    name: "original",
    title: [
      "Mevcut parçanla ilgili tercihin nedir?",
      "What would you like to do with the existing part?",
      "Что вы хотите сделать с исходной деталью?",
    ],
    hint: [
      "Elindeki parçanın karbon fiberle kaplanarak kullanılmaya devam edilmesini mi, yoksa onun yerine yeni bir parça üretilmesini mi istediğini düşün.",
      "Would you like to use your original part with a carbon finish or replace it with a new part?",
      "Хотите использовать оригинал с карбоновым покрытием или заменить его новой деталью?",
    ],
    options: {
      coat: {
        label: [
          "Mevcut parçayı dönüştürmek",
          "Coat the existing part",
          "Покрыть исходную деталь",
        ],
        description: [
          "Elimdeki parçanın görünen yüzeyine karbon fiber uygulansın.",
          "I want carbon fibre applied to the existing part.",
          "Хочу покрыть исходную деталь карбоном.",
        ],
      },
      replace: {
        label: [
          "Tamamen yeni bir parça",
          "Make a new carbon part",
          "Изготовить новую карбоновую деталь",
        ],
        description: [
          "Mevcut parçanın yerine bağımsız bir karbon fiber parça üretilsin.",
          "I want a new carbon fibre part to replace it.",
          "Хочу заменить её новой карбоновой деталью.",
        ],
      },
      retain: {
        label: [
          "Orijinal parçayı saklamak",
          "Keep the original unmodified",
          "Сохранить оригинал без изменений",
        ],
        description: [
          "Orijinal parçam değişmeden kalsın ve yerine yeni bir parça kullanayım.",
          "I want to keep the original part unmodified.",
          "Хочу сохранить исходную деталь без изменений.",
        ],
      },
      flexible: {
        label: ["Fark etmez", "Open to either method", "Подходит любой метод"],
        description: [
          "Benim için teknik açıdan en mantıklı yöntem seçilsin.",
          "I'm open to whichever method suits the part.",
          "Мне подходит любой подходящий метод.",
        ],
      },
    },
  },
  {
    name: "weight",
    title: [
      "Parçanın ağırlığı senin için ne kadar önemli?",
      "How important is the part’s weight?",
      "Насколько важен вес детали?",
    ],
    hint: [
      "Karbon fiber görünümünün senin için yeterli olup olmadığını veya mevcut parçanın ağırlığını gerçekten azaltmak isteyip istemediğini düşün.",
      "Consider whether the carbon look is enough or you actually need to reduce the weight.",
      "Решите, достаточно ли карбонового вида или действительно нужно снизить вес.",
    ],
    options: {
      irrelevant: {
        label: ["Önemli değil", "Weight doesn’t matter", "Вес не важен"],
        description: [
          "Küçük bir ağırlık artışı benim için sorun değil.",
          "Weight doesn't matter to me.",
          "Вес для меня не важен.",
        ],
      },
      limitGain: {
        label: [
          "Mümkün olduğunca ağırlaşmasın",
          "Limit added weight",
          "Ограничить увеличение веса",
        ],
        description: [
          "Görünüm önceliğim ancak gereksiz ağırlık istemiyorum.",
          "I want to avoid adding much weight.",
          "Хочу как можно меньше увеличить вес.",
        ],
      },
      reduce: {
        label: [
          "Daha hafif olsun",
          "Lighter than the original",
          "Легче исходной детали",
        ],
        description: [
          "Mevcut parçadan daha hafif bir sonuç istiyorum.",
          "I want it to be lighter than the existing part.",
          "Хочу, чтобы она была легче исходной.",
        ],
      },
      minimum: {
        label: [
          "Maksimum hafiflik",
          "Lowest possible weight",
          "Минимально возможный вес",
        ],
        description: [
          "Mümkün olan en düşük ağırlığı elde etmek temel önceliğim.",
          "I want the lowest practical weight.",
          "Стремлюсь к минимально возможному весу.",
        ],
      },
    },
  },
  {
    name: "mounts",
    title: [
      "Parçanın arka bağlantıları ne kadar karmaşık?",
      "How complex are the part’s rear mounts?",
      "Насколько сложны задние крепления детали?",
    ],
    hint: [
      "Parçanın arkasındaki vida yuvalarını, klipsleri, bağlantı ayaklarını ve araca nasıl sabitlendiğini düşün.",
      "Look at the screw holes, clips, tabs and other attachments on the back of the part.",
      "Оцените отверстия для винтов, клипсы и другие крепления на задней стороне детали.",
    ],
    options: {
      simple: {
        label: ["Basit bağlantılar", "Simple mounts", "Простые крепления"],
        description: [
          "Birkaç standart vida veya basit montaj noktası bulunuyor.",
          "It uses simple mounts.",
          "У неё простые крепления.",
        ],
      },
      multiple: {
        label: [
          "Birden fazla bağlantı",
          "Several mounting points",
          "Несколько точек крепления",
        ],
        description: [
          "Farklı bölgelerde birden fazla vida veya sabitleme noktası var.",
          "It has several screws or mounting points.",
          "Есть несколько винтов или точек крепления.",
        ],
      },
      complex: {
        label: [
          "Karmaşık bağlantılar",
          "Intricate tabs and clips",
          "Сложные выступы и клипсы",
        ],
        description: [
          "Özel şekilli bağlantı ayakları, klipsler veya hassas montaj noktaları bulunuyor.",
          "It has intricate mounting tabs and clips.",
          "Есть сложные крепёжные выступы и клипсы.",
        ],
      },
      exact: {
        label: [
          "Eksiksiz korunmalı",
          "Precise fit must be preserved",
          "Точная посадка должна сохраниться",
        ],
        description: [
          "Orijinal bağlantı yapısında herhangi bir değişiklik istemiyorum.",
          "Its precise mounting geometry needs to be retained.",
          "Геометрию чувствительных креплений нужно сохранить без изменений.",
        ],
      },
      unsure: {
        label: ["Emin değilim", "I'm not sure.", "Не уверен."],
        description: [
          "Parçanın arka bağlantı yapısını bilmiyorum.",
          "I am unsure about this condition.",
          "Я не уверен в этом свойстве.",
        ],
      },
    },
  },
  {
    name: "clearance",
    title: [
      "Parçanın çevresinde yeterli boşluk var mı?",
      "Is there enough clearance around the part?",
      "Достаточно ли зазора вокруг детали?",
    ],
    hint: [
      "Karbon fiber uygulanacak dış yüzeyin çevresindeki diğer parçaları düşün. Arka bağlantıları değil, görünen yüzeyde oluşabilecek küçük bir kalınlık artışını değerlendir.",
      "Think about extra thickness around the visible surface. The rear mounts are a separate consideration.",
      "Оцените запас места для дополнительной толщины видимой поверхности. Задние крепления учитываются отдельно.",
    ],
    options: {
      enough: {
        label: ["Yeterli boşluk var", "Enough clearance", "Достаточный зазор"],
        description: [
          "Dış yüzeyde küçük bir kalınlık artışı montajı etkilemez.",
          "No, there is enough room around it.",
          "Нет, вокруг достаточно свободного места.",
        ],
      },
      tight: {
        label: [
          "Sınırlı boşluk var",
          "Clearance is tight in places",
          "Местами зазор мал",
        ],
        description: [
          "Bazı bölgelerde çevresindeki parçalarla yakın şekilde birleşiyor.",
          "It sits close to other parts in some areas.",
          "Местами близко прилегает к соседним деталям.",
        ],
      },
      none: {
        label: [
          "Boşluk yok",
          "Even a small thickness increase may prevent fitting",
          "Даже небольшое увеличение толщины может помешать монтажу",
        ],
        description: [
          "Dış yüzeydeki küçük bir kalınlık artışı bile montajı engelleyebilir.",
          "Even a small increase in surface thickness could prevent it from fitting.",
          "Даже небольшое увеличение толщины может помешать установке.",
        ],
      },
      unsure: {
        label: ["Emin değilim", "I'm not sure.", "Не уверен."],
        description: [
          "Parçanın çevresindeki boşluk miktarını bilmiyorum.",
          "I am unsure about this condition.",
          "Я не уверен в этом свойстве.",
        ],
      },
    },
  },
  {
    name: "priority",
    title: [
      "Üretimde senin için en önemli konu nedir?",
      "What matters most in production?",
      "Что для вас важнее всего при изготовлении?",
    ],
    hint: [
      "Beklentilerin arasında bir tercih yapılması gerekirse hangi konunun senin için daha önemli olduğunu düşün.",
      "If you have to choose between your goals, consider which one matters most.",
      "Подумайте, какая цель важнее, если придётся выбирать.",
    ],
    options: {
      economy: {
        label: [
          "Ekonomik çözüm",
          "Lowest practical cost",
          "Самое экономичное решение",
        ],
        description: [
          "İhtiyaçlarımı karşılayan en ekonomik uygulamayı istiyorum.",
          "The lowest practical cost.",
          "Самое экономичное решение.",
        ],
      },
      balance: {
        label: [
          "Fiyat ve fayda dengesi",
          "Cost and performance balance",
          "Баланс цены и характеристик",
        ],
        description: [
          "Ödediğim ücretin karşılığında anlamlı teknik ve görsel avantajlar istiyorum.",
          "A balance of cost and performance.",
          "Баланс цены и рабочих характеристик.",
        ],
      },
      original: {
        label: [
          "Orijinal montaj yapısı",
          "Keep original characteristics",
          "Сохранить исходные свойства",
        ],
        description: [
          "Mevcut bağlantıların ve montaj uyumunun korunmasını istiyorum.",
          "Keeping the original part's characteristics.",
          "Сохранение свойств исходной детали.",
        ],
      },
      longevity: {
        label: ["Uzun ömür", "Long-term use", "Длительная эксплуатация"],
        description: [
          "Uygulamanın günlük kullanım koşullarına uygun olmasını önemsiyorum.",
          "Long-term use.",
          "Длительная эксплуатация.",
        ],
      },
      technical: {
        label: [
          "Teknik uygunluk",
          "Best technical solution",
          "Лучшее техническое решение",
        ],
        description: [
          "Maliyetten bağımsız olarak parçama en uygun üretim yaklaşımını istiyorum.",
          "The best technical solution for the part.",
          "Лучшее техническое решение для детали.",
        ],
      },
    },
  },
] as const;

type MethodQuestion = (typeof methodQuizQuestions)[number];
export type MethodQuestionName = MethodQuestion["name"];
export type MethodAnswerValues = {
  [Question in MethodQuestion as Question["name"]]: keyof Question["options"];
};
export type PurposeAnswer = MethodAnswerValues["purpose"];
export type EnvironmentAnswer = MethodAnswerValues["environment"];
export type MultipleAnswer = PurposeAnswer | EnvironmentAnswer;
export type MethodAnswers = Omit<
  MethodAnswerValues,
  "purpose" | "environment" | "clearance"
> & {
  purpose: readonly PurposeAnswer[];
  environment: readonly EnvironmentAnswer[];
  clearance?: MethodAnswerValues["clearance"];
};
export type MethodDraft = Partial<MethodAnswers>;

export const isExclusiveEnvironment = (value: string) =>
  value === "none" || value === "unsure";

export function toggleMultipleAnswer<Value extends MultipleAnswer>(
  selected: readonly Value[],
  value: Value,
): Value[] {
  if (selected.includes(value))
    return selected.filter((item) => item !== value);
  return isExclusiveEnvironment(value)
    ? [value]
    : [...selected.filter((item) => !isExclusiveEnvironment(item)), value];
}

export const prefersSeparatePart = ({ original, flex }: MethodDraft) =>
  original === "retain" ||
  original === "replace" ||
  flex === "mild" ||
  flex === "marked" ||
  flex === "functional";

export const getMethodQuizQuestions = (draft: MethodDraft) =>
  methodQuizQuestions.filter(
    ({ name }) => name !== "clearance" || !prefersSeparatePart(draft),
  );

export function normalizeMethodDraft(draft: MethodDraft): MethodDraft {
  if (!prefersSeparatePart(draft) || draft.clearance === undefined)
    return draft;
  const { clearance: _skipped, ...visibleAnswers } = draft;
  return visibleAnswers;
}

export function isCompleteMethodDraft(
  draft: MethodDraft,
): draft is MethodAnswers {
  return getMethodQuizQuestions(draft).every((question) => {
    const value = draft[question.name];
    if ("multiple" in question) {
      return (
        Array.isArray(value) &&
        value.length > 0 &&
        new Set(value).size === value.length &&
        value.every((item) => Object.hasOwn(question.options, item)) &&
        (value.length === 1 || !value.some(isExclusiveEnvironment))
      );
    }
    return typeof value === "string" && Object.hasOwn(question.options, value);
  });
}

export const questionText = (name: MethodQuestionName) =>
  `methodQuizQuestion_${name}` as const;
export const questionHintText = (name: MethodQuestionName) =>
  `methodQuizHint_${name}` as const;
export const optionText = (name: MethodQuestionName, value: string) =>
  `methodQuizOption_${name}_${value}` as const;
export const optionDetailText = (name: MethodQuestionName, value: string) =>
  `methodQuizOptionDetail_${name}_${value}` as const;

type QuestionMessageKey = ReturnType<
  | typeof questionText
  | typeof questionHintText
  | typeof optionText
  | typeof optionDetailText
>;

export const methodQuizQuestionMessages = Object.fromEntries(
  methodQuizQuestions.flatMap(({ name, title, hint, options }) => [
    [questionText(name), title],
    [questionHintText(name), hint],
    ...Object.entries(options).flatMap(([value, copy]) => [
      [optionText(name, value), copy.label],
      [optionDetailText(name, value), copy.description],
    ]),
  ]),
) as Record<QuestionMessageKey, QuizCopy>;
