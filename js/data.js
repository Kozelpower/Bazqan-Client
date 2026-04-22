// C++ Quest - Game Data
// 10 Chapters, 50+ Levels, 200+ Tasks

const GAME_DATA = {
  chapters: [
    // ===================== CHAPTER 1: Начало пути =====================
    {
      id: 1,
      name: "Начало пути",
      icon: "🏰",
      desc: "Первые шаги в мире C++. Научись писать свою первую программу!",
      levels: [
        {
          id: 1,
          title: "Hello, World!",
          type: "lesson",
          theory: {
            title: "Твоя первая программа на C++",
            content: `<h3>Добро пожаловать в мир C++!</h3>
<p>C++ — один из самых мощных языков программирования. На нём создают игры, операционные системы, браузеры и многое другое!</p>
<p>Каждая программа на C++ начинается с функции <code>main()</code> — это точка входа, откуда программа начинает работу.</p>
<div class="highlight">Запомни: <code>#include &lt;iostream&gt;</code> — подключает библиотеку для ввода и вывода данных.</div>
<p><code>std::cout</code> — используется для вывода текста на экран.</p>
<p><code>std::endl</code> — переводит курсор на новую строку.</p>
<div class="tip">Каждая команда в C++ заканчивается точкой с запятой <code>;</code></div>`,
            code: `<div class="code-label">📄 Пример: Hello World</div>
<pre><span class="code-include">#include &lt;iostream&gt;</span>

<span class="code-type">int</span> <span class="code-function">main</span>() {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Hello, World!"</span> <span class="code-operator">&lt;&lt;</span> <span class="code-keyword">std::endl</span>;
    <span class="code-keyword">return</span> <span class="code-number">0</span>;
}</pre>`
          },
          tasks: [
            {
              type: "quiz",
              question: "Какая функция является точкой входа в программу C++?",
              options: ["start()", "main()", "begin()", "run()"],
              correct: 1,
              explanation: "Функция main() — это точка входа в любую программу на C++. Именно с неё начинается выполнение."
            },
            {
              type: "quiz",
              question: "Что делает <code>#include &lt;iostream&gt;</code>?",
              options: [
                "Создаёт переменную",
                "Подключает библиотеку ввода/вывода",
                "Запускает программу",
                "Объявляет функцию"
              ],
              correct: 1,
              explanation: "Директива #include подключает заголовочный файл iostream, который содержит инструменты для ввода и вывода данных."
            },
            {
              type: "input",
              question: "Какой оператор используется для вывода текста на экран в C++?",
              code: `#include <iostream>\n\nint main() {\n    ??? << "Hello!";\n    return 0;\n}`,
              answer: "std::cout",
              hint: "Начинается с std::",
              explanation: "std::cout — это объект стандартного потока вывода."
            },
            {
              type: "quiz",
              question: "Чем должна заканчиваться каждая инструкция в C++?",
              options: ["Точкой .", "Двоеточием :", "Точкой с запятой ;", "Запятой ,"],
              correct: 2,
              explanation: "В C++ каждая инструкция (statement) завершается точкой с запятой (;)."
            },
            {
              type: "output",
              question: "Что выведет эта программа?",
              code: `#include <iostream>\n\nint main() {\n    std::cout << "C++" << " Quest";\n    return 0;\n}`,
              options: ["C++Quest", "C++ Quest", "C++\\nQuest", "Ошибка"],
              correct: 1,
              explanation: "Оператор << можно использовать несколько раз подряд. Текст выводится последовательно без переноса строки."
            }
          ]
        },
        {
          id: 2,
          title: "Переменные",
          type: "lesson",
          theory: {
            title: "Переменные — хранилища данных",
            content: `<h3>Что такое переменная?</h3>
<p>Переменная — это именованная область памяти, в которой хранится значение. Представь её как коробку с наклейкой (именем), куда можно положить данные.</p>
<p>Основные типы данных:</p>
<ul>
<li><code>int</code> — целые числа (42, -7, 0)</li>
<li><code>double</code> — дробные числа (3.14, -0.5)</li>
<li><code>char</code> — один символ ('A', '5', '!')</li>
<li><code>bool</code> — логическое значение (true / false)</li>
<li><code>std::string</code> — строка текста ("Привет")</li>
</ul>
<div class="highlight">Важно: перед использованием переменную нужно <b>объявить</b> — указать её тип и имя.</div>`,
            code: `<div class="code-label">📄 Объявление переменных</div>
<pre><span class="code-include">#include &lt;iostream&gt;</span>

<span class="code-type">int</span> <span class="code-function">main</span>() {
    <span class="code-type">int</span> age = <span class="code-number">20</span>;
    <span class="code-type">double</span> pi = <span class="code-number">3.14</span>;
    <span class="code-type">char</span> grade = <span class="code-string">'A'</span>;
    <span class="code-type">bool</span> isHappy = <span class="code-keyword">true</span>;

    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Возраст: "</span> <span class="code-operator">&lt;&lt;</span> age <span class="code-operator">&lt;&lt;</span> <span class="code-keyword">std::endl</span>;
    <span class="code-keyword">return</span> <span class="code-number">0</span>;
}</pre>`
          },
          tasks: [
            {
              type: "quiz",
              question: "Какой тип данных подходит для хранения числа 3.14?",
              options: ["int", "char", "double", "bool"],
              correct: 2,
              explanation: "double используется для хранения дробных (вещественных) чисел, таких как 3.14."
            },
            {
              type: "input",
              question: "Объяви целочисленную переменную с именем <code>score</code> и значением <code>100</code>:",
              answer: "int score = 100;",
              hint: "тип имя = значение;",
              explanation: "Синтаксис объявления переменной: тип имя = значение;"
            },
            {
              type: "quiz",
              question: "Какой тип данных хранит значение <code>true</code> или <code>false</code>?",
              options: ["int", "string", "char", "bool"],
              correct: 3,
              explanation: "Тип bool (от Boolean) хранит логические значения: true (истина) или false (ложь)."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 10;\nint y = 3;\nstd::cout << x + y;`,
              options: ["10", "3", "13", "x + y"],
              correct: 2,
              explanation: "x + y = 10 + 3 = 13. Оператор + складывает значения переменных."
            },
            {
              type: "quiz",
              question: "Какой символ используется для присваивания значения переменной?",
              options: ["==", "=", ":=", "->"],
              correct: 1,
              explanation: "Одинарный знак = — оператор присваивания. Двойной == — оператор сравнения."
            }
          ]
        },
        {
          id: 3,
          title: "Типы данных",
          type: "lesson",
          theory: {
            title: "Подробнее о типах данных",
            content: `<h3>Типы данных в деталях</h3>
<p>Каждый тип данных занимает определённый объём памяти:</p>
<ul>
<li><code>int</code> — 4 байта, от -2 млрд до +2 млрд</li>
<li><code>long long</code> — 8 байт, для очень больших чисел</li>
<li><code>float</code> — 4 байта, дробное число (менее точный)</li>
<li><code>double</code> — 8 байт, дробное число (более точный)</li>
<li><code>char</code> — 1 байт, один символ</li>
<li><code>bool</code> — 1 байт, true или false</li>
</ul>
<div class="highlight">Важно: если ты присвоишь дробное число переменной типа <code>int</code>, дробная часть будет отброшена!</div>
<div class="tip">Совет: используй <code>double</code> вместо <code>float</code> для лучшей точности.</div>`,
            code: `<div class="code-label">📄 Преобразование типов</div>
<pre><span class="code-type">int</span> a = <span class="code-number">7</span> / <span class="code-number">2</span>;      <span class="code-comment">// a = 3 (целочисленное деление!)</span>
<span class="code-type">double</span> b = <span class="code-number">7.0</span> / <span class="code-number">2</span>;  <span class="code-comment">// b = 3.5 (дробное деление)</span>
<span class="code-type">int</span> c = <span class="code-number">3.9</span>;          <span class="code-comment">// c = 3 (дробная часть отброшена)</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Чему равна переменная <code>result</code>?",
              code: `int result = 7 / 2;\nstd::cout << result;`,
              options: ["3.5", "3", "4", "Ошибка"],
              correct: 1,
              explanation: "При делении двух целых чисел (int) дробная часть отбрасывается. 7 / 2 = 3."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `double x = 7.0 / 2;\nstd::cout << x;`,
              options: ["3", "3.5", "3.0", "Ошибка"],
              correct: 1,
              explanation: "Когда хотя бы одно число — double (7.0), деление становится вещественным. 7.0 / 2 = 3.5."
            },
            {
              type: "quiz",
              question: "Сколько байт занимает тип <code>int</code>?",
              options: ["1 байт", "2 байта", "4 байта", "8 байт"],
              correct: 2,
              explanation: "Тип int обычно занимает 4 байта (32 бита) памяти."
            },
            {
              type: "input",
              question: "Какой тип данных нужно использовать для хранения очень больших целых чисел (больше 2 млрд)?",
              answer: "long long",
              hint: "Два слова",
              explanation: "long long занимает 8 байт и может хранить числа до ~9.2 * 10^18."
            },
            {
              type: "quiz",
              question: "Что произойдёт при выполнении: <code>int x = 9.7;</code>?",
              options: [
                "x будет равен 9.7",
                "x будет равен 10 (округление)",
                "x будет равен 9 (отбрасывание)",
                "Ошибка компиляции"
              ],
              correct: 2,
              explanation: "При присвоении дробного числа типу int, дробная часть просто отбрасывается (не округляется!)."
            }
          ]
        },
        {
          id: 4,
          title: "Ввод и вывод",
          type: "lesson",
          theory: {
            title: "Общение с пользователем: cin и cout",
            content: `<h3>Ввод и вывод данных</h3>
<p><code>std::cout</code> — вывод данных на экран (Console OUTput)</p>
<p><code>std::cin</code> — ввод данных с клавиатуры (Console INput)</p>
<p>Оператор <code>&lt;&lt;</code> используется с cout для вывода.</p>
<p>Оператор <code>&gt;&gt;</code> используется с cin для ввода.</p>
<div class="highlight">Запомни направление стрелок: cout &lt;&lt; (данные «уходят» на экран), cin &gt;&gt; (данные «приходят» в переменную)</div>
<div class="tip">Можно выводить несколько значений подряд: <code>std::cout &lt;&lt; "Привет, " &lt;&lt; name &lt;&lt; "!";</code></div>`,
            code: `<div class="code-label">📄 Пример: ввод и вывод</div>
<pre><span class="code-include">#include &lt;iostream&gt;</span>

<span class="code-type">int</span> <span class="code-function">main</span>() {
    <span class="code-type">int</span> age;
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Сколько тебе лет? "</span>;
    <span class="code-keyword">std::cin</span> <span class="code-operator">&gt;&gt;</span> age;
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Тебе "</span> <span class="code-operator">&lt;&lt;</span> age <span class="code-operator">&lt;&lt;</span> <span class="code-string">" лет!"</span> <span class="code-operator">&lt;&lt;</span> <span class="code-keyword">std::endl</span>;
    <span class="code-keyword">return</span> <span class="code-number">0</span>;
}</pre>`
          },
          tasks: [
            {
              type: "quiz",
              question: "Какой оператор используется с <code>std::cin</code> для ввода данных?",
              options: ["<<", ">>", "->", "=>"],
              correct: 1,
              explanation: "Оператор >> используется с cin для чтения данных из ввода в переменную."
            },
            {
              type: "input",
              question: "Напиши команду для чтения числа с клавиатуры в переменную <code>n</code>:",
              answer: "std::cin >> n;",
              hint: "std::cin ...",
              explanation: "std::cin >> n; — считывает значение с клавиатуры в переменную n."
            },
            {
              type: "output",
              question: "Что выведет этот код, если пользователь введёт число 5?",
              code: `int x;\nstd::cin >> x;\nstd::cout << x * 2;`,
              options: ["5", "10", "x * 2", "Ошибка"],
              correct: 1,
              explanation: "Пользователь ввёл 5, x = 5, x * 2 = 10."
            },
            {
              type: "quiz",
              question: "Что означает <code>std::endl</code>?",
              options: [
                "Конец программы",
                "Перенос на новую строку",
                "Конец файла",
                "Удаление строки"
              ],
              correct: 1,
              explanation: "std::endl вставляет перенос строки и сбрасывает буфер вывода."
            }
          ]
        },
        {
          id: 5,
          title: "Комментарии",
          type: "lesson",
          theory: {
            title: "Комментарии в коде",
            content: `<h3>Зачем нужны комментарии?</h3>
<p>Комментарии — это заметки в коде, которые компилятор игнорирует. Они помогают объяснить, что делает код.</p>
<p>В C++ есть два вида комментариев:</p>
<ul>
<li><code>//</code> — однострочный комментарий (до конца строки)</li>
<li><code>/* ... */</code> — многострочный комментарий</li>
</ul>
<div class="tip">Хорошие комментарии объясняют ЗАЧЕМ, а не ЧТО делает код. Код должен быть понятным сам по себе.</div>`,
            code: `<div class="code-label">📄 Виды комментариев</div>
<pre><span class="code-comment">// Это однострочный комментарий</span>

<span class="code-comment">/*
   Это многострочный
   комментарий
*/</span>

<span class="code-type">int</span> x = <span class="code-number">42</span>; <span class="code-comment">// Комментарий после кода</span></pre>`
          },
          tasks: [
            {
              type: "quiz",
              question: "Как начинается однострочный комментарий в C++?",
              options: ["#", "//", "/*", "--"],
              correct: 1,
              explanation: "Однострочный комментарий начинается с //"
            },
            {
              type: "quiz",
              question: "Какой из этих комментариев — многострочный?",
              options: ["// комментарий", "# комментарий", "/* комментарий */", "-- комментарий"],
              correct: 2,
              explanation: "Многострочные комментарии оборачиваются в /* ... */"
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 5;\n// x = 10;\nstd::cout << x;`,
              options: ["5", "10", "x", "Ошибка"],
              correct: 0,
              explanation: "Строка x = 10 закомментирована, поэтому x остаётся равным 5."
            },
            {
              type: "quiz",
              question: "Влияют ли комментарии на работу программы?",
              options: [
                "Да, замедляют выполнение",
                "Да, увеличивают размер программы",
                "Нет, компилятор их полностью игнорирует",
                "Только многострочные влияют"
              ],
              correct: 2,
              explanation: "Компилятор полностью игнорирует комментарии — они существуют только для людей."
            }
          ]
        },
        {
          id: 6,
          title: "Босс: Первая программа",
          type: "boss",
          theory: {
            title: "Испытание главы 1!",
            content: `<h3>Босс: Проверка знаний!</h3>
<p>Ты изучил основы C++. Пора показать свои знания!</p>
<p>В этом испытании тебе предстоит ответить на вопросы по всем темам первой главы:</p>
<ul>
<li>Структура программы</li>
<li>Переменные и типы данных</li>
<li>Ввод и вывод</li>
<li>Комментарии</li>
</ul>
<div class="highlight">Будь внимателен! Ты должен ответить правильно на большинство вопросов!</div>`,
            code: ``
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет эта программа?",
              code: `#include <iostream>\n\nint main() {\n    int a = 15;\n    int b = 4;\n    std::cout << a / b << " " << a % b;\n    return 0;\n}`,
              options: ["3.75 0", "3 3", "3.75 3", "4 3"],
              correct: 1,
              explanation: "15 / 4 = 3 (целочисленное деление), 15 % 4 = 3 (остаток от деления)."
            },
            {
              type: "input",
              question: "Напиши строку кода, которая выведет слово <code>Quest</code> на экран:",
              answer: 'std::cout << "Quest";',
              hint: 'std::cout << "...";',
              explanation: 'std::cout << "Quest"; — выводит текст Quest на экран.'
            },
            {
              type: "quiz",
              question: "Какая из следующих строк содержит ошибку?",
              options: [
                'int x = 5;',
                'double pi = 3.14;',
                'char c = "A";',
                'bool flag = true;'
              ],
              correct: 2,
              explanation: "char использует одинарные кавычки: 'A'. Двойные кавычки \"A\" — это строка, а не символ."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 10;\nint y = x;\nx = 20;\nstd::cout << y;`,
              options: ["10", "20", "0", "Ошибка"],
              correct: 0,
              explanation: "y получает КОПИЮ значения x (10). Когда x меняется на 20, y остаётся 10."
            },
            {
              type: "input",
              question: "Какой оператор возвращает остаток от деления?",
              answer: "%",
              hint: "Один символ",
              explanation: "Оператор % (модуло) возвращает остаток от целочисленного деления."
            }
          ]
        }
      ]
    },

    // ===================== CHAPTER 2: Долина операторов =====================
    {
      id: 2,
      name: "Долина операторов",
      icon: "⚔️",
      desc: "Изучи арифметические, логические и другие операторы C++.",
      levels: [
        {
          id: 1,
          title: "Арифметические операторы",
          type: "lesson",
          theory: {
            title: "Математика в C++",
            content: `<h3>Арифметические операторы</h3>
<p>C++ поддерживает все основные математические операции:</p>
<ul>
<li><code>+</code> — сложение</li>
<li><code>-</code> — вычитание</li>
<li><code>*</code> — умножение</li>
<li><code>/</code> — деление</li>
<li><code>%</code> — остаток от деления (модуло)</li>
</ul>
<div class="highlight">Помни: деление двух целых чисел даёт целый результат! 7/2 = 3, а не 3.5</div>
<p>Приоритет операций такой же, как в математике: сначала * / %, потом + -</p>`,
            code: `<div class="code-label">📄 Примеры арифметики</div>
<pre><span class="code-type">int</span> a = <span class="code-number">10</span> + <span class="code-number">3</span>;   <span class="code-comment">// 13</span>
<span class="code-type">int</span> b = <span class="code-number">10</span> - <span class="code-number">3</span>;   <span class="code-comment">// 7</span>
<span class="code-type">int</span> c = <span class="code-number">10</span> * <span class="code-number">3</span>;   <span class="code-comment">// 30</span>
<span class="code-type">int</span> d = <span class="code-number">10</span> / <span class="code-number">3</span>;   <span class="code-comment">// 3</span>
<span class="code-type">int</span> e = <span class="code-number">10</span> % <span class="code-number">3</span>;   <span class="code-comment">// 1</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Чему равно выражение <code>15 % 4</code>?",
              code: `std::cout << 15 % 4;`,
              options: ["3", "3.75", "4", "1"],
              correct: 0,
              explanation: "15 % 4 = 3. 15 делится на 4 три раза (12), остаток = 15 - 12 = 3."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::cout << 2 + 3 * 4;`,
              options: ["20", "14", "24", "Ошибка"],
              correct: 1,
              explanation: "Сначала умножение: 3 * 4 = 12, затем сложение: 2 + 12 = 14."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::cout << (2 + 3) * 4;`,
              options: ["20", "14", "24", "Ошибка"],
              correct: 0,
              explanation: "Скобки меняют приоритет: (2 + 3) = 5, 5 * 4 = 20."
            },
            {
              type: "input",
              question: "Напиши выражение, которое вычислит остаток от деления 17 на 5:",
              answer: "17 % 5",
              hint: "число % число",
              explanation: "17 % 5 = 2 (17 = 5*3 + 2)"
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int a = 20;\nint b = 6;\nstd::cout << a / b << " " << a % b;`,
              options: ["3 2", "3.33 2", "3 0", "4 2"],
              correct: 0,
              explanation: "20 / 6 = 3 (целочисленное деление), 20 % 6 = 2 (остаток)."
            }
          ]
        },
        {
          id: 2,
          title: "Инкремент и декремент",
          type: "lesson",
          theory: {
            title: "++ и -- операторы",
            content: `<h3>Инкремент и декремент</h3>
<p>Часто нужно увеличить или уменьшить значение переменной на 1:</p>
<ul>
<li><code>x++</code> или <code>++x</code> — увеличить на 1 (инкремент)</li>
<li><code>x--</code> или <code>--x</code> — уменьшить на 1 (декремент)</li>
</ul>
<div class="highlight">Разница: <code>++x</code> (префиксный) — сначала увеличивает, потом возвращает. <code>x++</code> (постфиксный) — сначала возвращает старое значение, потом увеличивает.</div>
<p>Также есть составные операторы присваивания:</p>
<ul>
<li><code>x += 5</code> — то же, что x = x + 5</li>
<li><code>x -= 3</code> — то же, что x = x - 3</li>
<li><code>x *= 2</code> — то же, что x = x * 2</li>
<li><code>x /= 4</code> — то же, что x = x / 4</li>
</ul>`,
            code: `<div class="code-label">📄 Инкремент и декремент</div>
<pre><span class="code-type">int</span> x = <span class="code-number">5</span>;
x++;        <span class="code-comment">// x = 6</span>
x--;        <span class="code-comment">// x = 5</span>
x += <span class="code-number">10</span>;    <span class="code-comment">// x = 15</span>
x *= <span class="code-number">2</span>;     <span class="code-comment">// x = 30</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 5;\nx++;\nx++;\nstd::cout << x;`,
              options: ["5", "6", "7", "10"],
              correct: 2,
              explanation: "x начинается с 5, два инкремента: 5→6→7."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int a = 10;\na += 5;\na -= 3;\nstd::cout << a;`,
              options: ["10", "12", "15", "8"],
              correct: 1,
              explanation: "a = 10, затем a += 5 → 15, затем a -= 3 → 12."
            },
            {
              type: "input",
              question: "Замени <code>x = x * 3</code> на короткую запись:",
              answer: "x *= 3;",
              hint: "x ?= 3;",
              explanation: "x *= 3 — это сокращённая запись для x = x * 3."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 5;\nstd::cout << x++ << " " << x;`,
              options: ["5 5", "5 6", "6 6", "6 5"],
              correct: 1,
              explanation: "x++ возвращает старое значение (5) и потом увеличивает x до 6."
            }
          ]
        },
        {
          id: 3,
          title: "Операторы сравнения",
          type: "lesson",
          theory: {
            title: "Сравниваем значения",
            content: `<h3>Операторы сравнения</h3>
<p>Операторы сравнения возвращают <code>true</code> (1) или <code>false</code> (0):</p>
<ul>
<li><code>==</code> — равно</li>
<li><code>!=</code> — не равно</li>
<li><code>&gt;</code> — больше</li>
<li><code>&lt;</code> — меньше</li>
<li><code>&gt;=</code> — больше или равно</li>
<li><code>&lt;=</code> — меньше или равно</li>
</ul>
<div class="highlight">Не путай <code>=</code> (присваивание) и <code>==</code> (сравнение)! Это частая ошибка новичков.</div>`,
            code: `<div class="code-label">📄 Сравнения</div>
<pre><span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> (<span class="code-number">5</span> == <span class="code-number">5</span>);   <span class="code-comment">// 1 (true)</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> (<span class="code-number">5</span> != <span class="code-number">3</span>);   <span class="code-comment">// 1 (true)</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> (<span class="code-number">5</span> > <span class="code-number">10</span>);   <span class="code-comment">// 0 (false)</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> (<span class="code-number">3</span> <= <span class="code-number">3</span>);   <span class="code-comment">// 1 (true)</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет <code>std::cout << (10 > 5);</code>?",
              code: `std::cout << (10 > 5);`,
              options: ["true", "false", "1", "0"],
              correct: 2,
              explanation: "10 > 5 — истина. В C++ true выводится как 1."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int a = 5;\nint b = 5;\nstd::cout << (a == b) << " " << (a != b);`,
              options: ["1 0", "0 1", "true false", "1 1"],
              correct: 0,
              explanation: "a == b → true (1), a != b → false (0)."
            },
            {
              type: "quiz",
              question: "Какой оператор проверяет «не равно»?",
              options: ["<>", "!=", "=/=", "~="],
              correct: 1,
              explanation: "В C++ оператор «не равно» записывается как !="
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 7;\nstd::cout << (x >= 7) << (x > 7);`,
              options: ["11", "10", "01", "00"],
              correct: 1,
              explanation: "x >= 7 → true (1, т.к. 7 >= 7), x > 7 → false (0, т.к. 7 не больше 7)."
            }
          ]
        },
        {
          id: 4,
          title: "Логические операторы",
          type: "lesson",
          theory: {
            title: "Логика: И, ИЛИ, НЕ",
            content: `<h3>Логические операторы</h3>
<p>Логические операторы комбинируют условия:</p>
<ul>
<li><code>&&</code> — логическое И (AND): true, если ОБА условия true</li>
<li><code>||</code> — логическое ИЛИ (OR): true, если ХОТЯ БЫ ОДНО true</li>
<li><code>!</code> — логическое НЕ (NOT): инвертирует значение</li>
</ul>
<div class="highlight">Таблица истинности:<br>
true && true = true<br>
true && false = false<br>
true || false = true<br>
false || false = false<br>
!true = false</div>`,
            code: `<div class="code-label">📄 Логические операторы</div>
<pre><span class="code-type">int</span> age = <span class="code-number">20</span>;
<span class="code-type">bool</span> hasTicket = <span class="code-keyword">true</span>;

<span class="code-comment">// Можно войти, если >= 18 И есть билет</span>
<span class="code-type">bool</span> canEnter = (age >= <span class="code-number">18</span>) && hasTicket;  <span class="code-comment">// true</span>

<span class="code-comment">// Бесплатный вход если < 7 ИЛИ > 65</span>
<span class="code-type">bool</span> freeEntry = (age < <span class="code-number">7</span>) || (age > <span class="code-number">65</span>);  <span class="code-comment">// false</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `bool a = true;\nbool b = false;\nstd::cout << (a && b);`,
              options: ["1", "0", "true", "false"],
              correct: 1,
              explanation: "true && false = false (0). Для && нужно чтобы ОБА были true."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `bool a = true;\nbool b = false;\nstd::cout << (a || b);`,
              options: ["1", "0", "true", "false"],
              correct: 0,
              explanation: "true || false = true (1). Для || достаточно одного true."
            },
            {
              type: "output",
              question: "Что выведет <code>std::cout << !true;</code>?",
              code: `std::cout << !true;`,
              options: ["1", "0", "true", "false"],
              correct: 1,
              explanation: "!true = false, что выводится как 0."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 15;\nstd::cout << (x > 10 && x < 20);`,
              options: ["1", "0", "true", "15"],
              correct: 0,
              explanation: "15 > 10 (true) И 15 < 20 (true) → true && true = true (1)."
            },
            {
              type: "quiz",
              question: "Какое выражение проверяет, что число x находится в диапазоне от 1 до 100 включительно?",
              options: [
                "1 <= x <= 100",
                "x >= 1 && x <= 100",
                "x > 0 || x < 101",
                "x between 1 and 100"
              ],
              correct: 1,
              explanation: "В C++ нельзя писать цепочку сравнений. Нужно использовать && для объединения двух условий."
            }
          ]
        },
        {
          id: 5,
          title: "Босс: Мастер операторов",
          type: "boss",
          theory: {
            title: "Испытание главы 2!",
            content: `<h3>Босс: Долина операторов</h3>
<p>Покажи, что ты освоил все операторы C++!</p>
<div class="highlight">Здесь будут комбинированные задачи на все виды операторов.</div>`,
            code: ``
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int a = 10;\na += 5;\na *= 2;\na -= 10;\nstd::cout << a;`,
              options: ["20", "25", "30", "15"],
              correct: 0,
              explanation: "a = 10 → 15 (+5) → 30 (*2) → 20 (-10)."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 100;\nstd::cout << (x % 7) << " " << (x / 7);`,
              options: ["2 14", "14 2", "2 15", "0 14"],
              correct: 0,
              explanation: "100 % 7 = 2 (остаток), 100 / 7 = 14 (целая часть)."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `bool result = !(5 > 3) || (10 == 10);\nstd::cout << result;`,
              options: ["1", "0", "true", "false"],
              correct: 0,
              explanation: "!(5 > 3) = !true = false. (10 == 10) = true. false || true = true (1)."
            },
            {
              type: "input",
              question: "Напиши выражение, которое проверяет, является ли число <code>n</code> чётным:",
              answer: "n % 2 == 0",
              hint: "используй оператор %",
              explanation: "Число чётное, если остаток от деления на 2 равен 0: n % 2 == 0."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int a = 3, b = 4;\nstd::cout << (a > b ? a : b);`,
              options: ["3", "4", "true", "Ошибка"],
              correct: 1,
              explanation: "Тернарный оператор: 3 > 4 — false, поэтому возвращается b = 4."
            }
          ]
        }
      ]
    },

    // ===================== CHAPTER 3: Лес условий =====================
    {
      id: 3,
      name: "Лес условий",
      icon: "🌲",
      desc: "Научись принимать решения в программе с помощью if, else и switch.",
      levels: [
        {
          id: 1,
          title: "Оператор if",
          type: "lesson",
          theory: {
            title: "Условный оператор if",
            content: `<h3>Принимаем решения</h3>
<p>Оператор <code>if</code> позволяет выполнять код только при определённом условии:</p>
<div class="highlight">Синтаксис: <code>if (условие) { действия; }</code></div>
<p>Если условие истинно (true) — код внутри фигурных скобок выполняется. Если ложно (false) — пропускается.</p>
<div class="tip">Условием может быть любое выражение, возвращающее true/false.</div>`,
            code: `<div class="code-label">📄 Пример if</div>
<pre><span class="code-type">int</span> age = <span class="code-number">20</span>;

<span class="code-keyword">if</span> (age >= <span class="code-number">18</span>) {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Ты совершеннолетний!"</span>;
}</pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 10;\nif (x > 5) {\n    std::cout << "Да";\n}\nstd::cout << "!";`,
              options: ["Да", "!", "Да!", "Ничего"],
              correct: 2,
              explanation: "x > 5 — true, выводится 'Да'. Затем всегда выводится '!'. Итого: Да!"
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 3;\nif (x > 5) {\n    std::cout << "Да";\n}\nstd::cout << "Нет";`,
              options: ["Да", "Нет", "ДаНет", "Ничего"],
              correct: 1,
              explanation: "x > 5 — false (3 не больше 5), блок if пропускается. Выводится только 'Нет'."
            },
            {
              type: "quiz",
              question: "Что обязательно должно быть внутри скобок после <code>if</code>?",
              options: ["Число", "Условие (true/false)", "Текст", "Переменная"],
              correct: 1,
              explanation: "После if в скобках должно быть условие — выражение, которое возвращает true или false."
            },
            {
              type: "input",
              question: "Напиши условие if, которое проверяет, что переменная <code>age</code> больше или равна 18:",
              answer: "if (age >= 18)",
              hint: "if (... >= ...)",
              explanation: "if (age >= 18) — проверяет, что age больше или равно 18."
            }
          ]
        },
        {
          id: 2,
          title: "if / else",
          type: "lesson",
          theory: {
            title: "Два варианта: if и else",
            content: `<h3>Если... иначе...</h3>
<p><code>else</code> добавляет альтернативную ветку — код, который выполнится, если условие false:</p>
<p>Можно добавить <code>else if</code> для дополнительных проверок.</p>
<div class="tip">Блок else не обязателен — используй его, когда нужно обработать оба случая.</div>`,
            code: `<div class="code-label">📄 if / else / else if</div>
<pre><span class="code-type">int</span> score = <span class="code-number">75</span>;

<span class="code-keyword">if</span> (score >= <span class="code-number">90</span>) {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Отлично!"</span>;
} <span class="code-keyword">else if</span> (score >= <span class="code-number">70</span>) {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Хорошо!"</span>;
} <span class="code-keyword">else</span> {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Надо подтянуть."</span>;
}</pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код при score = 85?",
              code: `int score = 85;\nif (score >= 90) {\n    std::cout << "A";\n} else if (score >= 80) {\n    std::cout << "B";\n} else {\n    std::cout << "C";\n}`,
              options: ["A", "B", "C", "AB"],
              correct: 1,
              explanation: "85 >= 90? Нет. 85 >= 80? Да! Выводится 'B'. Остальные ветки пропускаются."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 0;\nif (x) {\n    std::cout << "Да";\n} else {\n    std::cout << "Нет";\n}`,
              options: ["Да", "Нет", "0", "Ошибка"],
              correct: 1,
              explanation: "В C++ число 0 равно false. Любое ненулевое число — true."
            },
            {
              type: "quiz",
              question: "Сколько веток <code>else if</code> можно добавить?",
              options: ["Только одну", "Максимум три", "Неограниченное количество", "Две"],
              correct: 2,
              explanation: "Можно добавлять сколько угодно else if между if и else."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int n = 15;\nif (n % 2 == 0) {\n    std::cout << "Чётное";\n} else {\n    std::cout << "Нечётное";\n}`,
              options: ["Чётное", "Нечётное", "15", "Ошибка"],
              correct: 1,
              explanation: "15 % 2 = 1 (не 0), условие false → выполняется else: 'Нечётное'."
            }
          ]
        },
        {
          id: 3,
          title: "switch / case",
          type: "lesson",
          theory: {
            title: "Множественный выбор: switch",
            content: `<h3>Оператор switch</h3>
<p>Когда нужно сравнить переменную с множеством конкретных значений, удобнее использовать <code>switch</code>:</p>
<div class="highlight">Не забывай <code>break;</code> после каждого case! Без него выполнение «проваливается» в следующий case.</div>
<p><code>default:</code> — выполнится, если ни один case не совпал (как else).</p>`,
            code: `<div class="code-label">📄 switch / case</div>
<pre><span class="code-type">int</span> day = <span class="code-number">3</span>;
<span class="code-keyword">switch</span> (day) {
    <span class="code-keyword">case</span> <span class="code-number">1</span>: <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Пн"</span>; <span class="code-keyword">break</span>;
    <span class="code-keyword">case</span> <span class="code-number">2</span>: <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Вт"</span>; <span class="code-keyword">break</span>;
    <span class="code-keyword">case</span> <span class="code-number">3</span>: <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Ср"</span>; <span class="code-keyword">break</span>;
    <span class="code-keyword">default</span>: <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"???"</span>;
}</pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код при day = 2?",
              code: `int day = 2;\nswitch (day) {\n    case 1: std::cout << "Пн"; break;\n    case 2: std::cout << "Вт"; break;\n    case 3: std::cout << "Ср"; break;\n}`,
              options: ["Пн", "Вт", "Ср", "ПнВтСр"],
              correct: 1,
              explanation: "day = 2 совпадает с case 2, выводится 'Вт', break останавливает выполнение."
            },
            {
              type: "output",
              question: "Что выведет этот код БЕЗ break?",
              code: `int x = 1;\nswitch (x) {\n    case 1: std::cout << "A";\n    case 2: std::cout << "B";\n    case 3: std::cout << "C";\n}`,
              options: ["A", "AB", "ABC", "Ошибка"],
              correct: 2,
              explanation: "Без break происходит 'проваливание': после case 1 выполняются все последующие case."
            },
            {
              type: "quiz",
              question: "Для чего нужен <code>default</code> в switch?",
              options: [
                "Для значения по умолчанию, если ни один case не совпал",
                "Для обработки ошибок",
                "Обязательная часть switch",
                "Для первого значения"
              ],
              correct: 0,
              explanation: "default выполняется, когда ни один case не совпадает. Он необязателен, но полезен."
            },
            {
              type: "quiz",
              question: "Какие типы данных можно использовать в <code>switch</code>?",
              options: [
                "Только int",
                "int, char и enum",
                "Любые типы",
                "Только строки"
              ],
              correct: 1,
              explanation: "switch работает с целочисленными типами: int, char, enum. Нельзя использовать double или string."
            }
          ]
        },
        {
          id: 4,
          title: "Тернарный оператор",
          type: "lesson",
          theory: {
            title: "Короткая запись условия",
            content: `<h3>Тернарный оператор ?:</h3>
<p>Тернарный оператор — компактная замена if/else для простых условий:</p>
<div class="highlight">Синтаксис: <code>условие ? значение_если_true : значение_если_false</code></div>
<p>Удобен, когда нужно выбрать одно из двух значений на основе условия.</p>`,
            code: `<div class="code-label">📄 Тернарный оператор</div>
<pre><span class="code-type">int</span> age = <span class="code-number">20</span>;
<span class="code-type">std::string</span> status = (age >= <span class="code-number">18</span>) ? <span class="code-string">"взрослый"</span> : <span class="code-string">"ребёнок"</span>;

<span class="code-type">int</span> a = <span class="code-number">5</span>, b = <span class="code-number">10</span>;
<span class="code-type">int</span> max = (a > b) ? a : b;  <span class="code-comment">// max = 10</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 7;\nstd::cout << (x > 10 ? "Большое" : "Маленькое");`,
              options: ["Большое", "Маленькое", "7", "Ошибка"],
              correct: 1,
              explanation: "7 > 10 — false, поэтому выводится второе значение: 'Маленькое'."
            },
            {
              type: "output",
              question: "Чему равен <code>result</code>?",
              code: `int a = 15, b = 8;\nint result = (a < b) ? a : b;\nstd::cout << result;`,
              options: ["15", "8", "0", "Ошибка"],
              correct: 1,
              explanation: "15 < 8 — false, поэтому result = b = 8."
            },
            {
              type: "input",
              question: "Напиши тернарный оператор, который вернёт \"чётное\" если <code>n % 2 == 0</code>, иначе \"нечётное\":",
              answer: '(n % 2 == 0) ? "чётное" : "нечётное"',
              hint: "(условие) ? ... : ...",
              explanation: "Тернарный оператор выбирает одно из двух значений на основе условия."
            }
          ]
        },
        {
          id: 5,
          title: "Босс: Мастер условий",
          type: "boss",
          theory: {
            title: "Испытание главы 3!",
            content: `<h3>Босс: Лес условий</h3>
<p>Пройди финальное испытание по условным операторам!</p>`,
            code: ``
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 5, y = 10;\nif (x > 3 && y < 15) {\n    std::cout << "A";\n} else if (x == 5) {\n    std::cout << "B";\n} else {\n    std::cout << "C";\n}`,
              options: ["A", "B", "C", "AB"],
              correct: 0,
              explanation: "Первое условие: 5 > 3 (true) И 10 < 15 (true) → true. Выводится 'A'."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int n = 42;\nif (n % 2 == 0 && n % 3 == 0) {\n    std::cout << "Делится на 6";\n} else if (n % 2 == 0) {\n    std::cout << "Чётное";\n} else {\n    std::cout << "Нечётное";\n}`,
              options: ["Делится на 6", "Чётное", "Нечётное", "42"],
              correct: 0,
              explanation: "42 % 2 == 0 (true) И 42 % 3 == 0 (true) → 'Делится на 6'."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int a = 1, b = 2, c = 3;\nint max = a;\nif (b > max) max = b;\nif (c > max) max = c;\nstd::cout << max;`,
              options: ["1", "2", "3", "Ошибка"],
              correct: 2,
              explanation: "Алгоритм нахождения максимума: max = 1, потом 2 > 1 → max = 2, потом 3 > 2 → max = 3."
            },
            {
              type: "input",
              question: "Напиши условие, которое проверяет, что число <code>year</code> является високосным (делится на 4, но не на 100, или делится на 400):",
              answer: "(year % 4 == 0 && year % 100 != 0) || year % 400 == 0",
              hint: "Используй % и логические операторы",
              explanation: "Високосный год: делится на 4 И не делится на 100, ИЛИ делится на 400."
            }
          ]
        }
      ]
    },

    // ===================== CHAPTER 4: Горы циклов =====================
    {
      id: 4,
      name: "Горы циклов",
      icon: "🏔️",
      desc: "Повторяй действия с помощью циклов while, for и do-while.",
      levels: [
        {
          id: 1,
          title: "Цикл while",
          type: "lesson",
          theory: {
            title: "Цикл while — повторяй пока...",
            content: `<h3>Цикл while</h3>
<p>Цикл <code>while</code> повторяет блок кода, пока условие остаётся истинным:</p>
<div class="highlight">Синтаксис: <code>while (условие) { тело цикла; }</code></div>
<p>Важно: условие проверяется ПЕРЕД каждой итерацией. Если условие сразу false — тело не выполнится ни разу.</p>
<div class="tip">Осторожно! Если забыть изменить условие внутри цикла — получится бесконечный цикл!</div>`,
            code: `<div class="code-label">📄 Пример while</div>
<pre><span class="code-type">int</span> i = <span class="code-number">1</span>;
<span class="code-keyword">while</span> (i <= <span class="code-number">5</span>) {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> i <span class="code-operator">&lt;&lt;</span> <span class="code-string">" "</span>;
    i++;
}
<span class="code-comment">// Вывод: 1 2 3 4 5</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int i = 1;\nwhile (i <= 3) {\n    std::cout << i << " ";\n    i++;\n}`,
              options: ["1 2 3", "1 2 3 4", "0 1 2 3", "1 2"],
              correct: 0,
              explanation: "Цикл: i=1 (1<=3 ✓), i=2 (2<=3 ✓), i=3 (3<=3 ✓), i=4 (4<=3 ✗). Вывод: 1 2 3."
            },
            {
              type: "output",
              question: "Сколько раз выполнится этот цикл?",
              code: `int n = 10;\nwhile (n > 0) {\n    n -= 3;\n}`,
              options: ["3 раза", "4 раза", "10 раз", "Бесконечно"],
              correct: 1,
              explanation: "n: 10→7→4→1→-2. Цикл выполняется 4 раза (пока n > 0)."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int sum = 0;\nint i = 1;\nwhile (i <= 4) {\n    sum += i;\n    i++;\n}\nstd::cout << sum;`,
              options: ["4", "10", "6", "15"],
              correct: 1,
              explanation: "sum = 0+1+2+3+4 = 10."
            },
            {
              type: "quiz",
              question: "Что произойдёт, если условие while сразу false?",
              options: [
                "Тело выполнится один раз",
                "Тело не выполнится ни разу",
                "Будет ошибка",
                "Бесконечный цикл"
              ],
              correct: 1,
              explanation: "while проверяет условие ПЕРЕД выполнением тела. Если false сразу — тело пропускается."
            }
          ]
        },
        {
          id: 2,
          title: "Цикл for",
          type: "lesson",
          theory: {
            title: "Цикл for — считай и повторяй",
            content: `<h3>Цикл for</h3>
<p>Цикл <code>for</code> — самый удобный для повторения с счётчиком:</p>
<div class="highlight">Синтаксис: <code>for (инициализация; условие; обновление) { тело; }</code></div>
<ul>
<li><b>Инициализация</b> — выполняется один раз в начале (обычно объявление счётчика)</li>
<li><b>Условие</b> — проверяется перед каждой итерацией</li>
<li><b>Обновление</b> — выполняется после каждой итерации</li>
</ul>`,
            code: `<div class="code-label">📄 Пример for</div>
<pre><span class="code-keyword">for</span> (<span class="code-type">int</span> i = <span class="code-number">0</span>; i < <span class="code-number">5</span>; i++) {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> i <span class="code-operator">&lt;&lt;</span> <span class="code-string">" "</span>;
}
<span class="code-comment">// Вывод: 0 1 2 3 4</span>

<span class="code-comment">// Обратный отсчёт:</span>
<span class="code-keyword">for</span> (<span class="code-type">int</span> i = <span class="code-number">5</span>; i > <span class="code-number">0</span>; i--) {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> i <span class="code-operator">&lt;&lt;</span> <span class="code-string">" "</span>;
}
<span class="code-comment">// Вывод: 5 4 3 2 1</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `for (int i = 0; i < 4; i++) {\n    std::cout << i * 2 << " ";\n}`,
              options: ["0 2 4 6", "0 2 4 6 8", "2 4 6 8", "0 1 2 3"],
              correct: 0,
              explanation: "i: 0,1,2,3 → i*2: 0,2,4,6."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `for (int i = 10; i >= 1; i -= 3) {\n    std::cout << i << " ";\n}`,
              options: ["10 7 4 1", "10 7 4", "10 8 6 4 2", "1 4 7 10"],
              correct: 0,
              explanation: "i: 10→7→4→1. При i=-2 условие i>=1 ложно."
            },
            {
              type: "input",
              question: "Напиши цикл for, который выводит числа от 1 до 10:",
              answer: "for (int i = 1; i <= 10; i++)",
              hint: "for (int i = ...; i <= ...; i++)",
              explanation: "for (int i = 1; i <= 10; i++) — цикл от 1 до 10 включительно."
            },
            {
              type: "output",
              question: "Чему будет равен <code>sum</code>?",
              code: `int sum = 0;\nfor (int i = 1; i <= 100; i++) {\n    sum += i;\n}\nstd::cout << sum;`,
              options: ["100", "5050", "10000", "4950"],
              correct: 1,
              explanation: "Сумма чисел от 1 до 100 = 5050 (формула Гаусса: n*(n+1)/2 = 100*101/2)."
            }
          ]
        },
        {
          id: 3,
          title: "do-while",
          type: "lesson",
          theory: {
            title: "Цикл do-while",
            content: `<h3>Цикл do-while</h3>
<p>Отличие от while: тело выполняется <b>минимум один раз</b>, проверка условия — после.</p>
<div class="highlight">Синтаксис: <code>do { тело; } while (условие);</code></div>
<div class="tip">Полезен, когда нужно выполнить действие хотя бы один раз, например, ввод данных от пользователя.</div>`,
            code: `<div class="code-label">📄 do-while</div>
<pre><span class="code-type">int</span> n;
<span class="code-keyword">do</span> {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Введите число > 0: "</span>;
    <span class="code-keyword">std::cin</span> <span class="code-operator">&gt;&gt;</span> n;
} <span class="code-keyword">while</span> (n <= <span class="code-number">0</span>);</pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int x = 10;\ndo {\n    std::cout << x << " ";\n    x += 10;\n} while (x <= 30);`,
              options: ["10 20 30", "10 20", "20 30", "10 20 30 40"],
              correct: 0,
              explanation: "x=10 (вывод), x=20 (вывод), x=30 (вывод), x=40 (40<=30 false — стоп)."
            },
            {
              type: "output",
              question: "Сколько раз выполнится тело цикла?",
              code: `int x = 100;\ndo {\n    x--;\n} while (x > 100);`,
              options: ["0 раз", "1 раз", "100 раз", "Бесконечно"],
              correct: 1,
              explanation: "do-while всегда выполняет тело минимум 1 раз. x = 99, 99 > 100 — false, стоп."
            },
            {
              type: "quiz",
              question: "Чем do-while отличается от while?",
              options: [
                "Ничем",
                "do-while всегда выполняет тело хотя бы 1 раз",
                "do-while быстрее",
                "while нельзя использовать с числами"
              ],
              correct: 1,
              explanation: "Главное отличие: do-while проверяет условие ПОСЛЕ выполнения тела, гарантируя минимум 1 выполнение."
            }
          ]
        },
        {
          id: 4,
          title: "break и continue",
          type: "lesson",
          theory: {
            title: "Управление циклами",
            content: `<h3>break и continue</h3>
<p><code>break</code> — полностью прерывает цикл.</p>
<p><code>continue</code> — пропускает текущую итерацию и переходит к следующей.</p>`,
            code: `<div class="code-label">📄 break и continue</div>
<pre><span class="code-comment">// break — остановить на 5</span>
<span class="code-keyword">for</span> (<span class="code-type">int</span> i = <span class="code-number">1</span>; i <= <span class="code-number">10</span>; i++) {
    <span class="code-keyword">if</span> (i == <span class="code-number">5</span>) <span class="code-keyword">break</span>;
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> i <span class="code-operator">&lt;&lt;</span> <span class="code-string">" "</span>;
}
<span class="code-comment">// Вывод: 1 2 3 4</span>

<span class="code-comment">// continue — пропустить чётные</span>
<span class="code-keyword">for</span> (<span class="code-type">int</span> i = <span class="code-number">1</span>; i <= <span class="code-number">6</span>; i++) {
    <span class="code-keyword">if</span> (i % <span class="code-number">2</span> == <span class="code-number">0</span>) <span class="code-keyword">continue</span>;
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> i <span class="code-operator">&lt;&lt;</span> <span class="code-string">" "</span>;
}
<span class="code-comment">// Вывод: 1 3 5</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `for (int i = 1; i <= 10; i++) {\n    if (i == 4) break;\n    std::cout << i << " ";\n}`,
              options: ["1 2 3", "1 2 3 4", "4", "1 2 3 4 5 6 7 8 9 10"],
              correct: 0,
              explanation: "При i=4 вызывается break → цикл останавливается. Выведено: 1 2 3."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    std::cout << i << " ";\n}`,
              options: ["1 2 3 4 5", "1 2 4 5", "3", "1 2"],
              correct: 1,
              explanation: "continue пропускает итерацию с i=3. Остальные выводятся: 1 2 4 5."
            },
            {
              type: "quiz",
              question: "Чем отличается break от continue?",
              options: [
                "break пропускает итерацию, continue завершает цикл",
                "break завершает цикл, continue пропускает текущую итерацию",
                "Они делают одно и то же",
                "break работает только в while"
              ],
              correct: 1,
              explanation: "break — полностью выход из цикла. continue — пропуск текущей итерации, цикл продолжается."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int sum = 0;\nfor (int i = 1; i <= 100; i++) {\n    if (i > 5) break;\n    sum += i;\n}\nstd::cout << sum;`,
              options: ["5050", "15", "10", "6"],
              correct: 1,
              explanation: "Цикл прерывается при i > 5. sum = 1+2+3+4+5 = 15."
            }
          ]
        },
        {
          id: 5,
          title: "Вложенные циклы",
          type: "lesson",
          theory: {
            title: "Цикл внутри цикла",
            content: `<h3>Вложенные циклы</h3>
<p>Циклы можно вкладывать друг в друга. Внутренний цикл полностью выполняется на каждой итерации внешнего.</p>
<div class="highlight">Если внешний цикл делает N итераций, а внутренний M — всего будет N × M итераций.</div>`,
            code: `<div class="code-label">📄 Вложенный цикл — таблица умножения</div>
<pre><span class="code-keyword">for</span> (<span class="code-type">int</span> i = <span class="code-number">1</span>; i <= <span class="code-number">3</span>; i++) {
    <span class="code-keyword">for</span> (<span class="code-type">int</span> j = <span class="code-number">1</span>; j <= <span class="code-number">3</span>; j++) {
        <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> i * j <span class="code-operator">&lt;&lt;</span> <span class="code-string">" "</span>;
    }
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-keyword">std::endl</span>;
}</pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Сколько раз выведется символ * ?",
              code: `for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 4; j++) {\n        std::cout << "*";\n    }\n}`,
              options: ["7", "12", "3", "4"],
              correct: 1,
              explanation: "Внешний цикл: 3 итерации, внутренний: 4 итерации. Всего: 3 × 4 = 12."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++) {\n        std::cout << "*";\n    }\n    std::cout << "\\n";\n}`,
              options: ["***\\n***\\n***", "*\\n**\\n***", "***\\n**\\n*", "*\\n*\\n*"],
              correct: 1,
              explanation: "i=1: j от 1 до 1 → * | i=2: j от 1 до 2 → ** | i=3: j от 1 до 3 → ***"
            },
            {
              type: "quiz",
              question: "Сколько итераций выполнит вложенный цикл: внешний 5 раз, внутренний 10 раз?",
              options: ["15", "50", "10", "5"],
              correct: 1,
              explanation: "Общее количество итераций = 5 × 10 = 50."
            }
          ]
        },
        {
          id: 6,
          title: "Босс: Мастер циклов",
          type: "boss",
          theory: {
            title: "Испытание главы 4!",
            content: `<h3>Финальное испытание на циклы!</h3>
