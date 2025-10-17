import './assets/global.css';
import grayImage from './assets/image/gray.svg';
import marianaImage from './assets/image/card-marian-kroell-OVXlWNcQV5M-unsplash.jpg';
import pinkImage from './assets/image/pink.svg';
import blueImage from './assets/image/blue.svg';
import blackImage from './assets/image/black.svg';
import chrisImage from './assets/image/card-chris-yang-L-caEeC1D5M-unsplash.jpg';
import helpImage from './assets/image/help-marian-kroell-OVXlWNcQV5M-unsplash.jpg';
import arrow from './assets/image/arrow.svg';

// данные для карточек
const data = [
  {
    src: grayImage,
    person: 'Adam Sandler',
    title:
      'Solutions for people like you like people solutions for people like you like people',
    desc: 'How can we help your technology and services business develop a revenue engine based',
    tags: 'Category | Marketing',
  },
  {
    src: pinkImage,
    person: 'Adam Sandler',
    title:
      'Solutions for people like you like people solutions for people like you like people',
    desc: 'How can we help your technology and services business develop a revenue engine based',
    tags: 'Category | Marketing',
  },
  {
    src: blueImage,
    person: 'Adam Sandler',
    title:
      'Solutions for people like you like people solutions for people like you like people',
    desc: 'How can we help your technology and services business develop a revenue engine based',
    tags: 'Category | Marketing',
  },
  {
    src: blackImage,
    person: 'Adam Sandler',
    title:
      'Solutions for people like you like people solutions for people like you like people',
    desc: 'How can we help your technology and services business develop a revenue engine based',
    tags: 'Category | Marketing',
  },
  {
    src: marianaImage,
    person: 'Adam Sandler',
    title:
      'Solutions for people like you like people solutions for people like you like people',
    desc: 'How can we help your technology and services business develop a revenue engine based',
    tags: 'Category',
  },
  {
    src: chrisImage,
    person: 'Adam Sandler',
    title: 'Solutions for people like',
    desc: 'How can we help your technology and services business develop a revenue engine based',
    tags: 'Category | Marketing',
  },
  {
    src: grayImage,
    person: 'Adam Sandler',
    title:
      'Solutions for people like you like people solutions for people like you like people',
    desc: 'How can we help your technology and services business develop a revenue engine based',
    tags: 'Category',
  },
];

// функция для обрезания текста по количеству слов
function cutText(numOfWord, text, dots) {
  let textArr = text.split(' ');
  if (textArr.length < numOfWord) return text;
  let newTextArr = textArr.slice(0, numOfWord);
  if (dots) {
    newTextArr[newTextArr.length - 1] += '...';
  }
  return newTextArr.join(' ');
}

// функция для создания новой карточки на основе данных из объекта
function createNewCard(template, item) {
  const card = template.content.cloneNode(true);
  const viewportWidth = window.innerWidth;
  let title = item.title;
  let desc = item.desc;

  if (viewportWidth >= 576 && viewportWidth < 768) {
    title = cutText(12, title, false);
    desc = cutText(10, desc, true);
  } else if (viewportWidth >= 768 && viewportWidth < 992) {
    title = cutText(7, title, false);
    desc = cutText(14, desc, true);
  } else if (viewportWidth >= 992 && viewportWidth < 1200) {
    title = cutText(7, title, false);
    desc = cutText(14, desc, true);
  } else if (viewportWidth >= 1200) {
    title = cutText(7, title, false);
    desc = cutText(14, desc, false);
  } else {
    desc += '...';
  }

  card.querySelector('.card__img').src = item.src;
  card.querySelector('.card__person').innerHTML = item.person;
  card.querySelector('.card__title').innerHTML = title;
  card.querySelector('.card__desc').innerHTML = desc;
  card.querySelector('.card__tags-text').innerHTML = item.tags;
  return card;
}

