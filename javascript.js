// База знаний — статьи для главной страницы
const articles = {
    1: { title: "Быстрый старт в Engee", content: `
        <div class='cont'><h2>Быстрый старт в Engee</h2>
        <p>Engee — мощная платформа для математического моделирования. За 5 минут вы создадите первый проект.</p></div>
        <div class='line-between'></div>
        <h3>Шаг 1: Регистрация</h3><p>Перейдите на <a href="https://start.engee.com/" target="_blank">сайт Engee</a> и пройдите регистрацию.</p>
        <div class='line-between'></div>
        <h3>Шаг 2: Создание проекта</h3><p>Нажмите «Новый проект» → «Пустой проект» и задайте имя.</p>
        <div class='line-between'></div>
        <h3>Шаг 3: Первая модель</h3><p>Перетащите блок «Константа» и блок «Вывод», соедините их и нажмите «Запустить».</p>` },
    2: { title: "Переменные и типы данных", content: `
        <div class='cont'>
            <h2>Переменные и типы данных в Julia</h2>
            <p>Julia — это современный язык программирования, сочетающий производительность C с простотой Python. В Engee вы можете использовать все возможности Julia.</p>
            </div>

            <div class='line-between'></div>

            <h3>Числовые типы</h3>
            <p>Julia поддерживает целые числа (<code>Int</code>) и числа с плавающей точкой (<code>Float64</code>):</p>
            <pre><code>x = 42        # целое число
y = 3.14      # число с плавающей точкой
z = 2 + 3im   # комплексное число</code></pre>
            
            <h3>Строки</h3>
            <p>Строки создаются с помощью двойных кавычек:</p>
            <pre><code>name = "Engee"
greeting = "Привет, \$name!"  # интерполяция строк</code></pre>
            
            <h3>Массивы</h3>
            <p>Массивы в Julia — это основа для работы с данными:</p>
            <pre><code>arr = [1, 2, 3, 4, 5]           # одномерный массив
matrix = [1 2; 3 4]              # матрица 2x2
empty = Float64[]                # пустой массив</code></pre>
            
            <h3>Операции с массивами</h3>
            <pre><code>arr = [1, 2, 3, 4, 5]
sum(arr)        # сумма элементов: 15
mean(arr)       # среднее значение: 3.0
arr .* 2        # поэлементное умножение: [2, 4, 6, 8, 10]</code></pre>
            
            <h3>Словари</h3>
            <pre><code>dict = Dict("name" => "Engee", "version" => 1.0)
dict["name"]    # доступ по ключу: "Engee"</code></pre>
        ` },
    3: { title: "Визуализация данных", content: `
        <div class='cont'>
            <h2>Визуализация данных в Engee</h2>
            <p>Engee предоставляет мощные инструменты для визуализации данных прямо из коробки. Построить график можно буквально в один клик.</p>
            </div>
            <div class='line-between'></div>

            <h3>Построение графика</h3>
            <pre><code>using Plots
x = 1:10
y = x.^2
plot(x, y, title="Квадратичная функция", xlabel="x", ylabel="y")</code></pre>
            
            <h3>Несколько графиков на одной области</h3>
            <pre><code>x = 1:0.1:10
y1 = sin.(x)
y2 = cos.(x)
plot(x, [y1 y2], label=["sin(x)" "cos(x)"], linewidth=2)</code></pre>
            
            <h3>Гистограммы</h3>
            <pre><code>data = randn(1000)
histogram(data, bins=30, title="Гистограмма нормального распределения")</code></pre>
            
            <h3>3D-визуализация</h3>
            <pre><code>x = -5:0.5:5
y = -5:0.5:5
z = [sqrt(xx^2 + yy^2) for xx in x, yy in y]
surface(x, y, z, title="3D поверхность")</code></pre>
            
            <h3>Сохранение графиков</h3>
            <pre><code>savefig("my_plot.png")   # сохранить в PNG
savefig("my_plot.pdf")   # сохранить в PDF</code></pre>
        ` },
    4: { title: "Импорт данных", content: `
        <div class='cont'>
            <h2>Импорт данных в Engee</h2>
            <p>Engee поддерживает множество форматов данных. Вы можете импортировать данные из CSV, Excel, MAT-файлов и других источников.</p>
            </div>
            <div class='line-between'></div>

            <h3>Импорт CSV файлов</h3>
            <pre><code>using CSV, DataFrames
df = CSV.read("data.csv", DataFrame)
first(df, 5)  # показать первые 5 строк</code></pre>
            
            <h3>Импорт Excel файлов</h3>
            <pre><code>using XLSX
df = XLSX.readdata("data.xlsx", "Sheet1", "A1:C10")</code></pre>
            
            <h3>Импорт MAT-файлов (MATLAB)</h3>
            <pre><code>using MAT
vars = matopen("data.mat") do file
    read(file)
end</code></pre>
            
            <h3>Работа с датасетами</h3>
            <pre><code># Фильтрация данных
filtered = df[df[:column] .> 10, :]

# Группировка и агрегация
using Statistics
grouped = groupby(df, :category)
means = combine(grouped, :value => mean => :mean_value)</code></pre>
            
            <h3>Сохранение обработанных данных</h3>
            <pre><code>CSV.write("output.csv", df)</code></pre>
        ` },
    5: { title: "Блочное моделирование", content: `
        <div class='cont'>
            <h2>Блочное моделирование в Engee</h2>
            <p>Блочное моделирование — это визуальный способ создания сложных систем без написания кода. Просто перетаскивайте блоки и соединяйте их.</p>
            </div>
            <div class='line-between'></div>

            <h3>Основные блоки</h3>
            <p><strong>Источники сигналов:</strong> Константа, Синусоида, Шум, Ступенчатый сигнал</p>
            <p><strong>Математические операции:</strong> Сумма, Умножение, Интегратор, Дифференциатор</p>
            <p><strong>Приемники:</strong> Вывод, Осциллограф, Запись в файл</p>
            
            <h3>Создание простой модели</h3>
            <p>1. Перетащите блок "Синусоида" из библиотеки<br>
            2. Добавьте блок "Осциллограф"<br>
            3. Соедините выход синусоиды с входом осциллографа<br>
            4. Нажмите "Запустить" — вы увидите синусоиду на экране</p>
            
            <h3>Создание обратной связи</h3>
            <pre><code># Модель с обратной связью
Синусоида → Сумма → Интегратор → Осциллограф
            ↑___________________|</code></pre>
            
            <h3>Параметры блоков</h3>
            <p>Дважды кликните по блоку, чтобы открыть окно параметров. Здесь можно настроить амплитуду, частоту, начальные условия и другие свойства.</p>
            
            <h3>Сохранение модели</h3>
            <p>Модели сохраняются в формате <code>.engee</code> и могут быть экспортированы в Julia-код для дальнейшего использования.</p>
        ` },
    6: { title: "Работа с матрицами", content: `
        <div class='cont'>
            <h2>Работа с матрицами в Julia</h2>
            <p>Julia имеет первоклассную поддержку матричных операций. Вы можете выполнять сложные вычисления так же легко, как в MATLAB, но быстрее.</p>
            </div>
            <div class='line-between'></div>

            <h3>Создание матриц</h3>
            <pre><code>A = [1 2 3; 4 5 6; 7 8 9]     # матрица 3x3
B = zeros(3, 3)                  # нулевая матрица
C = ones(2, 3)                   # матрица из единиц
D = rand(3, 3)                   # случайная матрица
E = I(3)                         # единичная матрица 3x3</code></pre>
            
            <h3>Базовые операции</h3>
            <pre><code>A = [1 2; 3 4]
B = [5 6; 7 8]

A + B        # сложение матриц
A * B        # умножение матриц
A'           # транспонирование
inv(A)       # обратная матрица
det(A)       # определитель</code></pre>
            
            <h3>Поэлементные операции</h3>
            <pre><code>A .* B       # поэлементное умножение
A ./ B       # поэлементное деление
A .^ 2       # возведение каждого элемента в квадрат</code></pre>
            
            <h3>Решение систем линейных уравнений</h3>
            <pre><code>A = [1 2; 3 4]
b = [5; 6]
x = A \\ b    # решение Ax = b</code></pre>
            
            <h3>Собственные значения и векторы</h3>
            <pre><code>using LinearAlgebra
eigvals(A)   # собственные значения
eigvecs(A)   # собственные векторы</code></pre>
            
            <h3>Векторизованные вычисления</h3>
            <pre><code>x = 1:1000
y = x .^ 2 + 2 .* x .+ 1    # быстрее, чем цикл for</code></pre>
        ` }
};

