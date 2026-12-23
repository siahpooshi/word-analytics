// vareable
const textareaEl = document.querySelector('.textarea');
const numberOfCharactersEl = document.querySelector('.stat__number--characters');
const wordsNumberEl = document.querySelector('.stat__number--words');
const twitterNumberEl = document.querySelector('.stat__number--twitter');
const facebookNumberEl = document.querySelector('.stat__number--facebook');

// inputHandler function
const inputHandler = () => {
    // check injection
    if (textareaEl.value.includes('<script>')) {
        alert('wrong input');
        textareaEl.value = textareaEl.value.replace('<script>', '');
    }
    // length text
    const numberOfCharacters = textareaEl.value.length;

    // number of word
    let numberOfWords = textareaEl.value.split(' ').length;
    if (textareaEl.value.length === 0) {
        numberOfWords = 0;
    }

    // check limit twitter
    const twitterCharactersLeft = 280 - numberOfCharacters;
    if (twitterCharactersLeft < 0) {
        twitterNumberEl.classList.add('stat__number--limit');
    }
    else {
        twitterNumberEl.classList.remove('stat__number--limit');
    }

    // check limit facebook
    const facebookCharactersLeft = 2200 - numberOfCharacters;
    if (facebookCharactersLeft < 0) {
        facebookNumberEl.classList.add('stat__number--limit');
    }
    else {
        facebookNumberEl.classList.remove('stat__number--limit');
    }

    // replace
    wordsNumberEl.textContent = numberOfWords;
    numberOfCharactersEl.textContent = numberOfCharacters;
    twitterNumberEl.textContent = twitterCharactersLeft;
    facebookNumberEl.textContent = facebookCharactersLeft;
}

// type text
textareaEl.addEventListener('input', inputHandler);