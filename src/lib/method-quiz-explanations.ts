import type { Lang } from "./types";
import type { QuizCopy } from "./method-quiz-content";
import type { CheckId, Recommendation, RuleId } from "./method-quiz-rules";

export const inQuizLanguage = (copy: QuizCopy, lang: Lang) =>
  copy[lang === "tr" ? 0 : lang === "en" ? 1 : 2];

type ReasonCopy = { title: QuizCopy; detail: QuizCopy };

export const reasonCopy: Record<
  RuleId | "incompatibleRequirements",
  ReasonCopy
> = {
  criticalSafety: {
    title: [
      "Parçanın güvenli çalışması",
      "Safe operation",
      "Безопасность работы детали",
    ],
    detail: [
      "Parçanın kırılması veya yerinden çıkması güvenliği etkileyebilir. Kaplama parçanın taşıma kapasitesini artırmaz. Bağımsız bir parçanın güvenli çalışması da tasarım ve testle doğrulanana kadar orijinali kullanmaya devam et.",
      "Failure or detachment can affect safety. A surface layer does not increase load capacity. Keep the original until the safe operation of a replacement can be demonstrated through design and testing.",
      "Поломка или отсоединение может повлиять на безопасность. Покрытие не увеличивает несущую способность. Используйте исходную деталь, пока безопасность замены не подтверждена расчётами и испытаниями.",
    ],
  },
  unknownSafety: {
    title: [
      "Parçanın görevi henüz net değil",
      "The part’s role is unclear",
      "Назначение детали пока неясно",
    ],
    detail: [
      "Parçanın güvenlikte nasıl bir rol oynadığı belirsiz ve taşıdığı yük de önemsiz sayılamaz. Önce parçanın işlevini ve yükünü belirle. Bu sırada orijinalini kullanmaya devam et.",
      "The safety function is unclear and the load cannot be disregarded. Identify what the part does and what it supports before changing the original.",
      "Роль детали в обеспечении безопасности неясна, и её нагрузку нельзя игнорировать. Сначала определите назначение и нагрузку, сохранив исходную деталь.",
    ],
  },
  functionalFlex: {
    title: [
      "Esneklik parça için gerekli",
      "The part needs to flex",
      "Детали необходима гибкость",
    ],
    detail: [
      "Parça işini yapabilmek için esniyor. Mevcut yüzeye karbon eklemek bu hareketi kısıtlayabilir veya kaplamaya zarar verebilir. Kalıptan yeni bir parçanın da aynı esnekliği sağlayacağı tasarım ve test olmadan söylenemez.",
      "The part flexes to do its job. A carbon layer could restrict that movement or become damaged. A moulded replacement would need design and testing to show that it can retain the required flexibility.",
      "Гибкость необходима для работы детали. Карбоновый слой может ограничить движение или повредиться. Для новой детали из формы необходимы расчёты и испытания на нужную гибкость.",
    ],
  },
  impactAndLoad: {
    title: [
      "Darbeler parçanın işleviyle birlikte değerlendirilmeli",
      "Impacts and function need to be assessed together",
      "Удары нужно оценивать вместе с назначением детали",
    ],
    detail: [
      "Güçlü veya tekrarlanan darbeler parçanın yükünü ya da çevresindeki parçalarla birlikte çalışmasını etkileyebilir. Kaplamanın veya yeni kompozit parçanın bu koşullarda güvenle çalışacağı doğrulanana kadar orijinali kullan.",
      "Strong or repeated impacts can affect the loads the part carries or how it works with nearby parts. Keep the original until a coating or replacement is shown to handle those conditions safely.",
      "Сильные или повторяющиеся удары могут влиять на нагрузку и совместную работу с соседними деталями. Сохраните оригинал, пока безопасность покрытия или замены не подтверждена.",
    ],
  },
  unsuitableHeat: {
    title: [
      "Çalışma sıcaklığı uygunluk sınırını aşıyor",
      "The operating temperature exceeds the usable range",
      "Рабочая температура выходит за допустимые пределы",
    ],
    detail: [
      "İncelenen iki yöntem için de bu çalışma sıcaklığına uygun bir malzeme sistemi doğrulanamadı. Reçine çalışma sırasında yumuşayabilir veya özelliklerini kaybedebilir. Orijinali kullanmaya devam et.",
      "No suitable material system was verified for either method at the operating temperature. Resin can soften or lose properties in service. Keep using the original part.",
      "Для обоих методов не подтверждена система материалов, подходящая для этой температуры. Смола может размягчиться или потерять свойства. Продолжайте использовать исходную деталь.",
    ],
  },
  unsuitableChemical: {
    title: [
      "Kimyasal temas iki yöntemi de sınırlıyor",
      "Chemical exposure limits both methods",
      "Химическое воздействие ограничивает оба метода",
    ],
    detail: [
      "Gerekli kimyasal dayanım iki yöntem için de sağlanamıyorsa kaplama veya yeni parça kullanım sırasında bozulabilir. Günlük koşullarına uygun bir malzeme sistemi doğrulanana kadar orijinali koru.",
      "If neither method can handle the required chemical exposure, a coating or replacement could degrade in use. Keep the original until a material system is verified for your conditions.",
      "Если ни один способ не обеспечивает нужную химическую стойкость, покрытие или новая деталь могут разрушаться. Сохраните оригинал до подтверждения подходящей системы материалов.",
    ],
  },
  extremeHeat: {
    title: [
      "Çok yüksek çalışma sıcaklığı",
      "Very high operating temperature",
      "Очень высокая рабочая температура",
    ],
    detail: [
      "Egzoz çevresindeki yüksek ısı hem laminasyonda hem de vakum infüzyonunda kullanılan reçineyi etkileyebilir. Gerçek sıcaklığı ve malzeme dayanımını doğrulamadan parçanın görünümü için dönüşüm yapma.",
      "High heat near an exhaust can affect resin in either process. Measure the actual temperature and confirm material suitability before changing the part for its appearance.",
      "Высокая температура возле выхлопа может влиять на смолу при обоих методах. Измерьте фактическую температуру и проверьте материалы перед изменением внешнего вида детали.",
    ],
  },
  highLoad: {
    title: [
      "Sürekli veya yüksek yük",
      "Continuous or heavy loads",
      "Постоянная или высокая нагрузка",
    ],
    detail: [
      "Mevcut yüzeye karbon uygulamak, parçanın daha fazla yük taşıyacağını göstermez. Vakum infüzyonuyla ayrı bir parçanın yapısı bu yüklere göre tasarlanabilir. Hesap ve dayanım doğrulaması tamamlanana kadar orijinal parçayı kullan.",
      "A carbon skin does not demonstrate increased load capacity. With vacuum infusion a separate part can be designed around those loads. Keep the original in service until engineering and strength checks are complete.",
      "Карбоновый слой не подтверждает рост несущей способности. Вакуумная инфузия позволяет спроектировать отдельную деталь под эти нагрузки. До расчётов и испытаний используйте оригинал.",
    ],
  },
  uncertainRole: {
    title: [
      "Parçanın işlevi kontrol edilmeli",
      "Confirm the part’s function",
      "Уточните назначение детали",
    ],
    detail: [
      "Parçanın arızalanması başka bir işlevi etkileyebilir veya bu etki henüz net olmayabilir. Değişiklikten önce parçanın ne yaptığını ve neye bağlandığını kontrol etmek gerekir.",
      "Failure could affect another function, or its effect is not clear yet. Check what the part does and what it attaches to before changing it.",
      "Отказ может повлиять на другую функцию, или его влияние пока неясно. До изменений уточните назначение детали и её крепления.",
    ],
  },
  retainOriginal: {
    title: [
      "Orijinali değiştirmeden saklama isteğin",
      "Keeping the original unmodified",
      "Сохранение оригинала без изменений",
    ],
    detail: [
      "Laminasyonda karbon doğrudan orijinal yüzeye uygulanır. Vakum infüzyonuyla ayrı bir parça üretilir. Orijinale zarar vermeyen bir kalıp hazırlığıyla orijinalini değiştirmeden saklayabilirsin.",
      "Lamination applies carbon directly to the original surface. Vacuum infusion creates a separate part. A moulding plan that protects the original lets you keep it unmodified.",
      "При ламинировании карбон наносят на исходную поверхность. При инфузии создают отдельную деталь. Подготовка формы без повреждения оригинала позволяет сохранить его без изменений.",
    ],
  },
  lessWeight: {
    title: [
      "Gerçek ağırlık azaltma hedefin",
      "Reducing the part’s weight",
      "Снижение веса детали",
    ],
    detail: [
      "Laminasyon mevcut parçaya karbon ve reçine ekler. Vakum infüzyonuyla üretilen ayrı parçanın malzemesi ve kalınlığı ağırlık hedefiyle birlikte tasarlanabilir. Yeni parçanın daha hafif olup olmadığını iki parçayı tartarak doğrula.",
      "Lamination adds carbon and resin to the existing part. A separate infused part can be designed with weight in mind. Weigh both parts to confirm whether the replacement is lighter.",
      "Ламинирование добавляет карбон и смолу к исходной детали. Отдельную деталь можно спроектировать с учётом веса. Чтобы подтвердить снижение веса, взвесьте обе детали.",
    ],
  },
  newPart: {
    title: [
      "Bağımsız bir parça isteğin",
      "Making a separate part",
      "Изготовление отдельной детали",
    ],
    detail: [
      "İstediğin parça, karbon yüzeyin altında orijinale ihtiyaç duymadan kullanılabilmeli. Kalıp içinde ayrı bir parça üreten vakum infüzyonu bu hedefe uyar. Laminasyon mevcut parçanın yüzeyini değiştirir.",
      "You want a part that works without the original underneath. Vacuum infusion produces a separate part in a mould. Lamination changes the surface of the part you already have.",
      "Вам нужна деталь, которая работает без исходной основы. Вакуумная инфузия создаёт отдельную деталь в форме. Ламинирование изменяет поверхность существующей детали.",
    ],
  },
  useOriginal: {
    title: [
      "Mevcut parçanın kullanımda kalması",
      "Keeping the original in service",
      "Сохранение исходной детали в эксплуатации",
    ],
    detail: [
      "Orijinal parçanın kullanımda kalması gerekiyorsa laminasyon yalnızca görünen yüzeyde dönüşüm yapar. İnfüzyon ayrı bir parça üretir ve orijinal bu yeni parçanın altyapısı olarak kullanılmaz.",
      "If the original must stay in use, lamination changes only its visible surface. Infusion makes a separate part without the original as its base.",
      "Если оригинал должен остаться в эксплуатации, ламинирование меняет только видимую поверхность. Инфузия создаёт отдельную деталь без оригинальной основы.",
    ],
  },
  noClearance: {
    title: [
      "Görünen yüzeydeki montaj boşluğu",
      "Clearance around the visible surface",
      "Зазор вокруг видимой поверхности",
    ],
    detail: [
      "Arka bağlantılar aynı kalsa bile karbon ve reçine görünen yüzeye kalınlık ekler. Bu artış mevcut aralığa sığmayabilir. Kalıptan ayrı parça üretmek dış ölçüyü tasarlama olanağı verir. Montaj provası gerekir.",
      "Even with unchanged rear mounts, carbon and resin make the visible surface thicker. That extra thickness may not fit. A separate moulded part lets you design the outer dimensions and confirm the fit with a trial assembly.",
      "Даже при прежних креплениях карбон и смола увеличивают толщину видимой поверхности. Зазора может не хватить. Отдельная деталь из формы позволяет задать наружные размеры и проверить посадку.",
    ],
  },
  thermalInfusion: {
    title: [
      "Mevcut altyapının sıcaklığa uygunluğu",
      "Heat compatibility of the current base",
      "Термостойкость исходной основы",
    ],
    detail: [
      "Mevcut altyapının kaplama için gereken sıcaklık koşullarına uygun olmadığı doğrulandı. Vakum infüzyonu ayrı bir yapı tasarlamaya olanak verir. Nihai parçanın gerçek sıcaklıkta işlevini koruduğu doğrulanmalı.",
      "The existing base was found unsuitable for the heat conditions of a coated part. Vacuum infusion allows a separate structure. Confirm that the finished part retains its function at the actual temperature.",
      "Подтверждено, что имеющаяся основа не подходит для покрытия при этой температуре. Инфузия позволяет спроектировать отдельную деталь. Проверьте её работу при фактической температуре.",
    ],
  },
  thermalLamination: {
    title: [
      "Orijinal altyapının ısıl uyumu",
      "Heat compatibility of the original base",
      "Термостойкость оригинальной основы",
    ],
    detail: [
      "Isı koşullarında mevcut parçaya uygun bir kaplama yaklaşımı değerlendirilebiliyor. Bu yaklaşım orijinal altyapıyı korur. Yeni parçanın aynı sıcaklıkta çalışması ayrıca doğrulanmalıdır.",
      "Under these heat conditions the original can be considered with a compatible coating system. That retains the existing base. A replacement would require its own validation at the same temperature.",
      "При этих температурах можно оценить совместимое покрытие оригинала. Оно сохраняет основу. Для отдельной детали потребуется отдельная проверка при той же температуре.",
    ],
  },
  surfaceIncompatible: {
    title: [
      "Orijinal yüzeyin kaplamaya uyumu",
      "Suitability of the original surface for coating",
      "Пригодность исходной поверхности для покрытия",
    ],
    detail: [
      "Orijinal yüzeyin karbon kaplamaya uygun olmadığı doğrulandı. Kalıptan ayrı bir parça üretmek bu yüzeye tutunma ihtiyacını ortadan kaldırır. Yeni parçanın işlevini ve montajını ayrıca doğrula.",
      "The original surface was found unsuitable for a carbon layer. A separate moulded part avoids relying on adhesion to that surface. Verify the replacement’s function and fit.",
      "Подтверждено, что исходная поверхность не подходит для карбонового покрытия. Отдельная деталь из формы не зависит от сцепления с ней. Проверьте функцию и посадку замены.",
    ],
  },
  flexAndImpact: {
    title: [
      "Esneme ve tekrarlanan darbeler",
      "Flex and repeated impacts",
      "Прогиб и повторяющиеся удары",
    ],
    detail: [
      "Mevcut parça belirgin şekilde esniyor ve tekrarlanan darbeler alıyor. Bu hareket, kaplamanın çatlamasına veya yüzeyden ayrılmasına yol açabilir. Ayrı bir kompozit parça bu kaplama riskini önler. İşlev için gerekli esneklik ve darbe dayanımı ayrıca doğrulanmalı.",
      "The part flexes noticeably and takes repeated impacts. That movement could crack or lift a carbon skin. A separate composite part avoids that coating risk. Required flexibility and impact resistance still need checking.",
      "Деталь заметно прогибается и испытывает повторные удары. Движение может привести к растрескиванию или отслоению покрытия. Отдельная деталь исключает этот риск покрытия, но нужную гибкость и стойкость к ударам нужно проверить.",
    ],
  },
  flexAndVibration: {
    title: [
      "Esneme ve sürekli titreşim",
      "Flex and constant vibration",
      "Прогиб и постоянная вибрация",
    ],
    detail: [
      "Belirgin esnemeye sürekli titreşim de eşlik ediyor. Hareket, karbon kaplamayı ve kenarlarını zorlayabilir. Esneklik zorunlu değilse ayrı parça ile bu kaplama riski önlenebilir. Yeni bağlantılar titreşim altında denenmeli.",
      "Constant vibration accompanies noticeable flex. Repeated movement can stress the coating and its edges. A separate part avoids that coating risk if flexibility is not required. Test the new mounts under vibration.",
      "Заметный прогиб сопровождается постоянной вибрацией. Движение нагружает покрытие и его края. Если гибкость не нужна, отдельная деталь исключает этот риск. Новые крепления нужно испытать при вибрации.",
    ],
  },
  markedFlex: {
    title: [
      "Mevcut parçanın belirgin esnemesi",
      "Noticeable flex in the existing part",
      "Заметный прогиб исходной детали",
    ],
    detail: [
      "Orijinal parça esnediğinde üzerindeki karbon katmanı aynı hareketi karşılayamayabilir. Bu durum kaplamayı çatlatabilir veya kaldırabilir. Esnek kalması gerekmiyorsa bağımsız parça üretimi bu kaplama riskini önler.",
      "When the original flexes, a carbon layer may not move with it, which could crack or lift the layer. If flexibility is not required, producing a separate part avoids that coating risk.",
      "При прогибе основы карбоновый слой может не повторять её движение и трескаться или отслаиваться. Если гибкость не нужна, отдельная деталь исключает этот риск покрытия.",
    ],
  },
  loadedPerformance: {
    title: [
      "Yük ve fiziksel performans hedefi",
      "Load and performance goals",
      "Нагрузка и рабочие характеристики",
    ],
    detail: [
      "Parça yük taşıyor ve fiziksel özelliklerini geliştirmek istiyorsun. Yüzey kaplaması bunu tek başına sağlamaz. Bağımsız bir parçanın yapısını hedefe göre tasarlamak ve yük altında doğrulamak daha tutarlı bir başlangıç.",
      "The part carries a load and you want to improve its physical performance. A surface coating cannot establish that improvement. Designing a separate part around the goal and testing it under load is a better starting point.",
      "Деталь испытывает нагрузку, и вы хотите улучшить её рабочие свойства. Покрытие само по себе не обеспечивает этого. Лучше начать с расчёта отдельной детали под задачу и проверки под нагрузкой.",
    ],
  },
  lightLoad: {
    title: [
      "Parçanın taşıdığı yük",
      "The load on the part",
      "Нагрузка на деталь",
    ],
    detail: [
      "Parçanın taşıdığı yükü ve yükün bağlantılara nasıl aktarıldığını kontrol et. Yüzey kaplaması taşıma kapasitesini doğrulamaz. Kalıptan yeni bir parça için de yük altında kontrol gerekir.",
      "Confirm the load and how it reaches the mounts. A carbon skin does not verify load capacity. A moulded replacement also needs testing under load.",
      "Уточните нагрузку и её передачу на крепления. Карбоновое покрытие не подтверждает несущую способность. Новую деталь также нужно проверить под нагрузкой.",
    ],
  },
  mountsOriginal: {
    title: [
      "Arka bağlantı geometrisi",
      "Rear mounting geometry",
      "Геометрия задних креплений",
    ],
    detail: [
      "KUZMIN laminasyonu yalnızca görünen dış yüzeye uygular. Arka ayaklar, klipsler ve vida yuvaları yerinde kalır. Vakum infüzyonuyla ayrı parça üretilirse bu bağlantıların konumu ve oturuşu yeniden oluşturulup kontrol edilmeli.",
      "KUZMIN lamination covers the visible face only. Rear tabs, clips and screw holes remain in place. A separate infused part needs those positions and the fit to be reproduced and checked.",
      "KUZMIN наносит карбон только на видимую поверхность. Задние выступы, клипсы и отверстия остаются на месте. Для отдельной детали положение и посадку креплений нужно воспроизвести и проверить.",
    ],
  },
  tightClearance: {
    title: [
      "Kaplama kenarlarının oturuşu",
      "Fit along the coated edges",
      "Посадка по краям покрытия",
    ],
    detail: [
      "Görünen yüzeyin birleşimlerinde boşluk dar olabilir. Arka bağlantılar korunsa bile karbon ve reçine birkaç bölgede montajı etkileyebilir. Uygulamadan önce boşluğu ve kaplama sınırlarını ölçmek gerekir.",
      "Gaps around the visible face may be tight. Carbon and resin could affect the fit even with the rear mounts unchanged. Measure edge clearance and define the coating limits first.",
      "По краям видимой поверхности зазор может быть мал. Карбон и смола могут влиять на посадку даже при прежних креплениях. Сначала измерьте зазор и определите границы покрытия.",
    ],
  },
  coatingSelected: {
    title: [
      "Mevcut parçanın yüzeyini yenileme isteğin",
      "Resurfacing the existing part",
      "Обновление поверхности исходной детали",
    ],
    detail: [
      "Mevcut parçada görmek istediğin değişiklik dış yüzeyde. Laminasyon karbonu doğrudan bu yüzeye uygular ve arka bağlantıları korur. Vakum infüzyonu seçilirse bu değişim ayrı bir parça üretilerek yapılır.",
      "Lamination applies carbon to the face you want to change and keeps the existing rear mounts. Vacuum infusion achieves the change by making a separate part.",
      "Ламинирование наносит карбон на нужную поверхность и сохраняет задние крепления. При инфузии для такого изменения создают отдельную деталь.",
    ],
  },
  visualGoal: {
    title: [
      "Görünüm önceliğin",
      "An appearance goal",
      "Внешний вид в приоритете",
    ],
    detail: [
      "Önceliğin görünüm. Orijinal yüzey kaplamaya uygunsa laminasyon, mevcut altyapıyı ve arka bağlantıları koruyarak karbon görünümünü sağlar. İnfüzyon da bu görünümü verebilir ve bunun için ayrı bir parça üretilir.",
      "Your priority is appearance. If the original surface is suitable, lamination delivers the carbon finish while preserving the original base and rear mounts. Infusion can give the same look by making a separate part.",
      "Ваш приоритет — внешний вид. Если исходная поверхность подходит, ламинирование даёт карбоновый вид с сохранением основы и задних креплений. При инфузии тот же вид получают на отдельной детали.",
    ],
  },
  preserveFeatures: {
    title: [
      "Orijinal parçanın özelliklerini koruma önceliğin",
      "Keeping the original part’s characteristics",
      "Сохранение свойств исходной детали",
    ],
    detail: [
      "Laminasyon orijinal parçayı altyapı olarak bırakır ve arka montajı korur. Bağımsız üretimde bu özelliklerin gerektiği ölçüde yeniden sağlanması gerekir. Ön yüzdeki kalınlık ve ağırlık yine kontrol edilmeli.",
      "Lamination retains the original as the base and keeps its rear mounts. A separate part would have to reproduce the features that matter. The visible thickness and weight still need checking.",
      "Ламинирование сохраняет оригинальную основу и задние крепления. На отдельной детали нужные свойства придётся воспроизвести. Толщину поверхности и вес всё равно нужно проверить.",
    ],
  },
  appearancePerformance: {
    title: [
      "Performans beklentisinin kapsamı",
      "What performance means for this part",
      "Рабочие требования к детали",
    ],
    detail: [
      "Yük taşımadığını ve mevcut parçanın veya montajının korunmasının önemli olduğunu belirttin. Şu an tarif ettiğin değişim için kaplama daha az müdahale gerektirir. Fiziksel bir performans hedefi netleşirse yeni bir parça tasarlamak yeniden değerlendirilebilir.",
      "You indicated no load and described a need to keep the part or its fit. A surface finish is the less intrusive fit for that brief. An independent design becomes more relevant if you identify a measurable performance goal.",
      "Вы указали отсутствие нагрузки и необходимость сохранить деталь или её крепления. Покрытие требует меньших изменений. При появлении измеримой рабочей цели можно снова рассмотреть отдельную деталь.",
    ],
  },
  performanceDesign: {
    title: [
      "Fiziksel performans beklentin",
      "A physical performance goal",
      "Цель по рабочим характеристикам",
    ],
    detail: [
      "Fiziksel performansı hedeflediğinde ayrı bir parçanın kalınlığı ve yapısı bu koşullara göre tasarlanabilir. Mevcut yüzeye karbon eklemek tek başına performans artışı sağlamaz. Hedefi ve nasıl ölçüleceğini üretim öncesinde belirlemek gerekir.",
      "An independent part allows its thickness and structure to be designed around the physical goal. A layer on the existing part does not establish an improvement. Define the target and how to measure it before production.",
      "Толщину и структуру отдельной детали можно проектировать под рабочую задачу. Карбоновый слой не подтверждает улучшение. До производства определите цель и способ её измерения.",
    ],
  },
  knownSurface: {
    title: [
      "Sert ve sabit altyapı",
      "A rigid, stable base",
      "Жёсткая, стабильная основа",
    ],
    detail: [
      "Sert ve sabit bir parçada kaplama için mevcut altyapı kullanılabilir. Yüzey uygun hazırlanırsa laminasyonla orijinal arka bağlantılar kalır. Yeni parça üretiminin sağladığı bağımsız yapıya sırf görünüm için ihtiyaç olmayabilir.",
      "A rigid, stable part can provide a base for a coating. With suitable surface preparation, lamination retains its rear mounts. Appearance alone may not call for an independent replacement.",
      "Жёсткая стабильная деталь может служить основой для покрытия. При подходящей подготовке ламинирование сохраняет задние крепления. Для одного лишь внешнего вида отдельная деталь может не понадобиться.",
    ],
  },
  budget: {
    title: [
      "Üretim karmaşıklığı ve bütçe",
      "Production complexity and budget",
      "Сложность изготовления и бюджет",
    ],
    detail: [
      "Laminasyon, uyumlu bir parçada yeni kalıp ve arka bağlantıları yeniden üretme ihtiyacını azaltabilir. Bu da işçiliği etkileyebilir. İki yöntemin bedeli, parça ve mevcut kalıp durumu görülünce netleşir.",
      "On a suitable part, lamination can avoid making a new mould and reproducing rear mounts. That may reduce labour. The cost depends on the part and whether a mould exists.",
      "Для подходящей детали ламинирование позволяет избежать новой формы и изготовления задних креплений. Это может уменьшить трудоёмкость. Стоимость зависит от детали и наличия формы.",
    ],
  },
  heatCheck: {
    title: [
      "Gerçek çalışma sıcaklığı",
      "Actual operating temperature",
      "Фактическая рабочая температура",
    ],
    detail: [
      "Çalışma sıcaklığı kaplamanın veya yeni parçanın reçinesini ve bağlantılarını etkileyebilir. Karbon kullanılması tek başına ısı dayanımı sağlamaz. Yöntemi uygulamadan önce sıcaklığı ölç ve tüm malzemelerin bu koşula uyduğunu kontrol et.",
      "Operating temperature can affect the resin and attachments of a coating or a replacement. Carbon fibre alone does not establish heat suitability. Measure the temperature and check all materials against it.",
      "Рабочая температура влияет на смолу и крепления покрытия или новой детали. Карбон сам по себе не гарантирует термостойкость. Измерьте температуру и проверьте все материалы.",
    ],
  },
  mildHeat: {
    title: ["Hafif sıcaklık etkisi", "Mild heat", "Небольшой нагрев"],
    detail: [
      "Güneş veya hafif motor sıcaklığı iki yöntem için de reçine seçimini etkileyebilir. Kullanım sıcaklığına uygun bir malzeme sistemi kullanılmalı.",
      "Sun or mild engine heat can affect resin selection in either process. Use a material system suited to the operating temperature.",
      "Солнце или небольшой нагрев двигателя влияют на выбор смолы при обоих методах. Выберите материалы для рабочей температуры.",
    ],
  },
  flexCheck: {
    title: [
      "Kaplamanın esnemeyle uyumu",
      "Compatibility with flex",
      "Совместимость покрытия с прогибом",
    ],
    detail: [
      "Hafif veya henüz ölçülmemiş bir esneme kaplama ihtimalini açık bırakır. Hareket azsa mevcut parçayı korumak mümkün olabilir. Kaplama ve orijinal yüzeyin birlikte nasıl davrandığını önce kontrol et.",
      "Slight or unmeasured flex can still allow coating. Keeping the original may work if movement is limited. First check how the coating and original surface move together.",
      "Небольшой или неизмеренный прогиб не исключает покрытия. При ограниченном движении можно сохранить оригинал. Сначала проверьте совместное поведение покрытия и основы.",
    ],
  },
  impactCheck: {
    title: ["Darbe koşulları", "Impact conditions", "Условия ударной нагрузки"],
    detail: [
      "Darbelerin şiddeti ve sıklığı yüzey hasarını ve parçanın hareketini etkiler. Sert bir altyapıda kaplama değerlendirilebilir. Ayrı parçanın darbeye uygunluğu da kullanılan malzeme ve tasarımla doğrulanmalı.",
      "Impact force and frequency affect surface damage and movement. Coating can be considered on a rigid base. A replacement’s impact suitability must also be verified for its materials and design.",
      "Сила и частота ударов влияют на повреждения поверхности и движение детали. Для жёсткой основы можно оценить покрытие. Стойкость новой детали также проверяют с учётом её конструкции и материалов.",
    ],
  },
  vibrationCheck: {
    title: ["Sürekli titreşim", "Constant vibration", "Постоянная вибрация"],
    detail: [
      "Titreşim kaplama kenarlarını veya montaj noktalarını zamanla zorlayabilir. Öneriyi uygulamadan önce parçanın ne kadar hareket ettiğini ve bağlantıların titreşim sırasında nasıl çalıştığını kontrol et.",
      "Vibration can stress coating edges or mounts over time. Check movement and how the attachments behave under vibration before using the recommendation.",
      "Вибрация со временем может нагружать края покрытия или крепления. Перед применением рекомендации проверьте движение детали и работу креплений при вибрации.",
    ],
  },
  chemicalCheck: {
    title: [
      "Yakıt, yağ veya kimyasal teması",
      "Fuel, oil or chemical exposure",
      "Контакт с топливом, маслом или химикатами",
    ],
    detail: [
      "Temas eden maddeler reçineyi ve yüzey korumasını etkileyebilir. İki yöntemde de temasın türüne ve süresine uygun bir sistem seçilmeli.",
      "Exposure can affect resin and the surface finish. Both methods need a system suited to the substance and duration of contact.",
      "Такие вещества могут повлиять на смолу и покрытие. При обоих методах нужны материалы, подходящие для вещества и длительности контакта.",
    ],
  },
  surfaceCheck: {
    title: [
      "Orijinal parçanın yüzey malzemesi",
      "The original surface material",
      "Материал поверхности оригинала",
    ],
    detail: [
      "Malzeme belirsizse veya esnek plastikse tutunma ile esneme ayrı ayrı kontrol edilmeli. Güvenilir tutunma sağlanırsa kaplama değerlendirilebilir. Ayrı parça tasarlanacaksa mevcut malzemenin karşıladığı işlevler belirlenmeli.",
      "If the material is uncertain or a flexible plastic, check adhesion and flex separately. Coating is an option if it bonds reliably. For a separate part, first establish what the existing material is doing.",
      "Если материал неизвестен или это гибкий пластик, отдельно проверьте сцепление и прогиб. При надёжном сцеплении можно оценить покрытие. Для отдельной детали сначала определите функции исходного материала.",
    ],
  },
  metalCheck: {
    title: [
      "Metal ile karbonun birlikte kullanılması",
      "Using metal with carbon",
      "Совместное применение металла и карбона",
    ],
    detail: [
      "Karbon ile bazı metallerin doğrudan teması nemli ortamda metalin zarar görme riskini artırabilir. Kaplama yüzeyinde veya yeni parçanın metal bağlantılarında gereken ayırıcı malzemeyi ve yüzey korumasını kontrol et.",
      "Direct contact between carbon and some metals can increase corrosion risk in moisture. Check the isolation and surface protection needed on a coating or at a replacement part’s metal mounts.",
      "Прямой контакт карбона с некоторыми металлами во влажной среде повышает риск коррозии. Проверьте нужную изоляцию и защиту на поверхности и в металлических креплениях.",
    ],
  },
  unknownMounts: {
    title: [
      "Bağlantı yapısı henüz bilinmiyor",
      "Mounting details are unknown",
      "Крепления пока неизвестны",
    ],
    detail: [
      "Arka ayakların ve klipslerin biçimi bilinmeden yeni bir parçanın montajı kesinleştirilemez. Mevcut bağlantıları incele ve dış yüzey boşluğunu ayrı olarak kontrol et.",
      "Confirm the shape of the rear tabs and clips before relying on a replacement’s fit. Inspect the original mounts and check visible surface clearance separately.",
      "Без формы задних выступов и клипс посадку новой детали подтвердить нельзя. Осмотрите крепления и отдельно проверьте зазоры видимой поверхности.",
    ],
  },
  limitedGain: {
    title: [
      "Ağırlık artışını sınırlama isteğin",
      "Avoiding unnecessary weight gain",
      "Ограничение прибавки веса",
    ],
    detail: [
      "Mevcut parça üzerine kaplama uygulanırsa ağırlık bir miktar artar. Bu artışı ölçerek hedefinle karşılaştır. Kalıptan üretimde de nihai parçanın ağırlığı ölçülmeli.",
      "A coating adds some weight to the existing part. Measure that change against your target. Check the finished weight of a moulded part as well.",
      "Покрытие немного увеличивает вес исходной детали. Измерьте прибавку и сравните с целью. Вес детали из формы также нужно измерить.",
    ],
  },
  serviceLife: {
    title: [
      "Kullanım ömrü beklentin",
      "Long-term use",
      "Длительная эксплуатация",
    ],
    detail: [
      "Hangi yöntemin daha uzun ömürlü olacağı ısıya, darbelere, yüke ve yüzey korumasına bağlı. Önce parçanın hangi koşulda yıprandığını belirle. Böylece malzeme ve tasarım o koşula göre değerlendirilebilir.",
      "Service life depends on heat, impacts, load and surface protection. Identify what wears the part down before choosing materials and design around that condition.",
      "Срок службы зависит от тепла, ударов, нагрузки и защиты поверхности. Определите причину износа, чтобы выбрать материалы и конструкцию под эти условия.",
    ],
  },
  uvCheck: {
    title: ["Güneş ışığı", "Sunlight", "Солнечный свет"],
    detail: [
      "Doğrudan güneş ışığı iki yöntemde de yüzeyin görünümünü zamanla etkileyebilir. UV ışınlarına karşı uygun yüzey koruması seçilmeli.",
      "Direct sunlight can affect the finish over time with either method. Choose surface protection suitable for UV exposure.",
      "Прямой солнечный свет со временем влияет на поверхность при обоих методах. Выберите защиту от ультрафиолета.",
    ],
  },
  moistureCheck: {
    title: ["Su ve nem", "Water and moisture", "Вода и влага"],
    detail: [
      "Su ve nem, karbon yüzeyi ve kesilmiş kenarlar için koruma gerektirebilir. Kenarların ve bağlantı çevresinin kapatılması iki yöntemde de ele alınmalı.",
      "Water and moisture can call for protection at the surface and cut edges. Consider sealing edges and mounting areas with either method.",
      "Вода и влага могут требовать защиты поверхности и обрезанных кромок. При обоих методах предусмотрите герметизацию кромок и креплений.",
    ],
  },
  environmentCheck: {
    title: [
      "Dış ortam koşulları",
      "Exposure conditions",
      "Условия внешней среды",
    ],
    detail: [
      "Titreşim, güneş, nem veya kimyasal temas henüz net değil. Parçanın nerede ve neyle temas ederek çalıştığını kontrol et.",
      "Vibration, sunlight, moisture or chemical exposure are not yet clear. Check where the part is used and what it comes into contact with.",
      "Вибрация, солнце, влажность и химическое воздействие пока неясны. Уточните, где работает деталь и с чем она контактирует.",
    ],
  },
  minimalIntervention: {
    title: [
      "Daha az müdahale ile başlama",
      "Starting with fewer changes",
      "Начало с меньшим вмешательством",
    ],
    detail: [
      "Bağımsız bir parça gerektiren belirleyici bir hedef görünmüyorsa laminasyon, mevcut altyapıyı ve arka bağlantıları koruyan daha sade bir başlangıçtır. Kalıptan yeni bir parça, farklı bir işlev veya ölçü gerektiğinde ek değer sağlayabilir.",
      "Without a deciding reason for a separate part, lamination is a simpler starting point that keeps the base and rear mounts. A moulded part can add value if a different function or fit is needed.",
      "Если отдельная деталь не нужна для конкретной цели, ламинирование — более простой вариант с сохранением основы и креплений. Новая деталь полезна, когда нужны другие размеры или функции.",
    ],
  },
  incompatibleRequirements: {
    title: [
      "Aynı anda karşılanamayan koşullar",
      "Requirements that cannot be met together",
      "Несовместимые требования",
    ],
    detail: [
      "İşaretlenen gereksinimler iki yöntemi de sınırlıyor. Mevcut parçayı kullanmaya devam etmek, hangi koşulun değişebileceği ve her yöntemin hangi işlevleri karşılayabileceği netleşene kadar en az müdahaleli yol.",
      "The requirements limit both methods. Keeping the original is the least intrusive step until it is clear which condition can change and what each method can deliver.",
      "Условия ограничивают оба метода. Сохранение оригинала требует меньше всего вмешательства, пока не ясно, какое условие можно изменить и что обеспечит каждый метод.",
    ],
  },
};