// Разделы лендинга — структура повторяет документацию Engee
// https://engee.com/helpcenter/stable/ru/
const sections = {
    1: {
        title: "Учиться и пробовать",
        topics: [
            { name: "Учебные курсы", subtopics: ["С нуля", "По шагам", "С заданиями"],
              text: "Учебные курсы Engee — это структурированный путь от первых шагов до уверенной работы с моделями и кодом. Каждый курс разбит на короткие уроки с теорией и практическими заданиями, которые выполняются прямо в браузере: ничего устанавливать не нужно. Прогресс сохраняется, к урокам можно возвращаться в любой момент.",
              button: { text: "Перейти к курсам", url: "https://engee.com/helpcenter/stable/ru/courses/courses.html" } },
            { name: "Готовые примеры", subtopics: ["Библиотека моделей", "Интерактивные скрипты", "Можно менять под себя"],
              text: "В Engee есть большая коллекция готовых интерактивных примеров — от простых электрических цепей до управления роботами и систем отопления. Любой пример можно открыть, изучить как он устроен, запустить и адаптировать под свою задачу. Это самый быстрый способ научиться на практике.",
              button: { text: "Перейти к примерам", url: "https://engee.com/helpcenter/stable/ru/interactive-scripts/examples.html" } },
            { name: "Где спросить совета", subtopics: ["Сообщество", "Telegram-чат", "Поддержка"],
              text: "Если что-то не получается — у платформы есть дружелюбное сообщество: форум и Telegram-чат, где на вопросы быстро отвечают как опытные пользователи, так и сами разработчики Engee. Не стесняйтесь спрашивать — часто ответ находится за пару минут." }
        ]
    },
    2: {
        title: "Знакомство с интерфейсом Engee",
        topics: [
            { name: "Что такое Engee: назначение и возможности", subtopics: ["Среда моделирования", "Код + модели", "В браузере"],
              text: "Engee — это российская среда инженерного и математического моделирования, работающая прямо в браузере. Она объединяет визуальное блочное моделирование динамических систем и полноценное программирование на языке Julia. С её помощью проектируют системы управления, электрические и механические устройства, обрабатывают сигналы и анализируют данные.<br><br>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/about-engee.html\" target=\"_blank\">Что такое Engee</a>." },
            { name: "Отличие от других сред моделирования", subtopics: ["MATLAB/Simulink", "Scilab/Xcos", "Язык Julia"],
              text: "В отличие от связки MATLAB/Simulink или Scilab/Xcos, Engee работает в облаке и не требует установки и лицензионных ключей на рабочем месте. Вычислительным ядром служит современный язык Julia — он сочетает простоту Python с производительностью C. Блочные схемы и код живут в одном проекте, что упрощает совместную работу инженеров и программистов.<pre><code># Пример на Julia: тот же синтаксис, что в скриптах и блоках\nf(x) = x^2 + 2x + 1\nresult = f.(0:5)   # [1, 4, 9, 16, 25, 36]</code></pre>" },
            { name: "Обзор интерфейса: области, панели, меню", subtopics: ["Меню сверху", "Палитра блоков", "Панель свойств"],
              text: "Интерфейс устроен интуитивно: сверху — главное меню и панель инструментов, слева — палитра с библиотекой блоков и файлами проекта, в центре — рабочая область (холст модели или редактор кода), справа — панель свойств выбранного элемента. К расположению панелей привыкаешь за час работы.<br><br>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/feature/interface-description.html\" target=\"_blank\">Описание интерфейса</a>." }
        ]
    },
    3: {
        title: "Моделирование систем",
        topics: [
            {
                name: "Создание нового проекта / модели",
                subtopics: ["Новый проект", "Пустая модель", "Из шаблона"],
                text: "Работа начинается с проекта — контейнера для моделей, скриптов и данных. Нажмите «Новый проект», задайте имя, затем добавьте модель командой «Новая модель». Откроется чистый холст, на который из палитры слева перетаскиваются блоки. Можно также начать с готового шаблона, чтобы не собирать типовую схему с нуля."
            },
            {
                name: "Сохранение, экспорт и импорт файлов",
                subtopics: ["Автосохранение", "Экспорт модели", "Импорт данных"],
                text: "Engee автоматически сохраняет изменения, поэтому работа не теряется при закрытии вкладки. Модели можно экспортировать в файл для передачи коллегам и импортировать обратно. Данные импортируются из распространённых форматов:<pre><code>using CSV, DataFrames\ndf = CSV.read(\"data.csv\", DataFrame)   # импорт таблицы\nCSV.write(\"result.csv\", df)            # экспорт результата</code></pre>"
            },
            {
                name: "Настройки рабочей среды и горячие клавиши",
                subtopics: ["Настройки холста", "Горячие клавиши", "Темы оформления"],
                text: `В настройках среды можно изменить тему оформления, поведение холста, шаг сетки и параметры автосохранения.

    Управление окнами Engee основывается на концепции универсальных префиксов:

    <table class="hotkeys-table">
        <tr><th>Префикс</th><th>Действие</th></tr>
        <tr><td>G (Go)</td><td>перейти и сделать окно активным</td></tr>
        <tr><td>O (Open)</td><td>открыть и не делать окно активным</td></tr>
        <tr><td>C (Close)</td><td>закрыть активное окно</td></tr>
        <tr><td>C+A (Close+All)</td><td>закрыть все окна</td></tr>
        <tr><td>M (Maximize)</td><td>максимизировать активное окно</td></tr>
    </table>

    Сокращённые имена окон:

    <table class="hotkeys-table">
        <tr><th>Сокращение</th><th>Окно</th></tr>
        <tr><td>F</td><td>Files (Файлы)</td></tr>
        <tr><td>W</td><td>Workspace (Переменные)</td></tr>
        <tr><td>B</td><td>Blocks Library (Библиотека блоков)</td></tr>
        <tr><td>E</td><td>Editor (Редактор)</td></tr>
        <tr><td>M</td><td>Model (Модель)</td></tr>
        <tr><td>C</td><td>Command Window (Командная строка)</td></tr>
        <tr><td>D</td><td>Diagnostics (Диагностика)</td></tr>
        <tr><td>S</td><td>Settings (Настройки)</td></tr>
        <tr><td>P</td><td>Plots (Графики)</td></tr>
        <tr><td>A</td><td>Account (Личный кабинет)</td></tr>
    </table>

    Примеры навигации (префикс + сокращение):

    <table class="hotkeys-table">
        <tr><th>Комбинация</th><th>Действие</th></tr>
        <tr><td>G+F</td><td>перейти в Файлы (открыть и сделать активным)</td></tr>
        <tr><td>O+F</td><td>открыть Файлы (открыть, но не делать активным)</td></tr>
        <tr><td>C+F</td><td>закрыть Файлы</td></tr>
        <tr><td>M+F</td><td>максимизировать окно Файлы</td></tr>
        <tr><td>G+E</td><td>перейти в Редактор</td></tr>
        <tr><td>G+W</td><td>перейти в Переменные</td></tr>
        <tr><td>G+M</td><td>перейти в Модель</td></tr>
        <tr><td>G+C</td><td>перейти в Командную строку</td></tr>
    </table>

    Переключение между окнами: <strong>Tab</strong> (tab chasing)

    Управление вкладками:

    <table class="hotkeys-table">
        <tr><th>Комбинация</th><th>Действие</th></tr>
        <tr><td>T+←</td><td>предыдущая вкладка</td></tr>
        <tr><td>T+→</td><td>следующая вкладка</td></tr>
        <tr><td>T+N</td><td>новая вкладка</td></tr>
        <tr><td>T+d</td><td>закрыть вкладку</td></tr>
        <tr><td>T+D</td><td>закрыть все сохранённые вкладки</td></tr>
    </table>`
            }
        ]
    },
    4: {
        title: "Программирование на Julia",
        topics: [
            { name: "Базовые функции Julia", subtopics: ["Стандартная библиотека", "Математика", "Массивы"],
              text: "Базовый модуль Julia (<code>Base</code>) уже содержит огромный набор готовых функций для математики, работы со строками, массивами и файлами — их не нужно дополнительно подключать.<pre><code>arr = [3, 1, 2, 5, 4]\nsort(arr)       # [1, 2, 3, 4, 5]\nsum(arr)        # 15\nmaximum(arr)    # 5\nmap(x -> x^2, arr)  # [9, 1, 4, 25, 16]</code></pre>Полный справочник: <a href=\"https://engee.com/helpcenter/stable/ru/julia/base/base.html\" target=\"_blank\">Base — стандартная библиотека Julia</a>." },
            { name: "Распределённые вычисления", subtopics: ["Несколько процессов", "Параллельность", "Ускорение расчётов"],
              text: "Когда расчёт тяжёлый, его можно распараллелить между несколькими процессами и заметно ускорить. Julia предоставляет для этого встроенные средства распределённых вычислений:<pre><code>using Distributed\naddprocs(4)                       # добавить 4 рабочих процесса\n@everywhere f(x) = x^2\nresult = pmap(f, 1:100)           # параллельное отображение</code></pre>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/julia/manual/distributed-computing.html\" target=\"_blank\">Распределённые вычисления</a>." }
        ]
    },
    5: {
        title: "Библиотека компонентов",
        topics: [
            { name: "Поиск и добавление блоков на схему", subtopics: ["Палитра блоков", "Поиск по названию", "Drag & drop"],
              text: "Слева расположена библиотека компонентов, сгруппированная по категориям: источники сигналов, математические операции, приёмники, физические элементы и многое другое. Нужный блок можно найти через поиск по названию и перетащить мышкой на холст, после чего соединить его порты с другими блоками линиями связи." },
            { name: "Готовые библиотеки и категории", subtopics: ["Электрика", "Механика", "Сигналы и управление"],
              text: "Не нужно программировать с нуля — в стандартной поставке есть готовые библиотеки блоков для электроники, механики, гидравлики, систем управления и обработки сигналов. Каждый блок настраивается через панель свойств: задаются параметры, начальные условия и единицы измерения. Из таких блоков, как из конструктора, собирается модель любой сложности." }
        ]
    },
    6: {
        title: "Подсистемы (Subsystems)",
        topics: [
            { name: "Создание пользовательских подсистем", subtopics: ["Группировка блоков", "Порты входа/выхода", "Переиспользование"],
              text: "Подсистема — это способ свернуть группу блоков в один блок, чтобы схема оставалась читаемой. Выделите несколько блоков и выполните команду «Создать подсистему»: связи автоматически превратятся в порты входа и выхода. Готовую подсистему удобно переиспользовать в разных моделях." },
            { name: "Атомарная подсистема (Atomic)", subtopics: ["Единый блок", "Выполняется целиком", "Изоляция"],
              text: "Атомарная подсистема выполняется как единое целое за один шаг — её внутренние блоки не перемешиваются с внешними при планировании вычислений. Это важно для предсказуемости и при генерации кода.<br><br>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/base-lib-ports-and-subsystems/atomic-subsystem.html\" target=\"_blank\">Atomic Subsystem</a>." },
            { name: "Подсистема действия (Action)", subtopics: ["Условное выполнение", "If / Case", "Управление потоком"],
              text: "Подсистема действия выполняется только тогда, когда её активирует управляющий блок (например, <code>If</code> или <code>Switch Case</code>). Это аналог условного оператора в схеме: нужная ветвь логики срабатывает лишь при выполнении условия.<br><br>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/base-lib-ports-and-subsystems/action-subsystem.html\" target=\"_blank\">Action Subsystem</a>." },
            { name: "Управляемая подсистема (Enabled)", subtopics: ["Включение по сигналу", "Пауза и возобновление", "Управляющий вход"],
              text: "Управляемая подсистема работает только пока на её управляющем входе присутствует разрешающий сигнал. Когда сигнал пропадает — выполнение приостанавливается. Удобно для моделирования включаемых/выключаемых режимов работы устройства.<br><br>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/base-lib-ports-and-subsystems/enabled-subsystem.html\" target=\"_blank\">Enabled Subsystem</a>." }
        ]
    },
    7: {
        title: "Физическое моделирование (1D)",
        topics: [
            { name: "Принципы моделирования физических систем", subtopics: ["Физические связи", "Через / поток", "Без направления сигнала"],
              text: "Физическое (1D) моделирование описывает реальные устройства на языке их физики: электрические цепи, механику, гидравлику. В отличие от обычных сигналов, физические связи не имеют направления «вход-выход» — они передают пары величин (например, напряжение и ток, силу и скорость), что точно отражает законы сохранения.<br><br>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/getting-started-physmod/getting-started-physmod.html\" target=\"_blank\">Начало работы с физическим моделированием</a>." },
            { name: "Этапы построения физической модели", subtopics: ["Выбор домена", "Соединение элементов", "Решатель"],
              text: "Построение идёт по шагам: выбирается физический домен (электрика, механика и т. д.), на холст добавляются элементы (резистор, масса, пружина), они соединяются физическими связями, задаются параметры и единицы измерения, затем выбирается решатель и запускается расчёт.<br><br>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/getting-started-physmod/building-physmod-model.html\" target=\"_blank\">Построение физической модели</a>." },
            { name: "Создание физического компонента", subtopics: ["Свой элемент", "Уравнения", "Параметры и порты"],
              text: "Если готового элемента не хватает, можно описать собственный физический компонент, задав его уравнения, параметры и физические порты. Это позволяет моделировать нестандартные устройства, для которых нет блока в библиотеке.<br><br>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/engeemodel/creating-physical-component.html\" target=\"_blank\">Создание физического компонента</a>." },
            { name: "Единицы измерения языка моделирования", subtopics: ["СИ", "Автопроверка", "Согласование величин"],
              text: "Язык физического моделирования Engee строго следит за единицами измерения: метры, секунды, вольты, ньютоны и т. д. Если где-то перепутать единицы, среда сообщит об ошибке ещё до запуска — это исключает целый класс типичных ошибок.<br><br>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/engeemodel/engeemodel-units-of-measurement.html\" target=\"_blank\">Единицы измерения</a>." }
        ]
    },
    8: {
        title: "Пользовательские функции",
        intro: "В разделе «Пользовательские функции» базовой библиотеки блоков можно интегрировать собственный код на языках C или Julia, а также применять математические выражения для обработки сигналов. Эти блоки расширяют функциональность моделей за счёт добавления нового пользовательского функционала.",
        topics: [
            { name: "C Function", subtopics: ["Код на C", "Высокая скорость", "Интеграция с моделью"],
              text: "Блок <code>C Function</code> позволяет встроить в модель код на языке C. Это удобно, когда нужная логика уже написана на C или когда требуется максимальная скорость выполнения.<pre><code>// пример тела C Function\nvoid step(double in, double *out) {\n    *out = in * 2.0 + 1.0;\n}</code></pre>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/base-lib-user-defined-function/c-function.html\" target=\"_blank\">C Function</a>." },
            { name: "Engee Function", subtopics: ["Код на Julia", "Гибкость", "Доступ к Base"],
              text: "Блок <code>Engee Function</code> выполняет код на Julia прямо внутри модели. Это самый гибкий вариант: доступна вся мощь языка и стандартной библиотеки.<pre><code>function (u)\n    return sin(u) + 0.5 * u\nend</code></pre>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/base-lib-user-defined-function/engee-function.html\" target=\"_blank\">Engee Function</a>." },
            { name: "Применение выражения к вводу (Fcn)", subtopics: ["Математическая формула", "Без программирования", "Быстро"],
              text: "Блок применения выражения (<code>Fcn</code>) обрабатывает входной сигнал по заданной математической формуле — программировать функцию целиком не нужно, достаточно записать выражение, например <code>2*u + sin(u)</code>, где <code>u</code> — вход.<br><br>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/base-lib-user-defined-function/fcn.html\" target=\"_blank\">Применение выражения к вводу</a>." },
            { name: "FMU", subtopics: ["Стандарт FMI", "Импорт моделей", "Совместимость"],
              text: "Блок <code>FMU</code> подключает модели в формате FMI (Functional Mock-up Unit) — отраслевом стандарте обмена моделями между разными средами. Так в Engee можно использовать компоненты, подготовленные в других инструментах.<br><br>Подробнее: <a href=\"https://engee.com/helpcenter/stable/ru/base-lib-user-defined-function/fmu.html\" target=\"_blank\">FMU</a>." }
        ]
    },
    9: {
        title: "Решатели в Engee",
        intro: "Решатели — это инструменты для расчёта динамического поведения моделей Engee. Выбор решателя и его настроек существенно влияет на точность итогового решения и скорость его получения.",
        topics: [
            { name: "Начало работы с решателями", subtopics: ["Выбор решателя", "Шаг интегрирования", "Точность vs скорость"],
              text: "Решатель численно интегрирует уравнения модели во времени. Есть решатели с фиксированным и переменным шагом: первые предсказуемы по времени расчёта, вторые автоматически подбирают шаг для нужной точности. Настройки задаются в параметрах модели — баланс между точностью и скоростью выбирается под задачу." },
            { name: "Алгебраическая петля", subtopics: ["Циклическая зависимость", "Диагностика", "Как разорвать"],
              text: "Алгебраическая петля возникает, когда выход блока в тот же момент времени зависит сам от себя через цепочку связей без задержки. Engee обнаруживает такие петли и пытается их решить итеративно, но лучше разрывать их явно — например, добавлением блока задержки <code>Memory</code> или интегратора." },
            { name: "Локальные решатели для физических сетей", subtopics: ["Физические домены", "Отдельный решатель", "Жёсткие системы"],
              text: "Для физических сетей (электрика, механика, гидравлика) можно назначить отдельный — локальный — решатель, оптимизированный под уравнения конкретного домена. Это особенно полезно для «жёстких» систем, где общий решатель работал бы медленно или неустойчиво." }
        ]
    },
    10: {
        title: "Кейсы и практические примеры",
        button: { text: "Посмотреть больше примеров", url: "https://engee.com/helpcenter/stable/ru/interactive-scripts/examples.html" },
        topics: [
            { name: "Система дублирующих датчиков", subtopics: ["Конечный автомат", "Отказоустойчивость", "Резервирование"],
              text: "Пример показывает систему с дублирующими датчиками, где логика на конечном автомате переключается на резервный датчик при отказе основного. Классическая задача повышения надёжности в ответственных системах.<br><br>Открыть пример: <a href=\"https://engee.com/helpcenter/stable/ru/interactive-scripts/state_machines/dual_sensors.html\" target=\"_blank\">Система дублирующих датчиков</a>." },
            { name: "Имитация автоматической коробки передач", subtopics: ["Конечный автомат", "Логика переключения", "Автомобиль"],
              text: "Модель автоматической коробки передач: конечный автомат выбирает передачу в зависимости от скорости и нагрузки. Хороший пример моделирования логики управления реальным механизмом.<br><br>Открыть пример: <a href=\"https://engee.com/helpcenter/stable/ru/interactive-scripts/state_machines/car_demo.html\" target=\"_blank\">Коробка передач</a>." },
            { name: "Электроподъёмник стекла автомобиля", subtopics: ["Управление приводом", "Защита от защемления", "Конечный автомат"],
              text: "Пример моделирует стеклоподъёмник: логика управления электродвигателем с защитой от защемления. Сочетает физическую часть (привод) и логику управления.<br><br>Открыть пример: <a href=\"https://engee.com/helpcenter/stable/ru/interactive-scripts/state_machines/power_window.html\" target=\"_blank\">Электроподъёмник стекла</a>." },
            { name: "Соленоид с возвратной пружиной", subtopics: ["Физическое моделирование", "Электромагнетизм", "Механика"],
              text: "Физическая модель соленоида с возвратной пружиной: совместно рассчитываются электромагнитная и механическая части. Демонстрирует мультидоменное физическое моделирование.<br><br>Открыть пример: <a href=\"https://engee.com/helpcenter/stable/ru/interactive-scripts/physmod/Solenoid_with_Magnetic_Blocks.html\" target=\"_blank\">Соленоид с возвратной пружиной</a>." },
            { name: "Система отопления дома", subtopics: ["Теплофизика", "Регулятор", "Энергопотребление"],
              text: "Модель системы отопления дома: рассчитывается тепловой баланс помещения и работа регулятора, поддерживающего заданную температуру. Пример теплофизического моделирования с управлением.<br><br>Открыть пример: <a href=\"https://engee.com/helpcenter/stable/ru/interactive-scripts/physmod/house_heat_sys_chart.html\" target=\"_blank\">Система отопления дома</a>." }
        ]
    }
};

