import 'normalize.css'
import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import '../style/main.scss'
const menuBtn = document.querySelector('.header__burger')
const closeMenuBtn = document.querySelector('.menu__close')

menuBtn.addEventListener('click', () => {
  const menu = document.querySelector('.menu')
  menu.classList.toggle('menu--active')
})

closeMenuBtn.addEventListener('click', () => {
  const menu = document.querySelector('.menu')
  menu.classList.toggle('menu--active')
})

const swiper = new Swiper('.mySwiper', {
  modules: [Pagination],
  slidesPerView: 'auto',
  spaceBetween: 16,
  observer: true,
  breakpoints: {
    1119: {
      enabled: false
    }
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    type: 'bullets'
  }
})

const btnReveal = document.querySelector('.card-all__btn')
btnReveal.addEventListener('click', () => {
  const wrapper = document.querySelector('.swiper-wrapper')
  const textBtn = document.querySelector('.card-all__btn')

  if (wrapper.classList.contains('swiper-wrapper-open')) {
    textBtn.textContent = 'Показать все'
  } else {
    textBtn.textContent = 'Скрыть'
  }
  wrapper.classList.toggle('swiper-wrapper-open')
})