export const checkCopy: Record<CheckId, QuizCopy> = {
  role: [
    "Parçanın görevi ve kırıldığında ya da yerinden çıktığında güvenliğe etkisi",
    "The part’s function and the safety implications of failure or detachment",
    "Назначение детали и влияние поломки или отсоединения на безопасность",
  ],
  load: [
    "Çalışma yükleri, bağlantılara aktarılan kuvvetler ve gerekli dayanım",
    "Service loads, forces at the mounts and required strength",
    "Рабочие нагрузки, силы на креплениях и нужная прочность",
  ],
  flexFunction: [
    "Parçanın işlevi için gereken esneklik ve hareket aralığı",
    "Flexibility and range of movement required for the part to work",
    "Гибкость и диапазон движения, необходимые для работы детали",
  ],
  heat: [
    "Gerçek çalışma sıcaklığı ile reçinenin, altyapının ve bağlantıların ısıl uyumu",
    "Actual operating temperature and heat suitability of resin, base and mounts",
    "Рабочая температура и термостойкость смолы, основы и креплений",
  ],
  surface: [
    "Orijinal malzemenin belirlenmesi ve yüzeyin güvenilir biçimde hazırlanması",
    "Identification of the original material and suitable surface preparation",
    "Определение исходного материала и подходящая подготовка поверхности",
  ],
  originalMaterial: [
    "Orijinal malzemenin sağladığı işlevler ve yeni parçanın karşılaması gereken koşullar",
    "Functions provided by the original material and requirements for the new part",
    "Функции исходного материала и требования к новой детали",
  ],
  flex: [
    "Esneme miktarı ve karbon kaplamanın hareketle uyumu",
    "Amount of flex and how the carbon layer moves with the part",
    "Степень прогиба и поведение покрытия при движении",
  ],
  impact: [
    "Darbelerin şiddeti ve sıklığı ile yüzeyin bu koşullardaki davranışı",
    "Impact severity, frequency and how the surface responds",
    "Сила и частота ударов и поведение поверхности",
  ],
  vibration: [
    "Titreşim altında kaplama kenarları ve bağlantılar",
    "Coating edges and mounts under vibration",
    "Края покрытия и крепления при вибрации",
  ],
  uv: [
    "Güneş gören yüzeylerde UV koruması",
    "UV protection on surfaces exposed to sunlight",
    "УФ-защита поверхностей на солнце",
  ],
  moisture: [
    "Suya ve neme açık kenarların ve bağlantı çevresinin korunması",
    "Protection at edges and around mounts exposed to water and moisture",
    "Защита кромок и зон креплений от воды и влаги",
  ],
  chemical: [
    "Temas eden maddeye uygun reçine ve yüzey koruması",
    "Resin and finish suitable for the substance in contact",
    "Смола и покрытие, стойкие к веществу при контакте",
  ],
  environment: [
    "Parçanın maruz kaldığı dış etkenler",
    "Environmental conditions the part is exposed to",
    "Внешние условия эксплуатации детали",
  ],
  mounts: [
    "Bağlantı ayaklarının konumu, vidaların ve klipslerin montaj provası",
    "Mounting positions and trial assembly of screws and clips",
    "Положение креплений и пробная сборка винтов и клипс",
  ],
  clearance: [
    "Görünen yüzeydeki boşluk, kaplama kalınlığı ve montaj provası",
    "Visible surface clearance, coating thickness and trial fit",
    "Зазор видимой поверхности, толщина покрытия и пробная посадка",
  ],
  weight: [
    "Orijinal parçanın ve tamamlanmış parçanın ölçülen ağırlığı",
    "Measured weight of the original and finished parts",
    "Измеренный вес исходной и готовой деталей",
  ],
  metal: [
    "Metal yüzey veya metal bağlantılar ile karbon arasındaki yalıtım ve yüzey koruması",
    "Isolation and surface protection between carbon and metal surfaces or mounts",
    "Изоляция и защита между карбоном и металлической поверхностью или креплением",
  ],
  mould: [
    "Orijinal parçanın durumuna uygun kalıp planı",
    "A mould plan suited to the original part",
    "План изготовления формы с учётом состояния оригинала",
  ],
  fitRequirements: [
    "Hangi gereksinimlerin değişebileceği ve parçanın korunacak işlevleri",
    "Which requirements can change and what functions must be retained",
    "Какие требования можно изменить и какие функции необходимо сохранить",
  ],
  serviceLife: [
    "Kullanım ömrünü sınırlayan yıpranma biçimi ve gerekli koruma",
    "The wear that limits service life and the protection it requires",
    "Причина износа, ограничивающая срок службы, и нужная защита",
  ],
};