// ─── Авторизация (localStorage) ───
const AUTH_KEY = 'engee_users';
const SESSION_KEY = 'engee_session';

function getUsers() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY)) || []; }
    catch { return []; }
}
function saveUsers(users) { localStorage.setItem(AUTH_KEY, JSON.stringify(users)); }
function getSession() { return localStorage.getItem(SESSION_KEY); }
function setSession(email) { localStorage.setItem(SESSION_KEY, email); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }

let authMode = 'login'; // 'login' | 'register'

function setAuthMode(mode) {
    authMode = mode;
    const isReg = mode === 'register';
    document.getElementById('auth-title').textContent = isReg ? 'Регистрация' : 'Вход в аккаунт';
    document.getElementById('auth-submit-text').textContent = isReg ? 'Создать аккаунт' : 'Войти';
    document.getElementById('name-label').style.display = isReg ? 'block' : 'none';
    document.getElementById('auth-switch-text').textContent = isReg ? 'Уже есть аккаунт?' : 'Нет аккаунта?';
    document.getElementById('switch-auth-mode').textContent = isReg ? 'Войти' : 'Зарегистрироваться';
    document.getElementById('auth-error').style.display = 'none';
}

function showError(msg) {
    const el = document.getElementById('auth-error');
    el.textContent = msg;
    el.style.display = 'block';
}

function handleAuthSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('auth-email').value.trim().toLowerCase();
    const password = document.getElementById('auth-password').value;
    const users = getUsers();

    if (authMode === 'register') {
        const name = document.getElementById('auth-name').value.trim();
        if (!name) return showError('Введите имя');
        if (users.find(u => u.email === email)) return showError('Пользователь с таким email уже существует');
        users.push({ name, email, password });
        saveUsers(users);
        setSession(email);
    } else {
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) return showError('Неверный email или пароль');
        setSession(email);
    }
    closeAuthModal();
    applySessionUI();
}

function applySessionUI() {
    const logged = !!getSession();
    document.getElementById('sections').style.display = logged ? 'block' : 'none';
    // "Стартовые знания" остаётся на странице и после авторизации
    const startKnowledge = document.getElementById('start-knowledge');
    if (startKnowledge) startKnowledge.style.display = 'block';
    // Пункты меню, доступные только авторизованным
    document.querySelectorAll('.auth-only').forEach(el => {
        el.style.display = logged ? '' : 'none';
    });
    if (logged) {
        renderFavorites();
        renderNotes();
        document.getElementById('sections').scrollIntoView({ behavior: 'smooth' });
    }
}

// ─── Модальное окно статей (главная) ───
function openModal(articleId) {
    const article = articles[articleId];
    if (!article) return;
    document.getElementById('modal-content').innerHTML = article.content;
    document.getElementById('modal-overlay').classList.add('active');
    document.body.classList.add('modal-open');
}

