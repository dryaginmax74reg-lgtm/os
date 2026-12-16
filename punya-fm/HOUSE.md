# Дом · карта разработки

12 зон · 106 сцен · 15 переходов · 12 историй · 64 слоёв · 35 звуков · 14 секретов.
В прежнем date.html есть адаптации для 18 из 96 действий. В air.html подключено 96 обработчиков. Подтверждено по полному протоколу 0.

## Истории

Знак + означает параллельное исполнение с общей точкой завершения.

- **A · Доброе утро** — 1.3 → make_coffee → 1.4 → 1.5 → (1.7 по возможности)
- **B · Самокат** — 11.1 → 11.2 → 8.6 → 11.4 → 2.9 → 2.4 → dinner
- **C · Цветы** — 11.5 → 8.7 → flower_depart → vase → 3.10
- **D · Записываем хит** — 4.1 → 4.4 → 4.5 + 4.6 → 4.7 → 4.9
- **E · Киновечер** — popcorn + choose_movie → 3.4 → 3.1 → (3.5 по возможности)
- **F · Зимнее приключение** — 8.3 → 9.2 → 9.3 → undress_pair → tea
- **G · Свидание** — 8.3 → 12.3 → 12.2 → 12.4 → 12.5 → away_wait → return_tram → 12.6
- **H · Виниловый вечер** — 6.1 → 6.2 → 6.3 → 6.5
- **I · Секретный эфир** — 5.4 → 5.5 → 5.7
- **J · Вечер у огня** — 10.1 → 10.2 → 10.3 → extinguish
- **K · Путешествие** — pack → 8.9 → 8.10 → board_car
- **L · Сладких снов** — finish_movie → 7.3 → 1.8 → (1.2 по возможности)

## bedroom · 2172 × 724

Слои — blanket, book, coffee_cup, slippers, luggage, bed_foot_occluder

Сцены и переходы

- 1.1 · Оба спят, лёгкое дыхание · breathe
- 1.2 · кошка спит в ногах, меняет позу · cat_curl, breathe
- 1.3 · Максим просыпается, потягивается, надевает тапочки, выходит · wake, stretch, rise, dress, walk
- 1.4 · Даша просыпается, садится, потягивается · wake, stretch
- 1.5 · Максим приносит кофе Даше · carry, handoff
- 1.6 · Даша читает перед сном · read
- 1.7 · кошка запрыгивает на кровать рядом с Дашей · jump
- 1.8 · оба ложатся, выключают лампу · press, sit, lie, breathe
- pack · pack · open, place, close

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-001 | curtains · drag | Открыть шторы, изменить свет | local | cloth | привязать | Шторы 530,495 |
| INT-002 | lamp · hold | Плавно изменить яркость | local | switch | размечено | Лампа 606,540 |
| INT-003 | cat · stroke | Мурлыканье и смена позы | local | cat_purr | по позе | Активная кошка в обеих историях |
| INT-004 | bed · drag | Сместить край одеяла | local | cloth | размечено | — |
| INT-005 | book · swipe | Листать книгу, найти послание | local | paper | размечено | — |
| INT-006 | coffee_cup · tap | Запрос утреннего кофе | A | cup | размечено | Талон 06 на чашке |
| INT-007 | bedside_letter · tap | Открыть голосовое письмо | media:voice | paper | привязать | Конверт 490,563 |
| INT-008 | bed · press | Мягко деформировать подушку | local | cloth | размечено | — |

## bathroom · 1774 × 887

Слои — bath, toothbrush_left, toothbrush_right

Сцены и переходы

- 7.1 · Даша делает уход · groom
- 7.2 · Максим чистит зубы · grasp, brush, place
- 7.3 · собираются вместе · groom
- 7.4 · Даша сушит волосы · grasp, operate, place
- 7.5 · Максим набирает ванну · operate, wait
- 7.6 · Даша отдыхает в пене · sit, bathe
- 7.7 · кошка наблюдает за водой · sniff, wait

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-049 | mirror · swipe | Протереть конденсат | local | wipe | размечено | — |
| INT-050 | sink · rotate | Регулировать поток | local | water | размечено | — |
| INT-051 | bath · tap | Лопнуть пузырьки | local | bubble | размечено | — |
| INT-052 | bath · swipe | Создать круги на воде | local | water | размечено | — |
| INT-053 | bathroom_stations · press | Нажать дозатор | local | switch | размечено | — |
| INT-054 | hairdryer · hold | Поток воздуха | local | dryer | нет графики | — |
| INT-055 | candle · tap | Изменить мягкий свет | local | switch | привязать | — |
| INT-056 | cat · stroke | Осторожная реакция кошки | local | cat_purr | по позе | — |