export const changeCopy = {
  clearanceLess: [
    "Görünen yüzeyde ek kalınlığa yer kalmadığı ölçülürse vakum infüzyonuna öncelik ver.",
    "If measurements show no room for extra thickness, consider vacuum infusion first.",
    "Если измерение покажет, что зазора для покрытия нет, сначала рассмотрите вакуумную инфузию.",
  ],
  clearanceMore: [
    "Ölçümde kaplama için yeterli boşluk bulunursa laminasyon tekrar öne çıkabilir.",
    "If measurements show room for a coating, lamination may become the first option.",
    "Если измерение покажет достаточный зазор, приоритет может перейти к ламинированию.",
  ],
  flexMore: [
    "Parçanın belirgin biçimde esnediği ve bu esnekliğin işlev için gerekmediği görülürse vakum infüzyonu öne çıkabilir.",
    "If the part flexes noticeably and that movement is not required, vacuum infusion may become the first option.",
    "Если подтвердится заметный и необязательный для работы прогиб, первым вариантом может стать вакуумная инфузия.",
  ],
  flexLess: [
    "Parçanın düşünüldüğünden az esnediği ve yüzeyin kaplamaya uygun olduğu doğrulanırsa laminasyon yeniden değerlendirilebilir.",
    "If the part flexes less than expected and the surface can take a coating, lamination can be reconsidered.",
    "Если деталь гнётся меньше ожидаемого и подходит для покрытия, можно пересмотреть ламинирование.",
  ],
  cooling: [
    "Ölçülen çalışma sıcaklığı uygun bir reçine ve altyapıyla karşılanabiliyorsa karbon uygulamasını yeniden değerlendir.",
    "Reconsider a carbon conversion if measured temperatures can be handled by a suitable resin and base.",
    "Пересмотрите карбоновую доработку, если измеренная температура допустима для подходящей смолы и основы.",
  ],
  hotter: [
    "Ölçülen sıcaklık iki yöntemin de malzeme sınırlarını aşarsa orijinal parçayı kullanmaya devam et.",
    "Keep the original if measured temperatures exceed the material limits for both methods.",
    "Сохраните оригинал, если измеренная температура превышает допустимые пределы для обоих методов.",
  ],
  role: [
    "Parçanın güvenlik açısından kritik olmadığı ve aldığı yükün düşük olduğu doğrulanırsa karbon uygulamasını yeniden değerlendir.",
    "Reconsider a conversion if the part is confirmed to be non-critical and its loads are low.",
    "Пересмотрите доработку, если подтвердится, что деталь не критична для безопасности и её нагрузки невелики.",
  ],
  criticalRole: [
    "İncelemede parçanın kırılmasının güvenliği doğrudan etkilediği belirlenirse orijinal parçayı kullanmaya devam et.",
    "Keep the original if assessment shows that failure directly affects safety.",
    "Сохраните оригинал, если проверка покажет, что поломка напрямую влияет на безопасность.",
  ],
  impacts: [
    "Darbelerin daha hafif olduğu ve parçanın güvenli işlevini etkilemediği doğrulanırsa karbon uygulaması yeniden değerlendirilebilir.",
    "Reconsider a conversion if impacts are confirmed to be lighter and do not affect safe operation.",
    "Доработку можно пересмотреть, если удары окажутся слабее и не влияют на безопасность.",
  ],
  functionalDesign: [
    "Esnekliğin işlev için zorunlu olmadığı belirlenirse bağımsız kompozit üretimi yeniden değerlendirilebilir.",
    "A separate composite part can be reconsidered if that flexibility is found to be nonessential.",
    "Отдельную композитную деталь можно снова рассмотреть, если гибкость окажется необязательной.",
  ],
  requirements: [
    "Ayrı parça, orijinali saklama veya ağırlık azaltma hedeflerinden vazgeçersen ve mevcut yüzey uygunsa laminasyon yeniden öne çıkabilir.",
    "If the requirements for a separate part, keeping the original untouched or reducing weight change, a suitable existing surface could bring lamination back into consideration.",
    "Если изменятся требования к отдельной детали, сохранению оригинала или снижению веса, при подходящей поверхности можно снова рассмотреть ламинирование.",
  ],
  surface: [
    "Orijinal yüzeyin karbonu güvenilir biçimde tutmadığı görülürse bağımsız parça üretimini önceliklendir.",
    "If the original surface cannot hold the carbon layer reliably, consider a separate part first.",
    "Если исходная поверхность не удерживает карбоновый слой, сначала рассмотрите изготовление отдельной детали.",
  ],
  chemicals: [
    "Gerekli kimyasal dayanımı iki yöntemde de sağlayamazsak orijinal parçayı kullanmaya devam et.",
    "Keep the original if neither process can meet the required chemical resistance.",
    "Сохраните оригинал, если ни один метод не даёт нужной химической стойкости.",
  ],
  chemicalCompatible: [
    "Gerçek temas koşullarına uygun reçine ve yüzey koruması doğrulanırsa karbon uygulamasını yeniden değerlendir.",
    "Reconsider carbon if a resin and finish are verified for the actual exposure.",
    "Пересмотрите карбоновую доработку, если смола и покрытие подтверждены для фактического контакта.",
  ],
  conflictingTargets: [
    "Ölçüm ve işlev kontrolüyle hangi koşulun değişebileceği netleşirse yöntemleri yeniden karşılaştır.",
    "Compare the methods again once measurements and functional checks show which requirement can change.",
    "Сравните методы повторно, когда замеры и проверка функций покажут, какое требование можно изменить.",
  ],
  temperatureChangesMethod: [
    "Mevcut altyapı gerçek çalışma sıcaklığına uygun bulunmazsa vakum infüzyonu öncelikli inceleme yöntemi olabilir.",
    "If the existing base is unsuitable at the actual temperature, vacuum infusion may become the first method to assess.",
    "Если исходная основа не подходит для рабочей температуры, сначала рассмотрите вакуумную инфузию.",
  ],
} satisfies Record<string, QuizCopy>;

