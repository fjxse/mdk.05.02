import 'normalize.css'
import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import '../style/main.scss'

const menu = document.querySelector('.menu')

document.querySelector('.header__burger').addEventListener('click', () => {
  menu.classList.toggle('menu--active')
})

document.querySelector('.menu__close').addEventListener('click', () => {
  menu.classList.toggle('menu--active')
})

const menuItems = document.querySelectorAll('.menu__item')

menuItems.forEach(item => {
  item.addEventListener('click', e => {
    menuItems.forEach(link => link.classList.remove('menu__item--active'))
    item.classList.add('menu__item--active')
    e.preventDefault()
  })
})

const tabItems = document.querySelectorAll('.tabs__item')

tabItems.forEach(tab => {
  tab.addEventListener('click', () => {
    tabItems.forEach(item => item.classList.remove('tabs__item--active'))
    tab.classList.add('tabs__item--active')
  })
})

const modals = document.querySelectorAll('.modal')

const openModal = (name) => {
  const modal = document.querySelector(`.modal[data-modal="${name}"]`)
  modal.classList.add('modal--active')
  document.body.classList.add('no-scroll')
}

const closeModal = () => {
  modals.forEach(modal => modal.classList.remove('modal--active'))
  document.body.classList.remove('no-scroll')
}

document.querySelectorAll('[data-modal-open]').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.modalOpen || 'call'))
})

document.querySelectorAll('[data-modal-close]').forEach(btn => {
  btn.addEventListener('click', closeModal)
})

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal()
})

document.querySelectorAll('.modal__form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault()
    form.reset()
    closeModal()
  })
})

const aboutText = document.querySelector('.about__text')
const aboutBtn = document.querySelector('.about__more-btn')

aboutBtn.addEventListener('click', () => {
  const isOpen = aboutText.classList.toggle('about__text--expanded')
  aboutBtn.setAttribute('aria-expanded', isOpen)
  aboutBtn.querySelector('.about__more-btn-text').textContent = isOpen
    ? 'Скрыть'
    : 'Читать далее'
})

const createSlider = (selector, pagination, breakpoint) =>
  new Swiper(selector, {
    modules: [Pagination],
    slidesPerView: 'auto',
    spaceBetween: 16,
    observer: true,
    breakpoints: {
      [breakpoint]: { enabled: false }
    },
    pagination: {
      el: pagination,
      clickable: true,
      type: 'bullets'
    }
  })

createSlider('.brands__swiper', '.brands__pagination', 1119)
createSlider('.devices__swiper', '.devices__pagination', 768)
createSlider('.prices__swiper', '.prices__pagination', 768)

document.querySelectorAll('.more-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const wrapper = btn.closest('section').querySelector('.swiper-wrapper')
    const text = btn.querySelector('.more-btn__text')
    const isOpen = wrapper.classList.toggle('swiper-wrapper-open')

    text.textContent = isOpen ? 'Скрыть' : 'Показать все'
  })
})