<p>Покажи мастерство владения всеми видами циклов.</p>`,
            code: ``
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int n = 1;\nwhile (n < 50) {\n    n *= 2;\n}\nstd::cout << n;`,
              options: ["32", "64", "50", "128"],
              correct: 1,
              explanation: "n: 1→2→4→8→16→32→64. При n=64, 64 < 50 — false. n = 64."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int count = 0;\nfor (int i = 1; i <= 20; i++) {\n    if (i % 3 == 0) count++;\n}\nstd::cout << count;`,
              options: ["5", "6", "7", "20"],
              correct: 1,
              explanation: "Числа от 1 до 20, делящиеся на 3: 3,6,9,12,15,18 — всего 6."
            },
            {
              type: "input",
              question: "Напиши цикл for для вывода всех чётных чисел от 2 до 20:",
              answer: "for (int i = 2; i <= 20; i += 2)",
              hint: "for (int i = 2; ...; i += 2)",
              explanation: "Начинаем с 2, увеличиваем на 2 каждую итерацию."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `for (int i = 0; i < 5; i++) {\n    if (i == 2) continue;\n    if (i == 4) break;\n    std::cout << i << " ";\n}`,
              options: ["0 1 2 3", "0 1 3", "0 1", "0 1 3 4"],
              correct: 1,
              explanation: "i=0 (вывод), i=1 (вывод), i=2 (continue, пропуск), i=3 (вывод), i=4 (break). Итого: 0 1 3."
            }
          ]
        }
      ]
    },

    // ===================== CHAPTER 5: Озеро массивов =====================
    {
      id: 5,
      name: "Озеро массивов",
      icon: "🌊",
      desc: "Храни множество значений в массивах и строках.",
      levels: [
        {
          id: 1,
          title: "Массивы",
          type: "lesson",
          theory: {
            title: "Массивы — коллекции данных",
            content: `<h3>Что такое массив?</h3>