## kitchen · 2024 × 777

Слои — dining_set, cat_bowls, coffee_cup, tea_cup, cooking_pot, counter_front

Сцены и переходы

- 2.1 · Максим готовит завтрак на сковороде · grasp, stir, operate, release
- 2.2 · Даша наливает кофе · grasp, pour, place
- 2.3 · оба завтракают · sit, eat, drink
- 2.4 · Максим готовит романтический ужин · grasp, stir, operate, release
- 2.5 · Даша пробует еду · grasp, taste, release
- 2.6 · готовят вместе, передают ингредиенты · grasp, handoff, stir, release
- 2.7 · кошка ест и пьёт · cat_gait, cat_eat
- 2.8 · Даша выбирает вкусняшки в холодильнике · open, search, close
- 2.9 · Максим разбирает Самокат · open, unpack, place
- 2.10 · оба танцуют · dance
- make_coffee · prepare_coffee · grasp, operate, pour
- dinner · eat · sit, eat, drink
- popcorn · prepare · operate, grasp
- tea · drink · grasp, drink, place

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-009 | coffee_machine · hold | Приготовить кофе | A | coffee | размечено | Кофеварка 645,421 |
| INT-010 | fridge · drag | Открыть дверцу | local | door | размечено | Холодильник 488,417 |
| INT-011 | pan · rotate | Наклонить сковороду | local | sizzle | нет графики | — |
| INT-012 | coffee_cup · rotate | Перемешать ложкой | local | cup | размечено | — |
| INT-013 | cat_bowls · drag | Насыпать корм | 2.7 | kibble | размечено | — |
| INT-014 | ingredients · drag | Подготовить совместную готовку | 2.6 | food | оценка | — |
| INT-015 | grocery_bag · tap | Разобрать полученный пакет | 2.9 | paper | нет графики | — |
| INT-016 | tea_cups · sequence | Расставить две чашки | local | cup | размечено | — |

## living · 2172 × 724

Слои — cat, coffee_table, tree, fire, sofa_front

Сцены и переходы

- 3.1 · Оба смотрят фильм под пледом · sit, watch
- 3.2 · Максим играет в PlayStation · operate
- 3.3 · Даша с телефоном на диване · sit, operate
- 3.4 · Максим приносит попкорн и садится · carry, place, sit
- 3.5 · кошка запрыгивает между ними · jump
- 3.6 · настольная игра вдвоём · operate
- 3.7 · Даша украшает ёлку · grasp, reach, place
- 3.8 · Максим вешает гирлянду · grasp, reach, place
- 3.9 · кошка играет с игрушкой ёлки · cat_play
- 3.10 · объятия на диване · hug
- vase · place · place
- choose_movie · select · operate
- finish_movie · stop · press, rise

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-017 | tv · tap | Открыть личное видео | media:video | switch | размечено | Домашнее кино у кресла 1127,419 |
| INT-018 | blanket · drag | Разложить плед | local | cloth | размечено | — |
| INT-019 | console · tap | Запрос игры | 3.2 | switch | оценка | — |
| INT-020 | board_game · flick | Бросить кубик | 3.6 | dice | размечено | — |
| INT-021 | ornament · flick | Раскачать игрушку | 3.9 | chime | оценка | — |
| INT-022 | garland · tap | Изменить световой режим | local | switch | оценка | — |
| INT-023 | sofa · press | Деформация подушки | local | cloth | размечено | — |
| INT-024 | vase · tap | Осмотреть букет и доступное послание | media:voice | paper | размечено | — |

## vinyl · 2172 × 724

Слои — turntable, record_display, record_stack, chair, console_front

Сцены и переходы