export type ChangeId = keyof typeof changeCopy;

export const introductoryCopy: Record<Recommendation, QuizCopy> = {
  lamination: [
    "Verdiğin cevaplar, mevcut parçanın görünen yüzeyine karbon fiber uygulamayı destekliyor. Böylece arka bağlantılar ve orijinal altyapı yerinde kalır.",
    "Your answers point to applying carbon fibre to the visible face of the existing part. The original base and rear mounts stay in place.",
    "Ваши ответы указывают на нанесение карбона на видимую поверхность. Исходная основа и задние крепления сохраняются.",
  ],
  infusion: [
    "Verdiğin cevaplar, kalıpta bağımsız bir karbon fiber parça üretmeyi destekliyor. Yeni parçanın ölçüsü, yapısı ve montajı kullanım koşullarına göre değerlendirilebilir.",
    "Your answers point to making a separate carbon fibre part in a mould. Its size, structure and fit can be assessed for your conditions.",
    "Ваши ответы указывают на изготовление отдельной карбоновой детали в форме. Размеры, структуру и посадку можно оценить под условия эксплуатации.",
  ],
  preserveOriginal: [
    "Verdiğin cevaplarla en uygun adım, orijinal parçayı kullanımda tutmak. Belirttiğin işlevler ve koşullar doğrulanırsa karbon uygulaması yeniden değerlendirilebilir.",
    "Your answers point to keeping the original part in service. A carbon conversion can be reconsidered once the relevant functions and conditions are verified.",
    "По вашим ответам лучше продолжать использовать оригинал. После проверки функций и условий можно снова оценить карбоновую доработку.",
  ],
};

