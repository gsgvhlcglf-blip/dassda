/** Public question data. Stable answer identifiers are also used by the decision engine. */
export type QuizCopy = readonly [tr: string, en: string, ru: string];

type QuestionData = {
  name: string;
  title: QuizCopy;
  hint?: QuizCopy;
  multiple?: true;
  options: Record<string, QuizCopy>;
};

export const methodQuizQuestions = [
  {
    name: "purpose",
    title: [
      "Karbon fiber uygulamasındaki temel amacın nedir?",
      "What is your main goal for this carbon fibre project?",
      "Какова ваша главная цель при использовании карбона?",
    ],
    options: {
      appearance: [
        "Parçanın daha estetik görünmesini istiyorum.",
        "I want the part to look better.",
        "Хочу улучшить внешний вид детали.",
      ],
      sportLook: [
        "Daha sportif bir görünüm elde etmek istiyorum.",
        "I want a sportier look.",
        "Хочу более спортивный внешний вид.",
      ],
      weight: [
        "Parçanın daha hafif olmasını istiyorum.",
        "I want a lighter part.",
        "Хочу уменьшить вес детали.",
      ],
      performance: [
        "Parçanın performansını artırmak istiyorum.",
        "I want the part to perform better.",
        "Хочу улучшить рабочие характеристики детали.",
      ],
      durability: [
        "Parçanın dayanıklılığını artırmak istiyorum.",
        "I want the part to last longer.",
        "Хочу повысить долговечность детали.",
      ],
    },
  },
  {
    name: "load",
    title: [
      "Parça herhangi bir yük taşıyor mu?",
      "Does the part carry any load?",
      "Испытывает ли деталь нагрузку?",
    ],
    hint: [
      "Dekoratif bir kapak genellikle yük taşımaz. Taşıyıcı bir bağlantı parçası ise mekanik kuvvetlere maruz kalabilir.",
      "A decorative cover usually carries no load. A structural bracket may be under mechanical stress.",
      "Декоративная крышка обычно не испытывает нагрузок, а несущий кронштейн может подвергаться механическим усилиям.",
    ],
    options: {
      none: [
        "Hayır, yalnızca kapak veya dekoratif parça.",
        "No, it is a cover or decorative part.",
        "Нет, это только крышка или декоративная деталь.",
      ],
      light: [
        "Hafif bir yük taşıyor.",
        "It carries a light load.",
        "Испытывает небольшую нагрузку.",
      ],
      high: [
        "Sürekli veya yüksek miktarda yük taşıyor.",
        "It carries a continuous or heavy load.",
        "Испытывает постоянную или высокую нагрузку.",
      ],
      unsure: ["Emin değilim.", "I'm not sure.", "Не уверен."],
    },
  },
  {
    name: "safety",
    title: [
      "Parçanın kırılması veya yerinden çıkması güvenliği etkiler mi?",
      "Would the part breaking or coming loose affect safety?",
      "Повлияет ли поломка или отсоединение детали на безопасность?",
    ],
    hint: [
      "Fren, direksiyon, süspansiyon ve taşıyıcı bağlantılar gibi parçaların hasar görmesi güvenliği etkileyebilir.",
      "Damage to brakes, steering, suspension or structural mounts can affect safety.",
      "Повреждение тормозов, рулевого управления, подвески или несущих креплений может повлиять на безопасность.",
    ],
    options: {
      appearance: [
        "Hayır, yalnızca görünümünü etkiler.",
        "No, it would affect appearance only.",
        "Нет, это повлияет только на внешний вид.",
      ],
      function: [
        "Diğer parçaların çalışmasını etkileyebilir.",
        "It could affect how other parts work.",
        "Может повлиять на работу других деталей.",
      ],
      critical: [
        "Sürüş veya kullanıcı güvenliğini doğrudan etkileyebilir.",
        "It could directly affect rider or user safety.",
        "Может напрямую повлиять на безопасность водителя или пользователя.",
      ],
      unsure: ["Emin değilim.", "I'm not sure.", "Не уверен."],
    },
  },
  {
    name: "heat",
    title: [
      "Parça ne kadar ısıya maruz kalıyor?",
      "How much heat is the part exposed to?",
      "Насколько сильно нагревается деталь?",
    ],
    options: {
      ambient: [
        "Normal ortam sıcaklığı.",
        "Normal ambient temperature.",
        "Обычная температура окружающей среды.",
      ],
      mild: [
        "Güneş ışığı veya hafif motor sıcaklığı.",
        "Sunlight or mild engine heat.",
        "Солнце или небольшой нагрев от двигателя.",
      ],
      engine: [
        "Motorun yakınında bulunuyor ve belirgin şekilde ısınıyor.",
        "It sits near the engine and gets noticeably hot.",
        "Расположена возле двигателя и заметно нагревается.",
      ],
      extreme: [
        "Egzoz veya çok yüksek sıcaklığa maruz kalan bölgelerde bulunuyor.",
        "It sits near the exhaust or in a very hot area.",
        "Расположена возле выхлопной системы или в очень горячей зоне.",
      ],
      unsure: ["Emin değilim.", "I'm not sure.", "Не уверен."],
    },
  },
  {
    name: "flex",
    title: [
      "Mevcut parça kullanım sırasında esniyor mu?",
      "Does the existing part flex during use?",
      "Гнётся ли исходная деталь при использовании?",
    ],
    options: {
      rigid: [
        "Hayır, sert ve sabit bir yapıya sahip.",
        "No, it is rigid and stays in shape.",
        "Нет, она жёсткая и сохраняет форму.",
      ],
      mild: [
        "Hafif şekilde esniyor.",
        "It flexes slightly.",
        "Слегка прогибается.",
      ],
      marked: [
        "Belirgin şekilde esniyor.",
        "It flexes noticeably.",
        "Заметно прогибается.",
      ],
      functional: [
        "Esnek olması parçanın çalışabilmesi için gerekli.",
        "It needs to flex to work properly.",
        "Для работы детали необходима гибкость.",
      ],
      unsure: ["Emin değilim.", "I'm not sure.", "Не уверен."],
    },
  },
  {
    name: "impact",
    title: [
      "Parça ne sıklıkla darbe alıyor?",
      "How often does the part take impacts?",
      "Как часто деталь подвергается ударам?",
    ],
    hint: [
      "Taş çarpması, sert cisimlerle temas veya kullanım sırasında parçanın alabileceği darbeleri düşün.",
      "Think of stone chips, contact with hard objects or knocks during use.",
      "Учитывайте попадание камней, контакт с твёрдыми предметами и удары при использовании.",
    ],
    options: {
      none: [
        "Darbeye maruz kalmıyor.",
        "It is not exposed to impacts.",
        "Ударов не бывает.",
      ],
      rare: [
        "Nadiren küçük darbeler alıyor.",
        "It occasionally gets minor knocks.",
        "Изредка испытывает небольшие удары.",
      ],
      frequent: [
        "Sık sık küçük darbeler alıyor.",
        "It often gets minor knocks.",
        "Часто испытывает небольшие удары.",
      ],
      strong: [
        "Güçlü veya tekrarlanan darbelere maruz kalıyor.",
        "It is exposed to strong or repeated impacts.",
        "Испытывает сильные или повторяющиеся удары.",
      ],
      unsure: ["Emin değilim.", "I'm not sure.", "Не уверен."],
    },
  },
  {
    name: "environment",
    title: [
      "Parça hangi dış etkenlere maruz kalıyor?",
      "What conditions is the part exposed to?",
      "Каким внешним воздействиям подвергается деталь?",
    ],
    hint: [
      "Birden fazla seçenek işaretleyebilirsin.",
      "You can select more than one.",
      "Можно выбрать несколько вариантов.",
    ],
    multiple: true,
    options: {
      vibration: [
        "Sürekli titreşim",
        "Constant vibration",
        "Постоянная вибрация",
      ],
      water: ["Su ve nem", "Water and moisture", "Вода и влага"],
      sun: ["Doğrudan güneş ışığı", "Direct sunlight", "Прямой солнечный свет"],
      chemicals: [
        "Yakıt, yağ veya kimyasal maddeler",
        "Fuel, oil or chemicals",
        "Топливо, масло или химические вещества",
      ],
      none: [
        "Belirgin bir dış etken yok",
        "No notable exposure",
        "Заметных воздействий нет",
      ],
      unsure: ["Emin değilim", "I'm not sure", "Не уверен"],
    },
  },
  {
    name: "material",
    title: [
      "Orijinal parçanın malzemesi nedir?",
      "What is the original part made of?",
      "Из чего сделана исходная деталь?",
    ],
    options: {
      rigidPlastic: ["Sert plastik", "Rigid plastic", "Жёсткий пластик"],
      flexiblePlastic: ["Esnek plastik", "Flexible plastic", "Гибкий пластик"],
      metal: ["Metal", "Metal", "Металл"],
      composite: [
        "Cam elyaf veya kompozit",
        "Fibreglass or composite",
        "Стеклопластик или композит",
      ],
      other: ["Diğer", "Other", "Другое"],
      unsure: ["Bilmiyorum", "I don't know", "Не знаю"],
    },
  },
  {
    name: "original",
    title: [
      "Orijinal parçanla ilgili tercihin nedir?",
      "What would you like to do with the original part?",
      "Что вы хотите сделать с исходной деталью?",
    ],
    options: {
      coat: [
        "Mevcut parçanın üzerine karbon fiber uygulanmasını istiyorum.",
        "I want carbon fibre applied to the existing part.",
        "Хочу покрыть исходную деталь карбоном.",
      ],
      replace: [
        "Mevcut parçanın yerine tamamen yeni bir karbon fiber parça istiyorum.",
        "I want a new carbon fibre part to replace it.",
        "Хочу заменить её новой карбоновой деталью.",
      ],
      retain: [
        "Orijinal parçayı değiştirmeden saklamak istiyorum.",
        "I want to keep the original part unmodified.",
        "Хочу сохранить исходную деталь без изменений.",
      ],
      flexible: [
        "Benim için fark etmez, en uygun yöntem seçilebilir.",
        "I'm open to whichever method suits the part.",
        "Мне подходит любой подходящий метод.",
      ],
    },
  },
  {
    name: "weight",
    title: [
      "Parçanın ağırlığı senin için ne kadar önemli?",
      "How important is the weight of the part to you?",
      "Насколько важен для вас вес детали?",
    ],
    options: {
      irrelevant: [
        "Ağırlık benim için önemli değil.",
        "Weight doesn't matter to me.",
        "Вес для меня не важен.",
      ],
      limitGain: [
        "Parçanın mümkün olduğunca ağırlaşmamasını istiyorum.",
        "I want to avoid adding much weight.",
        "Хочу как можно меньше увеличить вес.",
      ],
      reduce: [
        "Mevcut parçadan daha hafif olmasını istiyorum.",
        "I want it to be lighter than the existing part.",
        "Хочу, чтобы она была легче исходной.",
      ],
      minimum: [
        "Mümkün olan en düşük ağırlığı hedefliyorum.",
        "I want the lowest practical weight.",
        "Стремлюсь к минимально возможному весу.",
      ],
    },
  },
  {
    name: "mounts",
    title: [
      "Parçanın bağlantı ve montaj yapısı nasıl?",
      "How does the part mount?",
      "Как устроено крепление детали?",
    ],
    options: {
      simple: [
        "Basit bağlantılara sahip.",
        "It uses simple mounts.",
        "У неё простые крепления.",
      ],
      multiple: [
        "Birden fazla vida veya bağlantı noktasına sahip.",
        "It has several screws or mounting points.",
        "Есть несколько винтов или точек крепления.",
      ],
      complex: [
        "Karmaşık bağlantı ayaklarına ve klipslere sahip.",
        "It has intricate mounting tabs and clips.",
        "Есть сложные крепёжные выступы и клипсы.",
      ],
      exact: [
        "Hassas bağlantı yapısının eksiksiz korunması gerekiyor.",
        "Its precise mounting geometry needs to be retained.",
        "Геометрию чувствительных креплений нужно сохранить без изменений.",
      ],
      unsure: ["Emin değilim.", "I'm not sure.", "Не уверен."],
    },
  },
  {
    name: "clearance",
    title: [
      "Parçanın görünen dış yüzeyi çevresindeki diğer parçalarla çok yakın şekilde birleşiyor mu?",
      "Does the visible face of the part sit very close to the parts around it?",
      "Прилегает ли видимая поверхность детали вплотную к соседним деталям?",
    ],
    hint: [
      "Arka bağlantıları değil, karbon fiber uygulanacak görünen yüzeyin çevresindeki boşlukları düşün.",
      "Think about the gaps around the visible surface to be covered. The rear mounts are a separate consideration.",
      "Оцените зазоры вокруг видимой поверхности, на которую нанесут карбон. Задние крепления учитываются отдельно.",
    ],
    options: {
      enough: [
        "Hayır, çevresinde yeterli boşluk bulunuyor.",
        "No, there is enough room around it.",
        "Нет, вокруг достаточно свободного места.",
      ],
      tight: [
        "Bazı bölgelerde diğer parçalarla yakın şekilde birleşiyor.",
        "It sits close to other parts in some areas.",
        "Местами близко прилегает к соседним деталям.",
      ],
      none: [
        "Dış yüzeydeki küçük bir kalınlık artışı bile montajı engelleyebilir.",
        "Even a small increase in surface thickness could prevent it from fitting.",
        "Даже небольшое увеличение толщины может помешать установке.",
      ],
      unsure: ["Emin değilim.", "I'm not sure.", "Не уверен."],
    },
  },
  {
    name: "priority",
    title: [
      "Üretimde senin için en önemli konu nedir?",
      "What matters most to you about production?",
      "Что для вас важнее всего при изготовлении?",
    ],
    options: {
      economy: [
        "Mümkün olan en ekonomik çözüm.",
        "The lowest practical cost.",
        "Самое экономичное решение.",
      ],
      balance: [
        "Fiyat ve performans dengesi.",
        "A balance of cost and performance.",
        "Баланс цены и рабочих характеристик.",
      ],
      original: [
        "Orijinal parçanın özelliklerinin korunması.",
        "Keeping the original part's characteristics.",
        "Сохранение свойств исходной детали.",
      ],
      longevity: [
        "Uzun vadeli kullanım.",
        "Long-term use.",
        "Длительная эксплуатация.",
      ],
      technical: [
        "Mümkün olan en iyi teknik çözüm.",
        "The best technical solution for the part.",
        "Лучшее техническое решение для детали.",
      ],
    },
  },
] as const satisfies readonly QuestionData[];