// функция для отрисовки карточек в секции cards и slider
function renderCards(cardsData) {
  const cards = document.getElementById('cards');
  cards.innerHTML = '';
  const template = document.getElementById('cardTemplate');
  const slider = document.getElementById('slider');
  slider.innerHTML = '';

	// создаем карточки для секции cards и slider
  cardsData.forEach((item) => {
    const cardForCards = createNewCard(template, item);
    cards.appendChild(cardForCards);

    const cardForSlider = createNewCard(template, item);
    slider.appendChild(cardForSlider);
  });

  const childrenArray = Array.from(slider.children);

  childrenArray.forEach((item, i) => {
    const clone = item.cloneNode(true);
    slider.insertBefore(clone, slider.children[i]);
  });

  childrenArray.forEach((item) => {
    const clone = item.cloneNode(true);
    clone.style.cssText = 'order: 2;';
    slider.appendChild(clone);
  });
}

// вставляем картинку в секцию help
document.querySelector('.help__img').src = helpImage;

// вставляем картинки в кнопки переключения слайдера
const sliderButton = document.querySelectorAll('.slider__button');
sliderButton.forEach((item) => {
  item.querySelector('img').src = arrow;
});

// запускаем рендер карточек
renderCards(data);

// логика для переключения слайдера
document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('slider');
  const prevButton = document.getElementById('prev__button');
  const nextButton = document.getElementById('next__button');
  const slideItems = slider.children;
  const totalSlides = slideItems.length;
  let currentIndex = 7;
  let isAnimating = false; // следим идет ли анимация

  // функция для переключения слайдов
  function showSlide(index) {
    slider.style.transform = `translateX(-${
      index * (slideItems[0].offsetWidth + 30)
    }px)`;
  }

  // слушатель предыдущей кнопки
  prevButton.addEventListener('click', () => {
    if (isAnimating) return;
    isAnimating = true;

    currentIndex = currentIndex >= 0 ? currentIndex - 1 : currentIndex + 7;

    // проверка на край слайдера
    if (currentIndex === 3) {
      const childrenArray = Array.from(slideItems);
      for (let i = 0; i < 7; i++) {
        const clone = childrenArray[i].cloneNode(true);
        clone.style.order = '0';
        slider.insertBefore(clone, slider.children[i]);
      }
    }

    showSlide(currentIndex);

    // незаметное переключение слайдера назад
    if (currentIndex === 0) {
      setTimeout(() => {
        currentIndex += 7;
        slider.style.transition = 'none';

        showSlide(currentIndex);

        // удаляем слайды с начала
        for (let i = 0; i < 7; i++) {
          if (slider.children.length > 0) {
            slider.removeChild(slider.children[0]);
          }
        }

        // включаем анимацию обратно
        setTimeout(() => {
          slider.style.transition = 'transform 0.5s';
          isAnimating = false;
        }, 40);
      }, 500);
    } else {
      setTimeout(() => {
        isAnimating = false;
      }, 500);
    }
  });

  // слушатель следующей кнопки
  nextButton.addEventListener('click', () => {
    if (isAnimating) return;
    isAnimating = true;

    currentIndex =
      currentIndex > totalSlides ? currentIndex - 7 : currentIndex + 1;

    // проверка на край слайдера
    if (currentIndex === totalSlides - 3) {
      const childrenArray = Array.from(slideItems);
      for (let i = 0; i < 7; i++) {
        const clone = childrenArray[i].cloneNode(true);
        clone.style.order = '2';
        slider.appendChild(clone);
      }
    }

    showSlide(currentIndex);

    // незаметное переключение слайдера назад
    if (currentIndex === totalSlides) {
      setTimeout(() => {
        currentIndex -= 7;
        slider.style.transition = 'none';
        showSlide(currentIndex);

        // удаляем слайды с конца
        for (let i = 0; i < 7; i++) {
          if (slider.children.length > 0) {
            slider.removeChild(slider.children[slider.children.length - 1]);
          }
        }

        // включаем анимацию обратно
        setTimeout(() => {
          slider.style.transition = 'transform 0.5s';
          isAnimating = false;
        }, 40);
      }, 500);
    } else {
      setTimeout(() => {
        isAnimating = false;
      }, 500);
    }
  });

  showSlide(currentIndex); // начальный слайд
});