export const alternativeCopy = {
  lamination: [
    "Laminasyon, orijinal parçanın arka bağlantılarını ve altyapısını korur. Görünen yüzeye karbon ve reçine ekleyerek çalışır.",
    "Lamination keeps the existing base and rear mounts by adding carbon and resin to the visible surface.",
    "Ламинирование сохраняет основу и задние крепления, добавляя карбон и смолу на видимую поверхность.",
  ],
  infusion: [
    "Vakum infüzyonu, ayrı bir parçanın kalınlığını ve yapısını tasarlamaya olanak verir. Yeni parça için kalıp ve montaj noktalarının planlanması gerekir.",
    "Vacuum infusion lets you design the thickness and structure of a separate part. It calls for a mould and a plan for the new mounts.",
    "Вакуумная инфузия позволяет спроектировать толщину и структуру отдельной детали. Для неё нужны форма и план креплений.",
  ],
  both: [
    "Laminasyon mevcut yüzeyi değiştirirken vakum infüzyonu ayrı bir parça üretir. Mevcut koşullarda orijinali kullanmak ilgili işlevleri koruyan ilk adımdır.",
    "Lamination changes the existing surface while vacuum infusion creates a separate part. Keeping the original is the first step to retaining the relevant functions in these conditions.",
    "Ламинирование меняет имеющуюся поверхность, а инфузия создаёт отдельную деталь. Использование оригинала пока сохраняет нужные функции.",
  ],
  laminationTradeoff: [
    "Bu parçada laminasyon, belirleyici gereksinimi karşılamıyor veya önce çözülmesi gereken bir uyum riski oluşturuyor.",
    "For this part, lamination misses the deciding requirement or introduces a fit or material risk to resolve first.",
    "В этом случае ламинирование не отвечает решающему требованию или создаёт риск несовместимости, который нужно устранить.",
  ],
  infusionTradeoff: [
    "Bu parçada yeni bir gövde üretmenin ek adımları, önceliğin açısından belirleyici bir avantaj getirmiyor.",
    "For this part, the extra steps of making a replacement offer no decisive advantage for your priority.",
    "Для этой детали дополнительные этапы изготовления замены не дают решающего преимущества для вашей цели.",
  ],
} satisfies Record<string, QuizCopy>;