- 6.1 · Даша перебирает пластинки · reach, search
- 6.2 · Максим достаёт пластинку · open, unpack, place
- 6.3 · кладёт на проигрыватель, опускает иглу · grasp, place, operate
- 6.4 · Даша слушает в кресле · listen
- 6.5 · медленный танец вдвоём · dance
- 6.6 · Максим дарит пластинку · handoff
- 6.7 · Даша рассматривает обложку · grasp, read, release
- 6.8 · кошка спит в кресле · cat_curl, breathe

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-041 | record_collection · swipe | Листать пластинки | local | paper | размечено | — |
| INT-042 | record · drag | Установить пластинку | 6.3 | vinyl | размечено | — |
| INT-043 | turntable · drag | Опустить иглу | 6.3 | vinyl | размечено | — |
| INT-044 | turntable · rotate | Изменить визуальную скорость диска | local | switch | размечено | — |
| INT-045 | record_cover · tap | Перевернуть обложку с фото | media:album | paper | размечено | — |
| INT-046 | vinyl_chair · press | Мягкая деформация кресла | local | cloth | размечено | — |
| INT-047 | turntable · hold | Остановить воспроизведение | local | switch | размечено | — |
| INT-048 | record_collection · sequence | Найти любимый плейлист | media:playlist | paper | размечено | — |

## music · 1774 × 887

Слои — guitar_acoustic, guitar_electric, vocal_mic, piano_bench, desk_chair, piano_front

Сцены и переходы

- 4.1 · Максим пишет музыку в FL Studio · sit, operate, listen
- 4.2 · играет на MIDI-клавиатуре · operate
- 4.3 · слушает трек в наушниках, кивает · listen
- 4.4 · Даша приходит слушать трек · walk, sit
- 4.5 · поёт в микрофон · sing
- 4.6 · Максим записывает вокал · operate, listen
- 4.7 · слушают результат вместе · listen
- 4.8 · Максим играет диджейский сет · operate, listen
- 4.9 · Даша танцует · dance
- 4.10 · кошка запрыгивает на стол · jump

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-025 | midi · tap | Играть оригинальные отдельные ноты | local | note | размечено | Шесть клавиш пианино утром |
| INT-026 | midi · sequence | Играть ритм на пэдах при наличии слоя | local | pad | размечено | — |
| INT-027 | dj_deck · rotate | Изменить фильтр разрешённой петли | local | switch | размечено | — |
| INT-028 | dj_deck · drag | Смешать разрешённые петли | local | switch | размечено | — |
| INT-029 | headphones · tap | Открыть любимый плейлист | media:playlist | switch | нет графики | Музыкальная комната 1104,560 |
| INT-030 | vocal_mic · tap | Запрос совместной записи | D | switch | размечено | — |
| INT-031 | workstation · tap | Переключить демонстрационные дорожки | local | switch | размечено | — |
| INT-032 | speakers · rotate | Изменить громкость | local | switch | размечено | — |

## radio · 1774 × 887

Слои — chair_left, chair_right, radio_mic, guest_mic, desk_front, on_air_lit

Сцены и переходы

- 5.1 · Максим ведёт эфир · speak, operate
- 5.2 · настраивает оборудование · operate
- 5.3 · читает семейные новости · grasp, read, release
- 5.4 · записывает секретное послание · operate, listen
- 5.5 · Даша приходит как гость · walk, sit
- 5.6 · совместный эфир · speak, operate
- 5.7 · Даша слушает запись в наушниках · listen
- 5.8 · Максим включает ON AIR · press
- radio_off · toggle · press

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-033 | radio_console · rotate | Настроить частоту | local | radio_noise | размечено | Приёмник 703,245 |
| INT-034 | radio_mic · tap | Открыть радиомодуль | local | switch | размечено | — |
| INT-035 | radio_headphones · tap | Прослушать послание | media:voice | switch | размечено | — |
| INT-036 | radio_console · drag | Перемотать доступную запись | local | tape | размечено | — |
| INT-037 | on_air · tap | Запрос эфира | 5.1 | switch | размечено | — |
| INT-038 | news_sheet · tap | Развернуть семейные новости из альбома | media:album | paper | размечено | Альбом на полке 765,268 |
| INT-039 | guest_mic · tap | Запрос совместного эфира | 5.6 | switch | размечено | — |
| INT-040 | radio_console · sequence | Найти секретную частоту | media:voice | radio_noise | размечено | — |

## entry · 1774 × 887

Слои — coats, luggage, boots, umbrellas, arch_pier_occluder, hall_door_leaf, front_door_leaf

Сцены и переходы

