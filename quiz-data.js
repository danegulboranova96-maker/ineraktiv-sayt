const quizData = {
  // 5 Modules:
  // 1. Word Processing (Matnli hujjatlar) - Topics 1-8
  // 2. Graphics (Grafik tasvirlar) - Topics 9-13
  // 3. Diagrams & Excel (Diagramma va Jadvallar) - Topics 14-18
  // 4. Programming (Dasturlash) - Topics 19-21
  // 5. Internet & Email (Internet va Pochta) - Topics 22-25

  1: {
    icon: "📝",
    title: {
      uz: "Matnli hujjat bilan ishlashni boshlash",
      ru: "Начало работы с текстовым документом",
      en: "Getting Started with Text Documents"
    },
    questions: [
      {
        question: {
          uz: "Matnli hujjatlarni yaratish va tahrirlash uchun qaysi dasturdan foydalaniladi?",
          ru: "Какая программа используется для создания и редактирования текстовых документов?",
          en: "Which program is used to create and edit text documents?"
        },
        options: {
          uz: ["Microsoft Word", "Microsoft Paint", "Microsoft Excel", "Google Chrome"],
          ru: ["Microsoft Word", "Microsoft Paint", "Microsoft Excel", "Google Chrome"],
          en: ["Microsoft Word", "Microsoft Paint", "Microsoft Excel", "Google Chrome"]
        },
        answer: 0,
        explanation: {
          uz: "Microsoft Word — bu matnli hujjatlar bilan ishlash uchun eng ommabop matn protsessoridir.",
          ru: "Microsoft Word — самый популярный текстовый процессор для работы с текстовыми документами.",
          en: "Microsoft Word is the most popular word processor for working with text documents."
        }
      },
      {
        question: {
          uz: "Yangi bo'sh hujjat yaratish uchun qaysi tugmalar birikmasi bosiladi?",
          ru: "Какое сочетание клавиш используется для создания нового пустого документа?",
          en: "Which key combination is used to create a new blank document?"
        },
        options: {
          uz: ["Ctrl + N", "Ctrl + O", "Ctrl + S", "Ctrl + P"],
          ru: ["Ctrl + N", "Ctrl + O", "Ctrl + S", "Ctrl + P"],
          en: ["Ctrl + N", "Ctrl + O", "Ctrl + S", "Ctrl + P"]
        },
        answer: 0,
        explanation: {
          uz: "Ctrl + N (New) yangi bo'sh hujjat yaratadi.",
          ru: "Ctrl + N (New) создает новый пустой документ.",
          en: "Ctrl + N (New) creates a new blank document."
        }
      }
    ]
  },
  2: {
    icon: "🖱️",
    title: {
      uz: "Sichqonchadan va klaviaturadan foydalanish",
      ru: "Использование мыши и клавиатуры",
      en: "Using Mouse and Keyboard"
    },
    questions: [
      {
        question: {
          uz: "Yangi satrga (yangi abzasga) o'tish uchun klaviaturadagi qaysi tugma bosiladi?",
          ru: "Какая клавиша на клавиатуре используется для перехода на новую строку (абзац)?",
          en: "Which key on the keyboard is used to move to a new line (paragraph)?"
        },
        options: {
          uz: ["Space (Probel)", "Enter", "Shift", "Caps Lock"],
          ru: ["Space (Пробел)", "Enter", "Shift", "Caps Lock"],
          en: ["Space (Spacebar)", "Enter", "Shift", "Caps Lock"]
        },
        answer: 1,
        explanation: {
          uz: "Enter tugmasi matn kiritishda yangi xatboshidan boshlash uchun ishlatiladi.",
          ru: "Клавиша Enter используется для начала нового абзаца при вводе текста.",
          en: "The Enter key is used to start a new paragraph when typing text."
        }
      },
      {
        question: {
          uz: "Sichqonchaning o'ng tugmasi bosilganda nima sodir bo'ladi?",
          ru: "Что происходит при нажатии правой кнопки мыши?",
          en: "What happens when you click the right mouse button?"
        },
        options: {
          uz: ["Hujjat yopiladi", "Matn o'chib ketadi", "Kontekst menyu ochiladi", "Rasm chiziladi"],
          ru: ["Документ закрывается", "Текст удаляется", "Открывается контекстное меню", "Рисуется картинка"],
          en: ["The document closes", "The text is deleted", "A context menu opens", "An image is drawn"]
        },
        answer: 2,
        explanation: {
          uz: "Sichqonchaning o'ng tugmasi har doim qo'shimcha buyruqlar ro'yxati — kontekst menyuni ochadi.",
          ru: "Правая кнопка мыши всегда открывает контекстное меню — список дополнительных команд.",
          en: "The right mouse button always opens a context menu — a list of additional commands."
        }
      }
    ]
  },
  3: {
    icon: "✍️",
    title: {
      uz: "Matnni belgilash va tahrirlash",
      ru: "Выделение и редактирование текста",
      en: "Selecting and Editing Text"
    },
    questions: [
      {
        question: {
          uz: "Butun hujjatdagi barcha matnlarni bir vaqtda belgilash uchun qaysi klavishlar bosiladi?",
          ru: "Какое сочетание клавиш выделяет весь текст в документе одновременно?",
          en: "Which shortcut selects all text in the document at the same time?"
        },
        options: {
          uz: ["Ctrl + C", "Ctrl + A", "Ctrl + V", "Ctrl + X"],
          ru: ["Ctrl + C", "Ctrl + A", "Ctrl + V", "Ctrl + X"],
          en: ["Ctrl + C", "Ctrl + A", "Ctrl + V", "Ctrl + X"]
        },
        answer: 1,
        explanation: {
          uz: "Ctrl + A (All) barcha matn yoki ob'ektlarni belgilash uchun xizmat qiladi.",
          ru: "Ctrl + A (All) служит для выделения всего текста или объектов.",
          en: "Ctrl + A (All) is used to select all text or objects."
        }
      },
      {
        question: {
          uz: "Hujjatdagi bitta so'z ustiga sichqoncha bilan ketma-ket ikki marta bosilsa nima bo'ladi?",
          ru: "Что произойдет, если дважды щелкнуть мышью по слову в документе?",
          en: "What happens if you double-click a word in the document?"
        },
        options: {
          uz: ["So'z o'chib ketadi", "So'z belgilanadi", "Yangi hujjat ochiladi", "Dastur yopiladi"],
          ru: ["Слово удалится", "Слово выделится", "Откроется новый документ", "Программа закроется"],
          en: ["The word is deleted", "The word is selected", "A new document opens", "The program closes"]
        },
        answer: 1,
        explanation: {
          uz: "So'z ustiga ikki marta tez bosish faqat shu so'zni belgilaydi.",
          ru: "Двойной щелчок по слову выделяет именно это слово.",
          en: "Double-clicking on a word selects that specific word."
        }
      }
    ]
  },
  4: {
    icon: "❌",
    title: {
      uz: "Matnni o‘chirish. Amaliy mashg‘ulot",
      ru: "Удаление текста. Практическое занятие",
      en: "Deleting Text. Practical Session"
    },
    questions: [
      {
        question: {
          uz: "Kursordan chapda turgan belgilarni o'chirish uchun qaysi tugmadan foydalaniladi?",
          ru: "Какая клавиша используется для удаления символов слева от курсора?",
          en: "Which key is used to delete characters to the left of the cursor?"
        },
        options: {
          uz: ["Delete", "Backspace", "Space", "Enter"],
          ru: ["Delete", "Backspace", "Space", "Enter"],
          en: ["Delete", "Backspace", "Space", "Enter"]
        },
        answer: 1,
        explanation: {
          uz: "Backspace tugmasi kursorning chap tarafidagi (orqadagi) belgilarni o'chiradi.",
          ru: "Клавиша Backspace удаляет символы слева от курсора (позади него).",
          en: "The Backspace key deletes characters to the left (behind) of the cursor."
        }
      },
      {
        question: {
          uz: "Kursordan o'ngda turgan belgilarni o'chirish uchun qaysi tugma ishlatiladi?",
          ru: "Какая клавиша используется для удаления символов справа от курсора?",
          en: "Which key is used to delete characters to the right of the cursor?"
        },
        options: {
          uz: ["Backspace", "Delete", "Escape", "Tab"],
          ru: ["Backspace", "Delete", "Escape", "Tab"],
          en: ["Backspace", "Delete", "Escape", "Tab"]
        },
        answer: 1,
        explanation: {
          uz: "Delete tugmasi kursorning o'ng tarafidagi (oldindagi) belgilarni o'chiradi.",
          ru: "Клавиша Delete удаляет символы справа от курсора (впереди него).",
          en: "The Delete key deletes characters to the right (in front) of the cursor."
        }
      }
    ]
  },
  5: {
    icon: "📋",
    title: {
      uz: "Matnni ko‘chirish. Amaliy mashg‘ulot",
      ru: "Копирование текста. Практическое занятие",
      en: "Copying/Moving Text. Practical Session"
    },
    questions: [
      {
        question: {
          uz: "Belgilangan matn nusxasini xotiraga olish (nusxalash) uchun qaysi buyruq ishlatiladi?",
          ru: "Какая комбинация клавиш используется для копирования выделенного текста в буфер обмена?",
          en: "Which key combination is used to copy the selected text to the clipboard?"
        },
        options: {
          uz: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"],
          ru: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"],
          en: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"]
        },
        answer: 0,
        explanation: {
          uz: "Ctrl + C (Copy) belgilanagan matndan nusxa oladi.",
          ru: "Ctrl + C (Copy) копирует выделенный текст.",
          en: "Ctrl + C (Copy) copies the selected text."
        }
      },
      {
        question: {
          uz: "Nusxa olingan matnni yangi joyga joylashtirish uchun qaysi tugmalar birikmasi ishlatiladi?",
          ru: "Какое сочетание клавиш используется для вставки скопированного текста?",
          en: "Which key combination is used to paste the copied text?"
        },
        options: {
          uz: ["Ctrl + C", "Ctrl + X", "Ctrl + V", "Ctrl + S"],
          ru: ["Ctrl + C", "Ctrl + X", "Ctrl + V", "Ctrl + S"],
          en: ["Ctrl + C", "Ctrl + X", "Ctrl + V", "Ctrl + S"]
        },
        answer: 2,
        explanation: {
          uz: "Ctrl + V (Paste) buferda saqlangan matn yoki ob'ektni kursor turgan joyga joylashtiradi.",
          ru: "Ctrl + V (Paste) вставляет текст или объект из буфера обмена туда, где стоит курсор.",
          en: "Ctrl + V (Paste) inserts the text or object from the clipboard at the cursor position."
        }
      }
    ]
  },
  6: {
    icon: "🖨️",
    title: {
      uz: "Asosiy tugmalarni tanlash. Hujjatni chop etish",
      ru: "Выбор основных кнопок. Печать документа",
      en: "Main Buttons. Printing the Document"
    },
    questions: [
      {
        question: {
          uz: "Hujjatni qog'ozga chop etish oynasini ochish uchun qaysi klavishlar birikmasi bosiladi?",
          ru: "Какое сочетание клавиш открывает окно печати документа?",
          en: "Which key combination opens the document print window?"
        },
        options: {
          uz: ["Ctrl + S", "Ctrl + P", "Ctrl + O", "Ctrl + F"],
          ru: ["Ctrl + S", "Ctrl + P", "Ctrl + O", "Ctrl + F"],
          en: ["Ctrl + S", "Ctrl + P", "Ctrl + O", "Ctrl + F"]
        },
        answer: 1,
        explanation: {
          uz: "Ctrl + P (Print) hujjatni chop etish (printerga yuborish) oynasini ochadi.",
          ru: "Ctrl + P (Print) открывает окно печати (отправки на принтер) документа.",
          en: "Ctrl + P (Print) opens the window to print (send to printer) the document."
        }
      },
      {
        question: {
          uz: "Matn va rasmlarni qog'ozga chop etib beruvchi qurilma nomi nima?",
          ru: "Как называется устройство, выводящее текст и изображения на бумагу?",
          en: "What is the name of the device that outputs text and images onto paper?"
        },
        options: {
          uz: ["Skaner", "Printer", "Monitor", "Klaviatura"],
          ru: ["Сканер", "Принтер", "Монитор", "Клавиатура"],
          en: ["Scanner", "Printer", "Monitor", "Keyboard"]
        },
        answer: 1,
        explanation: {
          uz: "Printer — axborotni qog'ozga chop etuvchi qurilma.",
          ru: "Принтер — устройство для вывода информации на бумагу.",
          en: "A printer is a device for outputting information onto paper."
        }
      }
    ]
  },
  7: {
    icon: "💾",
    title: {
      uz: "Save tugmasi va hujjatni qulay nom bilan saqlash",
      ru: "Кнопка Save и сохранение документа под удобным именем",
      en: "Save Button and Saving Document with a Convenient Name"
    },
    questions: [
      {
        question: {
          uz: "Hujjatdagi o'zgarishlarni tezda saqlash uchun qaysi tugmalar birikmasi bosiladi?",
          ru: "Какое сочетание клавиш используется для быстрого сохранения изменений в документе?",
          en: "Which key combination is used to quickly save changes in the document?"
        },
        options: {
          uz: ["Ctrl + S", "Ctrl + A", "Ctrl + Z", "Ctrl + Q"],
          ru: ["Ctrl + S", "Ctrl + A", "Ctrl + Z", "Ctrl + Q"],
          en: ["Ctrl + S", "Ctrl + A", "Ctrl + Z", "Ctrl + Q"]
        },
        answer: 0,
        explanation: {
          uz: "Ctrl + S (Save) joriy faylni kompyuter xotirasiga saqlaydi.",
          ru: "Ctrl + S (Save) сохраняет текущий файл в память компьютера.",
          en: "Ctrl + S (Save) saves the current file to the computer's memory."
        }
      },
      {
        question: {
          uz: "Nima uchun hujjatni 'hujjat1' yoki '111' o'rniga aniq nom bilan saqlash kerak?",
          ru: "Почему важно сохранять документ под понятным именем вместо 'документ1' или '111'?",
          en: "Why is it important to save a document under a clear name instead of 'document1' or '111'?"
        },
        options: {
          uz: [
            "Kelajakda uni osongina topish uchun",
            "Fayl hajmini kamaytirish uchun",
            "Kompyuter tezroq ishlashi uchun",
            "Dastur xatolik bermasligi uchun"
          ],
          ru: [
            "Чтобы легко найти его в будущем",
            "Чтобы уменьшить размер файла",
            "Чтобы компьютер работал быстрее",
            "Чтобы программа не выдавала ошибок"
          ],
          en: [
            "To easily find it in the future",
            "To reduce the file size",
            "To make the computer run faster",
            "To prevent the program from crashing"
          ]
        },
        answer: 0,
        explanation: {
          uz: "Faylni mazmuniga mos nomlash uni keyinchalik papkalar orasidan tez topish imkonini beradi.",
          ru: "Именование файла в соответствии с его содержанием позволяет быстро найти его позже.",
          en: "Naming a file according to its content allows you to quickly find it later."
        }
      }
    ]
  },
  8: {
    icon: "🔍",
    title: {
      uz: "Matnni tekshirish",
      ru: "Проверка текста",
      en: "Checking Text / Spellcheck"
    },
    questions: [
      {
        question: {
          uz: "Word dasturida yozilishi xato bo'lgan so'zlar tagiga qanday chiziq tortiladi?",
          ru: "Каким цветом подчеркиваются слова с орфографическими ошибками в Word?",
          en: "What color underline indicates misspelled words in Word?"
        },
        options: {
          uz: ["Yashil to'lqinli chiziq", "Qizil to'lqinli chiziq", "Moviy to'g'ri chiziq", "Sariq nuqtali chiziq"],
          ru: ["Зеленая волнистая линия", "Красная волнистая линия", "Синяя прямая линия", "Желтая пунктирная линия"],
          en: ["Green wavy line", "Red wavy line", "Blue straight line", "Yellow dotted line"]
        },
        answer: 1,
        explanation: {
          uz: "Imloviy xatolar odatda qizil to'lqinli chiziq bilan belgilanadi.",
          ru: "Орфографические ошибки обычно подчеркиваются красной волнистой линией.",
          en: "Spelling errors are typically underlined with a red wavy line."
        }
      },
      {
        question: {
          uz: "Matndagi xatoliklarni tekshirish (Spellcheck) oynasini ochish uchun qaysi funksional tugma bosiladi?",
          ru: "Какая функциональная клавиша нажимается для вызова панели проверки правописания?",
          en: "Which functional key is pressed to open the spelling check panel?"
        },
        options: {
          uz: ["F1", "F5", "F7", "F12"],
          ru: ["F1", "F5", "F7", "F12"],
          en: ["F1", "F5", "F7", "F12"]
        },
        answer: 2,
        explanation: {
          uz: "F7 tugmasi MS Word dasturida imloni tekshirish vositasini faollashtiradi.",
          ru: "Клавиша F7 активирует инструмент проверки правописания в MS Word.",
          en: "The F7 key activates the spell checker tool in MS Word."
        }
      }
    ]
  },
  9: {
    icon: "📐",
    title: {
      uz: "Tasvirlar bilan ishlashni boshlash. Line uskunasidan foydalanish",
      ru: "Работа с изображениями. Использование инструмента Line (Линия)",
      en: "Working with Images. Using the Line Tool"
    },
    questions: [
      {
        question: {
          uz: "Line (Chiziq) uskunasi bilan mutlaqo to'g'ri (gorizontal yoki vertikal) chiziq chizish uchun qaysi tugma bosib turiladi?",
          ru: "Какую клавишу нужно удерживать, чтобы нарисовать строго прямую линию инструментом Line?",
          en: "Which key must be held down to draw a perfectly straight line with the Line tool?"
        },
        options: {
          uz: ["Ctrl", "Alt", "Shift", "Space"],
          ru: ["Ctrl", "Alt", "Shift", "Space"],
          en: ["Ctrl", "Alt", "Shift", "Space"]
        },
        answer: 2,
        explanation: {
          uz: "Shift tugmasini bosib turganda chiziqlar 45, 90 yoki 180 daraja ostida to'g'ri chiziladi.",
          ru: "Удержание клавиши Shift позволяет рисовать линии строго под углами 45, 90 или 180 градусов.",
          en: "Holding the Shift key restricts lines to be drawn at 45, 90, or 180 degrees."
        }
      },
      {
        question: {
          uz: "Windows operatsion tizimiga o'rnatilgan oddiy grafik muharrir nomi nima?",
          ru: "Как называется простой графический редактор, встроенный в Windows?",
          en: "What is the name of the simple graphics editor built into Windows?"
        },
        options: {
          uz: ["Microsoft Paint", "Photoshop", "WordPad", "Excel"],
          ru: ["Microsoft Paint", "Photoshop", "WordPad", "Excel"],
          en: ["Microsoft Paint", "Photoshop", "WordPad", "Excel"]
        },
        answer: 0,
        explanation: {
          uz: "Paint — Windows operatsion tizimining standart rasm chizish dasturidir.",
          ru: "Paint — стандартная программа рисования в операционной системе Windows.",
          en: "Paint is the standard drawing program in the Windows operating system."
        }
      }
    ]
  },
  10: {
    icon: "🖌️",
    title: {
      uz: "Pencil va Brush uskunalaridan foydalanish",
      ru: "Использование инструментов Pencil (Карандаш) и Brush (Кисть)",
      en: "Using Pencil and Brush Tools"
    },
    questions: [
      {
        question: {
          uz: "Grafik muharririda Pencil (Qalam) va Brush (Mo'yqalam) ning asosiy farqi nimada?",
          ru: "В чем главное отличие Карандаша от Кисти в графическом редакторе?",
          en: "What is the main difference between the Pencil and Brush in a graphics editor?"
        },
        options: {
          uz: [
            "Mo'yqalam har xil shakl va qalinlikka ega bo'la oladi, qalam esa ingichka chizadi",
            "Qalam faqat oq rangda chizadi",
            "Mo'yqalam bilan faqat doiralar chiziladi",
            "Ular orasida hech qanday farq yo'q"
          ],
          ru: [
            "Кисть может иметь разные формы и текстуры, а карандаш рисует тонкой линией",
            "Карандаш рисует только белым цветом",
            "Кистью можно рисовать только круги",
            "Между ними нет никакой разницы"
          ],
          en: [
            "The Brush can have different shapes and textures, while the Pencil draws a thin line",
            "The Pencil only draws in white",
            "The Brush can only draw circles",
            "There is no difference between them"
          ]
        },
        answer: 0,
        explanation: {
          uz: "Pencil qattiq va ingichka chiziq beradi, Brush (Mo'yqalam) esa qalinligini va chizish uslubini (aerograf, moyli bo'yoq va h.k.) tanlash imkonini beradi.",
          ru: "Карандаш дает жесткую тонкую линию, а Кисть позволяет выбирать толщину и стиль мазка (аэрограф, масло и т.д.).",
          en: "The Pencil gives a hard, thin line, whereas the Brush lets you choose thickness and stroke styles (spray, oil, etc.)."
        }
      }
    ]
  },
  11: {
    icon: "🎨",
    title: {
      uz: "Chiziqning qalinligi va rangini oʻzgartirish. Shakllar chizish",
      ru: "Изменение толщины и цвета линии. Рисование фигур",
      en: "Changing Line Thickness and Color. Drawing Shapes"
    },
    questions: [
      {
        question: {
          uz: "Paint dasturida rasm chizishda to'g'ri kvadrat (kvadrat shakli) chizish uchun Rectangle (To'rtburchak) uskunasi bilan birga qaysi klavish bosiladi?",
          ru: "Какую клавишу нужно удерживать вместе с прямоугольником для рисования идеального квадрата в Paint?",
          en: "Which key must be held down together with the Rectangle tool to draw a perfect square in Paint?"
        },
        options: {
          uz: ["Alt", "Ctrl", "Shift", "Tab"],
          ru: ["Alt", "Ctrl", "Shift", "Tab"],
          en: ["Alt", "Ctrl", "Shift", "Tab"]
        },
        answer: 2,
        explanation: {
          uz: "Shift tugmasi geometrik shakllarning (to'rtburchak kvadratga, ellips esa aylanaga) mutanosibligini ta'minlaydi.",
          ru: "Клавиша Shift обеспечивает пропорциональность геометрических фигур (прямоугольник становится квадратом, эллипс — кругом).",
          en: "The Shift key maintains the proportions of geometric shapes (rectangle becomes a square, ellipse becomes a circle)."
        }
      }
    ]
  },
  12: {
    icon: "✂️",
    title: {
      uz: "Tasvir qismlaridan nusxa olish, kesib tashlash yoki joylashtirish",
      ru: "Копирование, вырезание и вставка частей изображения",
      en: "Copying, Cutting, or Pasting Parts of Images"
    },
    questions: [
      {
        question: {
          uz: "Tasvirning ma'lum bir qismini nusxalashdan oldin qaysi amalni bajarish shart?",
          ru: "Какое действие обязательно нужно выполнить перед копированием части изображения?",
          en: "Which action must be performed before copying a specific part of an image?"
        },
        options: {
          uz: ["Uni o'chirish kerak", "Uni Select (Belgilash) uskunasi bilan ajratib olish kerak", "Rasm rangini o'zgartirish kerak", "Faylni saqlash kerak"],
          ru: ["Удалить её", "Выделить её инструментом Select (Выделение)", "Изменить её цвет", "Сохранить файл"],
          en: ["Delete it", "Select it using the Select tool", "Change its color", "Save the file"]
        },
        answer: 1,
        explanation: {
          uz: "Nusxalash, qirqish yoki joyini o'zgartirish uchun avval tasvirning kerakli qismi belgilanadi (Select).",
          ru: "Для копирования, вырезания или перемещения сначала необходимо выделить нужную область (Select).",
          en: "To copy, cut, or move, you must first select the desired area using the Select tool."
        }
      }
    ]
  },
  13: {
    icon: "🧽",
    title: {
      uz: "Eraser uskunasi. Tasvirni saqlash",
      ru: "Инструмент Eraser (Ластик). Сохранение изображения",
      en: "Eraser Tool. Saving Image"
    },
    questions: [
      {
        question: {
          uz: "Eraser (O'chirg'ich) uskunasi o'chirganda qaysi rangdan foydalanadi?",
          ru: "Какой цвет использует ластик (Eraser) при стирании по умолчанию?",
          en: "What color does the Eraser tool use by default when erasing?"
        },
        options: {
          uz: ["Orqa fon rangini (Color 2)", "Faqat qora rangni", "Har doim shaffof rangni", "Asosiy chizish rangini (Color 1)"],
          ru: ["Цвет фона (Color 2)", "Только черный цвет", "Всегда прозрачный цвет", "Основной цвет рисования (Color 1)"],
          en: ["The background color (Color 2)", "Only black", "Always transparent", "The primary drawing color (Color 1)"]
        },
        answer: 0,
        explanation: {
          uz: "Paint dasturida o'chirg'ich tanlangan orqa fon rangi (Color 2) bilan bo'yab o'chiradi.",
          ru: "В программе Paint ластик стирает, закрашивая область выбранным цветом фона (Color 2).",
          en: "In Paint, the eraser clears the area by coloring it with the selected background color (Color 2)."
        }
      }
    ]
  },
  14: {
    icon: "📊",
    title: {
      uz: "Diagrammalar bilan ishlashni boshlash. Axborotni guruhlash",
      ru: "Начало работы с диаграммами. Группировка информации",
      en: "Working with Diagrams. Grouping Information"
    },
    questions: [
      {
        question: {
          uz: "Diagrammaning asosiy vazifasi nima?",
          ru: "В чем основное назначение диаграммы?",
          en: "What is the main purpose of a diagram?"
        },
        options: {
          uz: [
            "Ma'lumotlarni ko'rgazmali va taqqoslash oson shaklda ko'rsatish",
            "Matnlarni chiroyli harflar bilan yozish",
            "Kompyuter viruslarini yo'q qilish",
            "Internetdan ma'lumot qidirish"
          ],
          ru: [
            "Наглядное представление данных для удобного сравнения",
            "Красивое написание текстов",
            "Уничтожение компьютерных вирусов",
            "Поиск информации в Интернете"
          ],
          en: [
            "Visual representation of data for easy comparison",
            "Beautiful writing of texts",
            "Destroying computer viruses",
            "Searching information on the Internet"
          ]
        },
        answer: 0,
        explanation: {
          uz: "Diagrammalar sonli ma'lumotlarni grafik shaklda ko'rsatib, ularni solishtirishni osonlashtiradi.",
          ru: "Диаграммы показывают числовые данные в графическом виде, облегчая их сравнение.",
          en: "Diagrams display numerical data graphically, making it easier to compare them."
        }
      }
    ]
  },
  15: {
    icon: "🖼️",
    title: {
      uz: "Axborotni qiymatini hisoblash. Piktogramma yaratish",
      ru: "Расчет значения информации. Создание пиктограмм",
      en: "Calculating Information Value. Creating Pictograms"
    },
    questions: [
      {
        question: {
          uz: "Piktogramma nima yordamida ma'lumotlarni ifodalaydi?",
          ru: "С помощью чего пиктограмма представляет данные?",
          en: "What does a pictogram use to represent data?"
        },
        options: {
          uz: ["Rasmlar va belgilar", "Faqat formulalar", "Ovozli xabarlar", "Uzun matnlar"],
          ru: ["Рисунки и значки", "Только формулы", "Голосовые сообщения", "Длинные тексты"],
          en: ["Drawings and icons", "Only formulas", "Voice messages", "Long texts"]
        },
        answer: 0,
        explanation: {
          uz: "Piktogramma — ma'lumotlarni kichik rasmlar yoki belgilar (masalan, olma rasmi) yordamida ifodalovchi diagramma turi.",
          ru: "Пиктограмма — вид диаграммы, представляющий данные с помощью рисунков или значков (например, картинка яблока).",
          en: "A pictogram is a type of chart that represents data using small pictures or icons (e.g., a picture of an apple)."
        }
      }
    ]
  },
  16: {
    icon: "🟩",
    title: {
      uz: "Jadvallar yaratishda Microsoft Excel dasturidan foydalanish",
      ru: "Использование MS Excel для создания таблиц",
      en: "Using MS Excel to Create Tables"
    },
    questions: [
      {
        question: {
          uz: "Excel dasturida ustun va satrning kesishgan joyi nima deyiladi?",
          ru: "Как называется место пересечения столбца и строки в Excel?",
          en: "What is the intersection of a column and a row in Excel called?"
        },
        options: {
          uz: ["Katakcha (Cell)", "Sahifa (Sheet)", "Formula", "Blok"],
          ru: ["Ячейка (Cell)", "Лист (Sheet)", "Формула", "Блок"],
          en: ["Cell", "Sheet", "Formula", "Block"]
        },
        answer: 0,
        explanation: {
          uz: "Katakcha (Cell) — Excel jadvalining eng asosiy elementi bo'lib, unda ma'lumot saqlanadi.",
          ru: "Ячейка (Cell) — базовый элемент таблицы Excel, в котором хранятся данные.",
          en: "A Cell is the basic element of an Excel sheet where data is stored."
        }
      },
      {
        question: {
          uz: "Excelda har qanday formulani yozish qaysi belgidan boshlanadi?",
          ru: "С какого знака начинается ввод любой формулы в Excel?",
          en: "With which character does every formula entry start in Excel?"
        },
        options: {
          uz: ["= (tenglik)", "+ (plyus)", "$ (dollar)", "/ (bo'lish)"],
          ru: ["= (равно)", "+ (плюс)", "$ (доллар)", "/ (деление)"],
          en: ["= (equals)", "+ (plus)", "$ (dollar)", "/ (divide)"]
        },
        answer: 0,
        explanation: {
          uz: "Excel dasturida formulalar har doim '=' (teng) belgisi bilan boshlanadi.",
          ru: "В Excel формулы всегда начинаются со знака '=' (равно).",
          en: "In Excel, formulas always start with the '=' (equals) sign."
        }
      }
    ]
  },
  17: {
    icon: "📈",
    title: {
      uz: "Diagramma turini tanlash. O'qlar va nomlar",
      ru: "Выбор типа диаграммы. Оси и названия",
      en: "Selecting Chart Type. Axes and Titles"
    },
    questions: [
      {
        question: {
          uz: "Diagrammaning vertikal o'qi odatda qanday nomlanadi?",
          ru: "Как обычно называется вертикальная ось диаграммы?",
          en: "What is the vertical axis of a chart usually called?"
        },
        options: {
          uz: ["Y o'qi (qiymatlar o'qi)", "X o'qi (toifalar o'qi)", "Z o'qi", "Sarlavha o'qi"],
          ru: ["Ось Y (ось значений)", "Ось X (ось категорий)", "Ось Z", "Ось названия"],
          en: ["Y axis (value axis)", "X axis (category axis)", "Z axis", "Title axis"]
        },
        answer: 0,
        explanation: {
          uz: "Vertikal o'q odatda Y o'qi deb ataladi va u ko'rsatkichlarning son qiymatlarini ifodalaydi.",
          ru: "Вертикальная ось обычно называется осью Y и представляет числовые значения показателей.",
          en: "The vertical axis is usually called the Y-axis and represents the numeric values."
        }
      }
    ]
  },
  18: {
    icon: "📊",
    title: {
      uz: "Diagrammadan xulosa chiqarish. Ranglarni o'zgartirish",
      ru: "Выводы из диаграммы. Изменение цветов",
      en: "Drawing Conclusions. Changing Colors"
    },
    questions: [
      {
        question: {
          uz: "Ustunli diagrammada eng baland ustun nimani anglatadi?",
          ru: "Что означает самый высокий столбик в гистограмме?",
          en: "What does the tallest column in a bar chart represent?"
        },
        options: {
          uz: ["Eng kichik qiymatni", "Eng katta qiymatni", "Nolga teng qiymatni", "Xatolikni"],
          ru: ["Наименьшее значение", "Наибольшее значение", "Нулевое значение", "Ошибку"],
          en: ["The lowest value", "The highest value", "A zero value", "An error"]
        },
        answer: 1,
        explanation: {
          uz: "Ustunning balandligi qiymat kattaligiga to'g'ri keladi, eng balandi eng katta natijani ko'rsatadi.",
          ru: "Высота столбика пропорциональна величине значения, самый высокий показывает наибольший результат.",
          en: "The height of the column is proportional to the value, the tallest shows the largest result."
        }
      }
    ]
  },
  19: {
    icon: "🤖",
    title: {
      uz: "Dasturlashni boshlash. Robotni labirintda harakatlantirish",
      ru: "Начало программирования. Движение робота по лабиринту",
      en: "Starting Programming. Moving Robot in a Labyrinth"
    },
    isGame: true, // Special marker to load the Robot Labyrinth game
    questions: [] // Handled by interactive game code
  },
  20: {
    icon: "🔄",
    title: {
      uz: "Blok-sxema. Burchaklar va spraytlar harakati",
      ru: "Блок-схемы. Работа с углами и движение спрайтов",
      en: "Flowcharts. Angles and Sprite Movement"
    },
    isGame: true, // Special marker to load the Robot Labyrinth game (with directions/angles)
    questions: []
  },
  21: {
    icon: "🔁",
    title: {
      uz: "Takrorlash",
      ru: "Повторение (Циклы)",
      en: "Loops (Repetition)"
    },
    questions: [
      {
        question: {
          uz: "Dasturlashda ma'lum bir buyruqlar guruhini bir necha marta qayta-qayta bajarilishi nima deyiladi?",
          ru: "Как в программировании называется многократное повторение группы команд?",
          en: "What is the repeated execution of a group of commands called in programming?"
        },
        options: {
          uz: ["Takrorlash (Cikl)", "Tarmoqlanish", "Chiziqli algoritm", "O'zgaruvchi"],
          ru: ["Повторение (Цикл)", "Ветвление", "Линейный алгоритм", "Переменная"],
          en: ["Loop (Repetition)", "Branching", "Linear algorithm", "Variable"]
        },
        answer: 0,
        explanation: {
          uz: "Takrorlash (yoki cikl) bir xil amallarni qayta-qayta yozmasdan, ularni ko'p marta bajarishga imkon beradi.",
          ru: "Повторение (или цикл) позволяет выполнять одни и те же команды многократно, не записывая их каждый раз.",
          en: "A loop (or repetition) allows executing the same commands multiple times without rewriting them."
        }
      },
      {
        question: {
          uz: "Scratch dasturida biror amalni abadiy bajarib turish uchun qaysi blok ishlatiladi?",
          ru: "Какой блок в Scratch используется для бесконечного выполнения действий?",
          en: "Which block in Scratch is used to execute actions forever?"
        },
        options: {
          uz: ["Repeat 10 (10 marta takrorla)", "Forever (Abadiy)", "If (Agar)", "When clicked"],
          ru: ["Repeat 10 (Повторить 10 раз)", "Forever (Всегда)", "If (Если)", "When clicked"],
          en: ["Repeat 10", "Forever", "If", "When clicked"]
        },
        answer: 1,
        explanation: {
          uz: "Forever (Abadiy) bloki ichidagi buyruqlar dastur to'xtatilmaguncha tinimsiz takrorlanadi.",
          ru: "Блок Forever (Всегда) непрерывно повторяет команды внутри него, пока программа не будет остановлена.",
          en: "The Forever block continuously repeats the commands inside it until the program is stopped."
        }
      }
    ]
  },
  22: {
    icon: "🌐",
    title: {
      uz: "Qidiruv tizimlari va veb-brauzerlar",
      ru: "Поисковые системы и веб-браузеры",
      en: "Search Engines and Web Browsers"
    },
    questions: [
      {
        question: {
          uz: "Internet sahifalarini ko'rish va ochish uchun mo'ljallangan dastur nima deb ataladi?",
          ru: "Как называется программа для просмотра веб-страниц в Интернете?",
          en: "What is a program designed for viewing web pages on the Internet called?"
        },
        options: {
          uz: ["Veb-brauzer", "Qidiruv tizimi", "Elektron pochta", "Matn muharriri"],
          ru: ["Веб-браузер", "Поисковая система", "Электронная почта", "Текстовый редактор"],
          en: ["Web Browser", "Search Engine", "Email Client", "Text Editor"]
        },
        answer: 0,
        explanation: {
          uz: "Veb-brauzer (masalan, Chrome) internetdagi saytlarni ochib, bizga ko'rsatib beradi.",
          ru: "Веб-браузер (например, Chrome) открывает сайты в Интернете и показывает их нам.",
          en: "A web browser (e.g., Chrome) opens sites on the Internet and displays them to us."
        }
      },
      {
        question: {
          uz: "Quyidagilardan qaysi biri qidiruv tizimiga misol bo'ladi?",
          ru: "Что из перечисленного является поисковой системой?",
          en: "Which of the following is a search engine?"
        },
        options: {
          uz: ["Google", "Windows 11", "Microsoft Word", "Paint"],
          ru: ["Google", "Windows 11", "Microsoft Word", "Paint"],
          en: ["Google", "Windows 11", "Microsoft Word", "Paint"]
        },
        answer: 0,
        explanation: {
          uz: "Google — dunyodagi eng yirik axborot qidiruv tizimidir.",
          ru: "Google — крупнейшая в мире поисковая система для поиска информации.",
          en: "Google is the world's largest search engine for finding information."
        }
      }
    ]
  },
  23: {
    icon: "📧",
    title: {
      uz: "Elektron pochtada ishlash. Yangi elektron xat yozish",
      ru: "Работа с электронной почтой. Написание нового письма",
      en: "Working with Email. Writing a New Email"
    },
    questions: [
      {
        question: {
          uz: "Elektron pochta manzillarida qaysi belgi majburiy hisoblanadi?",
          ru: "Какой символ является обязательным в адресе электронной почты?",
          en: "Which character is mandatory in an email address?"
        },
        options: {
          uz: ["#", "$", "@", "&"],
          ru: ["#", "$", "@", "&"],
          en: ["#", "$", "@", "&"]
        },
        answer: 2,
        explanation: {
          uz: "Pochta manzillarida '@' (kuchukcha) belgisi foydalanuvchi nomi va pochta serveri nomini ajratib turadi.",
          ru: "В адресах почты символ '@' отделяет имя пользователя от имени почтового сервера.",
          en: "In email addresses, the '@' symbol separates the username from the mail server name."
        }
      }
    ]
  },
  24: {
    icon: "📥",
    title: {
      uz: "Qabul qiluvchi manzili. Xatni o'qish va javob berish",
      ru: "Адрес получателя. Чтение и ответ на письмо",
      en: "Recipient's Address. Reading and Replying to Emails"
    },
    questions: [
      {
        question: {
          uz: "Kelgan xatni yozgan kishiga javob qaytarish uchun qaysi tugma bosiladi?",
          ru: "Какую кнопку нужно нажать, чтобы написать ответ отправителю полученного письма?",
          en: "Which button should you click to write a reply to the sender of an email?"
        },
        options: {
          uz: ["Forward (O'tkazish)", "Reply (Javob berish)", "Delete (O'chirish)", "Spam"],
          ru: ["Forward (Переслать)", "Reply (Ответить)", "Delete (Удалить)", "Spam"],
          en: ["Forward", "Reply", "Delete", "Spam"]
        },
        answer: 1,
        explanation: {
          uz: "Reply (Javob berish) tugmasi yuboruvchining manzilini avtomatik to'ldirib, javob xati yozish oynasini ochadi.",
          ru: "Кнопка Reply (Ответить) автоматически подставляет адрес отправителя и открывает окно для ответа.",
          en: "The Reply button automatically fills the sender's address and opens the compose window to write a response."
        }
      }
    ]
  },
  25: {
    icon: "📎",
    title: {
      uz: "Elektron pochtada xabarlarni uzatish va formatlash",
      ru: "Передача и форматирование сообщений в электронной почте",
      en: "Sending and Formatting Messages in Email"
    },
    questions: [
      {
        question: {
          uz: "Xat bilan birga biror rasm yoki hujjat faylini yuborish uchun qaysi uskunadan foydalaniladi?",
          ru: "Какой инструмент используется для отправки файла или картинки вместе с письмом?",
          en: "Which tool is used to send a file or picture along with an email?"
        },
        options: {
          uz: ["Formatlash", "Attach file (Fayl biriktirish / Qisqich)", "Qidiruv", "Mavzu satri"],
          ru: ["Форматирование", "Attach file (Прикрепить файл / Скрепка)", "Поиск", "Строка темы"],
          en: ["Formatting", "Attach file (Paperclip icon)", "Search", "Subject line"]
        },
        answer: 1,
        explanation: {
          uz: "Qog'oz qisqich (paperclip) ko'rinishidagi 'Attach file' tugmasi xatga fayllarni qo'shish imkonini beradi.",
          ru: "Кнопка 'Attach file' в виде канцелярской скрепки позволяет прикреплять к письму файлы.",
          en: "The 'Attach file' button, represented by a paperclip icon, allows attaching files to your email."
        }
      }
    ]
  }
};