export const conclusionCopy = {
  lamination: [
    "Mevcut bilgilerle ön tavsiyemiz karbon fiber laminasyon.",
    "Our preliminary recommendation is carbon fibre lamination.",
    "Наша предварительная рекомендация — карбоновое ламинирование.",
  ],
  laminationConditional: [
    "Laminasyonu ilk seçenek olarak değerlendir. Üretimden önce yukarıdaki kontrolleri tamamla.",
    "Assess lamination first. Complete the checks above before production.",
    "Сначала оцените ламинирование. До производства выполните указанные проверки.",
  ],
  infusion: [
    "Mevcut bilgilerle ön tavsiyemiz vakum infüzyonu.",
    "Our preliminary recommendation is vacuum infusion.",
    "Наша предварительная рекомендация — вакуумная инфузия.",
  ],
  infusionConditional: [
    "Vakum infüzyonunu ilk inceleme yöntemi olarak seç. Yukarıdaki koşullar doğrulanana kadar mevcut parçayı kullanmaya devam et.",
    "Assess vacuum infusion first. Keep using the existing part until the conditions above have been verified.",
    "Сначала оцените вакуумную инфузию. Продолжайте использовать имеющуюся деталь, пока условия выше не подтверждены.",
  ],
  preserveOriginal: [
    "Şimdilik orijinal parçanı kullanmaya devam et. Yeniden değerlendirme için yukarıdaki kullanım ve güvenlik koşullarını doğrula.",
    "Keep using the original for now. Verify the use and safety conditions above before reassessing.",
    "Пока продолжайте использовать оригинал. Перед повторной оценкой проверьте указанные условия работы и безопасности.",
  ],
} satisfies Record<string, QuizCopy>;

