import type { Lang } from "./types";
import type { QuizCopy } from "./method-quiz-content";
import type { CheckId, Method, RuleId } from "./method-quiz-rules";

export const inQuizLanguage = (copy: QuizCopy, lang: Lang) =>
  copy[lang === "tr" ? 0 : lang === "en" ? 1 : 2];

type ReasonCopy = { title: QuizCopy; detail: QuizCopy };

export const reasonCopy: Record<RuleId, ReasonCopy> = {
  criticalSafety: {
    title: [
      "Parçanın güvenli çalışması",
      "Safe operation",
      "Безопасность работы детали",
    ],
    detail: [
      "Hasar sürüşü veya kullanıcı güvenliğini etkileyebileceği için parçanın görevini ve maruz kaldığı yükleri inceliyoruz. Üretimden önce mühendislik hesabı ve gerekli testlerle güvenliğini doğruluyoruz.",
      "Because failure can affect rider or user safety, we assess the part’s function and loads. We verify safety through engineering and the necessary tests before production.",
      "Поскольку поломка может повлиять на безопасность, мы оцениваем назначение и нагрузки детали. До производства подтверждаем безопасность расчётами и необходимыми испытаниями.",
    ],
  },
  unknownSafety: {
    title: [
      "Parçanın görevi henüz net değil",
      "The part’s role is unclear",
      "Назначение детали пока неясно",
    ],
    detail: [
      "Parçanın güvenlik açısından görevini ve taşıdığı yükü henüz bilmiyoruz. Yöntemin uygulanabilirliğini belirlemek için önce bu iki bilgiyi netleştiriyoruz.",
      "The safety role and load are still unknown. We establish both before deciding whether the method can be applied.",
      "Роль детали в безопасности и нагрузка пока неизвестны. Мы уточняем их, прежде чем определять применимость метода.",
    ],
  },
  functionalFlex: {
    title: [
      "Esneklik parça için gerekli",
      "The part needs to flex",
      "Детали необходима гибкость",
    ],
    detail: [
      "Gövdenin çalışması için esnemesi gerektiğinden vakum infüzyonuyla bağımsız bir tasarımı değerlendiriyoruz. Yeni parçanın gereken hareketi sağlayabildiğini üretimden önce doğruluyoruz.",
      "Because the body needs to flex, we assess a standalone design made by vacuum infusion. We design the material structure for that movement and verify flexibility by testing.",
      "Поскольку корпусу нужна гибкость, мы рассматриваем отдельную деталь методом инфузии. Проектируем структуру под нужное движение и проверяем гибкость испытаниями.",
    ],
  },
  impactAndLoad: {
    title: [
      "Darbeler parçanın işleviyle birlikte değerlendirilmeli",
      "Impacts and function need to be assessed together",
      "Удары нужно оценивать вместе с назначением детали",
    ],
    detail: [
      "Belirttiğin darbeleri parçanın taşıdığı yük ve çalışma biçimiyle birlikte değerlendiriyoruz. Uygulamaya geçmeden önce bu koşulları mühendislik hesabı ve gerekli testlerle doğruluyoruz.",
      "We assess the reported impacts alongside the part’s loads and function. We use engineering checks and the necessary tests to verify those conditions before production.",
      "Мы оцениваем указанные удары вместе с нагрузкой и функцией детали. До производства проверяем эти условия расчётами и испытаниями.",
    ],
  },
  unsuitableHeat: {
    title: [
      "Çalışma sıcaklığı uygunluk sınırını aşıyor",
      "The operating temperature exceeds the usable range",
      "Рабочая температура выходит за допустимые пределы",
    ],
    detail: [
      "Ölçülen sıcaklığa her iki yöntem için de uygun bir malzeme sistemi bulunmadığından mevcut koşullarda üretim önermiyoruz.",
      "We do not recommend production under the current conditions because neither method has a suitable material system at the measured temperature.",
      "Мы не рекомендуем производство в этих условиях: для измеренной температуры подходящей системы материалов нет ни у одного метода.",
    ],
  },
  unsuitableChemical: {
    title: [
      "Kimyasal temas iki yöntemi de sınırlıyor",
      "Chemical exposure limits both methods",
      "Химическое воздействие ограничивает оба метода",
    ],
    detail: [
      "Belirtilen temasa iki yöntemle de uygun kimyasal dayanımı sağlayamadığımız için mevcut koşullarda üretim önermiyoruz.",
      "We do not recommend production under the current conditions because neither method meets the chemical resistance required for the stated exposure.",
      "Мы не рекомендуем производство в этих условиях, поскольку ни один метод не обеспечивает требуемую химическую стойкость.",
    ],
  },
  highLoad: {
    title: [
      "Sürekli veya yüksek yük",
      "Continuous or heavy loads",
      "Постоянная или высокая нагрузка",
    ],
    detail: [
      "Laminasyonu görünüm için değerlendirirken mevcut parçanın taşıyıcı görevini koruyoruz. Bağımsız bir parça tasarladığımızda yükleri ve bağlantılara aktarılan kuvvetleri hesap ve testlerle doğruluyoruz.",
      "When assessing lamination for appearance, we preserve the existing part’s load-bearing function. For a standalone part, we verify the loads and forces at its mounts through engineering and testing.",
      "При оценке ламинирования для изменения внешнего вида мы сохраняем несущую функцию оригинала. Для отдельной детали проверяем нагрузки и усилия в креплениях расчётами и испытаниями.",
    ],
  },
  independentLoad: {
    title: [
      "Yük taşıyan bağımsız parça",
      "A separate load-bearing part",
      "Отдельная деталь под нагрузкой",
    ],
    detail: [
      "Yük taşıyan bağımsız parçanın yapısını ve bağlantılarını kullanım koşullarına göre tasarlıyoruz. Yük aktarımını ve gerekli dayanımı üretimden önce doğruluyoruz.",
      "We design the standalone part and its mounts for the stated service loads. We verify load transfer and strength before production.",
      "Мы проектируем отдельную деталь и её крепления под рабочие нагрузки. До производства проверяем передачу усилий и прочность.",
    ],
  },
  uncertainRole: {
    title: [
      "Parçanın işlevi kontrol edilmeli",
      "Confirm the part’s function",
      "Уточните назначение детали",
    ],
    detail: [
      "Parçanın çevresindeki bileşenlerle nasıl çalıştığını inceliyoruz. Uygulamayı planlamadan önce bu görevi ve değişmesi durumunda ortaya çıkabilecek etkileri belirliyoruz.",
      "We examine how the part works with surrounding components. We establish its role and the effect of changing it before planning production.",
      "Мы изучаем работу детали с соседними компонентами и выясняем её роль и последствия изменений до планирования производства.",
    ],
  },
  retainOriginal: {
    title: [
      "Orijinali değiştirmeden saklama isteğin",
      "Keeping the original unmodified",
      "Сохранение оригинала без изменений",
    ],
    detail: [
      "Orijinalini değiştirmeden saklayabilmen için vakum infüzyonuyla ayrı bir parça üretiyoruz.",
      "We use vacuum infusion to make a separate part so you can keep your original untouched.",
      "Мы изготавливаем отдельную деталь методом инфузии, чтобы вы могли сохранить оригинал без изменений.",
    ],
  },
  lessWeight: {
    title: [
      "Gerçek ağırlık azaltma hedefin",
      "Reducing the part’s weight",
      "Снижение веса детали",
    ],
    detail: [
      "Vakum infüzyonunda yeni parçanın ağırlığını mevcut gövdeden bağımsız tasarlıyoruz. Bu sayede daha hafif parça hedefini üretim yaklaşımının başında ele alabiliyoruz.",
      "With vacuum infusion we design the new part’s weight independently of the original body. That lets us consider your lower-weight goal from the start.",
      "При инфузии мы проектируем вес отдельно от исходного корпуса и поэтому учитываем цель по снижению веса с самого начала.",
    ],
  },
  newPart: {
    title: [
      "Bağımsız bir parça isteğin",
      "Making a separate part",
      "Изготовление отдельной детали",
    ],
    detail: [
      "Vakum infüzyonuyla istediğin karbon fiber parçayı mevcut gövdeden bağımsız üretiyoruz. Yapısını kullanım amacına göre tasarlıyoruz.",
      "With vacuum infusion we make your carbon fibre part independently of the original body. We design its structure for how you’ll use it.",
      "Методом инфузии мы изготавливаем деталь независимо от исходного корпуса и проектируем её под назначение.",
    ],
  },
  useOriginal: {
    title: [
      "Mevcut parçanın kullanımda kalması",
      "Keeping the original in service",
      "Сохранение исходной детали в эксплуатации",
    ],
    detail: [
      "Mevcut parçanın kullanımda kalması gerekiyorsa görünen yüzeye laminasyon uygulamayı değerlendiriyoruz. Böylece orijinal gövde ve bağlantı yapısı yerinde kalıyor.",
      "Where the existing part must stay in service, we assess lamination on the visible face. That retains the original body and mounts.",
      "Если оригинал должен остаться в эксплуатации, мы рассматриваем ламинирование видимой поверхности, сохраняя корпус и крепления.",
    ],
  },
  noClearance: {
    title: [
      "Görünen yüzeydeki montaj boşluğu",
      "Clearance around the visible surface",
      "Зазор вокруг видимой поверхности",
    ],
    detail: [
      "Görünen yüzeydeki boşluk ek kaplama kalınlığını karşılamadığı için vakum infüzyonuyla ayrı bir gövdeyi değerlendiriyoruz. Dış ölçüleri mevcut montaj alanına göre belirliyoruz.",
      "Because there is no room for a surface layer, we assess a separate body made by infusion. We design its external dimensions around the available mounting space.",
      "Поскольку места для дополнительной толщины нет, мы рассматриваем отдельный корпус методом инфузии. Задаём его наружные размеры с учётом места установки.",
    ],
  },
  thermalInfusion: {
    title: [
      "Mevcut altyapının sıcaklığa uygunluğu",
      "Heat compatibility of the current base",
      "Термостойкость исходной основы",
    ],
    detail: [
      "Doğrulanan çalışma sıcaklığı mevcut altyapıyla kaplamayı sınırlıyor. Vakum infüzyonuyla ayrı bir gövdeyi değerlendiriyor, yeni parçanın o sıcaklıkta çalışabilmesini doğruluyoruz.",
      "The verified temperature limits coating on the current base. We assess a standalone infused body and specify its material system for the measured heat.",
      "Подтверждённая температура ограничивает покрытие исходной основы. Мы оцениваем отдельный корпус методом инфузии и выбираем материалы под измеренную температуру.",
    ],
  },
  thermalLamination: {
    title: [
      "Orijinal altyapının ısıl uyumu",
      "Heat compatibility of the original base",
      "Термостойкость оригинальной основы",
    ],
    detail: [
      "Mevcut altyapıyla uyumlu bir kaplama sistemi belirlediğimiz için laminasyonu öne alıyoruz. Uygulamanın bu sıcaklığa uygunluğunu üretimden önce doğruluyoruz.",
      "We prioritise lamination because we identified a coating system compatible with the existing base. We verify that the finish is suitable at the part’s operating temperature before production.",
      "Мы отдаём приоритет ламинированию, поскольку определили совместимую систему покрытия. До производства подтверждаем пригодность покрытия при рабочей температуре.",
    ],
  },
  surfaceIncompatible: {
    title: [
      "Orijinal yüzeyin kaplamaya uyumu",
      "Suitability of the original surface for coating",
      "Пригодность исходной поверхности для покрытия",
    ],
    detail: [
      "Mevcut yüzeyin kaplamaya uygun olmadığını doğruladığımız için vakum infüzyonuyla bağımsız üretimi değerlendiriyoruz. Yeni parçayı gereken işlevlere ve montaj yapısına göre tasarlıyoruz.",
      "Since the original surface has been verified as unsuitable for coating, we assess a separate infused part. We design it around the required functions and mounting geometry.",
      "Поскольку исходная поверхность подтверждённо не подходит для покрытия, мы оцениваем отдельную деталь методом инфузии. Проектируем её под необходимые функции и крепления.",
    ],
  },
  flexAndImpact: {
    title: [
      "Esneme ve tekrarlanan darbeler",
      "Flex and repeated impacts",
      "Прогиб и повторяющиеся удары",
    ],
    detail: [
      "Gövde esnemesi ve tekrarlanan darbeleri birlikte ele alıyoruz. Ayrı parçayı vakum infüzyonuyla tasarlayarak gerekli esnekliği ve darbe dayanımını hedefliyor, bu özellikleri testle doğruluyoruz.",
      "We consider body flex and recurring impacts together. With vacuum infusion we can design a separate part around the required flexibility and impact resistance, then verify both by testing.",
      "Мы учитываем прогиб корпуса и повторные удары вместе. При инфузии проектируем отдельную деталь с нужной гибкостью и ударостойкостью и проверяем их испытаниями.",
    ],
  },
  flexAndVibration: {
    title: [
      "Esneme ve sürekli titreşim",
      "Flex and constant vibration",
      "Прогиб и постоянная вибрация",
    ],
    detail: [
      "Esneme ve sürekli titreşim için vakum infüzyonuyla bağımsız bir tasarımı öne alıyoruz. Gövdeyi ve bağlantıları bu hareketi dikkate alarak tasarlıyor, gerekli esnekliği doğruluyoruz.",
      "We prioritise a standalone infused design for the combination of flex and constant vibration. We design the body and mounts for that movement and verify the required flexibility.",
      "При одновременном прогибе и вибрации мы отдаём приоритет отдельной детали методом инфузии. Проектируем корпус и крепления под движение и проверяем требуемую гибкость.",
    ],
  },
  markedFlex: {
    title: [
      "Mevcut gövdenin esnemesi",
      "Flex in the existing body",
      "Прогиб исходного корпуса",
    ],
    detail: [
      "Mevcut gövde kullanım sırasında esnediği için vakum infüzyonuyla ayrı bir yapı tasarlamayı öneriyoruz. Parçanın hangi ölçüde hareket etmesi gerektiğini belirleyip yeni tasarımda doğruluyoruz.",
      "Because the body flexes in use, we recommend assessing a standalone infused design. We establish how much movement the part needs and verify that in the new design.",
      "Поскольку корпус прогибается при работе, мы рекомендуем отдельную деталь методом инфузии. Определяем нужную степень подвижности и проверяем её в новой конструкции.",
    ],
  },
  lightLoad: {
    title: [
      "Parçanın taşıdığı yük",
      "The load on the part",
      "Нагрузка на деталь",
    ],
    detail: [
      "Parçanın taşıdığı yükü ve bunun bağlantılara nasıl aktarıldığını belirliyoruz. Üretim kapsamını bu bilgilerle netleştiriyoruz.",
      "We establish the part’s load and how the forces pass through its mounts. We use that information to define the production scope.",
      "Мы определяем нагрузку детали и её передачу на крепления. На этой основе уточняем объём производства.",
    ],
  },
  mountsOriginal: {
    title: [
      "Arka bağlantı geometrisi",
      "Rear mounting geometry",
      "Геометрия задних креплений",
    ],
    detail: [
      "Laminasyonda yalnızca görünen dış yüzeye karbon fiber uyguluyoruz. Böylece bağlantı ayaklarını, klipsleri ve vida yuvalarını olduğu gibi koruyoruz.",
      "In lamination we apply carbon fibre to the visible face and keep the existing mounting tabs, clips and screw holes.",
      "При ламинировании мы наносим карбон на видимую сторону и сохраняем исходные выступы, клипсы и отверстия.",
    ],
  },
  tightClearance: {
    title: [
      "Kaplama kenarlarının oturuşu",
      "Fit along the coated edges",
      "Посадка по краям покрытия",
    ],
    detail: [
      "Görünen yüzeydeki boşluk bazı bölgelerde dar. Laminasyonu, eklenen karbon katmanı parçanın mevcut oturuşunu koruyabildiği sürece değerlendiriyoruz.",
      "Clearance around the visible face is tight in places. We consider lamination where the extra layer can preserve the existing fit.",
      "По краям видимой стороны местами мало места. Мы рассматриваем ламинирование при условии сохранения исходной посадки.",
    ],
  },
  coatingSelected: {
    title: [
      "Mevcut parçanın yüzeyini yenileme isteğin",
      "Resurfacing the existing part",
      "Обновление поверхности исходной детали",
    ],
    detail: [
      "Mevcut gövdeyi kullanmak istediğin için yüzey dönüşümünü laminasyonla değerlendiriyoruz. Karbonu görünen yüzeye uyguluyor, arka bağlantı yapısını koruyoruz.",
      "Because you want to keep using the existing body, we assess lamination for the surface finish. We apply carbon to the visible face and retain the rear mounts.",
      "Поскольку вы хотите сохранить корпус в эксплуатации, мы рассматриваем ламинирование поверхности. Карбон наносим на видимую сторону, сохраняя задние крепления.",
    ],
  },
  visualGoal: {
    title: [
      "Görünüm önceliğin",
      "An appearance goal",
      "Внешний вид в приоритете",
    ],
    detail: [
      "Görünüm hedefini mevcut gövde üzerinde laminasyonla karşılayabiliyoruz. Görünen yüzeye gerçek karbon fiber uyguluyor, parçanın arka bağlantılarını koruyoruz.",
      "We can achieve your appearance goal with lamination on the existing body. We apply real carbon fibre to the visible face and retain the original rear mounts.",
      "Мы можем получить нужный вид ламинированием исходного корпуса. Наносим настоящий карбон на видимую поверхность и сохраняем задние крепления.",
    ],
  },
  preserveFeatures: {
    title: [
      "Orijinal parçanın özelliklerini koruma önceliğin",
      "Keeping the original part’s characteristics",
      "Сохранение свойств исходной детали",
    ],
    detail: [
      "Laminasyonda mevcut parçayı altyapı olarak kullanıyor, arka montajı koruyoruz. Uygulamanın kapsamını görünür yüzey ve çevresindeki boşluğa göre belirliyoruz.",
      "With lamination we use the original part as the base and retain its rear mounts. We set the scope from the visible face and surrounding clearance.",
      "При ламинировании мы используем исходную деталь как основу и сохраняем задние крепления. Объём работ определяем по видимой поверхности и окружающим зазорам.",
    ],
  },
  performanceDesign: {
    title: [
      "Mekanik performans hedefi",
      "Mechanical performance goal",
      "Механические характеристики",
    ],
    detail: [
      "Geliştirmek istediğin yük taşıma, sertlik veya çalışma özelliği için ölçülebilir bir hedef belirliyoruz. Tasarımı ve üretim yöntemini bu hedefe göre değerlendirip gerekli testlerle doğruluyoruz.",
      "We define a measurable target for the load capacity, stiffness or function you want to improve. We assess the design and method against that target and verify it by testing.",
      "Мы задаём измеримую цель по нагрузке, жёсткости или работе детали. Оцениваем конструкцию и метод по этой цели и подтверждаем результат испытаниями.",
    ],
  },
  knownSurface: {
    title: [
      "Sert ve sabit altyapı",
      "A rigid, stable base",
      "Жёсткая, стабильная основа",
    ],
    detail: [
      "Gövden kullanımda şeklini koruduğu için karbon fiber görünümünü mevcut parça üzerinde elde etmeyi öneriyoruz.",
      "Because the body keeps its shape in use, we recommend achieving the carbon fibre finish on the existing part.",
      "Поскольку корпус сохраняет форму при работе, мы рекомендуем получить карбоновый вид на исходной детали.",
    ],
  },
  budget: {
    title: [
      "Üretim karmaşıklığı ve bütçe",
      "Production complexity and budget",
      "Сложность изготовления и бюджет",
    ],
    detail: [
      "İhtiyacını karşılayan bir üretim kapsamı belirliyoruz. Görünüm hedefin için mevcut gövdeyi kullanabildiğimizde laminasyonla yalnızca ihtiyaç duyduğun dönüşüme odaklanıyoruz.",
      "We define a scope that meets your needs. When the existing body suits the visual goal, lamination lets us focus on the change you need.",
      "Мы определяем объём работ по задаче. Если исходный корпус подходит для визуального обновления, фокусируемся на нужных изменениях.",
    ],
  },
  heatCheck: {
    title: [
      "Gerçek çalışma sıcaklığı",
      "Actual operating temperature",
      "Фактическая рабочая температура",
    ],
    detail: [
      "Üretime geçmeden önce yöntemin parçanın gerçek çalışma sıcaklığına uygunluğunu doğruluyoruz.",
      "Before production we verify that the method suits the part’s actual operating temperature.",
      "До производства подтверждаем пригодность выбранного метода при фактической рабочей температуре.",
    ],
  },
  mildHeat: {
    title: ["Hafif sıcaklık etkisi", "Mild heat", "Небольшой нагрев"],
    detail: [
      "Güneş veya motordan gelen hafif ısıyı malzeme seçiminde dikkate alıyoruz.",
      "We account for mild sunlight or engine heat when selecting materials.",
      "При выборе материалов мы учитываем небольшой нагрев от солнца или двигателя.",
    ],
  },
  flexCheck: {
    title: [
      "Kaplamanın esnemeyle uyumu",
      "Compatibility with flex",
      "Совместимость покрытия с прогибом",
    ],
    detail: [
      "Gövdenin kullanımda esneyip esnemediğini parça üzerinde kontrol ediyoruz. Kaplama ve bağımsız üretim seçeneklerini gözlemlediğimiz harekete göre değerlendiriyoruz.",
      "We inspect whether the body flexes in normal use. We assess coating and standalone production based on the movement we observe.",
      "Мы проверяем прогиб корпуса в обычных условиях. Покрытие и отдельное изготовление оцениваем по наблюдаемому движению.",
    ],
  },
  impactCheck: {
    title: ["Darbe koşulları", "Impact conditions", "Условия ударной нагрузки"],
    detail: [
      "Belirttiğin darbeler parçanın dayanımını etkileyebileceği için önerdiğimiz yöntemin bu kullanıma uygunluğunu doğruluyoruz.",
      "Since the impacts you described can affect strength, we verify that the recommended method suits this use.",
      "Поскольку указанные удары могут влиять на прочность, мы проверяем пригодность рекомендуемого метода.",
    ],
  },
  vibrationCheck: {
    title: ["Sürekli titreşim", "Constant vibration", "Постоянная вибрация"],
    detail: [
      "Sürekli titreşimin gövdeye ve montaja nasıl aktarıldığını değerlendiriyoruz. Uygulamanın kapsamını bunu dikkate alarak belirliyoruz.",
      "We assess how constant vibration is transmitted to the body and mounts. We use that information to define the work.",
      "Мы оцениваем передачу постоянной вибрации на корпус и крепления и учитываем её в работах.",
    ],
  },
  chemicalCheck: {
    title: [
      "Yakıt, yağ veya kimyasal teması",
      "Fuel, oil or chemical exposure",
      "Контакт с топливом, маслом или химикатами",
    ],
    detail: [
      "Yüzeyle temas eden maddeyi ve temas süresini belirliyoruz. Reçine ve yüzey korumasını bu koşullara uygun seçiyoruz.",
      "We establish which substances contact the surface and for how long. We select the resin and finish for that exposure.",
      "Мы определяем вещества и продолжительность контакта. Смолу и покрытие подбираем под эти условия.",
    ],
  },
  surfaceCheck: {
    title: [
      "Orijinal parçanın yüzey malzemesi",
      "The original surface material",
      "Материал поверхности оригинала",
    ],
    detail: [
      "Önerdiğimiz yöntemin mevcut malzemeyle ve parçanın göreviyle uyumunu üretim öncesinde değerlendiriyoruz.",
      "Before production we assess how the recommended approach fits the material and the part’s function.",
      "До производства оцениваем соответствие рекомендованного подхода материалу и функции детали.",
    ],
  },
  metalCheck: {
    title: [
      "Metal ile karbonun birlikte kullanılması",
      "Using metal with carbon",
      "Совместное применение металла и карбона",
    ],
    detail: [
      "Metal ile karbonun temas edeceği bölgeleri belirliyoruz. Kullanım koşullarına göre gereken ayırıcı malzemeyi ve yüzey korumasını seçiyoruz.",
      "We identify where metal and carbon would meet and select isolation and surface protection for the intended conditions.",
      "Мы определяем места контакта металла с карбоном и подбираем изоляцию и защиту с учётом эксплуатации.",
    ],
  },
  unknownMounts: {
    title: [
      "Bağlantı yapısı henüz bilinmiyor",
      "Mounting details are unknown",
      "Крепления пока неизвестны",
    ],
    detail: [
      "Montaj yapısı henüz bilinmediği için önce parçanın arka yüzünü inceliyoruz. Bağlantıları ve görünen yüzeyin çevresindeki boşluğu ayrı ayrı ölçüyoruz.",
      "Since the rear geometry is unknown, we inspect the back of the part first. We measure the mounts and visible clearances separately.",
      "Поскольку геометрия креплений ещё неизвестна, мы сначала осматриваем обратную сторону. Крепления и видимые зазоры измеряем отдельно.",
    ],
  },
  limitedGain: {
    title: [
      "Ağırlık artışını sınırlama isteğin",
      "Avoiding unnecessary weight gain",
      "Ограничение прибавки веса",
    ],
    detail: [
      "Belirttiğin ağırlık hassasiyetini tasarım ve malzeme seçiminde dikkate alıyoruz. Ağırlık değişimini ölçerek değerlendiriyoruz.",
      "We account for your weight preference in design and material selection, then measure the resulting change.",
      "Мы учитываем пожелание по весу при выборе материалов и конструкции и измеряем его изменение.",
    ],
  },
  serviceLife: {
    title: [
      "Kullanım ömrü beklentin",
      "Long-term use",
      "Длительная эксплуатация",
    ],
    detail: [
      "Uzun ömür hedefin için parçanın günlük kullanım koşullarını ve yıpranma biçimini değerlendiriyoruz. Malzeme ve yüzey korumasını bu koşullara göre seçiyoruz.",
      "For long service life we assess how the part is used and what wears it down. We select materials and surface protection for those conditions.",
      "Для длительной эксплуатации мы оцениваем условия работы и причины износа. Материалы и защиту выбираем под эти условия.",
    ],
  },
  uvCheck: {
    title: ["Güneş ışığı", "Sunlight", "Солнечный свет"],
    detail: [
      "Güneş gören yüzeyler için UV’ye uygun yüzey koruması seçiyoruz.",
      "We select UV-suitable surface protection for areas exposed to sunlight.",
      "Для поверхностей на солнце мы подбираем защиту от ультрафиолета.",
    ],
  },
  moistureCheck: {
    title: ["Su ve nem", "Water and moisture", "Вода и влага"],
    detail: [
      "Su ve neme maruz kalan yüzeyleri, kenarları ve bağlantı çevresini kullanım koşullarına uygun şekilde koruyoruz.",
      "We protect surfaces, edges and areas around mounts for the stated water and moisture exposure.",
      "Мы защищаем поверхности, кромки и зоны креплений с учётом воды и влаги.",
    ],
  },
  environmentCheck: {
    title: [
      "Dış ortam koşulları",
      "Exposure conditions",
      "Условия внешней среды",
    ],
    detail: [
      "Parçanın nerede kullanıldığını ve hangi dış etkenlerle karşılaştığını netleştiriyoruz. Malzeme seçiminde bu bilgileri kullanıyoruz.",
      "We establish where the part is used and what it encounters, then use that information to select the materials.",
      "Мы уточняем, где используется деталь и каким воздействиям подвергается, чтобы подобрать материалы.",
    ],
  },
  minimalIntervention: {
    title: [
      "Daha az müdahale ile başlama",
      "Starting with fewer changes",
      "Начало с меньшим вмешательством",
    ],
    detail: [
      "Mevcut gövdeyi ve arka bağlantıları koruyarak ilerleyebilmek için laminasyonu öne alıyoruz. Üretim kapsamını parçanın ihtiyacına göre belirliyoruz.",
      "We prioritise lamination so we can retain the body and rear mounts. We define the scope around what the part needs.",
      "Мы отдаём приоритет ламинированию, чтобы сохранить корпус и задние крепления. Объём работ определяем по задаче детали.",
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
    "Görünen gövdenin normal kullanımda esnediği görülürse vakum infüzyonu öncelik kazanabilir.",
    "If the visible body flexes during normal use, vacuum infusion may become the first option.",
    "Если видимая поверхность прогибается при обычной работе, первым вариантом может стать вакуумная инфузия.",
  ],
  flexLess: [
    "Görünen gövdenin kullanımda esnemediği ve yüzeyin kaplamaya uygun olduğu doğrulanırsa laminasyon yeniden değerlendirilebilir.",
    "If the visible body does not flex in use and the surface can take a coating, reconsider lamination.",
    "Если видимая поверхность не прогибается в работе и подходит для покрытия, можно снова рассмотреть ламинирование.",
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
  temperatureChangesMethod: [
    "Mevcut altyapı gerçek çalışma sıcaklığına uygun bulunmazsa vakum infüzyonu öncelikli inceleme yöntemi olabilir.",
    "If the existing base is unsuitable at the actual temperature, vacuum infusion may become the first method to assess.",
    "Если исходная основа не подходит для рабочей температуры, сначала рассмотрите вакуумную инфузию.",
  ],
} satisfies Record<string, QuizCopy>;

export type ChangeId = keyof typeof changeCopy;

export const introductoryCopy: Record<Method, QuizCopy> = {
  lamination: [
    "Yanıtlarına göre karbon fiber görünümünü mevcut gövde ve bağlantılar üzerinde elde edebildiğimiz için laminasyonu öneriyoruz.",
    "We recommend lamination because it gives you the carbon fibre finish on the body and mounts you already have.",
    "Мы рекомендуем ламинирование: оно даёт карбоновый внешний вид с сохранением корпуса и креплений.",
  ],
  vacuum_infusion: [
    "Yanıtların bağımsız bir karbon fiber parçaya işaret ediyor. Vakum infüzyonuyla mevcut parçadan ayrı bir gövde üretebiliyoruz.",
    "Your answers point to a standalone carbon fibre part. We can make a separate body using vacuum infusion.",
    "Ваши ответы указывают на отдельную карбоновую деталь. Мы можем изготовить её методом вакуумной инфузии.",
  ],
};

export const alternativeCopy = {
  lamination: [
    "Laminasyonla mevcut parçaya karbon fiber görünümü kazandırıyor ve arka bağlantılarını koruyoruz.",
    "With lamination we give the existing part a carbon fibre finish while retaining its rear mounts.",
    "При ламинировании мы придаём исходной детали карбоновый вид и сохраняем задние крепления.",
  ],
  vacuum_infusion: [
    "Vakum infüzyonuyla bağımsız bir karbon fiber parça üretiyoruz.",
    "With vacuum infusion we make a standalone carbon fibre part.",
    "Методом вакуумной инфузии мы изготавливаем отдельную карбоновую деталь.",
  ],
  both: [
    "Laminasyon mevcut yüzeyi değiştirirken vakum infüzyonu ayrı bir parça üretir. Mevcut koşullarda orijinali kullanmak ilgili işlevleri koruyan ilk adımdır.",
    "Lamination changes the existing surface while vacuum infusion creates a separate part. Keeping the original is the first step to retaining the relevant functions in these conditions.",
    "Ламинирование меняет имеющуюся поверхность, а инфузия создаёт отдельную деталь. Использование оригинала пока сохраняет нужные функции.",
  ],
  laminationTradeoff: [
    "Senin beklentin için gövdeden bağımsız bir çözümü önceliklendiriyoruz.",
    "For your needs we give priority to a solution separate from the original body.",
    "Для вашей задачи мы отдаём приоритет решению, независимому от исходного корпуса.",
  ],
  infusionTradeoff: [
    "Mevcut gövdeyle hedefini karşılayabildiğimiz için ayrı bir parça üretmeyi önceliklendirmiyoruz.",
    "Because we can meet your goal with the existing body, we give priority to keeping it in use.",
    "Поскольку цель достижима на исходном корпусе, мы отдаём приоритет его сохранению.",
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
  vacuum_infusion: [
    "Mevcut bilgilerle ön tavsiyemiz vakum infüzyonu.",
    "Our preliminary recommendation is vacuum infusion.",
    "Наша предварительная рекомендация — вакуумная инфузия.",
  ],
  infusionConditional: [
    "Vakum infüzyonunu ilk inceleme yöntemi olarak seç. Yukarıdaki koşullar doğrulanana kadar mevcut parçayı kullanmaya devam et.",
    "Assess vacuum infusion first. Keep using the existing part until the conditions above have been verified.",
    "Сначала оцените вакуумную инфузию. Продолжайте использовать имеющуюся деталь, пока условия выше не подтверждены.",
  ],
} satisfies Record<string, QuizCopy>;

/** The opening assessment names the factor that actually decided the method. */
export const assessmentCopy: Partial<Record<RuleId, QuizCopy>> = {
  functionalFlex: [
    "Parçanın çalışması için gereken esnekliği korumayı hedefliyoruz. Vakum infüzyonuyla bağımsız bir parça tasarlamayı öneriyoruz.",
    "We aim to retain the flexibility the part needs to work. We recommend assessing a standalone infused design.",
    "Мы стремимся сохранить нужную для работы гибкость. Рекомендуем оценить отдельную деталь методом инфузии.",
  ],
  retainOriginal: [
    "Orijinalini değiştirmeden saklayabilmen için vakum infüzyonuyla ayrı bir karbon fiber parça üretmeyi öneriyoruz.",
    "We recommend a separate infused carbon fibre part so you can keep the original untouched.",
    "Мы рекомендуем отдельную карбоновую деталь методом инфузии, чтобы сохранить оригинал без изменений.",
  ],
  lessWeight: [
    "Daha hafif bir parça hedeflediğin için ağırlığını bağımsız olarak tasarlayabildiğimiz vakum infüzyonunu öneriyoruz.",
    "For your lower-weight goal, we recommend vacuum infusion so we can design the new part’s weight independently.",
    "Для снижения веса мы рекомендуем вакуумную инфузию, чтобы задать вес новой детали отдельно от оригинала.",
  ],
  newPart: [
    "Mevcut parçanın yerine bağımsız bir karbon fiber gövde istediğin için vakum infüzyonunu öneriyoruz.",
    "We recommend vacuum infusion because you want a standalone carbon fibre body to replace the original.",
    "Мы рекомендуем вакуумную инфузию, поскольку вам нужна отдельная карбоновая деталь взамен оригинала.",
  ],
  noClearance: [
    "Görünen yüzeyde ek kalınlığa yer olmadığı için mevcut gövdeye katman eklemeden ayrı bir parça üretmeyi öneriyoruz.",
    "Because there is no room for more thickness on the visible face, we recommend making a standalone part.",
    "Поскольку на видимой стороне нет места для дополнительной толщины, мы рекомендуем отдельную деталь.",
  ],
  thermalInfusion: [
    "Çalışma sıcaklığı mevcut yüzeye kaplama uygulanmasını sınırladığı için vakum infüzyonunu önceliklendiriyoruz.",
    "We prioritise vacuum infusion because the operating temperature limits coating on the existing body.",
    "Мы отдаём приоритет инфузии, поскольку рабочая температура ограничивает покрытие исходного корпуса.",
  ],
  thermalLamination: [
    "Mevcut gövde için sıcaklığa uygun bir kaplama yaklaşımı belirlediğimizden laminasyonu önceliklendiriyoruz.",
    "We prioritise lamination because we identified a coating approach suited to the existing body and its operating temperature.",
    "Мы отдаём приоритет ламинированию, поскольку определили подходящее покрытие для корпуса и его рабочей температуры.",
  ],
  surfaceIncompatible: [
    "Mevcut yüzeyin kaplamaya uygun olmadığını doğruladığımız için vakum infüzyonuyla ayrı bir parça üretmeyi değerlendiriyoruz.",
    "Since the existing surface was verified as unsuitable for coating, we assess manufacturing a separate infused part.",
    "Поскольку исходная поверхность подтверждённо не подходит для покрытия, мы оцениваем изготовление отдельной детали методом инфузии.",
  ],
  flexAndImpact: [
    "Gövde hem esnediği hem de tekrarlanan darbeler aldığı için ayrı bir karbon fiber gövdeyi önceliklendiriyoruz.",
    "We prioritise a standalone carbon fibre body because the current one flexes and is exposed to recurring impacts.",
    "Мы отдаём приоритет отдельному карбоновому корпусу, поскольку исходный прогибается и испытывает повторные удары.",
  ],
  flexAndVibration: [
    "Gövde kullanım sırasında esnediği ve sürekli titreşime maruz kaldığı için vakum infüzyonuyla bağımsız üretimi öneriyoruz.",
    "We recommend assessing a standalone infusion design because the body flexes in normal use and is constantly exposed to vibration.",
    "Мы рекомендуем отдельную деталь методом инфузии из-за прогиба корпуса при работе и постоянной вибрации.",
  ],
  markedFlex: [
    "Mevcut gövde kullanımda esnediği için vakum infüzyonuyla ona uygun bağımsız bir tasarımı değerlendiriyoruz.",
    "Because the existing body flexes in use, we assess a standalone infusion design suited to that movement.",
    "Поскольку исходный корпус прогибается при использовании, мы рассматриваем отдельную конструкцию методом инфузии.",
  ],
  mountsOriginal: [
    "Orijinal montaj yapısını yerinde tutarak karbon fiber görünümü elde etmek için laminasyonu öneriyoruz.",
    "We recommend lamination for a carbon fibre finish that retains the original mounting geometry.",
    "Мы рекомендуем ламинирование для карбонового вида с сохранением исходных креплений.",
  ],
  coatingSelected: [
    "Mevcut parçanın dış yüzeyini dönüştürmek istediğin için laminasyonla ilerlemeyi öneriyoruz.",
    "We recommend lamination because you want to transform the visible face of the existing part.",
    "Мы рекомендуем ламинирование, поскольку вы хотите изменить видимую сторону исходной детали.",
  ],
  visualGoal: [
    "Hedeflediğin karbon fiber görünümü mevcut gövdenin üzerinde elde edebildiğimiz için laminasyonu öneriyoruz.",
    "We recommend lamination because we can give the existing body the carbon fibre look you want.",
    "Мы рекомендуем ламинирование, поскольку нужный карбоновый вид можно получить на исходном корпусе.",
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
