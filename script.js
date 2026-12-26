document.addEventListener("DOMContentLoaded", () => {
  const area = document.getElementById("interactiveArea");
  const today = new Date();

  // ==========================================
  // ГЛАВНЫЙ ПЕРЕКЛЮЧАТЕЛЬ РЕЖИМА
  // ==========================================
  const IS_TEST_MODE = false;

  let currentDay, currentMonth;

  if (IS_TEST_MODE) {
    currentDay = 4; 
    currentMonth = 11;  
  } else {
    currentDay = today.getDate();
    currentMonth = today.getMonth(); 

    // В ноябре сбрасываем тестовые шары и подарки, но сохраняем статус прочитанного введения!
    if (currentMonth < 11) { 
      localStorage.removeItem("adventOpenedDays_2027");
      localStorage.removeItem("adventOpenedGift_2027");
    }
  }

  // ==========================================
  // ЛОГИКА ЗВЕЗДЫ И УКАЗАТЕЛЯ (ВВЕДЕНИЕ)
  // ==========================================
  const treeStar = document.getElementById("treeStar");
  const starPointer = document.getElementById("starPointer");
  const starPointerText = document.getElementById("starPointerText");
  const introOverlay = document.getElementById("introOverlay");
  const introCloseBtn = document.getElementById("introCloseBtn");
  const introConfirmBtn = document.getElementById("introConfirmBtn");

  // Возможные статусы:
  // null      -> не открывал ('Зажги звезду', обычная желтая звезда)
  // 'opened'  -> открыл и закрыл крестиком ('Дочитай до конца', звезда не загорелась)
  // 'read'    -> дочитал и нажал кнопку внизу (значок 'i', звезда ярко сияет)
  let introStatus = localStorage.getItem("adventIntroStatus_2027");

  function renderStarState() {
    if (!treeStar || !starPointer) return;

    treeStar.classList.remove("is-lit");
    starPointer.classList.remove("is-opened", "is-read");

    if (introStatus === "read") {
      treeStar.classList.add("is-lit");
      starPointer.classList.add("is-read");
      starPointerText.innerText = "i";
      starPointer.title = "Перечитать правила и теорию";
    } else if (introStatus === "opened") {
      starPointer.classList.add("is-opened");
      starPointerText.innerText = "Дочитай до конца";
      starPointer.title = "Нажмите, чтобы дочитать правила и зажечь звезду";
    } else {
      starPointerText.innerText = "Зажги звезду";
      starPointer.title = "Нажмите, чтобы прочитать введение и зажечь звезду";
    }
  }

  function openIntroModal() {
    introOverlay.classList.add("active");
    if (!introStatus) {
      introStatus = "opened";
      localStorage.setItem("adventIntroStatus_2027", "opened");
      renderStarState();
    }
  }

  function closeIntroModal() {
    introOverlay.classList.remove("active");
  }

  if (treeStar && starPointer && introOverlay) {
    treeStar.addEventListener("click", openIntroModal);
    starPointer.addEventListener("click", openIntroModal);

    introCloseBtn.addEventListener("click", closeIntroModal);
    introOverlay.addEventListener("click", (e) => {
      if (e.target === introOverlay) closeIntroModal();
    });

    introConfirmBtn.addEventListener("click", () => {
      introStatus = "read";
      localStorage.setItem("adventIntroStatus_2027", "read");
      renderStarState();
      closeIntroModal();
    });

    renderStarState();
  }

  // ==========================================
  // ЛОГИКА ОБРАТНОГО ОТСЧЕТА ДО НОВОГО ГОДА
  // ==========================================
  function updateCountdown() {
    const now = new Date();
    const nextYear = new Date(2027, 0, 1, 0, 0, 0); 
    const diff = nextYear - now;

    if (diff <= 0) {
      document.getElementById("countdownTimer").innerText = "С Новым 2027 Годом! 🎉";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

    document.getElementById("countdownTimer").innerText = `${days} дн. ${hours} час.`;
  }
  
  updateCountdown();
  setInterval(updateCountdown, 60000);

  const factsList = {
    1: "Ты — человек, который сегодня сделал выбор в пользу своего здоровья, пока остальные ищут оправдания. Твое упорство восхищает, начни этот день мощно!",
    2: "В тебе скрыто гораздо больше силы и выносливости, чем тебе кажется. Каждый твой шаг сегодня — это манифест твоей будущей идеальной формы!",
    3: "Твоя дисциплина — это твоя суперсила. Ты умеешь держать слово, данное самому себе, и это качество сделает тебя победителем в новом году!",
    4: "Посмотри на себя: ты становишься сильнее, увереннее и выносливее с каждым открытым шаром. Твоё тело — это твой личный шедевр, продолжай творить!",
    5: "Ты заслуживаешь чувствовать себя великолепно, легко и бодро. Сегодняшняя тренировка — это твой лучший подарок собственному телу и настроению!",
    6: "Твоя энергия способна заряжать окружающих. Когда ты тренируешься, ты инвестируешь в свою уверенность, которая изменит весь твой 2027 год!",
    7: "Ты умеешь преодолевать лень и ментальные блоки. Твой характер крепче любого гранита, и сегодня ты докажешь это на коврике!",
    8: "Твоя уникальность и красота раскрываются в движении. Ты тренируешься не потому, что с твоим телом что-то не так, а потому, что оно заслуживает лучшего!",
    9: "Ты — главный герой своей жизни. Ты самостоятельно создаешь свои привычки, свою фигуру и свое потрясающее будущее. Гордись своим выбором!",
    10: "В твоих глазах горит огонь человека, который точно дойдет до конца. Твоя целеустремленность стирает любые преграды на пути к цели!",
    11: "Ты обладаешь потрясающей способностью меняться и расти. Твоя форма в новом году станет прямым отражением твоих сегодняшних правильных действий!",
    12: "Твое тело способно на удивительные вещи, когда твой разум говорит 'Я могу'. Настройся на победу, сегодня ты превзойдешь свои прошлые результаты!",
    13: "Ты — вдохновение. Твой выбор оставаться активным в канун праздников доказывает, что ты ценишь себя и свой труд. Ты на правильном пути!",
    14: "Твоя выносливость растет с каждым днем, даже если тебе кажется, что изменения незаметны. Доверяй процессу, ты делаешь великое дело!",
    15: "Ты умеешь находить время для главного — для себя. Твое здоровье и тонус стоят на первом месте, и этот адвент раскрывает твой лучший потенциал!",
    16: "Ты сильнее своих мимолетных слабостей. Чувство гордости после сегодняшней тренировки будет в миллион раз приятнее, чем минутная лень!",
    17: "Твоя мышцы, твое сердце и твой разум становятся единым сильным механизмом. Ты создаешь тело, в котором тебе будет невероятно комфортно жить!",
    18: "Ты — человек действия. Пока другие откладывают жизнь до понедельника или 1 января, ты меняешь себя прямо сейчас, в эту самую минуту!",
    19: "Твоя осанка, твоя грация и твоя уверенность куются именно здесь, на этих ежедневных тренировках. Ты выглядишь потрясающе, когда идешь к цели!",
    20: "Ты закладываешь фундамент для легких, энергичных и здоровых новогодних праздников. Твое тело будет благодарно тебе за этот активный вклад!",
    21: "Твоя способность концентрироваться на важном восхищает. Отбрось все заботы дня, оставь только себя и свою чистую фитнес-энергию!",
    22: "Ты — архитектор своей фигуры. Каждый присед, каждый шаг и каждое повторение приближают тебя к той версии себя, о которой ты мечтаешь!",
    23: "В тебе живет неиссякаемый источник мотивации. Тебе не нужны внешние стимулы, потому что ты сам(а) искренне хочешь быть лучшей версией себя!",
    24: "Твое упорство доказывает, что ты умеешь уважать свои цели. Ты уже проделал(а) огромный путь внутри этого календаря, ты — настоящий кремень!",
    25: "Ты управляешь своим днем, а не день управляет тобой. Выдели эти заветные минуты на тренировку и почувствуй, как тело наполняется силой!",
    26: "Твоя физическая сила напрямую питает твою внутреннюю уверенность. С каждым выполненным упражнением ты становишься непобедимее!",
    27: "Ты заслуживаешь сиять и притягивать восхищенные взгляды в новогоднюю ночь. Твой главный секрет красоты — это твоя активность и тонус!",
    28: "Твой разум полностью контролирует твоё тело. Ты умеешь собираться в нужный момент и выдавать свой максимум. Покажи это сегодня!",
    29: "Ты — пример идеального баланса и любви к себе. Забота о здоровье — это высшее проявление уважения к своей жизни. Ты всё делаешь правильно!",
    30: "Ты стоишь в одном шаге от завершения этого мощного фитнес-марафона. Твоя преданность делу доказала: для тебя нет ничего невозможного!",
    31: "Ты — абсолютный фитнес-герой этого года. Твоя сила, твоя красота и твоя воля безупречны. Сделай финальный рывок и с гордостью шагни в свой лучший 2027 год!",
  };

  const linksList = {
    1: "https://youtu.be/rrTtU9FwnxE", 2: "https://youtu.be/etUWyR3p35M", 3: "https://youtu.be/gUbMWjxki5g", 4: "https://youtu.be/pFb5od0C2jw",
    5: "https://youtu.be/9YO4WU8QYZ4", 6: "https://youtu.be/bWfrC9f0SjM", 7: "https://youtu.be/Z_WN5WUHzQg", 8: "https://youtu.be/cpycekLqCvw",
    9: "https://youtu.be/IFZ-m3IyYw8", 10: "https://youtu.be/lEHOCzS0nHk", 11: "https://youtu.be/E9wTuZ7-EaM", 12: "https://youtu.be/KdqiIELP4ms",
    13: "https://youtu.be/n3UC2gDohDw", 14: "https://youtu.be/8UDED-jqwrk", 15: "https://youtu.be/pVm8ZQAj37M", 16: "https://youtu.be/bd2ku-ZyoyQ",
    17: "https://youtu.be/rqfDq3hlU2Y", 18: "https://youtu.be/4T_-Sbxma2E", 19: "https://youtu.be/oBx818Ko1bc", 20: "https://youtu.be/begTaZaYRug",
    21: "https://youtu.be/r6nGNXR8zGk", 22: "https://youtu.be/7sUfI9UO9Wk", 23: "https://youtu.be/0rwH0mFAdEQ", 24: "https://youtu.be/tFi0yCh5QQc",
    25: "https://youtu.be/Ly9y2aG7lmY", 26: "https://youtu.be/26uBLHuYpYQ", 27: "https://youtu.be/2-7fP-UtNqw", 28: "https://youtu.be/H-0xzJTr0KM",
    29: "https://youtu.be/3uO6s5IOOOM", 30: "https://youtu.be/BzppqrNV164", 31: "https://youtu.be/whGwTpjZtOU",
  };

  const toyColors = ["#e74c3c", "#3498db", "#9b59b6", "#e67e22", "#1abc9c", "#e84393", "#fdcb6e"];
  const lightColors = ["#ff4757", "#eccc68", "#70a1ff", "#2ed573", "#ffa502"];

  const coords = [
    { x: 50.4, y: 22.4 }, { x: 45.0, y: 25.8 }, { x: 55.8, y: 29.3 }, { x: 40.6, y: 31.8 },
    { x: 49.3, y: 34.4 }, { x: 60.2, y: 37.0 }, { x: 34.1, y: 39.6 }, { x: 45.0, y: 42.2 },
    { x: 54.7, y: 43.1 }, { x: 65.6, y: 45.6 }, { x: 29.7, y: 49.1 }, { x: 40.6, y: 50.8 },
    { x: 51.5, y: 52.5 }, { x: 62.3, y: 54.3 }, { x: 72.1, y: 56.8 }, { x: 25.4, y: 60.3 },
    { x: 36.3, y: 62.0 }, { x: 47.1, y: 62.9 }, { x: 58.0, y: 64.6 }, { x: 68.9, y: 66.3 },
    { x: 78.6, y: 69.8 }, { x: 21.0, y: 72.4 }, { x: 31.9, y: 74.1 }, { x: 42.8, y: 75.0 },
    { x: 53.6, y: 75.8 }, { x: 64.5, y: 76.7 }, { x: 75.4, y: 77.5 }, { x: 84.1, y: 80.1 },
    { x: 38.4, y: 84.4 }, { x: 49.3, y: 85.3 }, { x: 60.2, y: 84.4 },
  ];

  const overlay = document.getElementById("modalOverlay");
  const mClose = document.getElementById("modalClose");
  const mTitle = document.getElementById("modalTitle");
  const mText = document.getElementById("modalText");
  const mBtn = document.getElementById("modalBtn");
  const mIcon = document.getElementById("modalIcon");

  function showModal(icon, title, text, link = null, btnText = "Смотреть тренировку") {
    mIcon.innerText = icon;
    mTitle.innerText = title;
    mText.innerText = text;
    if (link) {
      mBtn.style.display = "inline-block";
      mBtn.href = link;
      mBtn.innerText = btnText;
    } else {
      mBtn.style.display = "none";
    }
    overlay.classList.add("active");
  }
  mClose.addEventListener("click", () => overlay.classList.remove("active"));
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("active");
  });

  let openedDays = JSON.parse(localStorage.getItem("adventOpenedDays_2027")) || [];
  let openedGift = localStorage.getItem("adventOpenedGift_2027") || null;

  for (let i = 1; i <= 31; i++) {
    const c = coords[i - 1];
    if (!c) continue;

    const toy = document.createElement("div");
    toy.className = "toy";
    toy.innerText = i;
    toy.style.left = `${c.x}%`;
    toy.style.top = `${c.y}%`;

    const randomColor = toyColors[i % toyColors.length];
    const currentToyLink = linksList[i];
    const dayFact = factsList[i] || "Ты создаешь себя каждую секунду. Проведи этот день активно!";

    const openBall = (dayNumber) => {
      if (!openedDays.includes(dayNumber)) {
        openedDays.push(dayNumber);
        localStorage.setItem("adventOpenedDays_2027", JSON.stringify(openedDays));
      }
      
      toy.setAttribute("data-status", "checked"); 
      
      showModal("✨", `Твоя фитнес-сила: День ${dayNumber}`, dayFact, currentToyLink);
      checkGiftsAvailability();
    };

    let isLocked, isToday;

    if (IS_TEST_MODE) {
      isLocked = i > currentDay;
      isToday = i === currentDay;
    } else {
      if (currentMonth < 11) {
        isLocked = true;
        isToday = false;
      } else if (currentMonth > 11) {
        isLocked = false;
        isToday = false;
      } else {
        isLocked = i > currentDay;
        isToday = i === currentDay;
      }
    }

    if (isLocked) {
      toy.classList.add("locked");
      toy.addEventListener("click", () =>
        showModal("🔒", "День заблокирован", `Этот шар станет доступен только ${i} декабря!`)
      );
    } else {
      toy.style.setProperty('background', `radial-gradient(circle at 30% 30%, ${randomColor}, #000000 120%)`, 'important');

      if (openedDays.includes(i)) {
        toy.setAttribute("data-status", "checked");
      }
      
      if (isToday && !openedDays.includes(i)) {
        toy.classList.add("today");
      }

      toy.addEventListener("click", () => openBall(i));
    }

    area.appendChild(toy);

    const light = document.createElement("div");
    light.className = "light";
    light.style.left = `${c.x + 3}%`;
    light.style.top = `${c.y - 1.5}%`;

    const lColor = lightColors[i % lightColors.length];
    light.style.color = lColor;
    light.style.backgroundColor = lColor;
    light.style.animationDelay = `${(i % 4) * 0.25}s`;
    area.appendChild(light);
  }

  // ЛОГИКА НОВОГОДНИХ ПОДАРКОВ
  const gifts = document.querySelectorAll(".gift");
const giftWishes = {
  1: "С Новым годом! 🎄✨\nВы прошли целый месяц заботы о себе, и мой главный подарок — персональный разбор вашей осанки «ДО и ПОСЛЕ».\nЯ сравню ваши фото, покажу, что уже изменилось за 31 день, подскажу, на что обратить внимание дальше, и дам личные рекомендации для закрепления результата.\nСделайте фото «ПОСЛЕ» в тех же ракурсах и присылайте мне в личные сообщения. Буду рада увидеть ваш прогресс! 🎁❤️",
  2: "С Новым годом! 🎄✨\nВы прошли целый месяц заботы о себе, и мой главный подарок — персональный разбор вашей осанки «ДО и ПОСЛЕ».\nЯ сравню ваши фото, покажу, что уже изменилось за 31 день, подскажу, на что обратить внимание дальше, и дам личные рекомендации для закрепления результата.\nСделайте фото «ПОСЛЕ» в тех же ракурсах и присылайте мне в личные сообщения. Буду рада увидеть ваш прогресс! 🎁❤️",
  3: "С Новым годом! 🎄✨\nВы прошли целый месяц заботы о себе, и мой главный подарок — персональный разбор вашей осанки «ДО и ПОСЛЕ».\nЯ сравню ваши фото, покажу, что уже изменилось за 31 день, подскажу, на что обратить внимание дальше, и дам личные рекомендации для закрепления результата.\nСделайте фото «ПОСЛЕ» в тех же ракурсах и присылайте мне в личные сообщения. Буду рада увидеть ваш прогресс! 🎁❤️",
};


  function checkGiftsAvailability() {
    const updatedOpenedDays = JSON.parse(localStorage.getItem("adventOpenedDays_2027")) || [];
    const totalOpened = updatedOpenedDays.length;
    const isAllWorkoutsDone = totalOpened >= 31;

    gifts.forEach((gift) => {
      const id = gift.getAttribute("data-id");
      if (!isAllWorkoutsDone || (openedGift && openedGift !== id)) {
        gift.classList.add("disabled");
      } else {
        gift.classList.remove("disabled");
      }
    });
  }

  checkGiftsAvailability();

  gifts.forEach((gift) => {
    const id = gift.getAttribute("data-id");

    gift.addEventListener("click", () => {
      const updatedOpenedDays = JSON.parse(localStorage.getItem("adventOpenedDays_2027")) || [];
      const totalOpened = updatedOpenedDays.length;

      if (totalOpened < 31) {
        showModal(
          "🔒",
          "Подарки заперты!",
          `Вы завершили только ${totalOpened} из 31 тренировок. Чтобы открыть подарок под ёлочкой, вам необходимо выполнить абсолютно все задания адвента! Выбрать можно будет только ОДИН подарок, налегайте на спорт! 🔥`,
        );
        return;
      }

      if (openedGift) {
        if (openedGift === id) {
          showModal("🎉", "Ваш подарок", giftWishes[id]);
        } else {
          showModal(
            "🔒",
            "Упс!",
            "Вы уже выбрали и забрали свой подарок. Остальные коробки открывать нельзя!",
          );
        }
        return;
      }

      openedGift = id;
      localStorage.setItem("adventOpenedGift_2027", id);

      checkGiftsAvailability();
      showModal("🎉", "С Новым Годом!", giftWishes[id]);
    });
  });
});