/** The opening assessment names the factor that actually decided the method. */
export const assessmentCopy: Partial<
  Record<RuleId | "incompatibleRequirements", QuizCopy>
> = {
  criticalSafety: [
    "Parçanın hasar görmesi sürüşü veya kullanıcıyı doğrudan etkileyebilir. Güvenli kullanım doğrulanana kadar mevcut parçayı kullanmanı öneriyoruz.",
    "Failure could directly affect the rider or user. We recommend keeping the original until safe operation can be demonstrated.",
    "Повреждение детали может напрямую повлиять на безопасность. Рекомендуем сохранить оригинал до подтверждения безопасной работы.",
  ],
  unknownSafety: [
    "Parçanın taşıdığı yük ve güvenlikle ilişkisi netleşene kadar orijinali kullanımda tut. İlk adım parçanın ne işe yaradığını belirlemek.",
    "Keep the original in service until the load and safety role are clear. Start by confirming what the part does.",
    "Используйте оригинал, пока не определены нагрузка и роль детали в безопасности. Начните с уточнения её назначения.",
  ],
  functionalFlex: [
    "Parçanın çalışabilmesi için esnek kalması gerekiyor. Bu hareketi koruduğu doğrulanmış bir çözüm bulunana kadar orijinal parçayı kullan.",
    "The part needs to remain flexible to work. Keep the original until a solution is shown to retain that movement.",
    "Для работы детали нужна гибкость. Используйте оригинал, пока не подтверждено решение, сохраняющее необходимое движение.",
  ],
  impactAndLoad: [
    "Parça güçlü darbelerle birlikte yük veya başka bir işlevle ilgili koşullara maruz kalıyor. Bu kullanım doğrulanana kadar orijinali korumak en uygun adım.",
    "Strong impacts coincide with load or an operational concern. Keeping the original is the best next step until that use can be verified.",
    "Сильные удары сочетаются с нагрузкой или важной функцией детали. Сохранение оригинала — первый шаг до проверки этих условий.",
  ],
  extremeHeat: [
    "Çok sıcak bir bölgede çalışan parçanın gerçek sıcaklığını ölçmeden kaplama veya yeni gövdeye geçme. Bu sırada orijinal parçayı kullan.",
    "Keep the original until the actual temperature in this hot area has been measured and a material system can be verified.",
    "Сохраните оригинал, пока не измерена температура в этой зоне и не подтверждена подходящая система материалов.",
  ],
  highLoad: [
    "Sürekli veya yüksek yük için ilk inceleme vakum infüzyonu olmalı. Yükleri karşıladığı doğrulanana kadar mevcut parçayı kullanmaya devam et.",
    "Assess vacuum infusion first for continuous or heavy loads. Keep the existing part in use until the replacement's load capacity is verified.",
    "При постоянной или высокой нагрузке сначала оцените вакуумную инфузию. Используйте исходную деталь до подтверждения несущей способности замены.",
  ],
  retainOriginal: [
    "Orijinal parçanı değiştirmeden saklama isteğin, ayrı bir gövde üretmeyi öne çıkarıyor. Vakum infüzyonu bu dönüşümü kalıpta yapmamızı sağlar.",
    "Keeping the original untouched points to a separate carbon part. Vacuum infusion makes that part in a mould.",
    "Чтобы сохранить оригинал без изменений, подходит отдельная карбоновая деталь. Вакуумная инфузия позволяет изготовить её в форме.",
  ],
  lessWeight: [
    "Ağırlık hedefin için yeni bir parçanın yapısını ve kalınlığını tasarlamak daha uygun. Vakum infüzyonunu bu nedenle öneriyoruz.",
    "Your weight goal is better served by designing the structure and thickness of a separate part. That points to vacuum infusion.",
    "Для снижения веса лучше спроектировать структуру и толщину отдельной детали. Поэтому рекомендуем вакуумную инфузию.",
  ],
  newPart: [
    "Mevcut parçanın yerine bağımsız bir karbon fiber parça istiyorsun. Vakum infüzyonuyla kalıptan ayrı bir gövde üretilebilir.",
    "You want a separate carbon part to replace the existing one. Vacuum infusion can produce that independent part in a mould.",
    "Вам нужна отдельная карбоновая деталь взамен исходной. При вакуумной инфузии её можно изготовить в форме.",
  ],
  noClearance: [
    "Görünen yüzeyde ek kalınlık montajı engelleyebileceği için vakum infüzyonunu önce değerlendir. Yeni parçanın dış ölçülerini ve oturuşunu kontrol etmek gerekir.",
    "Extra thickness on the visible face could affect the fit, so assess vacuum infusion first. A replacement's dimensions and fit need to be checked.",
    "Дополнительная толщина видимой поверхности может помешать монтажу. Сначала оцените инфузию, проверив размеры и посадку новой детали.",
  ],
  thermalInfusion: [
    "Isı koşulları mevcut altyapının kaplanmasını sınırlıyor. Sıcaklığa uygun bir kompozit sistem doğrulanabiliyorsa önce vakum infüzyonunu değerlendir.",
    "Heat limits coating the original base. Assess vacuum infusion first if a suitable composite system can be verified for the temperature.",
    "Температура ограничивает нанесение покрытия на исходную основу. Если подходящий композит подтверждён, сначала оцените вакуумную инфузию.",
  ],
  thermalLamination: [
    "Mevcut altyapı sıcaklığa uygun bir kaplama seçeneği sunuyor. Çalışma sıcaklığı ve reçine uyumu kontrol edilerek laminasyon değerlendirilebilir.",
    "The original base allows a coating option for the operating temperature. Assess lamination by checking the actual temperature against the resin system.",
    "Исходная основа позволяет рассмотреть покрытие для рабочей температуры. Оцените ламинирование после проверки температуры и смолы.",
  ],
  surfaceIncompatible: [
    "Mevcut yüzey karbon kaplamaya uygun bulunmadığı için ayrı bir parça öncelikli inceleme yolu. Yeni parçanın işlevi ve montajı ayrıca doğrulanmalı.",
    "A separate part is the first path to assess because the current surface cannot take a carbon coating. Its function and fit still need checking.",
    "Поскольку исходная поверхность не подходит для покрытия, сначала рассмотрите отдельную деталь. Её функцию и посадку нужно проверить.",
  ],
  flexAndImpact: [
    "Esneme ve tekrarlanan darbeler yüzey kaplamasına zarar verebilir. Gerekli esneklik ve darbe koşulları doğrulanırsa vakum infüzyonu daha uygun bir başlangıç.",
    "Flex and recurring impacts could damage a surface layer. Vacuum infusion is the better starting point if flexibility and impact needs can be verified.",
    "Прогиб и повторные удары могут повредить покрытие. Если требуемая гибкость и стойкость к ударам подтверждены, начните с оценки инфузии.",
  ],
  flexAndVibration: [
    "Esneme ve titreşim birlikte kaplama için bir uyum riski oluşturuyor. Parçanın esnek kalması gerekmiyorsa vakum infüzyonuna öncelik ver.",
    "Flex and vibration together increase the risk to a coating. Assess vacuum infusion first if the part does not need to remain flexible.",
    "Прогиб вместе с вибрацией повышает риск повреждения покрытия. Если гибкость не обязательна, сначала рассмотрите вакуумную инфузию.",
  ],
  markedFlex: [
    "Mevcut parçanın belirgin hareketi karbon kaplamayı zorlayabilir. Esneklik işlev için gerekli değilse vakum infüzyonunu önce değerlendir.",
    "Noticeable movement can put strain on a carbon skin. Assess vacuum infusion first if flexibility is not needed for the part to work.",
    "Заметное движение нагружает карбоновое покрытие. Если для работы детали гибкость не обязательна, сначала оцените инфузию.",
  ],
  mountsOriginal: [
    "Parçandaki arka bağlantıları yerinde tutmak önemli. Laminasyon, karbonu görünen dış yüzeye uygulayarak bu montajı korur.",
    "Keeping your rear mounts in place matters. Lamination retains them by applying carbon only to the visible face.",
    "Важно сохранить задние крепления. Ламинирование оставляет их на месте, покрывая только видимую поверхность.",
  ],
  coatingSelected: [
    "İstediğin uygulama mevcut parçanın görünen yüzeyinde. Bu yüzeyin uygunluğu kontrol edilerek arka bağlantılara dokunmadan laminasyon değerlendirilebilir.",
    "You want to change the existing visible face. Lamination can do that while leaving the rear mounts in place, subject to a surface check.",
    "Вы хотите изменить видимую поверхность имеющейся детали. Ламинирование позволяет сохранить задние крепления после проверки поверхности.",
  ],
  visualGoal: [
    "Görünüm hedefin için mevcut parçayı kullanmak daha az müdahale gerektiriyor. Laminasyonla görünen yüzeye karbon fiber uygulanabilir ve orijinal arka bağlantılar yerinde kalır.",
    "Using the existing part is the simpler way to achieve the look you want. Lamination puts carbon on the visible surface and keeps the original rear mounts.",
    "Сохранение исходной детали требует меньше изменений для нужного внешнего вида. Ламинирование наносит карбон на видимую поверхность и сохраняет задние крепления.",
  ],
  incompatibleRequirements: [
    "Gereksinimlerin bir arada karşılanabilmesi için parçayı ve koşulları yeniden incelemek gerekir. Bu aşamada orijinalini kullanmaya devam et.",
    "Meeting these requirements together calls for checking the part and its conditions. Keep the original in service for now.",
    "Чтобы выполнить требования вместе, нужно проверить деталь и условия эксплуатации. Пока используйте оригинал.",
  ],
};

