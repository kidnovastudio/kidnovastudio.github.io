/*
  Kidnova products
  ----------------
  To add a new product, copy one block { ... }, paste it at the end of the list, and change:
    title  : product name shown on the site
    page   : the product's own page on this site (folder name + "/")
    note   : one short line under the name
    price  : price shown on the card, e.g. "$3.99"
    type   : "digital"  (Etsy printable)   or   "printed"  (Amazon KDP paperback)   or   "game"  (online game on Gumroad)
    image  : link to the product photo
    link   : link to the product page on Etsy or Amazon
  Don't forget the comma between blocks.
*/

const PRODUCTS = [
  {
    title: "Kidnova Premium Games – Color by Math & Picture Sudoku",
    page: "games/#color",
    note: "45 levels of math coloring, picture sudoku and pixel math, ages 4–9",
    type: "game",
    image: "images/premium-games-card.jpg",
    price: "$3",
    link: "https://kidnova.gumroad.com/l/premium-games"
  },
  {
    title: "Ramadan Activity Book for Kids – 30 Day Journal (English & Arabic)",
    page: "ramadan-activity-book-for-kids/",
    note: "Fasting & prayer tracker, good deeds, coloring and Eid fun, ages 4–9",
    type: "digital",
    image: "images/ramadan-activity-book-english.jpg",
    price: "$3.99",
    link: "https://www.etsy.com/listing/4629581467"
  },
  {
    title: "Mystery Pixel Math – Color by Number Bundle (3 Levels)",
    page: "mystery-pixel-math/",
    note: "120 mystery pixel pictures: numbers, + −, × ÷",
    type: "digital",
    image: "https://i.etsystatic.com/47663208/r/il/15db3f/8966368885/il_794xN.8966368885_g0k6.jpg",
    price: "$10.99",
    link: "https://www.etsy.com/listing/4624568311/mystery-pixel-art-color-by-number-bundle"
  },
  {
    title: "Car Play Mat Printable – Road Number Matching Game",
    page: "car-play-mat-printable/",
    note: "Parking-lot counting fun for little drivers",
    type: "digital",
    image: "https://i.etsystatic.com/47663208/r/il/b4a536/8710331936/il_794xN.8710331936_5zpl.jpg",
    price: "$3.50",
    link: "https://www.etsy.com/listing/1579407304/road-themed-number-matching-activity-a3"
  },
  {
    title: "Kids Savings Tracker – Treasure Map Money Goal Chart",
    page: "kids-savings-tracker-printable/",
    note: "Teach saving habits with a pocket-money adventure",
    type: "digital",
    image: "https://i.etsystatic.com/47663208/r/il/c48a0f/8758275007/il_794xN.8758275007_aazb.jpg",
    price: "$1.49",
    link: "https://www.etsy.com/listing/4557424901/explorers-savings-tracker-printable-kids"
  },
  {
    title: "Kids Allowance Chart – Pay Per Chore Money Tracker",
    page: "kids-allowance-chart-printable/",
    note: "Kids earn for every chore they finish",
    type: "digital",
    image: "https://i.etsystatic.com/47663208/r/il/906bab/8757837681/il_794xN.8757837681_5wki.jpg",
    price: "$4.00",
    link: "https://www.etsy.com/listing/4548995049/kids-chore-chart-with-price-11-chores"
  },
  {
    title: "Space Reward Chart for Kids",
    page: "space-reward-chart-printable/",
    note: "Sticker behavior tracker that kids love to fill",
    type: "digital",
    image: "https://i.etsystatic.com/47663208/r/il/241728/8757160867/il_794xN.8757160867_7mg8.jpg",
    price: "$4.50",
    link: "https://www.etsy.com/listing/4549071026/space-reward-chart-for-kids-printable"
  },
  {
    title: "Space Chore Chart – Weekly Routine Tracker",
    page: "space-chore-chart-printable/",
    note: "7 chores, one happy weekly routine",
    type: "digital",
    image: "https://i.etsystatic.com/47663208/r/il/f08058/8758072969/il_794xN.8758072969_1vqo.jpg",
    price: "$3.50",
    link: "https://www.etsy.com/listing/4548579176/task-treasure-7-chores-kids-chore-chart"
  },
  {
    title: "Cute Daily Planner – Woodland Hourly Schedule",
    page: "kids-daily-planner-printable/",
    note: "Hourly schedule and to-do list for students",
    type: "digital",
    image: "https://i.etsystatic.com/47663208/r/il/4e19b6/8757301625/il_794xN.8757301625_jc3i.jpg",
    price: "$3.00",
    link: "https://www.etsy.com/listing/4550828607/daily-planner-for-students-printable-for"
  },
  {
    title: "Picture Sudoku for Kids – Printable Puzzles & Activity Book",
    page: "picture-sudoku-for-kids/",
    note: "55 printable puzzles (ages 4–10) or 33-puzzle paperback (ages 4–6)",
    type: "digital",
    image: "https://m.media-amazon.com/images/I/61QtcFwQAvL._SL600_.jpg",
    price: "From $3.49",
    link: "https://www.etsy.com/listing/4626676092"
  },
  {
    title: "Duo Game Book: Alphabet Mazes & Tic-Tac-Toe",
    page: "duo-game-book-for-kids/",
    note: "Face-to-face A to Z maze race for two players, ages 5–8",
    type: "printed",
    image: "https://m.media-amazon.com/images/I/71-iwyCTO3L._SL600_.jpg",
    price: "$13.49",
    link: "https://www.amazon.com/dp/B0HRQ8C9HR"
  },
  {
    title: "Color by Number for Toddlers",
    page: "color-by-number-for-toddlers/",
    note: "68 big & easy pages to learn numbers and colors, ages 3–5",
    price: "$10.99",
    type: "printed",
    image: "images/color-by-number-toddlers.jpg",
    link: "https://www.amazon.com/dp/B0HRVXPV18"
  },
  {
    title: "Fun Math Coloring: Addition & Subtraction",
    page: "fun-math-coloring-book/",
    note: "29 color by sum & difference pictures within 10, ages 4–8",
    price: "$13.99",
    type: "printed",
    image: "https://m.media-amazon.com/images/I/61NLlwugPnL._SL600_.jpg",
    link: "https://www.amazon.com/dp/B0HS5851RD"
  },
  {
    title: "Picture Sudoku for Kids: Cut & Glue Logic Game",
    page: "picture-sudoku-for-kids/",
    note: "55 cut & glue picture puzzles, fruits, animals & space, ages 4–10",
    price: "$12.99",
    type: "printed",
    image: "https://m.media-amazon.com/images/I/51RrHI3YCFL._SL600_.jpg",
    link: "https://www.amazon.com/dp/B0HT866XG6"
  },
  {
    title: "Mystery Pixel Math: Multiplication & Division",
    page: "mystery-pixel-math/",
    note: "40 hidden pictures to color with × and ÷ facts, ages 8–11",
    price: "$9.99",
    type: "printed",
    image: "https://m.media-amazon.com/images/I/61PLarKxRyL._SL600_.jpg",
    link: "https://www.amazon.com/dp/B0HT88XQVL"
  },
  {
    title: "Mystery Pixel Math: Numbers 1 to 9",
    page: "mystery-pixel-math/",
    note: "40 hidden pictures to color with numbers 1–9, ages 3–5",
    price: "$9.99",
    type: "printed",
    image: "https://m.media-amazon.com/images/I/61YHdZLTynL._SL600_.jpg",
    link: "https://www.amazon.com/dp/B0HT3FG66F"
  },
  {
    title: "Mystery Pixel Math: Addition & Subtraction",
    page: "mystery-pixel-math/",
    note: "40 hidden pictures to color with + and − within 20, ages 6–8",
    price: "$9.99",
    type: "printed",
    image: "https://m.media-amazon.com/images/I/61aFHgDnX-L._SL600_.jpg",
    link: "https://www.amazon.com/dp/B0HT3JBJ1R"
  }
];