type MethodQuestion = (typeof methodQuizQuestions)[number];
export type MethodQuestionName = MethodQuestion["name"];
export type MethodAnswerValues = {
  [Question in MethodQuestion as Question["name"]]: keyof Question["options"];
};
export type EnvironmentAnswer = MethodAnswerValues["environment"];
export type MethodAnswers = Omit<MethodAnswerValues, "environment"> & {
  environment: readonly EnvironmentAnswer[];
};
export type MethodDraft = Partial<MethodAnswers>;

export const isExclusiveEnvironment = (answer: EnvironmentAnswer) =>
  answer === "none" || answer === "unsure";

export function toggleEnvironment(
  current: readonly EnvironmentAnswer[],
  answer: EnvironmentAnswer,
): EnvironmentAnswer[] {
  if (current.includes(answer))
    return current.filter((value) => value !== answer);
  if (isExclusiveEnvironment(answer)) return [answer];
  return [...current.filter((value) => !isExclusiveEnvironment(value)), answer];
}

export function isCompleteMethodDraft(
  draft: MethodDraft,
): draft is MethodAnswers {
  return methodQuizQuestions.every(({ name, options }) => {
    const value = draft[name];
    if (name === "environment") {
      const environment = draft.environment;
      return (
        !!environment?.length &&
        new Set(environment).size === environment.length &&
        environment.every((item) => Object.hasOwn(options, item)) &&
        (environment.length === 1 || !environment.some(isExclusiveEnvironment))
      );
    }
    return typeof value === "string" && Object.hasOwn(options, value);
  });
}