// ─── Локальное хранилище "Избранное" ───
const FAV_KEY = 'engee_favorites';

function getFavorites() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; }
    catch { return []; }
}
function saveFavorites(ids) { localStorage.setItem(FAV_KEY, JSON.stringify(ids)); }
function isFav(cardId) { return getFavorites().includes(cardId); }

function toggleFav(cardId) {
    const favs = getFavorites();
    const idx = favs.indexOf(cardId);
    if (idx === -1) favs.push(cardId);
    else favs.splice(idx, 1);
    saveFavorites(favs);
    syncSaveButtons();
    renderFavorites();
}

// Поиск темы по идентификатору вида "sectionId-topicIndex"
function getTopicById(cardId) {
    const [sec, idx] = cardId.split('-');
    const section = sections[sec];
    if (!section) return null;
    const topic = section.topics[parseInt(idx)];
    if (!topic) return null;
    return { sectionId: sec, index: parseInt(idx), topic, sectionTitle: section.title };
}

// HTML одной карточки темы (используется и в модалке, и в Избранном)
function buildTopicCardHTML(sectionId, index, topic, opts = {}) {
    const cardId = `${sectionId}-${index}`;
    const saved = isFav(cardId);
    const anchorId = opts.idPrefix ? `id="${opts.idPrefix}${cardId}"` : '';
    const buttonHTML = topic.button
        ? `<a class="topic-link-btn" href="${topic.button.url}" target="_blank" rel="noopener">${topic.button.text}</a>`
        : '';
    return `
        <div class="topic-card" data-card-id="${cardId}" ${anchorId}>
            <h3 class="topic-name">${topic.name}</h3>
            <div class="topic-subs">
                ${topic.subtopics.map(s => `<span class="topic-sub">${s}</span>`).join('')}
            </div>
            <div class="topic-text">${topic.text}</div>
            <div class="topic-card-footer">
                ${buttonHTML}
                <button class="topic-save-btn ${saved ? 'saved' : ''}" data-card-id="${cardId}"
                        title="${saved ? 'Убрать из Избранного' : 'Сохранить в Избранное'}">
                    <img src="./icons/${saved ? 'unsave' : 'save'}.svg" alt="">
                </button>
            </div>
        </div>`;
}