export const nextCheckCopy: Partial<Record<CheckId, QuizCopy>> = {
  role: [
    "İlk olarak parçanın güvenli kullanımda hangi görevi üstlendiğini belirle.",
    "First clarify the role the part plays in safe use.",
    "Сначала уточните роль детали в безопасной эксплуатации.",
  ],
  load: [
    "Parçanın yüklerini ve bağlantılarını mühendislik hesabı ve gerekliyse testle doğrula.",
    "Verify the loads and mounts with engineering checks and testing where needed.",
    "Подтвердите нагрузки и крепления расчётами и при необходимости испытаниями.",
  ],
  heat: [
    "Parçanın gerçek çalışma sıcaklığını ölç ve buna uygun malzeme sistemini doğrula.",
    "Measure the actual operating temperature and verify a suitable material system.",
    "Измерьте рабочую температуру и подтвердите подходящую систему материалов.",
  ],
  flexFunction: [
    "Esnekliğin parçanın işlevi açısından gerekli olup olmadığını kontrol et.",
    "Check whether the part needs flexibility in order to function.",
    "Проверьте, нужна ли гибкость для работы детали.",
  ],
  impact: [
    "Darbelerin şiddetini ve parçanın darbede nasıl hareket ettiğini doğrula.",
    "Confirm the severity of the impacts and how the part moves when struck.",
    "Уточните силу ударов и поведение детали при ударе.",
  ],
  flex: [
    "Mevcut parçanın kullanım sırasında ne kadar esnediğini kontrol et.",
    "Check how much the existing part flexes in use.",
    "Проверьте, насколько исходная деталь гнётся при работе.",
  ],
  clearance: [
    "Görünen yüzeyin boşluğunu ölçerek montajı kontrol et.",
    "Measure clearance around the visible face and check the fit.",
    "Измерьте зазоры вокруг видимой поверхности и проверьте посадку.",
  ],
  weight: [
    "Hafifliği, orijinal ile biten parçanın ağırlığını karşılaştırarak doğrula.",
    "Verify any weight reduction by comparing the original and finished parts.",
    "Подтвердите снижение веса, сравнив исходную и готовую детали.",
  ],
  surface: [
    "Önce mevcut yüzeyin kaplamaya uygunluğunu kontrol et.",
    "Start by checking whether the existing surface can take a coating.",
    "Сначала проверьте пригодность исходной поверхности для покрытия.",
  ],
  originalMaterial: [
    "Yeni parçayı tasarlamadan önce mevcut malzemenin hangi işlevleri karşıladığını belirle.",
    "Before designing a replacement, identify the functions the current material performs.",
    "До проектирования замены определите функции исходного материала.",
  ],
  chemical: [
    "Temas eden maddenin türünü ve malzeme uyumunu doğrula.",
    "Verify the type of exposure and material compatibility.",
    "Уточните вещество при контакте и подтвердите совместимость материалов.",
  ],
  mounts: [
    "Bağlantı noktalarını ölç ve parçanın montaj provasını planla.",
    "Measure the mounting points and plan a trial assembly.",
    "Измерьте точки крепления и запланируйте пробную сборку.",
  ],
};
