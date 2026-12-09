const questions = [
    {
        text: 'Що таке газлайтинг?',
        options: [
            { text: 'Те, що я роблю до Владіка щодня', hint: "Ні, це форма кохання" },
            { text: 'Те, що Владік робить по відношенню до мене щодня', hint: 'Ні, це аутизм' },
            { text: 'Форма психологічної маніпуляції, за якої людина змушує іншу сумніватися у власних спогадах, емоціях або розумінні реальності', correct: true },
            { text: 'Різновид вареників з вишнею', hint: 'Близько' },
        ],
        congrats: 'Так! Нажаль, у мене нема прикольних іграшок антистресів, як на файному, але ти файно справилась! :3',
    },
    {
        text: 'Кого би ти обрала? (на думку Владіка)',
        options: [
            { text: 'Лізу', hint: 'Не корч із себе зоозахисницю' },
            { text: 'Роберта Пастернака (чи Паттісон він)', correct: true },
            { text: 'Владіка', hint: 'Ну давай не цейво тойво, не вірю' },
            { text: 'Орка', hint: 'я так і знав... шукай себе в прошмандовках Азерота' },
        ],
        congrats: 'Фанатка, я знаю',
    },
    {
        text: 'Про кого я думаю частіше за всіх?',
        options: [
            { text: 'Юлю', hint: 'Та де, я за Вербу майже не чув ніколи' },
            { text: 'Юлю', hint: 'Я би не сказав, що Буйновська прям акторка століття' },
            { text: 'Юлію', hint: 'Тимошенко не так часто в моїх думках' },
            { text: 'Юлю', correct: true },
        ],
        congrats: 'ТАК! Серед всіх ти у мене на першому місці!1!!1!!!',
    },
];

const introEl = document.getElementById('intro');
const introSteps = [...introEl.querySelectorAll('p')];
const nextBtn = document.getElementById('next');
const form = document.getElementById('quiz');
const progressEl = document.getElementById('progress');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const hintEl = document.getElementById('hint');
const congratsDialog = document.getElementById('congrats');
const congratsText = document.getElementById('congrats-text');
const heartEl = document.getElementById('heart');
const heartBtn = document.getElementById('heart-btn');
const counterEl = document.getElementById('counter');
const loveText = document.getElementById('love-text');
const catBtn = document.getElementById('cat-btn');
const catEl = document.getElementById('cat');
const catPlayer = catEl.querySelector('iframe');
const extraCats = document.getElementById('extra-cats');

const EXTRA_CATS_DELAY = 41_000; // мс після відкриття екрана з котом

const LOVE_LIMIT = 24;

let introIndex = 0;
let current = 0;
let loveClicks = 0;

function hideAll() {
    introEl.hidden = true;
    form.hidden = true;
    heartEl.hidden = true;
    catEl.hidden = true;
}

function showIntro(i) {
    hideAll();
    introIndex = i;
    introSteps.forEach((p, j) => {
        p.hidden = j !== i;
    });
    introEl.hidden = false;
}

function showQuestion(i) {
    hideAll();
    current = i;
    const q = questions[current];

    progressEl.textContent = `${current + 1} / ${questions.length}`;
    questionEl.textContent = q.text;
    hintEl.textContent = '';

    optionsEl.replaceChildren(...q.options.map((option, j) => {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'answer';
        input.value = j;
        label.append(input, ' ', option.text);
        return label;
    }));

    form.hidden = false;
}

function showHeart() {
    hideAll();
    setLoveClicks(0);
    heartEl.hidden = false;
}

// Плеєр вантажиться тільки тут, щоб автоплей не почався ще на тесті
function showCat() {
    hideAll();
    catPlayer.src = catPlayer.dataset.src;
    catEl.hidden = false;

    setTimeout(() => {
        extraCats.hidden = false;
    }, EXTRA_CATS_DELAY);
}

function setLoveClicks(n) {
    loveClicks = n;
    counterEl.textContent = n;
    loveText.hidden = n < LOVE_LIMIT;
}

nextBtn.addEventListener('click', () => {
    if (introIndex + 1 < introSteps.length) {
        showIntro(introIndex + 1);
    } else {
        showQuestion(0);
    }
});

optionsEl.addEventListener('change', (e) => {
    const q = questions[current];
    const option = q.options[e.target.value];

    if (option.correct) {
        hintEl.textContent = '';
        congratsText.textContent = q.congrats;
        congratsDialog.classList.add('container');
        congratsDialog.showModal();
        return;
    }

    e.target.closest('label').remove();
    hintEl.textContent = option.hint;
});

congratsDialog.addEventListener('close', () => {
    congratsDialog.classList.remove('container');

    if (current + 1 < questions.length) {
        showQuestion(current + 1);
    } else {
        showHeart();
    }
});

catBtn.addEventListener('click', showCat);

heartBtn.addEventListener('click', () => {
    setLoveClicks(loveClicks + 1);
    heartBtn.querySelector('svg').animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }],
        { duration: 200, easing: 'ease-out' }
    );
});