// ─── Модальное окно разделов (лендинг) ───
function openSectionModal(sectionId) {
    const section = sections[sectionId];
    if (!section) return;
    const introHTML = section.intro ? `<p class="section-modal-intro">${section.intro}</p>` : '';
    const sectionBtnHTML = section.button
        ? `<div class="section-modal-footer"><a class="topic-link-btn big" href="${section.button.url}" target="_blank" rel="noopener">${section.button.text}</a></div>`
        : '';
    const html = `
        <h2 class="section-modal-title">${section.title}</h2>
        ${introHTML}
        <div class="topic-grid">
            ${section.topics.map((t, i) => buildTopicCardHTML(sectionId, i, t)).join('')}
        </div>
        ${sectionBtnHTML}`;
    document.getElementById('modal-content').innerHTML = html;
    document.getElementById('modal-overlay').classList.add('active');
    document.body.classList.add('modal-open');
}

// Привести все кнопки-закладки в DOM к актуальному состоянию хранилища
function syncSaveButtons() {
    const favs = getFavorites();
    document.querySelectorAll('.topic-save-btn').forEach(btn => {
        const id = btn.getAttribute('data-card-id');
        const saved = favs.includes(id);
        btn.classList.toggle('saved', saved);
        btn.title = saved ? 'Убрать из Избранного' : 'Сохранить в Избранное';
        const img = btn.querySelector('img');
        if (img) img.src = `./icons/${saved ? 'unsave' : 'save'}.svg`;
    });
}

// ─── Отрисовка панели "Избранное" ───
function renderFavorites() {
    const nav = document.getElementById('favorites-nav');
    const content = document.getElementById('favorites-content');
    const empty = document.getElementById('favorites-empty');
    const count = document.getElementById('favorites-count');
    if (!nav || !content) return;

    const favs = getFavorites().filter(id => getTopicById(id));
    if (count) count.textContent = favs.length;

    if (favs.length === 0) {
        nav.innerHTML = '';
        content.innerHTML = '';
        if (empty) empty.style.display = 'block';
        return;
    }
    if (empty) empty.style.display = 'none';

    // Навигация по сохранённым подтемам (якорные ссылки)
    nav.innerHTML = favs.map(id => {
        const t = getTopicById(id);
        return `<a class="favorites-nav-link" href="#fav-card-${id}">${t.topic.name}</a>`;
    }).join('');

    // Сами сохранённые блоки
    content.innerHTML = favs.map(id => {
        const t = getTopicById(id);
        return buildTopicCardHTML(t.sectionId, t.index, t.topic, { idPrefix: 'fav-card-' });
    }).join('');
}

