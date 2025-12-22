@extends('layouts.app')

@section('title', 'Контакти — Relvise')

@section('content')
    <section class="page__intro intro">
        <div class="conteiner">
            <div class="intro__inner_contact">
                <div class="intro__text intro-text">
                    <div class="intro-text__title anim-item anim-no-hide">Зв’яжіться з нами</div>
                    <div class="intro-text__suptitle anim-item anim-no-hide">Допомагаємо розв’язати конфлікт між двома великими напрямами класичної фізики: ньютонівською механікою</div>
                </div>
            </div>
        </div>
    </section>

    <section class="page__contact-info contact-info">
        <div class="conteiner">
            <div class="contact-info__header">
                <div class="block-header">
                    <h2 class="block-header__title">Напишіть нам уже сьогодні!</h2>
                    <div class="block-header__suptitle">Ми знаємо, як поводяться великі системи, але й розуміємо нюанси на малому масштабі</div>
                </div>
            </div>

            <div class="contact-info__inner">
                <div class="contact-info__item">
                    <div class="contact-info__icon">
                        <img src="{{ asset('assets/img/icons/phone.svg') }}" alt="Телефон">
                    </div>
                    <h4 class="contact-info__title">Телефон</h4>
                    <div class="contact-info__text">+7-800-999-8000</div>
                    <div class="contact-info__text">+7-800-999-8001</div>
                </div>

                <div class="contact-info__item">
                    <div class="contact-info__icon">
                        <img src="{{ asset('assets/img/icons/email.svg') }}" alt="Електронна пошта">
                    </div>
                    <h4 class="contact-info__title">Електронна пошта</h4>
                    <div class="contact-info__text">info@relvise.com</div>
                    <div class="contact-info__text">support@relvise.com</div>
                </div>

                <div class="contact-info__item">
                    <div class="contact-info__icon">
                        <img src="{{ asset('assets/img/icons/location.svg') }}" alt="Адреса">
                    </div>
                    <h4 class="contact-info__title">Адреса</h4>
                    <div class="contact-info__text">3891 Ranchview Dr.</div>
                    <div class="contact-info__text">Richardson, California 62639</div>
                </div>
            </div>
        </div>
    </section>

    <section class="page__contact-form contact-form">
        <div class="conteiner">
            <div class="contact-form__inner">
                <form class="contact-form__form" action="#" method="post">
                    <h3 class="contact-form__title">Надіслати повідомлення</h3>
                    <div class="contact-form__row">
                        <div class="contact-form__column">
                            <input type="text" class="contact-form__input" name="full_name" placeholder="Повне ім’я" required minlength="2">
                        </div>
                        <div class="contact-form__column">
                            <input type="email" class="contact-form__input" name="email" placeholder="Електронна пошта" required>
                        </div>
                    </div>
                    <input type="text" class="contact-form__input" name="subject" placeholder="Тема" required minlength="3">
                    <textarea class="contact-form__textarea" name="message" placeholder="Ваше повідомлення" required minlength="10"></textarea>
                    <button type="submit" class="contact-form__button">Надіслати</button>
                </form>

                <div class="contact-form__map">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.2600275567383!2d-123.13744648437142!3d49.287029979331966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548673c7ddd43a53%3A0xc11b685b4cd64299!2sBurrard%20St%2C%20Vancouver%2C%20BC%2C%20Canada!5e0!3m2!1sen!2sru!4v1622036829303!5m2!1sen!2sru" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
                </div>
            </div>
        </div>
    </section>
@endsection