- 8.1 · Максим надевает куртку и обувь · dress
- 8.2 · Даша поправляет одежду у зеркала · dress
- 8.3 · собираются на свидание · dress
- 8.4 · Максим возвращается и снимает куртку · undress
- 8.5 · Даша встречает объятиями · hug
- 8.6 · Максим принимает продукты · handoff
- 8.7 · Даша получает цветы · handoff
- 8.8 · кошка встречает хозяев · cat_gait, sniff
- 8.9 · Максим берёт чемоданы · grasp, carry
- 8.10 · оба выходят с чемоданами · carry, walk, open, walk
- undress_pair · undress · undress

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-057 | front_door · drag | Открыть дверь при свободном проходе | local | door | размечено | — |
| INT-058 | keys · tap | Звон ключей | local | keys | привязать | Ключи в мастерской 1193,253 |
| INT-059 | coat · flick | Покачать одежду | local | cloth | размечено | — |
| INT-060 | mirror · swipe | Протереть зеркало | local | wipe | размечено | — |
| INT-061 | shoes · drag | Выровнять пару | local | step | размечено | — |
| INT-062 | luggage · tap | Раскрыть чемодан, запрос поездки | K | zip | размечено | — |
| INT-063 | bouquet · tap | Осмотреть полученный букет | local | paper | нет графики | — |
| INT-064 | cat · stroke | Погладить встречающую кошку | local | cat_purr | по позе | — |

## yard_left · 1672 × 941

Слои — snowman, bird, bench, partial_tram, fence_front_left

Сцены и переходы

- 9.1 · Максим чистит снег · grasp, shovel
- 9.2 · Даша лепит снеговика · build
- 9.3 · снежки вдвоём · build, throw
- 9.4 · Максим украшает уличную ёлку · grasp, reach, place
- 9.5 · горячие напитки вдвоём · grasp, drink, place
- 9.6 · совместное фото · pose, press
- 9.7 · птицы прилетают к кормушке · fly, land, peck, fly
- 9.8 · Даша насыпает корм · grasp, pour, place

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-065 | snow · swipe | Оставить след | local | snow | оценка | — |
| INT-066 | snow · flick | Скатать и бросить снежок | local | snow | оценка | — |
| INT-067 | snowman · drag | Поправить шарф | local | cloth | размечено | — |
| INT-068 | birdseed · drag | Насыпать корм | 9.8 | kibble | нет графики | — |
| INT-069 | outdoor_tree · flick | Стряхнуть снег | local | snow | размечено | — |
| INT-070 | garland_outdoor · tap | Волна света | local | switch | оценка | Гирлянда во дворе |
| INT-071 | camera · tap | Запрос совместного снимка | 9.6 | camera | нет графики | — |
| INT-072 | outdoor_cups · tap | Запрос горячих напитков | 9.5 | cup | нет графики | Кофе на скамейке |

## yard_right · 1672 × 941

Слои — fire_bowl, swing_seat, swing_rope_left, swing_rope_right, fence_front_left

Сцены и переходы

- 10.1 · Максим приносит дрова · grasp, carry
- 10.2 · разжигает очаг · ignite
- 10.3 · оба сидят у огня с пледами · sit, wait
- 10.4 · Даша на качелях · sit, swing
- 10.5 · Максим раскачивает Дашу · push, swing
- 10.6 · смотрят на звёзды · watch
- 10.7 · Даша гуляет между деревьями · walk
- 10.8 · Максим прячет подарок · carry, place
- 10.9 · Даша находит и открывает подарок · search, grasp, open
- extinguish · extinguish · extinguish

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-073 | swing · flick | Раскачать качели | local | creak | размечено | — |
| INT-074 | firewood · drag | Подготовить дрова | 10.1 | wood | размечено | — |
| INT-075 | hearth · hold | Запрос розжига | 10.2 | fire | размечено | — |
| INT-076 | outdoor_blankets · drag | Разложить плед | local | cloth | размечено | — |
| INT-077 | garden_tree · flick | Покачать ветку | local | leaves | привязать | — |
| INT-078 | sky · sequence | Соединить звёзды | local | chime | оценка | — |
| INT-079 | garden_path · swipe | Волна света фонарей | local | switch | оценка | — |
| INT-080 | gift · tap | Открыть подготовленный подарок | 10.9 | paper | нет графики | — |

## street · 2172 × 724

Слои — cyclist, car, partial_tram, archive_pier_left

Сцены и переходы