// ─── Мои заметки (localStorage) ───
const NOTES_KEY = 'engee_notes';

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function getNotes() {
    try { return JSON.parse(localStorage.getItem(NOTES_KEY)) || []; }
    catch { return []; }
}
function saveNotes(notes) { localStorage.setItem(NOTES_KEY, JSON.stringify(notes)); }

function deleteNote(id) {
    saveNotes(getNotes().filter(n => n.id !== id));
    renderNotes();
}

// HTML содержимого заметки из её блоков
function renderNoteBody(blocks) {
    return (blocks || []).map(b => {
        if (b.type === 'text') return `<p>${escapeHtml(b.value).replace(/\n/g, '<br>')}</p>`;
        if (b.type === 'code') return `<pre><code>${escapeHtml(b.value)}</code></pre>`;
        if (b.type === 'image') return `<img class="note-image" src="${b.value}" alt="">`;
        return '';
    }).join('');
}

// Отрисовка панели "Мои заметки"
function renderNotes() {
    const content = document.getElementById('notes-content');
    const empty = document.getElementById('notes-empty');
    const count = document.getElementById('notes-count');
    if (!content) return;

    const notes = getNotes();
    if (count) count.textContent = notes.length;

    if (notes.length === 0) {
        content.innerHTML = '';
        if (empty) empty.style.display = 'block';
        return;
    }
    if (empty) empty.style.display = 'none';

    content.innerHTML = notes.map(note => `
        <div class="topic-card note-card" data-note-id="${note.id}">
            <h3 class="topic-name">${escapeHtml(note.title) || 'Без названия'}</h3>
            <div class="topic-text">${renderNoteBody(note.blocks)}</div>
            <div class="topic-card-footer note-card-footer">
                <button class="note-edit-btn" data-note-id="${note.id}">Изменить</button>
                <button class="note-delete-btn" data-note-id="${note.id}" title="Удалить заметку">
                    <img src="./icons/close.svg" alt="">
                </button>
            </div>
        </div>
    `).join('');
}

// ─── Редактор заметки ───
let editingNoteId = null; // null => создание новой

function noteEditorBlockHTML(type, value = '') {
    if (type === 'image') {
        const preview = value
            ? `<div class="note-edit-image-preview"><img src="${value}" alt=""></div>`
            : `<label class="note-edit-image-label">Выберите изображение
                   <input type="file" accept="image/*" class="note-edit-image-input">
               </label>`;
        return `
            <div class="note-edit-block" data-block-type="image" data-value="${value}">
                ${preview}
                <button type="button" class="note-block-remove" title="Удалить блок">×</button>
            </div>`;
    }
    const placeholder = type === 'code' ? 'Вставьте код…' : 'Введите текст…';
    const cls = type === 'code' ? 'note-edit-code' : 'note-edit-text';
    return `
        <div class="note-edit-block" data-block-type="${type}">
            <textarea class="${cls}" placeholder="${placeholder}">${escapeHtml(value)}</textarea>
            <button type="button" class="note-block-remove" title="Удалить блок">×</button>
        </div>`;
}

function addEditorBlock(type, value = '') {
    const wrap = document.getElementById('note-blocks');
    wrap.insertAdjacentHTML('beforeend', noteEditorBlockHTML(type, value));
}

function openNoteModal(noteId = null) {
    editingNoteId = noteId;
    const titleInput = document.getElementById('note-title-input');
    const blocksWrap = document.getElementById('note-blocks');
    const modalTitle = document.getElementById('note-modal-title');
    const saveBtn = document.getElementById('note-save-btn');
    blocksWrap.innerHTML = '';

    if (noteId) {
        const note = getNotes().find(n => n.id === noteId);
        modalTitle.textContent = 'Изменить заметку';
        saveBtn.textContent = 'Сохранить';
        titleInput.value = note ? note.title : '';
        (note ? note.blocks : []).forEach(b => addEditorBlock(b.type, b.value));
    } else {
        modalTitle.textContent = 'Новая заметка';
        saveBtn.textContent = 'Создать';
        titleInput.value = '';
        addEditorBlock('text'); // одно текстовое поле по умолчанию
    }

    document.getElementById('note-overlay').classList.add('active');
    document.body.classList.add('modal-open');
}

function closeNoteModal() {
    document.getElementById('note-overlay').classList.remove('active');
    document.body.classList.remove('modal-open');
}

// Собрать заметку из редактора
function collectNoteFromEditor() {
    const title = document.getElementById('note-title-input').value.trim();
    const blocks = [];
    document.querySelectorAll('#note-blocks .note-edit-block').forEach(el => {
        const type = el.getAttribute('data-block-type');
        if (type === 'image') {
            const val = el.getAttribute('data-value');
            if (val) blocks.push({ type: 'image', value: val });
        } else {
            const val = el.querySelector('textarea').value;
            if (val.trim()) blocks.push({ type, value: val });
        }
    });
    return { title, blocks };
}

function handleSaveNote() {
    const { title, blocks } = collectNoteFromEditor();
    if (!title && blocks.length === 0) { closeNoteModal(); return; }
    const notes = getNotes();
    if (editingNoteId) {
        const note = notes.find(n => n.id === editingNoteId);
        if (note) { note.title = title; note.blocks = blocks; }
    } else {
        notes.push({ id: 'n' + Date.now(), title, blocks });
    }
    saveNotes(notes);
    renderNotes();
    closeNoteModal();
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
    document.body.classList.remove('modal-open');
}
function openAuthModal() {
    setAuthMode('login');
    document.getElementById('auth-overlay').classList.add('active');
    document.body.classList.add('modal-open');
}
function closeAuthModal() {
    document.getElementById('auth-overlay').classList.remove('active');
    document.body.classList.remove('modal-open');
}