<p>Массив — это набор элементов одного типа, расположенных в памяти друг за другом.</p>
<div class="highlight">Индексация начинается с 0! Первый элемент — arr[0], второй — arr[1] и т.д.</div>
<p>Размер массива фиксирован при создании.</p>`,
            code: `<div class="code-label">📄 Создание массива</div>
<pre><span class="code-type">int</span> arr[<span class="code-number">5</span>] = {<span class="code-number">10</span>, <span class="code-number">20</span>, <span class="code-number">30</span>, <span class="code-number">40</span>, <span class="code-number">50</span>};

<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> arr[<span class="code-number">0</span>];  <span class="code-comment">// 10</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> arr[<span class="code-number">2</span>];  <span class="code-comment">// 30</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> arr[<span class="code-number">4</span>];  <span class="code-comment">// 50</span>

arr[<span class="code-number">1</span>] = <span class="code-number">99</span>;  <span class="code-comment">// Изменение элемента</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int arr[3] = {5, 10, 15};\nstd::cout << arr[1];`,
              options: ["5", "10", "15", "Ошибка"],
              correct: 1,
              explanation: "arr[0]=5, arr[1]=10, arr[2]=15. arr[1] = 10."
            },
            {
              type: "quiz",
              question: "Какой индекс у первого элемента массива в C++?",
              options: ["1", "0", "-1", "Зависит от массива"],
              correct: 1,
              explanation: "В C++ индексация массивов начинается с 0."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int arr[5] = {2, 4, 6, 8, 10};\nint sum = 0;\nfor (int i = 0; i < 5; i++) {\n    sum += arr[i];\n}\nstd::cout << sum;`,
              options: ["20", "30", "25", "10"],
              correct: 1,
              explanation: "sum = 2+4+6+8+10 = 30."
            },
            {
              type: "input",
              question: "Объяви массив из 4 целых чисел: 1, 2, 3, 4:",
              answer: "int arr[4] = {1, 2, 3, 4};",
              hint: "int arr[...] = {...};",
              explanation: "int arr[4] = {1, 2, 3, 4}; — создаёт массив из 4 элементов."
            }
          ]
        },
        {
          id: 2,
          title: "Перебор массивов",
          type: "lesson",
          theory: {
            title: "Работа с элементами массива",
            content: `<h3>Перебор массива циклом</h3>
<p>Массивы удобно перебирать с помощью цикла <code>for</code>:</p>
<p>Также в C++11 появился range-based for:</p>
<div class="highlight"><code>for (int x : arr)</code> — перебирает все элементы массива по очереди.</div>`,
            code: `<div class="code-label">📄 Перебор массива</div>
<pre><span class="code-type">int</span> arr[] = {<span class="code-number">1</span>, <span class="code-number">2</span>, <span class="code-number">3</span>, <span class="code-number">4</span>, <span class="code-number">5</span>};

<span class="code-comment">// Классический for</span>
<span class="code-keyword">for</span> (<span class="code-type">int</span> i = <span class="code-number">0</span>; i < <span class="code-number">5</span>; i++) {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> arr[i] <span class="code-operator">&lt;&lt;</span> <span class="code-string">" "</span>;
}

<span class="code-comment">// Range-based for</span>
<span class="code-keyword">for</span> (<span class="code-type">int</span> x : arr) {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> x <span class="code-operator">&lt;&lt;</span> <span class="code-string">" "</span>;
}</pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int arr[] = {10, 20, 30};\nfor (int x : arr) {\n    std::cout << x + 1 << " ";\n}`,
              options: ["10 20 30", "11 21 31", "11 22 33", "Ошибка"],
              correct: 1,
              explanation: "Каждый элемент увеличивается на 1 при выводе: 11 21 31."
            },
            {
              type: "output",
              question: "Что выведет этот код? (Нахождение максимума)",
              code: `int arr[] = {3, 7, 2, 9, 4};\nint max = arr[0];\nfor (int i = 1; i < 5; i++) {\n    if (arr[i] > max) max = arr[i];\n}\nstd::cout << max;`,
              options: ["3", "7", "9", "4"],
              correct: 2,
              explanation: "Алгоритм поиска максимума: max=3→7→7→9→9. Ответ: 9."
            },
            {
              type: "output",
              question: "Что выведет код? (Обратный порядок)",
              code: `int arr[4] = {1, 2, 3, 4};\nfor (int i = 3; i >= 0; i--) {\n    std::cout << arr[i] << " ";\n}`,
              options: ["1 2 3 4", "4 3 2 1", "3 2 1 0", "4 3 2"],
              correct: 1,
              explanation: "Перебор массива в обратном порядке: arr[3]=4, arr[2]=3, arr[1]=2, arr[0]=1."
            }
          ]
        },
        {
          id: 3,
          title: "Строки std::string",
          type: "lesson",
          theory: {
            title: "Строки в C++",
            content: `<h3>std::string</h3>
<p><code>std::string</code> — удобный тип для работы с текстом. Нужно подключить <code>#include &lt;string&gt;</code>.</p>
<ul>
<li><code>str.length()</code> или <code>str.size()</code> — длина строки</li>
<li><code>str[i]</code> — доступ к символу по индексу</li>
<li><code>str + str2</code> — конкатенация (склеивание)</li>
<li><code>str.substr(pos, len)</code> — подстрока</li>
<li><code>str.find("text")</code> — поиск</li>
</ul>`,
            code: `<div class="code-label">📄 Работа со строками</div>
<pre><span class="code-include">#include &lt;string&gt;</span>

<span class="code-type">std::string</span> name = <span class="code-string">"Герой"</span>;
<span class="code-type">std::string</span> greeting = <span class="code-string">"Привет, "</span> + name + <span class="code-string">"!"</span>;

<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> greeting;          <span class="code-comment">// Привет, Герой!</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> greeting.<span class="code-function">length</span>();  <span class="code-comment">// длина строки</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> greeting[<span class="code-number">0</span>];       <span class="code-comment">// П</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::string s = "Hello";\nstd::cout << s.length();`,
              options: ["4", "5", "6", "Ошибка"],
              correct: 1,
              explanation: "\"Hello\" содержит 5 символов: H, e, l, l, o."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::string a = "C++";\nstd::string b = " Quest";\nstd::cout << a + b;`,
              options: ["C++Quest", "C++ Quest", "C+++Quest", "Ошибка"],
              correct: 1,
              explanation: "Оператор + склеивает строки: \"C++\" + \" Quest\" = \"C++ Quest\"."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::string s = "ABCDE";\nstd::cout << s[0] << s[4];`,
              options: ["AE", "AB", "AE", "BE"],
              correct: 0,
              explanation: "s[0]='A', s[4]='E'. Вывод: AE."
            },
            {
              type: "input",
              question: "Как получить длину строки <code>str</code>?",
              answer: "str.length()",
              hint: "str.????()",
              explanation: "str.length() или str.size() — возвращают количество символов в строке."
            }
          ]
        },
        {
          id: 4,
          title: "Двумерные массивы",
          type: "lesson",
          theory: {
            title: "Таблицы данных",
            content: `<h3>Двумерные массивы</h3>
<p>Двумерный массив — это «таблица» с строками и столбцами.</p>
<div class="highlight">Синтаксис: <code>тип имя[строки][столбцы];</code></div>
<p>Доступ к элементу: <code>arr[строка][столбец]</code></p>`,
            code: `<div class="code-label">📄 Двумерный массив</div>
<pre><span class="code-type">int</span> matrix[<span class="code-number">2</span>][<span class="code-number">3</span>] = {
    {<span class="code-number">1</span>, <span class="code-number">2</span>, <span class="code-number">3</span>},
    {<span class="code-number">4</span>, <span class="code-number">5</span>, <span class="code-number">6</span>}
};

<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> matrix[<span class="code-number">0</span>][<span class="code-number">2</span>];  <span class="code-comment">// 3</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> matrix[<span class="code-number">1</span>][<span class="code-number">0</span>];  <span class="code-comment">// 4</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет <code>matrix[1][2]</code>?",
              code: `int matrix[2][3] = {\n    {10, 20, 30},\n    {40, 50, 60}\n};\nstd::cout << matrix[1][2];`,
              options: ["30", "50", "60", "20"],
              correct: 2,
              explanation: "matrix[1][2] — 2-я строка (индекс 1), 3-й столбец (индекс 2) = 60."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int m[2][2] = {{1, 2}, {3, 4}};\nint sum = 0;\nfor (int i = 0; i < 2; i++)\n    for (int j = 0; j < 2; j++)\n        sum += m[i][j];\nstd::cout << sum;`,
              options: ["4", "10", "6", "8"],
              correct: 1,
              explanation: "sum = 1+2+3+4 = 10."
            },
            {
              type: "quiz",
              question: "Сколько элементов в массиве <code>int arr[3][4]</code>?",
              options: ["3", "4", "7", "12"],
              correct: 3,
              explanation: "3 строки × 4 столбца = 12 элементов."
            }
          ]
        },
        {
          id: 5,
          title: "Босс: Мастер массивов",
          type: "boss",
          theory: {
            title: "Испытание главы 5!",
            content: `<h3>Финальное испытание на массивы и строки!</h3>`,
            code: ``
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int arr[] = {5, 3, 8, 1, 9, 2};\nint min = arr[0];\nfor (int i = 1; i < 6; i++) {\n    if (arr[i] < min) min = arr[i];\n}\nstd::cout << min;`,
              options: ["5", "1", "2", "9"],
              correct: 1,
              explanation: "Алгоритм поиска минимума: min=5→3→3→1→1→1. Ответ: 1."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::string s = "Hello";\nfor (int i = s.length() - 1; i >= 0; i--) {\n    std::cout << s[i];\n}`,
              options: ["Hello", "olleH", "HellO", "Ошибка"],
              correct: 1,
              explanation: "Перебор строки в обратном порядке: o, l, l, e, H → olleH."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int arr[] = {1, 2, 3, 4, 5};\nfor (int i = 0; i < 5; i++) {\n    arr[i] *= 2;\n}\nstd::cout << arr[2] << " " << arr[4];`,
              options: ["3 5", "6 10", "4 8", "2 4"],
              correct: 1,
              explanation: "Каждый элемент умножается на 2: {2,4,6,8,10}. arr[2]=6, arr[4]=10."
            },
            {
              type: "input",
              question: "Как получить последний символ строки <code>str</code>?",
              answer: "str[str.length() - 1]",
              hint: "str[str.????() - 1]",
              explanation: "Последний символ имеет индекс length()-1, так как индексация начинается с 0."
            }
          ]
        }
      ]
    },

    // ===================== CHAPTER 6: Замок функций =====================
    {
      id: 6,
      name: "Замок функций",
      icon: "🏯",
      desc: "Создавай свои функции для организации кода.",
      levels: [
        {
          id: 1,
          title: "Основы функций",
          type: "lesson",
          theory: {
            title: "Что такое функция?",
            content: `<h3>Функции</h3>
<p>Функция — это блок кода, который можно вызывать по имени. Помогает избежать повторения кода.</p>
<div class="highlight">Синтаксис: <code>тип_возврата имя(параметры) { тело; }</code></div>
<ul>
<li><code>void</code> — функция ничего не возвращает</li>
<li><code>return</code> — возвращает значение и завершает функцию</li>
</ul>`,
            code: `<div class="code-label">📄 Функции</div>
<pre><span class="code-comment">// Функция без возврата</span>
<span class="code-type">void</span> <span class="code-function">sayHello</span>() {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Привет!"</span>;
}

<span class="code-comment">// Функция с возвратом</span>
<span class="code-type">int</span> <span class="code-function">add</span>(<span class="code-type">int</span> a, <span class="code-type">int</span> b) {
    <span class="code-keyword">return</span> a + b;
}

<span class="code-type">int</span> <span class="code-function">main</span>() {
    <span class="code-function">sayHello</span>();
    <span class="code-type">int</span> result = <span class="code-function">add</span>(<span class="code-number">3</span>, <span class="code-number">5</span>);  <span class="code-comment">// 8</span>
}</pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int square(int x) {\n    return x * x;\n}\n\nint main() {\n    std::cout << square(4);\n}`,
              options: ["4", "8", "16", "Ошибка"],
              correct: 2,
              explanation: "square(4) возвращает 4 * 4 = 16."
            },
            {
              type: "quiz",
              question: "Какой тип возврата означает «функция ничего не возвращает»?",
              options: ["null", "none", "void", "empty"],
              correct: 2,
              explanation: "void означает, что функция не возвращает значение."
            },
            {
              type: "input",
              question: "Напиши заголовок функции <code>multiply</code>, которая принимает два int и возвращает int:",
              answer: "int multiply(int a, int b)",
              hint: "тип имя(тип параметр1, тип параметр2)",
              explanation: "int multiply(int a, int b) — функция возвращает int и принимает 2 параметра."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int doubleIt(int n) {\n    return n * 2;\n}\n\nint main() {\n    int x = 5;\n    std::cout << doubleIt(doubleIt(x));\n}`,
              options: ["10", "20", "5", "40"],
              correct: 1,
              explanation: "doubleIt(5) = 10, doubleIt(10) = 20."
            }
          ]
        },
        {
          id: 2,
          title: "Параметры функций",
          type: "lesson",
          theory: {
            title: "Передача параметров",
            content: `<h3>Параметры и аргументы</h3>
<p><b>Параметры</b> — переменные в объявлении функции.</p>
<p><b>Аргументы</b> — значения, передаваемые при вызове.</p>
<p>По умолчанию параметры передаются <b>по значению</b> — функция получает копию.</p>
<div class="highlight">Передача по ссылке <code>&</code> позволяет изменить оригинальную переменную.</div>`,
            code: `<div class="code-label">📄 По значению vs по ссылке</div>
<pre><span class="code-comment">// По значению — копия</span>
<span class="code-type">void</span> <span class="code-function">addOne</span>(<span class="code-type">int</span> x) { x++; }  <span class="code-comment">// оригинал не изменится</span>

<span class="code-comment">// По ссылке — оригинал</span>
<span class="code-type">void</span> <span class="code-function">addOneRef</span>(<span class="code-type">int</span>& x) { x++; }  <span class="code-comment">// изменит оригинал!</span>

<span class="code-type">int</span> n = <span class="code-number">5</span>;
<span class="code-function">addOne</span>(n);     <span class="code-comment">// n всё ещё 5</span>
<span class="code-function">addOneRef</span>(n);  <span class="code-comment">// n теперь 6</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `void change(int x) {\n    x = 100;\n}\n\nint main() {\n    int a = 5;\n    change(a);\n    std::cout << a;\n}`,
              options: ["5", "100", "0", "Ошибка"],
              correct: 0,
              explanation: "Параметр передан по значению (копия). Оригинальная переменная a не изменяется."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `void change(int& x) {\n    x = 100;\n}\n\nint main() {\n    int a = 5;\n    change(a);\n    std::cout << a;\n}`,
              options: ["5", "100", "0", "Ошибка"],
              correct: 1,
              explanation: "Параметр передан по ссылке (&). Функция изменяет оригинальную переменную: a = 100."
            },
            {
              type: "quiz",
              question: "Какой символ используется для передачи по ссылке?",
              options: ["*", "&", "@", "#"],
              correct: 1,
              explanation: "Символ & после типа указывает на передачу по ссылке."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `void swap(int& a, int& b) {\n    int temp = a;\n    a = b;\n    b = temp;\n}\n\nint main() {\n    int x = 1, y = 2;\n    swap(x, y);\n    std::cout << x << " " << y;\n}`,
              options: ["1 2", "2 1", "1 1", "2 2"],
              correct: 1,
              explanation: "Функция swap меняет значения местами через ссылки: x=2, y=1."
            }
          ]
        },
        {
          id: 3,
          title: "Перегрузка функций",
          type: "lesson",
          theory: {
            title: "Одно имя — разные параметры",
            content: `<h3>Перегрузка функций</h3>
<p>В C++ можно создать несколько функций с одинаковым именем, но разными параметрами:</p>
<div class="highlight">Компилятор сам выберет нужную версию по типу и количеству аргументов.</div>`,
            code: `<div class="code-label">📄 Перегрузка</div>
<pre><span class="code-type">int</span> <span class="code-function">add</span>(<span class="code-type">int</span> a, <span class="code-type">int</span> b) { <span class="code-keyword">return</span> a + b; }
<span class="code-type">double</span> <span class="code-function">add</span>(<span class="code-type">double</span> a, <span class="code-type">double</span> b) { <span class="code-keyword">return</span> a + b; }
<span class="code-type">int</span> <span class="code-function">add</span>(<span class="code-type">int</span> a, <span class="code-type">int</span> b, <span class="code-type">int</span> c) { <span class="code-keyword">return</span> a + b + c; }

<span class="code-function">add</span>(<span class="code-number">1</span>, <span class="code-number">2</span>);        <span class="code-comment">// вызовет int версию → 3</span>
<span class="code-function">add</span>(<span class="code-number">1.5</span>, <span class="code-number">2.5</span>);    <span class="code-comment">// вызовет double версию → 4.0</span>
<span class="code-function">add</span>(<span class="code-number">1</span>, <span class="code-number">2</span>, <span class="code-number">3</span>);     <span class="code-comment">// вызовет версию с 3 параметрами → 6</span></pre>`
          },
          tasks: [
            {
              type: "quiz",
              question: "Что такое перегрузка функций?",
              options: [
                "Вызов функции много раз",
                "Несколько функций с одинаковым именем, но разными параметрами",
                "Функция, которая вызывает сама себя",
                "Функция с параметрами по умолчанию"
              ],
              correct: 1,
              explanation: "Перегрузка — это создание нескольких функций с одним именем, но разными параметрами."
            },
            {
              type: "output",
              question: "Какая версия функции вызовется?",
              code: `int calc(int x) { return x * 2; }\nint calc(int x, int y) { return x + y; }\n\nstd::cout << calc(5, 3);`,
              options: ["10", "8", "15", "Ошибка"],
              correct: 1,
              explanation: "Передано 2 аргумента → вызывается calc(int, int) → 5 + 3 = 8."
            },
            {
              type: "quiz",
              question: "По чему компилятор различает перегруженные функции?",
              options: [
                "По типу возврата",
                "По имени",
                "По типу и количеству параметров",
                "По длине тела функции"
              ],
              correct: 2,
              explanation: "Компилятор различает перегруженные функции по типу и количеству их параметров."
            }
          ]
        },
        {
          id: 4,
          title: "Рекурсия",
          type: "lesson",
          theory: {
            title: "Функция вызывает сама себя",
            content: `<h3>Рекурсия</h3>
<p>Рекурсия — это когда функция вызывает саму себя.</p>
<div class="highlight">Каждая рекурсивная функция должна иметь <b>базовый случай</b> — условие, при котором рекурсия останавливается!</div>
<p>Классический пример — факториал: n! = n × (n-1)!</p>`,
            code: `<div class="code-label">📄 Факториал рекурсивно</div>
<pre><span class="code-type">int</span> <span class="code-function">factorial</span>(<span class="code-type">int</span> n) {
    <span class="code-keyword">if</span> (n <= <span class="code-number">1</span>) <span class="code-keyword">return</span> <span class="code-number">1</span>;  <span class="code-comment">// базовый случай</span>
    <span class="code-keyword">return</span> n * <span class="code-function">factorial</span>(n - <span class="code-number">1</span>);
}

<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-function">factorial</span>(<span class="code-number">5</span>);  <span class="code-comment">// 120</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Чему равен factorial(4)?",
              code: `int factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\nstd::cout << factorial(4);`,
              options: ["4", "10", "24", "120"],
              correct: 2,
              explanation: "4! = 4 × 3 × 2 × 1 = 24."
            },
            {
              type: "quiz",
              question: "Что обязательно должно быть в рекурсивной функции?",
              options: [
                "Цикл while",
                "Базовый случай (условие остановки)",
                "Параметр по умолчанию",
                "Перегрузка"
              ],
              correct: 1,
              explanation: "Без базового случая рекурсия будет бесконечной и вызовет переполнение стека."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int sum(int n) {\n    if (n == 0) return 0;\n    return n + sum(n - 1);\n}\nstd::cout << sum(5);`,
              options: ["5", "10", "15", "20"],
              correct: 2,
              explanation: "sum(5) = 5 + 4 + 3 + 2 + 1 + 0 = 15."
            },
            {
              type: "output",
              question: "Что выведет этот код? (Числа Фибоначчи)",
              code: `int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n-1) + fib(n-2);\n}\nstd::cout << fib(6);`,
              options: ["6", "8", "13", "5"],
              correct: 1,
              explanation: "Фибоначчи: 0,1,1,2,3,5,8. fib(6) = 8."
            }
          ]
        },
        {
          id: 5,
          title: "Босс: Мастер функций",
          type: "boss",
          theory: {
            title: "Испытание главы 6!",
            content: `<h3>Финальное испытание на функции!</h3>`,
            code: ``
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int mystery(int n) {\n    if (n < 10) return n;\n    return mystery(n / 10) + n % 10;\n}\nstd::cout << mystery(123);`,
              options: ["123", "6", "3", "12"],
              correct: 1,
              explanation: "Сумма цифр: mystery(123) = mystery(12) + 3 = mystery(1) + 2 + 3 = 1+2+3 = 6."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int power(int base, int exp) {\n    if (exp == 0) return 1;\n    return base * power(base, exp - 1);\n}\nstd::cout << power(2, 5);`,
              options: ["10", "25", "32", "64"],
              correct: 2,
              explanation: "2^5 = 2×2×2×2×2 = 32."
            },
            {
              type: "input",
              question: "Напиши функцию-заголовок, которая принимает int по ссылке и возвращает void:",
              answer: "void modify(int& x)",
              hint: "void имя(int& ...)",
              explanation: "void modify(int& x) — функция, изменяющая переданное значение напрямую."
            }
          ]
        }
      ]
    },

    // ===================== CHAPTER 7: Пустыня указателей =====================
    {
      id: 7,
      name: "Пустыня указателей",
      icon: "🏜️",
      desc: "Изучи указатели, ссылки и работу с памятью.",
      levels: [
        {
          id: 1,
          title: "Указатели",
          type: "lesson",
          theory: {
            title: "Что такое указатель?",
            content: `<h3>Указатели</h3>
<p>Указатель — это переменная, которая хранит <b>адрес</b> другой переменной в памяти.</p>
<ul>
<li><code>&x</code> — получить адрес переменной x</li>
<li><code>*ptr</code> — получить значение по адресу (разыменование)</li>
<li><code>int* ptr</code> — объявить указатель на int</li>
</ul>
<div class="highlight">Указатель хранит не само значение, а адрес ячейки памяти, где это значение находится.</div>`,
            code: `<div class="code-label">📄 Указатели</div>
<pre><span class="code-type">int</span> x = <span class="code-number">42</span>;
<span class="code-type">int</span>* ptr = &x;  <span class="code-comment">// ptr хранит адрес x</span>

<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> x;     <span class="code-comment">// 42 (значение)</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> &x;    <span class="code-comment">// адрес x в памяти</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> ptr;   <span class="code-comment">// тот же адрес</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> *ptr;  <span class="code-comment">// 42 (разыменование)</span></pre>`
          },
          tasks: [
            {
              type: "quiz",
              question: "Что хранит указатель?",
              options: ["Значение переменной", "Адрес в памяти", "Тип переменной", "Имя переменной"],
              correct: 1,
              explanation: "Указатель хранит адрес (номер ячейки) в оперативной памяти."
            },
            {
              type: "output",
              question: "Что выведет <code>*ptr</code>?",
              code: `int x = 10;\nint* ptr = &x;\nstd::cout << *ptr;`,
              options: ["Адрес x", "10", "ptr", "Ошибка"],
              correct: 1,
              explanation: "*ptr — разыменование указателя, возвращает значение по адресу = 10."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int a = 5;\nint* p = &a;\n*p = 20;\nstd::cout << a;`,
              options: ["5", "20", "Адрес", "Ошибка"],
              correct: 1,
              explanation: "*p = 20 записывает 20 по адресу, на который указывает p. Это адрес a, поэтому a = 20."
            },
            {
              type: "input",
              question: "Объяви указатель <code>ptr</code> на переменную <code>int x</code>:",
              answer: "int* ptr = &x;",
              hint: "int* ptr = ...",
              explanation: "int* ptr = &x; — создаёт указатель ptr, хранящий адрес переменной x."
            }
          ]
        },
        {
          id: 2,
          title: "Ссылки",
          type: "lesson",
          theory: {
            title: "Ссылки — альтернативные имена",
            content: `<h3>Ссылки</h3>
<p>Ссылка — это альтернативное имя (псевдоним) для существующей переменной.</p>
<div class="highlight">В отличие от указателей, ссылки:<br>
— Не могут быть null<br>
— Не могут быть переназначены<br>
— Не требуют разыменования</div>`,
            code: `<div class="code-label">📄 Ссылки</div>
<pre><span class="code-type">int</span> x = <span class="code-number">10</span>;
<span class="code-type">int</span>& ref = x;  <span class="code-comment">// ref — ссылка на x</span>

ref = <span class="code-number">20</span>;  <span class="code-comment">// x тоже становится 20!</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> x;    <span class="code-comment">// 20</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> ref;  <span class="code-comment">// 20</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int a = 5;\nint& b = a;\nb = 10;\nstd::cout << a << " " << b;`,
              options: ["5 10", "10 10", "5 5", "10 5"],
              correct: 1,
              explanation: "b — ссылка на a. Изменение b изменяет и a. Оба = 10."
            },
            {
              type: "quiz",
              question: "Может ли ссылка быть null?",
              options: ["Да", "Нет", "Только const ссылка", "Только в C++11"],
              correct: 1,
              explanation: "Ссылки не могут быть null — они всегда должны ссылаться на существующий объект."
            },
            {
              type: "quiz",
              question: "Чем ссылка отличается от указателя?",
              options: [
                "Ничем",
                "Ссылку нельзя переназначить и она не может быть null",
                "Ссылка быстрее",
                "Указатель хранит значение, ссылка — адрес"
              ],
              correct: 1,
              explanation: "Ссылка не может быть null, не может быть переназначена и не требует разыменования."
            }
          ]
        },
        {
          id: 3,
          title: "Динамическая память",
          type: "lesson",
          theory: {
            title: "new и delete",
            content: `<h3>Динамическое выделение памяти</h3>
<p><code>new</code> — выделяет память в куче (heap) и возвращает указатель.</p>
<p><code>delete</code> — освобождает ранее выделенную память.</p>
<div class="highlight">Каждому <code>new</code> должен соответствовать <code>delete</code>! Иначе — утечка памяти!</div>
<p>Для массивов используй <code>new[]</code> и <code>delete[]</code>.</p>`,
            code: `<div class="code-label">📄 new и delete</div>
<pre><span class="code-comment">// Выделить одну переменную</span>
<span class="code-type">int</span>* p = <span class="code-keyword">new</span> <span class="code-type">int</span>(<span class="code-number">42</span>);
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> *p;  <span class="code-comment">// 42</span>
<span class="code-keyword">delete</span> p;

<span class="code-comment">// Выделить массив</span>
<span class="code-type">int</span>* arr = <span class="code-keyword">new</span> <span class="code-type">int</span>[<span class="code-number">5</span>];
arr[<span class="code-number">0</span>] = <span class="code-number">10</span>;
<span class="code-keyword">delete</span>[] arr;</pre>`
          },
          tasks: [
            {
              type: "quiz",
              question: "Что делает оператор <code>new</code>?",
              options: [
                "Создаёт переменную на стеке",
                "Выделяет память в куче и возвращает указатель",
                "Увеличивает размер массива",
                "Создаёт новый файл"
              ],
              correct: 1,
              explanation: "new выделяет память в куче (heap) и возвращает указатель на выделенную область."
            },
            {
              type: "quiz",
              question: "Что нужно вызвать для массива, созданного через <code>new int[10]</code>?",
              options: ["delete", "delete[]", "free", "remove"],
              correct: 1,
              explanation: "Для массивов, созданных через new[], нужно использовать delete[] для корректного освобождения."
            },
            {
              type: "quiz",
              question: "Что произойдёт, если не вызвать delete?",
              options: [
                "Ничего",
                "Утечка памяти",
                "Ошибка компиляции",
                "Автоматическое освобождение"
              ],
              correct: 1,
              explanation: "Если не освободить память через delete — произойдёт утечка памяти (memory leak)."
            },
            {
              type: "input",
              question: "Создай динамический массив из 10 int:",
              answer: "int* arr = new int[10];",
              hint: "int* arr = new ...",
              explanation: "int* arr = new int[10]; — создаёт массив из 10 элементов в куче."
            }
          ]
        },
        {
          id: 4,
          title: "Босс: Мастер указателей",
          type: "boss",
          theory: {
            title: "Испытание главы 7!",
            content: `<h3>Финальное испытание на указатели и память!</h3>`,
            code: ``
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int a = 10, b = 20;\nint* p = &a;\n*p = 30;\np = &b;\n*p = 40;\nstd::cout << a << " " << b;`,
              options: ["10 20", "30 40", "30 20", "10 40"],
              correct: 1,
              explanation: "p→a, *p=30 → a=30. p→b, *p=40 → b=40. Результат: 30 40."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int* p = new int(5);\nint* q = p;\n*q = 10;\nstd::cout << *p;`,
              options: ["5", "10", "Адрес", "Ошибка"],
              correct: 1,
              explanation: "q и p указывают на одну и ту же ячейку памяти. *q = 10 → *p тоже 10."
            },
            {
              type: "quiz",
              question: "Что такое nullptr?",
              options: [
                "Нулевой указатель (не указывает никуда)",
                "Пустая строка",
                "Ноль",
                "Удалённый указатель"
              ],
              correct: 0,
              explanation: "nullptr — специальное значение, означающее что указатель не указывает ни на какой объект."
            }
          ]
        }
      ]
    },

    // ===================== CHAPTER 8: Королевство ООП =====================
    {
      id: 8,
      name: "Королевство ООП",
      icon: "👑",
      desc: "Объектно-ориентированное программирование: классы, наследование, полиморфизм.",
      levels: [
        {
          id: 1,
          title: "Классы и объекты",
          type: "lesson",
          theory: {
            title: "Классы — чертежи объектов",
            content: `<h3>Классы и объекты</h3>
<p><b>Класс</b> — шаблон (чертёж) для создания объектов. Содержит данные (поля) и функции (методы).</p>
<p><b>Объект</b> — экземпляр класса.</p>
<div class="highlight">По умолчанию все члены класса <code>private</code>. Используй <code>public:</code> для открытого доступа.</div>`,
            code: `<div class="code-label">📄 Класс Player</div>
<pre><span class="code-keyword">class</span> <span class="code-type">Player</span> {
<span class="code-keyword">public</span>:
    <span class="code-type">std::string</span> name;
    <span class="code-type">int</span> health = <span class="code-number">100</span>;

    <span class="code-type">void</span> <span class="code-function">takeDamage</span>(<span class="code-type">int</span> dmg) {
        health -= dmg;
    }
};

<span class="code-type">Player</span> hero;
hero.name = <span class="code-string">"Артур"</span>;
hero.<span class="code-function">takeDamage</span>(<span class="code-number">20</span>);  <span class="code-comment">// health = 80</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `class Box {\npublic:\n    int width = 10;\n    int height = 5;\n    int area() { return width * height; }\n};\n\nBox b;\nstd::cout << b.area();`,
              options: ["15", "50", "10", "Ошибка"],
              correct: 1,
              explanation: "b.area() = width * height = 10 * 5 = 50."
            },
            {
              type: "quiz",
              question: "Какой модификатор доступа по умолчанию в class?",
              options: ["public", "private", "protected", "Нет модификатора"],
              correct: 1,
              explanation: "По умолчанию все члены класса имеют доступ private."
            },
            {
              type: "input",
              question: "Как создать объект <code>cat</code> класса <code>Animal</code>?",
              answer: "Animal cat;",
              hint: "Класс имя_объекта;",
              explanation: "Animal cat; — создаёт объект cat типа Animal."
            },
            {
              type: "quiz",
              question: "Через какой оператор доступ к членам объекта?",
              options: ["->", "::", ".", "[]"],
              correct: 2,
              explanation: "Оператор точка (.) используется для доступа к полям и методам объекта."
            }
          ]
        },
        {
          id: 2,
          title: "Конструкторы",
          type: "lesson",
          theory: {
            title: "Инициализация объектов",
            content: `<h3>Конструкторы</h3>
<p>Конструктор — специальный метод, вызываемый автоматически при создании объекта.</p>
<ul>
<li>Имеет то же имя, что и класс</li>
<li>Не имеет типа возврата</li>
<li>Может иметь параметры</li>
</ul>
<p><b>Деструктор</b> (~ClassName) — вызывается при уничтожении объекта.</p>`,
            code: `<div class="code-label">📄 Конструктор</div>
<pre><span class="code-keyword">class</span> <span class="code-type">Player</span> {
<span class="code-keyword">public</span>:
    <span class="code-type">std::string</span> name;
    <span class="code-type">int</span> hp;

    <span class="code-comment">// Конструктор</span>
    <span class="code-function">Player</span>(<span class="code-type">std::string</span> n, <span class="code-type">int</span> h) {
        name = n;
        hp = h;
    }
};

<span class="code-type">Player</span> hero(<span class="code-string">"Герой"</span>, <span class="code-number">100</span>);</pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `class Num {\npublic:\n    int val;\n    Num(int v) { val = v * 2; }\n};\n\nNum n(5);\nstd::cout << n.val;`,
              options: ["5", "10", "0", "Ошибка"],
              correct: 1,
              explanation: "Конструктор Num(5) устанавливает val = 5 * 2 = 10."
            },
            {
              type: "quiz",
              question: "Что обязательно для конструктора?",
              options: [
                "Тип возврата int",
                "Имя совпадает с именем класса",
                "Минимум один параметр",
                "Ключевое слово constructor"
              ],
              correct: 1,
              explanation: "Конструктор должен иметь имя, идентичное имени класса, и не иметь типа возврата."
            },
            {
              type: "quiz",
              question: "Когда вызывается деструктор?",
              options: [
                "При создании объекта",
                "При уничтожении объекта",
                "При вызове метода",
                "Вручную программистом"
              ],
              correct: 1,
              explanation: "Деструктор вызывается автоматически, когда объект уничтожается (выходит из области видимости)."
            }
          ]
        },
        {
          id: 3,
          title: "Наследование",
          type: "lesson",
          theory: {
            title: "Наследование классов",
            content: `<h3>Наследование</h3>
<p>Наследование позволяет создать новый класс на основе существующего.</p>
<p><b>Базовый класс</b> (родитель) → <b>Производный класс</b> (потомок)</p>
<div class="highlight">Синтаксис: <code>class Потомок : public Родитель { };</code></div>
<p>Потомок наследует все public и protected члены родителя.</p>`,
            code: `<div class="code-label">📄 Наследование</div>
<pre><span class="code-keyword">class</span> <span class="code-type">Animal</span> {
<span class="code-keyword">public</span>:
    <span class="code-type">std::string</span> name;
    <span class="code-type">void</span> <span class="code-function">eat</span>() { <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> name <span class="code-operator">&lt;&lt;</span> <span class="code-string">" ест\\n"</span>; }
};

<span class="code-keyword">class</span> <span class="code-type">Dog</span> : <span class="code-keyword">public</span> <span class="code-type">Animal</span> {
<span class="code-keyword">public</span>:
    <span class="code-type">void</span> <span class="code-function">bark</span>() { <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Гав!\\n"</span>; }
};

<span class="code-type">Dog</span> d;
d.name = <span class="code-string">"Рекс"</span>;
d.<span class="code-function">eat</span>();   <span class="code-comment">// Рекс ест</span>
d.<span class="code-function">bark</span>();  <span class="code-comment">// Гав!</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `class Base {\npublic:\n    int x = 10;\n};\n\nclass Child : public Base {\npublic:\n    int y = 20;\n};\n\nChild c;\nstd::cout << c.x + c.y;`,
              options: ["10", "20", "30", "Ошибка"],
              correct: 2,
              explanation: "Child наследует x от Base. c.x = 10, c.y = 20. 10 + 20 = 30."
            },
            {
              type: "quiz",
              question: "Что наследует производный класс?",
              options: [
                "Только private члены",
                "Public и protected члены базового класса",
                "Все члены, включая private",
                "Только методы"
              ],
              correct: 1,
              explanation: "Производный класс наследует public и protected члены. Private члены недоступны напрямую."
            },
            {
              type: "quiz",
              question: "Как правильно наследовать класс Cat от Animal?",
              options: [
                "class Cat extends Animal",
                "class Cat : public Animal",
                "class Cat inherits Animal",
                "class Cat -> Animal"
              ],
              correct: 1,
              explanation: "В C++ используется синтаксис: class Cat : public Animal { };"
            }
          ]
        },
        {
          id: 4,
          title: "Полиморфизм",
          type: "lesson",
          theory: {
            title: "Много форм одного метода",
            content: `<h3>Полиморфизм</h3>
<p>Полиморфизм позволяет объектам разных классов по-разному реагировать на одни и те же вызовы методов.</p>
<div class="highlight">Ключевое слово <code>virtual</code> позволяет переопределять методы в потомках.</div>
<p><code>override</code> — явно указывает, что метод переопределяет виртуальный метод родителя.</p>`,
            code: `<div class="code-label">📄 Полиморфизм</div>
<pre><span class="code-keyword">class</span> <span class="code-type">Shape</span> {
<span class="code-keyword">public</span>:
    <span class="code-keyword">virtual</span> <span class="code-type">void</span> <span class="code-function">draw</span>() {
        <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Фигура\\n"</span>;
    }
};

<span class="code-keyword">class</span> <span class="code-type">Circle</span> : <span class="code-keyword">public</span> <span class="code-type">Shape</span> {
<span class="code-keyword">public</span>:
    <span class="code-type">void</span> <span class="code-function">draw</span>() <span class="code-keyword">override</span> {
        <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Круг\\n"</span>;
    }
};</pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `class A {\npublic:\n    virtual void say() { std::cout << "A"; }\n};\nclass B : public A {\npublic:\n    void say() override { std::cout << "B"; }\n};\n\nA* p = new B();\np->say();`,
              options: ["A", "B", "AB", "Ошибка"],
              correct: 1,
              explanation: "Благодаря virtual + override, вызывается метод класса B, хотя указатель типа A*."
            },
            {
              type: "quiz",
              question: "Для чего нужно ключевое слово <code>virtual</code>?",
              options: [
                "Для статических методов",
                "Для включения полиморфизма (переопределения в потомках)",
                "Для создания абстрактных классов",
                "Для увеличения скорости"
              ],
              correct: 1,
              explanation: "virtual позволяет переопределять метод в потомках и вызывать правильную версию через указатель."
            },
            {
              type: "quiz",
              question: "Через какой оператор доступ к членам через указатель?",
              options: [".", "->", "::", "&"],
              correct: 1,
              explanation: "Оператор -> используется для доступа к членам через указатель: ptr->method()."
            }
          ]
        },
        {
          id: 5,
          title: "Босс: Мастер ООП",
          type: "boss",
          theory: {
            title: "Испытание главы 8!",
            content: `<h3>Финальное испытание по ООП!</h3>`,
            code: ``
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `class Counter {\n    int count = 0;\npublic:\n    void add() { count++; }\n    int get() { return count; }\n};\n\nCounter c;\nc.add(); c.add(); c.add();\nstd::cout << c.get();`,
              options: ["0", "1", "3", "Ошибка"],
              correct: 2,
              explanation: "Три вызова add() увеличивают count до 3."
            },
            {
              type: "quiz",
              question: "Что такое инкапсуляция?",
              options: [
                "Наследование от нескольких классов",
                "Скрытие данных и предоставление доступа через методы",
                "Создание абстрактных классов",
                "Перегрузка операторов"
              ],
              correct: 1,
              explanation: "Инкапсуляция — сокрытие внутреннего состояния объекта и предоставление доступа через public методы."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `class Base {\npublic:\n    Base() { std::cout << "B"; }\n};\nclass Child : public Base {\npublic:\n    Child() { std::cout << "C"; }\n};\n\nChild c;`,
              options: ["C", "B", "BC", "CB"],
              correct: 2,
              explanation: "При создании потомка сначала вызывается конструктор базового класса (B), затем потомка (C)."
            }
          ]
        }
      ]
    },

    // ===================== CHAPTER 9: Башня STL =====================
    {
      id: 9,
      name: "Тёмная башня STL",
      icon: "🗼",
      desc: "Стандартная библиотека шаблонов: vector, map, алгоритмы.",
      levels: [
        {
          id: 1,
          title: "std::vector",
          type: "lesson",
          theory: {
            title: "Динамический массив vector",
            content: `<h3>std::vector</h3>
<p>Vector — это динамический массив, который автоматически изменяет свой размер.</p>
<ul>
<li><code>push_back(x)</code> — добавить элемент в конец</li>
<li><code>pop_back()</code> — удалить последний элемент</li>
<li><code>size()</code> — текущий размер</li>
<li><code>v[i]</code> — доступ по индексу</li>
<li><code>empty()</code> — проверка на пустоту</li>
</ul>
<div class="highlight">Подключи: <code>#include &lt;vector&gt;</code></div>`,
            code: `<div class="code-label">📄 vector</div>
<pre><span class="code-include">#include &lt;vector&gt;</span>

<span class="code-type">std::vector</span>&lt;<span class="code-type">int</span>&gt; v = {<span class="code-number">1</span>, <span class="code-number">2</span>, <span class="code-number">3</span>};
v.<span class="code-function">push_back</span>(<span class="code-number">4</span>);  <span class="code-comment">// {1, 2, 3, 4}</span>
v.<span class="code-function">push_back</span>(<span class="code-number">5</span>);  <span class="code-comment">// {1, 2, 3, 4, 5}</span>

<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> v.<span class="code-function">size</span>();   <span class="code-comment">// 5</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> v[<span class="code-number">0</span>];       <span class="code-comment">// 1</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> v.<span class="code-function">back</span>();   <span class="code-comment">// 5</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::vector<int> v = {10, 20, 30};\nv.push_back(40);\nstd::cout << v.size() << " " << v[3];`,
              options: ["3 30", "4 40", "3 40", "4 30"],
              correct: 1,
              explanation: "После push_back(40): размер = 4, v[3] = 40."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::vector<int> v = {5, 10, 15, 20};\nv.pop_back();\nv.pop_back();\nstd::cout << v.size();`,
              options: ["4", "3", "2", "1"],
              correct: 2,
              explanation: "pop_back() удаляет последний элемент. Два удаления: {5, 10, 15, 20} → {5, 10}. Размер: 2."
            },
            {
              type: "input",
              question: "Как добавить число 42 в конец вектора <code>v</code>?",
              answer: "v.push_back(42);",
              hint: "v.push_back(...);",
              explanation: "push_back(42) добавляет элемент 42 в конец вектора."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::vector<int> v;\nfor (int i = 1; i <= 5; i++) {\n    v.push_back(i * i);\n}\nstd::cout << v[2] << " " << v[4];`,
              options: ["4 16", "9 25", "3 5", "1 4"],
              correct: 1,
              explanation: "v = {1, 4, 9, 16, 25}. v[2] = 9, v[4] = 25."
            }
          ]
        },
        {
          id: 2,
          title: "std::map",
          type: "lesson",
          theory: {
            title: "Ассоциативный массив map",
            content: `<h3>std::map</h3>
<p>Map хранит пары «ключ — значение». Ключи уникальны и отсортированы.</p>
<ul>
<li><code>m[key] = value</code> — добавить/изменить</li>
<li><code>m[key]</code> — получить значение</li>
<li><code>m.count(key)</code> — проверить наличие (0 или 1)</li>
<li><code>m.size()</code> — количество пар</li>
<li><code>m.erase(key)</code> — удалить пару</li>
</ul>
<div class="highlight">Подключи: <code>#include &lt;map&gt;</code></div>`,
            code: `<div class="code-label">📄 map</div>
<pre><span class="code-include">#include &lt;map&gt;</span>

<span class="code-type">std::map</span>&lt;<span class="code-type">std::string</span>, <span class="code-type">int</span>&gt; scores;
scores[<span class="code-string">"Алиса"</span>] = <span class="code-number">95</span>;
scores[<span class="code-string">"Боб"</span>] = <span class="code-number">87</span>;

<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> scores[<span class="code-string">"Алиса"</span>];  <span class="code-comment">// 95</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> scores.<span class="code-function">size</span>();     <span class="code-comment">// 2</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::map<std::string, int> m;\nm["a"] = 1;\nm["b"] = 2;\nm["a"] = 3;\nstd::cout << m["a"] << " " << m.size();`,
              options: ["1 3", "3 2", "1 2", "3 3"],
              correct: 1,
              explanation: "Ключ 'a' перезаписан значением 3. Всего 2 уникальных ключа."
            },
            {
              type: "quiz",
              question: "Могут ли в map быть два одинаковых ключа?",
              options: ["Да", "Нет", "Только строковые", "Только числовые"],
              correct: 1,
              explanation: "Ключи в map уникальны. При повторном присвоении значение перезаписывается."
            },
            {
              type: "input",
              question: "Как проверить, есть ли ключ \"name\" в map <code>m</code>?",
              answer: 'm.count("name")',
              hint: "m.count(...)",
              explanation: "m.count(key) возвращает 1, если ключ есть, и 0, если нет."
            }
          ]
        },
        {
          id: 3,
          title: "Итераторы",
          type: "lesson",
          theory: {
            title: "Перебор контейнеров",
            content: `<h3>Итераторы</h3>
<p>Итератор — объект, указывающий на элемент контейнера. Позволяет перебирать элементы.</p>
<ul>
<li><code>begin()</code> — итератор на первый элемент</li>
<li><code>end()</code> — итератор за последним элементом</li>
<li><code>*it</code> — значение элемента</li>
<li><code>++it</code> — перейти к следующему</li>
</ul>
<div class="tip">В C++11 вместо итераторов часто используют range-based for: <code>for (auto& x : container)</code></div>`,
            code: `<div class="code-label">📄 Итераторы</div>
<pre><span class="code-type">std::vector</span>&lt;<span class="code-type">int</span>&gt; v = {<span class="code-number">10</span>, <span class="code-number">20</span>, <span class="code-number">30</span>};

<span class="code-comment">// С итератором</span>
<span class="code-keyword">for</span> (<span class="code-keyword">auto</span> it = v.<span class="code-function">begin</span>(); it != v.<span class="code-function">end</span>(); ++it) {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> *it <span class="code-operator">&lt;&lt;</span> <span class="code-string">" "</span>;
}

<span class="code-comment">// Range-based for (проще!)</span>
<span class="code-keyword">for</span> (<span class="code-type">int</span> x : v) {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> x <span class="code-operator">&lt;&lt;</span> <span class="code-string">" "</span>;
}</pre>`
          },
          tasks: [
            {
              type: "quiz",
              question: "Что возвращает <code>v.end()</code>?",
              options: [
                "Итератор на последний элемент",
                "Итератор ЗА последним элементом",
                "Последнее значение",
                "Размер вектора"
              ],
              correct: 1,
              explanation: "end() возвращает итератор, указывающий ЗА последний элемент (не на него!)."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::vector<int> v = {1, 2, 3, 4, 5};\nfor (auto x : v) {\n    if (x % 2 != 0) std::cout << x << " ";\n}`,
              options: ["1 3 5", "2 4", "1 2 3 4 5", "Ошибка"],
              correct: 0,
              explanation: "Выводятся только нечётные числа: 1 3 5."
            },
            {
              type: "quiz",
              question: "Что делает <code>auto</code> в цикле <code>for (auto x : v)</code>?",
              options: [
                "Создаёт автоматическую переменную",
                "Автоматически определяет тип переменной",
                "Ускоряет цикл",
                "Создаёт итератор"
              ],
              correct: 1,
              explanation: "auto позволяет компилятору автоматически вывести тип переменной из контекста."
            }
          ]
        },
        {
          id: 4,
          title: "Алгоритмы STL",
          type: "lesson",
          theory: {
            title: "Готовые алгоритмы",
            content: `<h3>Алгоритмы из &lt;algorithm&gt;</h3>
<p>STL предоставляет множество готовых алгоритмов:</p>
<ul>
<li><code>std::sort()</code> — сортировка</li>
<li><code>std::reverse()</code> — разворот</li>
<li><code>std::find()</code> — поиск элемента</li>
<li><code>std::count()</code> — подсчёт</li>
<li><code>std::min_element()</code>, <code>std::max_element()</code></li>
</ul>
<div class="highlight">Подключи: <code>#include &lt;algorithm&gt;</code></div>`,
            code: `<div class="code-label">📄 Алгоритмы</div>
<pre><span class="code-include">#include &lt;algorithm&gt;</span>
<span class="code-include">#include &lt;vector&gt;</span>

<span class="code-type">std::vector</span>&lt;<span class="code-type">int</span>&gt; v = {<span class="code-number">5</span>, <span class="code-number">2</span>, <span class="code-number">8</span>, <span class="code-number">1</span>, <span class="code-number">9</span>};
<span class="code-function">std::sort</span>(v.<span class="code-function">begin</span>(), v.<span class="code-function">end</span>());  <span class="code-comment">// {1, 2, 5, 8, 9}</span>
<span class="code-function">std::reverse</span>(v.<span class="code-function">begin</span>(), v.<span class="code-function">end</span>());  <span class="code-comment">// {9, 8, 5, 2, 1}</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::vector<int> v = {3, 1, 4, 1, 5};\nstd::sort(v.begin(), v.end());\nstd::cout << v[0] << " " << v[4];`,
              options: ["3 5", "1 5", "5 1", "1 4"],
              correct: 1,
              explanation: "После сортировки: {1, 1, 3, 4, 5}. v[0]=1, v[4]=5."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::vector<int> v = {1, 2, 3, 2, 1};\nint c = std::count(v.begin(), v.end(), 2);\nstd::cout << c;`,
              options: ["1", "2", "3", "5"],
              correct: 1,
              explanation: "std::count считает количество элементов равных 2. В векторе два таких элемента."
            },
            {
              type: "input",
              question: "Как отсортировать вектор <code>v</code>?",
              answer: "std::sort(v.begin(), v.end());",
              hint: "std::sort(..., ...);",
              explanation: "std::sort(v.begin(), v.end()) — сортирует элементы вектора по возрастанию."
            }
          ]
        },
        {
          id: 5,
          title: "Босс: Мастер STL",
          type: "boss",
          theory: {
            title: "Испытание главы 9!",
            content: `<h3>Финальное испытание по STL!</h3>`,
            code: ``
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::vector<int> v;\nfor (int i = 10; i >= 1; i--) v.push_back(i);\nstd::sort(v.begin(), v.end());\nstd::cout << v.front() << " " << v.back();`,
              options: ["10 1", "1 10", "1 1", "10 10"],
              correct: 1,
              explanation: "Вектор {10,9,...,1} после сортировки {1,2,...,10}. front()=1, back()=10."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::map<std::string, int> m;\nm["cat"] = 3;\nm["dog"] = 5;\nm["bird"] = 2;\n\nfor (auto& p : m) {\n    std::cout << p.first[0];\n}`,
              options: ["cdb", "bcd", "dcb", "Ошибка"],
              correct: 1,
              explanation: "map сортирует ключи по алфавиту: bird, cat, dog. Первые буквы: b, c, d."
            },
            {
              type: "quiz",
              question: "Какой контейнер STL гарантирует уникальность элементов?",
              options: ["vector", "list", "set", "deque"],
              correct: 2,
              explanation: "std::set хранит только уникальные элементы в отсортированном порядке."
            }
          ]
        }
      ]
    },

    // ===================== CHAPTER 10: Финальное подземелье =====================
    {
      id: 10,
      name: "Финальное подземелье",
      icon: "🐉",
      desc: "Продвинутые темы: шаблоны, исключения, файлы, умные указатели.",
      levels: [
        {
          id: 1,
          title: "Шаблоны",
          type: "lesson",
          theory: {
            title: "Шаблоны — универсальный код",
            content: `<h3>Шаблоны (Templates)</h3>
<p>Шаблоны позволяют написать функцию или класс, работающие с любым типом данных.</p>
<div class="highlight">Синтаксис: <code>template&lt;typename T&gt;</code> перед объявлением</div>
<p>Компилятор сам подставит нужный тип при использовании.</p>`,
            code: `<div class="code-label">📄 Шаблонная функция</div>
<pre><span class="code-keyword">template</span>&lt;<span class="code-keyword">typename</span> <span class="code-type">T</span>&gt;
<span class="code-type">T</span> <span class="code-function">maxOf</span>(<span class="code-type">T</span> a, <span class="code-type">T</span> b) {
    <span class="code-keyword">return</span> (a > b) ? a : b;
}

<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-function">maxOf</span>(<span class="code-number">3</span>, <span class="code-number">7</span>);        <span class="code-comment">// 7 (int)</span>
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-function">maxOf</span>(<span class="code-number">3.14</span>, <span class="code-number">2.71</span>); <span class="code-comment">// 3.14 (double)</span></pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `template<typename T>\nT add(T a, T b) { return a + b; }\n\nstd::cout << add(3, 4) << " " << add(1.5, 2.5);`,
              options: ["7 4.0", "7 4", "3 1.5", "Ошибка"],
              correct: 1,
              explanation: "add(3,4) = 7 (int), add(1.5, 2.5) = 4 (double, но без дроби выводится как 4)."
            },
            {
              type: "quiz",
              question: "Для чего нужны шаблоны?",
              options: [
                "Для работы с файлами",
                "Для написания универсального кода, работающего с любым типом",
                "Для увеличения скорости",
                "Для работы с сетью"
              ],
              correct: 1,
              explanation: "Шаблоны позволяют писать один код, который автоматически адаптируется под разные типы данных."
            },
            {
              type: "input",
              question: "Напиши шаблонный заголовок перед функцией:",
              answer: "template<typename T>",
              hint: "template<typename ...>",
              explanation: "template<typename T> — объявляет шаблонный параметр типа T."
            }
          ]
        },
        {
          id: 2,
          title: "Исключения",
          type: "lesson",
          theory: {
            title: "Обработка ошибок",
            content: `<h3>try / catch / throw</h3>
<p>Исключения — механизм обработки ошибок:</p>
<ul>
<li><code>throw</code> — «бросить» исключение</li>
<li><code>try { }</code> — блок кода, в котором может произойти ошибка</li>
<li><code>catch (тип e) { }</code> — обработчик ошибки</li>
</ul>
<div class="highlight">Исключения отделяют код ошибки от обычного кода, делая программу чище.</div>`,
            code: `<div class="code-label">📄 try/catch</div>
<pre><span class="code-type">int</span> <span class="code-function">divide</span>(<span class="code-type">int</span> a, <span class="code-type">int</span> b) {
    <span class="code-keyword">if</span> (b == <span class="code-number">0</span>) <span class="code-keyword">throw</span> <span class="code-string">"Деление на ноль!"</span>;
    <span class="code-keyword">return</span> a / b;
}

<span class="code-keyword">try</span> {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-function">divide</span>(<span class="code-number">10</span>, <span class="code-number">0</span>);
} <span class="code-keyword">catch</span> (<span class="code-type">const char</span>* msg) {
    <span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Ошибка: "</span> <span class="code-operator">&lt;&lt;</span> msg;
}</pre>`
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `try {\n    throw 42;\n} catch (int e) {\n    std::cout << "Поймано: " << e;\n}`,
              options: ["42", "Поймано: 42", "Ошибка", "Ничего"],
              correct: 1,
              explanation: "throw 42 бросает int. catch(int e) ловит его. Выводится: Поймано: 42."
            },
            {
              type: "quiz",
              question: "Что делает <code>throw</code>?",
              options: [
                "Завершает программу",
                "Генерирует исключение",
                "Ловит ошибку",
                "Создаёт переменную"
              ],
              correct: 1,
              explanation: "throw генерирует (бросает) исключение, которое должно быть поймано блоком catch."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `try {\n    std::cout << "A";\n    throw 1;\n    std::cout << "B";\n} catch (int) {\n    std::cout << "C";\n}\nstd::cout << "D";`,
              options: ["ABCD", "ACD", "ABD", "AC"],
              correct: 1,
              explanation: "Выводится 'A', затем throw прерывает try (B пропускается), catch выводит 'C', затем 'D'."
            }
          ]
        },
        {
          id: 3,
          title: "Файловый ввод/вывод",
          type: "lesson",
          theory: {
            title: "Работа с файлами",
            content: `<h3>Файлы: fstream</h3>
<p>Для работы с файлами нужно подключить <code>#include &lt;fstream&gt;</code>:</p>
<ul>
<li><code>std::ofstream</code> — запись в файл</li>
<li><code>std::ifstream</code> — чтение из файла</li>
<li><code>std::fstream</code> — и чтение, и запись</li>
</ul>`,
            code: `<div class="code-label">📄 Запись и чтение файла</div>
<pre><span class="code-include">#include &lt;fstream&gt;</span>

<span class="code-comment">// Запись</span>
<span class="code-type">std::ofstream</span> out(<span class="code-string">"data.txt"</span>);
out <span class="code-operator">&lt;&lt;</span> <span class="code-string">"Hello, File!"</span>;
out.<span class="code-function">close</span>();

<span class="code-comment">// Чтение</span>
<span class="code-type">std::ifstream</span> in(<span class="code-string">"data.txt"</span>);
<span class="code-type">std::string</span> line;
<span class="code-function">std::getline</span>(in, line);
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> line;  <span class="code-comment">// Hello, File!</span></pre>`
          },
          tasks: [
            {
              type: "quiz",
              question: "Какой класс используется для ЗАПИСИ в файл?",
              options: ["ifstream", "ofstream", "iostream", "fstream_write"],
              correct: 1,
              explanation: "ofstream (output file stream) используется для записи данных в файл."
            },
            {
              type: "quiz",
              question: "Какой класс используется для ЧТЕНИЯ из файла?",
              options: ["ofstream", "ifstream", "iostream", "readfile"],
              correct: 1,
              explanation: "ifstream (input file stream) используется для чтения данных из файла."
            },
            {
              type: "input",
              question: "Открой файл \"log.txt\" для записи:",
              answer: 'std::ofstream out("log.txt");',
              hint: 'std::ofstream out("...");',
              explanation: "std::ofstream out(\"log.txt\"); — создаёт поток для записи в файл log.txt."
            }
          ]
        },
        {
          id: 4,
          title: "Умные указатели",
          type: "lesson",
          theory: {
            title: "Автоматическое управление памятью",
            content: `<h3>Умные указатели</h3>
<p>Умные указатели автоматически освобождают память — нет нужды в <code>delete</code>!</p>
<ul>
<li><code>std::unique_ptr</code> — единственный владелец объекта</li>
<li><code>std::shared_ptr</code> — несколько владельцев (счётчик ссылок)</li>
</ul>
<div class="highlight">Подключи: <code>#include &lt;memory&gt;</code></div>
<div class="tip">Предпочитай умные указатели вместо raw new/delete!</div>`,
            code: `<div class="code-label">📄 Умные указатели</div>
<pre><span class="code-include">#include &lt;memory&gt;</span>

<span class="code-comment">// unique_ptr — единственный владелец</span>
<span class="code-keyword">auto</span> p1 = <span class="code-function">std::make_unique</span>&lt;<span class="code-type">int</span>&gt;(<span class="code-number">42</span>);
<span class="code-keyword">std::cout</span> <span class="code-operator">&lt;&lt;</span> *p1;  <span class="code-comment">// 42</span>
<span class="code-comment">// Память автоматически освобождается!</span>

<span class="code-comment">// shared_ptr — общее владение</span>
<span class="code-keyword">auto</span> p2 = <span class="code-function">std::make_shared</span>&lt;<span class="code-type">int</span>&gt;(<span class="code-number">100</span>);
<span class="code-keyword">auto</span> p3 = p2;  <span class="code-comment">// оба указывают на один объект</span></pre>`
          },
          tasks: [
            {
              type: "quiz",
              question: "В чём преимущество умных указателей перед обычными?",
              options: [
                "Они быстрее",
                "Они автоматически освобождают память",
                "Они используют меньше памяти",
                "Они проще объявлять"
              ],
              correct: 1,
              explanation: "Главное преимущество — автоматическое освобождение памяти, предотвращающее утечки."
            },
            {
              type: "quiz",
              question: "Какой умный указатель допускает только одного владельца?",
              options: ["shared_ptr", "unique_ptr", "weak_ptr", "auto_ptr"],
              correct: 1,
              explanation: "unique_ptr — единственный владелец объекта. Его нельзя копировать, только перемещать."
            },
            {
              type: "input",
              question: "Создай unique_ptr на int со значением 10:",
              answer: "auto p = std::make_unique<int>(10);",
              hint: "auto p = std::make_unique<...>(...);",
              explanation: "std::make_unique<int>(10) создаёт unique_ptr, указывающий на int со значением 10."
            }
          ]
        },
        {
          id: 5,
          title: "Финальный босс!",
          type: "boss",
          theory: {
            title: "Великий финальный босс!",
            content: `<h3>🐉 Финальное испытание!</h3>
<p>Ты прошёл долгий путь от Hello World до умных указателей!</p>
<p>Теперь пройди финальное испытание, чтобы доказать, что ты — настоящий мастер C++!</p>
<div class="highlight">Вопросы из ВСЕХ глав! Будь готов ко всему!</div>`,
            code: ``
          },
          tasks: [
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `std::vector<int> v = {3, 1, 4, 1, 5, 9};\nstd::sort(v.begin(), v.end());\nauto it = std::unique(v.begin(), v.end());\nv.erase(it, v.end());\nstd::cout << v.size();`,
              options: ["6", "5", "4", "3"],
              correct: 1,
              explanation: "sort: {1,1,3,4,5,9}. unique удаляет соседние дубли: {1,3,4,5,9}. Размер: 5."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `template<typename T>\nT mystery(T a, T b) {\n    return (a > b) ? a - b : b - a;\n}\nstd::cout << mystery(3, 7);`,
              options: ["4", "-4", "10", "3"],
              correct: 0,
              explanation: "mystery(3,7): 3 > 7? Нет → b - a = 7 - 3 = 4. Это функция модуля разности."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `class A {\npublic:\n    virtual std::string name() { return "A"; }\n};\nclass B : public A {\npublic:\n    std::string name() override { return "B"; }\n};\nclass C : public B {\npublic:\n    std::string name() override { return "C"; }\n};\n\nA* p = new C();\nstd::cout << p->name();`,
              options: ["A", "B", "C", "Ошибка"],
              correct: 2,
              explanation: "Полиморфизм: p указывает на объект C, поэтому вызывается C::name() → 'C'."
            },
            {
              type: "output",
              question: "Что выведет этот код?",
              code: `int arr[] = {1, 2, 3, 4, 5};\nint* p = arr;\nstd::cout << *(p + 2) << " " << p[4];`,
              options: ["2 4", "3 5", "1 3", "2 5"],
              correct: 1,
              explanation: "p указывает на arr[0]. *(p+2) = arr[2] = 3. p[4] = arr[4] = 5."
            },
            {
              type: "quiz",
              question: "Какой из следующих принципов ООП описывает скрытие данных?",
              options: ["Полиморфизм", "Наследование", "Инкапсуляция", "Абстракция"],
              correct: 2,
              explanation: "Инкапсуляция — это принцип скрытия внутренних данных объекта от внешнего мира."
            },
            {
              type: "input",
              question: "Напиши лямбда-выражение, которое возвращает сумму двух int:",
              answer: "[](int a, int b) { return a + b; }",
              hint: "[](int a, int b) { ... }",
              explanation: "Лямбда-выражение — анонимная функция. [] — захват, (params) — параметры, {} — тело."
            }
          ]
        }
      ]
    }
  ],

  // ===================== ACHIEVEMENTS =====================
  achievements: [
    { id: "first_step", name: "Первые шаги", desc: "Пройди свой первый уровень", icon: "👣", condition: "levels_completed >= 1" },
    { id: "five_levels", name: "Ученик", desc: "Пройди 5 уровней", icon: "📚", condition: "levels_completed >= 5" },
    { id: "ten_levels", name: "Подмастерье", desc: "Пройди 10 уровней", icon: "🎓", condition: "levels_completed >= 10" },
    { id: "twenty_levels", name: "Опытный воин", desc: "Пройди 20 уровней", icon: "⚔️", condition: "levels_completed >= 20" },
    { id: "all_levels", name: "Легенда", desc: "Пройди все уровни", icon: "🏆", condition: "levels_completed >= 50" },
    { id: "chapter1", name: "Новичок C++", desc: "Пройди главу 1", icon: "🏰", condition: "chapter_1_complete" },
    { id: "chapter2", name: "Оператор", desc: "Пройди главу 2", icon: "⚔️", condition: "chapter_2_complete" },
    { id: "chapter3", name: "Логик", desc: "Пройди главу 3", icon: "🌲", condition: "chapter_3_complete" },
    { id: "chapter4", name: "Циклист", desc: "Пройди главу 4", icon: "🏔️", condition: "chapter_4_complete" },
    { id: "chapter5", name: "Коллекционер", desc: "Пройди главу 5", icon: "🌊", condition: "chapter_5_complete" },
    { id: "chapter6", name: "Функционер", desc: "Пройди главу 6", icon: "🏯", condition: "chapter_6_complete" },
    { id: "chapter7", name: "Укротитель памяти", desc: "Пройди главу 7", icon: "🏜️", condition: "chapter_7_complete" },
    { id: "chapter8", name: "Архитектор", desc: "Пройди главу 8", icon: "👑", condition: "chapter_8_complete" },
    { id: "chapter9", name: "Мастер STL", desc: "Пройди главу 9", icon: "🗼", condition: "chapter_9_complete" },
    { id: "chapter10", name: "Мастер C++", desc: "Пройди главу 10", icon: "🐉", condition: "chapter_10_complete" },
    { id: "perfect_level", name: "Перфекционист", desc: "Пройди уровень без ошибок", icon: "⭐", condition: "perfect_level" },
    { id: "streak_5", name: "Серия!", desc: "Ответь правильно 5 раз подряд", icon: "🔥", condition: "streak >= 5" },
    { id: "streak_10", name: "В ударе!", desc: "Ответь правильно 10 раз подряд", icon: "💥", condition: "streak >= 10" },
    { id: "boss_slayer", name: "Убийца боссов", desc: "Победи 3 боссов", icon: "🗡️", condition: "bosses_defeated >= 3" },
    { id: "xp_1000", name: "Тысячник", desc: "Набери 1000 XP", icon: "💎", condition: "total_xp >= 1000" },
    { id: "first_boss", name: "Первый босс", desc: "Победи своего первого босса", icon: "🛡️", condition: "bosses_defeated >= 1" },
    { id: "speed_demon", name: "Скоростной демон", desc: "Пройди уровень за менее чем 30 секунд", icon: "⚡", condition: "speed_level" }
  ]
};