- 11.1 · Курьер Самоката приезжает на велосипеде с фирменной сумкой · mount, cycle, dismount
- 11.2 · останавливается, берёт пакет, проходит калитку, звонит · grasp, carry, walk, open, close, press
- 11.3 · Максим принимает пакет и идёт на кухню · handoff, carry, walk
- 11.4 · курьер возвращается к велосипеду, уезжает · walk, mount, cycle
- 11.5 · курьер цветов приходит с букетом, звонит · carry, walk, open, close, press
- 11.6 · Даша получает и заносит букет · handoff, carry, walk
- 11.7 · почтальон кладёт письмо в ящик · carry, handoff
- 11.8 · Максим забирает письмо · open, grasp, close
- 11.9 · прохожий гуляет с собакой, собака останавливается у дерева · walk, sniff, wait, walk
- 11.10 · дворник чистит тротуар · grasp, shovel
- 11.11 · автомобиль забирает пару на свидание · walk, board
- 11.12 · пара возвращается · alight, walk
- board_car · board · board, drive
- flower_depart · leave · walk

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-081 | mailbox · drag | Открыть ящик с воспоминанием | media:album | door | размечено | — |
| INT-082 | gate · drag | Открыть калитку | local | door | размечено | — |
| INT-083 | bicycle · rotate | Вращать колесо стоящего велосипеда | local | wheel | размечено | — |
| INT-084 | doorbell · tap | Позвонить без создания курьера | local | bell | нет графики | Звонок 785,800 |
| INT-085 | dog · tap | Реакция собаки прохожего | local | dog | по позе | — |
| INT-086 | sidewalk · swipe | Смахнуть снег | local | snow | оценка | — |
| INT-087 | car · tap | Запрос поездки при доступности | 11.11 | car | нет графики | — |
| INT-088 | letter · drag | Поместить доступное письмо в ящик | local | paper | нет графики | — |

## tram · 1672 × 941

Слои — passenger, platform_edge_occluder, tram_body, tram_pole, tram_closed_leaf_left, tram_closed_leaf_right

Сцены и переходы

- 12.1 · Проезжает · drive
- 12.2 · останавливается, открывает двери · vehicle_stop, open
- 12.3 · пара идёт к остановке · walk
- 12.4 · садится · board
- 12.5 · двери закрываются, трамвай уезжает · close, drive
- 12.6 · пара возвращается и идёт домой · alight, walk
- away_wait · offscreen_wait · wait
- return_tram · stop · vehicle_stop, open

| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |
|---|---|---|---|---|---|---|
| INT-089 | tram · tap | Сопровождать камерой | local | tram | размечено | — |
| INT-090 | tram_stop · tap | Запрос поездки | G | tram | размечено | Остановка в вечерней истории |
| INT-091 | tram_doors · tap | Запрос посадки при остановке | 12.4 | door | размечено | — |
| INT-092 | tram_window · swipe | Протереть окно | local | wipe | привязать | — |
| INT-093 | tram_ticket · tap | Перевернуть билет с фото | media:album | paper | привязать | — |
| INT-094 | tram_rail · drag | Упругое движение поручня | local | creak | привязать | — |
| INT-095 | tram_bell · tap | Сигнал только при остановке | local | bell | привязать | Звонок в движущемся трамвае |
| INT-096 | tram_seat · tap | Запрос совместной поездки | G | tram | привязать | — |

## Секреты · условия для проверки

- SEC-01 · INT-006 · curtains opened; story A eligible
- SEC-02 · INT-003 · cat receptive
- SEC-03 · INT-040 · available voice recording
- SEC-04 · INT-048 · playlist available
- SEC-05 · INT-049 · mirror fogged
- SEC-06 · INT-070 · night; star pattern
- SEC-07 · INT-073 · album available
- SEC-08 · INT-030 · story D eligible
- SEC-09 · INT-093 · album available
- SEC-10 · INT-072 · gift prepared and story eligible
- SEC-11 · INT-065 · heart gesture on snow
- SEC-12 · INT-017 · video available
- SEC-13 · INT-002 · night; quiet room
- SEC-14 · INT-016 · two valid cup anchors

## Исторические расхождения в date.html

INT-006 · Развести секрет и запрос A

INT-058 · Перенести ключи из мастерской в прихожую

INT-095 · Разрешить сигнал только на остановке