document.addEventListener('DOMContentLoaded', () => {
    // Статьи на главной
    document.querySelectorAll('.knowledge-cell').forEach(cell => {
        const btn = cell.querySelector('.knowledge-button');
        if (btn) btn.addEventListener('click', e => {
            e.stopPropagation();
            openModal(parseInt(cell.getAttribute('data-knowledge')));
        });
    });

    // Карточки разделов (после авторизации)
    document.querySelectorAll('.section-cell').forEach(cell => {
        const btn = cell.querySelector('.section-button');
        if (btn) btn.addEventListener('click', e => {
            e.stopPropagation();
            openSectionModal(parseInt(cell.getAttribute('data-section')));
        });
    });

    // Закрытие модальных
    const modalOverlay = document.getElementById('modal-overlay');
    const authOverlay = document.getElementById('auth-overlay');
    document.getElementById('modal-close').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
    document.querySelector('.auth-close').addEventListener('click', closeAuthModal);
    authOverlay.addEventListener('click', e => { if (e.target === authOverlay) closeAuthModal(); });
    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        if (modalOverlay.classList.contains('active')) closeModal();
        if (authOverlay.classList.contains('active')) closeAuthModal();
    });

    // Иконка профиля: вход или выход
    document.getElementById('profile-btn').addEventListener('click', () => {
        if (getSession()) {
            if (confirm('Выйти из аккаунта?')) {
                clearSession();
                applySessionUI();
            }
        } else {
            openAuthModal();
        }
    });

    // Форма авторизации
    document.getElementById('auth-form').addEventListener('submit', handleAuthSubmit);
    document.getElementById('switch-auth-mode').addEventListener('click', e => {
        e.preventDefault();
        setAuthMode(authMode === 'login' ? 'register' : 'login');
    });

    // Мобильное меню
    const menuCheckbox = document.getElementById('menu');
    document.querySelectorAll('.menu-list .item').forEach(link => {
        link.addEventListener('click', () => { if (menuCheckbox) menuCheckbox.checked = false; });
    });

    // Кнопки-закладки "Сохранить в Избранное" (делегирование событий)
    document.addEventListener('click', e => {
        const saveBtn = e.target.closest('.topic-save-btn');
        if (saveBtn) {
            e.preventDefault();
            e.stopPropagation();
            toggleFav(saveBtn.getAttribute('data-card-id'));
        }
    });

    // Раскрывающаяся панель "Избранное"
    const favToggle = document.getElementById('favorites-toggle');
    const favPanel = document.getElementById('favorites-panel');
    if (favToggle && favPanel) {
        favToggle.addEventListener('click', () => {
            const open = favPanel.classList.toggle('open');
            favToggle.classList.toggle('open', open);
            favToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }

    // Клик по ссылке "Избранное" в шапке — раскрыть панель и прокрутить
    const navFav = document.getElementById('nav-favorites');
    if (navFav && favPanel && favToggle) {
        navFav.addEventListener('click', () => {
            if (!favPanel.classList.contains('open')) favToggle.click();
        });
    }

    // Раскрывающаяся панель "Мои заметки"
    const notesToggle = document.getElementById('notes-toggle');
    const notesPanel = document.getElementById('notes-panel');
    if (notesToggle && notesPanel) {
        notesToggle.addEventListener('click', () => {
            const open = notesPanel.classList.toggle('open');
            notesToggle.classList.toggle('open', open);
            notesToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }

    // Клик по ссылке "Мои заметки" в шапке — раскрыть панель и прокрутить
    const navNotes = document.getElementById('nav-notes');
    if (navNotes && notesPanel && notesToggle) {
        navNotes.addEventListener('click', () => {
            if (!notesPanel.classList.contains('open')) notesToggle.click();
        });
    }

    // Кнопка "Создать заметку"
    const createBtn = document.getElementById('notes-create-btn');
    if (createBtn) createBtn.addEventListener('click', () => openNoteModal(null));

    // Редактор заметки: панель инструментов
    document.querySelectorAll('.note-tool-btn').forEach(btn => {
        btn.addEventListener('click', () => addEditorBlock(btn.getAttribute('data-add')));
    });

    // Редактор заметки: удаление блока и выбор изображения (делегирование)
    const noteBlocks = document.getElementById('note-blocks');
    if (noteBlocks) {
        noteBlocks.addEventListener('click', e => {
            const rm = e.target.closest('.note-block-remove');
            if (rm) rm.closest('.note-edit-block').remove();
        });
        noteBlocks.addEventListener('change', e => {
            const input = e.target.closest('.note-edit-image-input');
            if (!input || !input.files[0]) return;
            const block = input.closest('.note-edit-block');
            const reader = new FileReader();
            reader.onload = () => {
                block.setAttribute('data-value', reader.result);
                block.querySelector('.note-edit-image-label').outerHTML =
                    `<div class="note-edit-image-preview"><img src="${reader.result}" alt=""></div>`;
            };
            reader.readAsDataURL(input.files[0]);
        });
    }

    // Сохранение и закрытие модалки заметки
    document.getElementById('note-save-btn').addEventListener('click', handleSaveNote);
    document.getElementById('note-close').addEventListener('click', closeNoteModal);
    const noteOverlay = document.getElementById('note-overlay');
    noteOverlay.addEventListener('click', e => { if (e.target === noteOverlay) closeNoteModal(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && noteOverlay.classList.contains('active')) closeNoteModal();
    });

    // Изменение / удаление заметок (делегирование)
    document.addEventListener('click', e => {
        const editBtn = e.target.closest('.note-edit-btn');
        if (editBtn) { openNoteModal(editBtn.getAttribute('data-note-id')); return; }
        const delBtn = e.target.closest('.note-delete-btn');
        if (delBtn && confirm('Удалить заметку?')) deleteNote(delBtn.getAttribute('data-note-id'));
    });

    renderFavorites();
    renderNotes();
    applySessionUI();
});