export const questionText = <Name extends MethodQuestionName>(name: Name) =>
  `methodQuizQuestion_${name}` as const;
export const answerText = <
  Name extends MethodQuestionName,
  Value extends string,
>(
  name: Name,
  value: Value,
) => `methodQuizAnswer_${name}_${value}` as const;
export const questionHintText = <Name extends MethodQuestionName>(name: Name) =>
  `methodQuizHint_${name}` as const;

const optionLabels = {
  purpose: {
    appearance: ["Estetik görünüm", "Aesthetic finish", "Эстетичный вид"],
    sportLook: ["Sportif görünüm", "Sportier look", "Спортивный вид"],
    weight: ["Ağırlık azaltma", "Weight reduction", "Снижение веса"],
    performance: [
      "Performans artışı",
      "Improved performance",
      "Улучшение характеристик",
    ],
    durability: ["Dayanıklılık", "Greater durability", "Долговечность"],
  },
  load: {
    none: ["Yük taşımıyor", "No load", "Без нагрузки"],
    light: ["Hafif yük", "Light load", "Небольшая нагрузка"],
    high: [
      "Sürekli veya yüksek yük",
      "Continuous or heavy load",
      "Постоянная или высокая нагрузка",
    ],
  },
  safety: {
    appearance: [
      "Yalnızca görünümü etkiler",
      "Affects appearance only",
      "Влияет только на внешний вид",
    ],
    function: [
      "Diğer parçaların çalışmasını etkileyebilir",
      "May affect other parts",
      "Может повлиять на работу других деталей",
    ],
    critical: [
      "Sürüş veya kullanıcı güvenliğini doğrudan etkileyebilir",
      "May directly affect rider or user safety",
      "Может напрямую повлиять на безопасность",
    ],
  },
  heat: {
    ambient: ["Ortam sıcaklığı", "Ambient temperature", "Обычная температура"],
    mild: [
      "Güneş veya hafif motor ısısı",
      "Sunlight or mild engine heat",
      "Солнце или небольшой нагрев от двигателя",
    ],
    engine: [
      "Motor yakınında belirgin ısı",
      "Noticeable heat near the engine",
      "Заметный нагрев возле двигателя",
    ],
    extreme: [
      "Egzoz veya çok yüksek ısı",
      "Exhaust or very high heat",
      "Выхлоп или сильный нагрев",
    ],
  },
  flex: {
    rigid: ["Sert ve sabit", "Rigid and stable", "Жёсткая и стабильная"],
    mild: ["Hafif esneme", "Slight flex", "Небольшой прогиб"],
    marked: ["Belirgin esneme", "Noticeable flex", "Заметный прогиб"],
    functional: [
      "Çalışması için esnemesi gerekir",
      "Flex is needed for it to work",
      "Гибкость нужна для работы",
    ],
  },
  impact: {
    none: ["Darbe almıyor", "No impacts", "Без ударов"],
    rare: [
      "Nadiren küçük darbeler",
      "Occasional minor impacts",
      "Редкие небольшие удары",
    ],
    frequent: [
      "Sık küçük darbeler",
      "Frequent minor impacts",
      "Частые небольшие удары",
    ],
    strong: [
      "Güçlü veya tekrarlanan darbeler",
      "Strong or repeated impacts",
      "Сильные или повторяющиеся удары",
    ],
  },
  environment: {
    none: [
      "Belirgin dış etken yok",
      "No notable exposure",
      "Нет заметных воздействий",
    ],
  },
  original: {
    coat: [
      "Mevcut parçayı kaplamak",
      "Coat the existing part",
      "Покрыть исходную деталь",
    ],
    replace: [
      "Yeni bir karbon parça üretmek",
      "Make a new carbon part",
      "Изготовить новую карбоновую деталь",
    ],
    retain: [
      "Orijinali değiştirmeden saklamak",
      "Keep the original unmodified",
      "Сохранить оригинал без изменений",
    ],
    flexible: [
      "Yöntem fark etmez",
      "Open to either method",
      "Подходит любой метод",
    ],
  },
  weight: {
    irrelevant: [
      "Ağırlık önemli değil",
      "Weight doesn’t matter",
      "Вес не важен",
    ],
    limitGain: [
      "Ağırlık artışını sınırlamak",
      "Limit added weight",
      "Ограничить увеличение веса",
    ],
    reduce: [
      "Mevcut parçadan daha hafif",
      "Lighter than the original",
      "Легче исходной детали",
    ],
    minimum: [
      "Mümkün olan en düşük ağırlık",
      "Lowest possible weight",
      "Минимально возможный вес",
    ],
  },
  mounts: {
    simple: ["Basit bağlantılar", "Simple mounts", "Простые крепления"],
    multiple: [
      "Birden fazla bağlantı noktası",
      "Several mounting points",
      "Несколько точек крепления",
    ],
    complex: [
      "Karmaşık ayaklar ve klipsler",
      "Intricate tabs and clips",
      "Сложные выступы и клипсы",
    ],
    exact: [
      "Hassas montaj aynen korunmalı",
      "Precise fit must be preserved",
      "Точная посадка должна сохраниться",
    ],
  },
  clearance: {
    enough: ["Yeterli boşluk var", "Enough clearance", "Достаточный зазор"],
    tight: [
      "Bazı bölgelerde boşluk dar",
      "Clearance is tight in places",
      "Местами зазор мал",
    ],
    none: [
      "Küçük bir kalınlık artışı bile montajı engelleyebilir",
      "Even a small thickness increase may prevent fitting",
      "Даже небольшое увеличение толщины может помешать монтажу",
    ],
  },
  priority: {
    economy: [
      "En ekonomik çözüm",
      "Lowest practical cost",
      "Самое экономичное решение",
    ],
    balance: [
      "Fiyat ve performans dengesi",
      "Cost and performance balance",
      "Баланс цены и характеристик",
    ],
    original: [
      "Orijinal özellikleri korumak",
      "Keep original characteristics",
      "Сохранить исходные свойства",
    ],
    longevity: [
      "Uzun vadeli kullanım",
      "Long-term use",
      "Длительная эксплуатация",
    ],
    technical: [
      "En iyi teknik çözüm",
      "Best technical solution",
      "Лучшее техническое решение",
    ],
  },
} satisfies {
  [Name in MethodQuestionName]?: Partial<
    Record<MethodAnswerValues[Name], QuizCopy>
  >;
};

export const optionText = (name: MethodQuestionName, value: string) =>
  `methodQuizOption_${name}_${value}` as const;

type QuestionMessageKey =
  | ReturnType<typeof optionText>
  | ReturnType<typeof questionText>
  | ReturnType<typeof questionHintText>
  | {
      [
        Name in MethodQuestionName
      ]: `methodQuizAnswer_${Name}_${MethodAnswerValues[Name]}`;
    }[MethodQuestionName];

export const methodQuizQuestionMessages = Object.fromEntries(
  methodQuizQuestions.flatMap((question) => [
    [questionText(question.name), question.title],
    ...("hint" in question
      ? [[questionHintText(question.name), question.hint]]
      : []),
    ...Object.entries(question.options).flatMap(([value, copy]) => [
      [answerText(question.name, value), copy],
      [
        optionText(question.name, value),
        (
          optionLabels as Partial<
            Record<MethodQuestionName, Record<string, QuizCopy>>
          >
        )[question.name]?.[value] ?? copy,
      ],
    ]),
  ]),
) as Record<QuestionMessageKey, QuizCopy>;
