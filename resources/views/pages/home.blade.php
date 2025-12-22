@extends('layouts.app')

@section('title', 'Relvise')

@section('content')
    <section class="page__intro intro">
        <div class="conteiner">
            <div class="intro__inner">
                <div class="intro__text intro-text">
                    <div class="intro-text__title anim-item anim-no-hide">Фінансові та консалтингові рішення</div>
                    <div class="intro-text__suptitle anim-item anim-no-hide">Ми знаємо, як поводяться великі системи, але й розуміємо нюанси на малому масштабі.</div>
                </div>
                <div class="intro__buttons intro-buttons">
                    <a class="intro-buttons__button intro-buttons__button_orange open-popup" href="#">Отримати консультацію</a>
                    <a class="intro-buttons__button intro-buttons__button_blue" href="#">Дізнатися більше</a>
                </div>
            </div>
        </div>
        <div class="intro__image ibg"><img src="{{ asset('assets/img/intro/intro.jpg') }}" alt="Вступне зображення"></div>

        <div class="popup__bg">
            <div class="popup">
                <span class="close-popup"></span>
                <form class="popup__form form" action="#" method="post">
                    <input class="form__input" type="text" name="user_name" placeholder="Ваше ім’я" aria-label="Ваше ім’я" required minlength="2">
                    <input class="form__input" type="email" name="user_email" placeholder="Електронна пошта" aria-label="Електронна пошта" required>
                    <input class="form__input" type="text" name="user_message" placeholder="Ваше повідомлення" aria-label="Ваше повідомлення" required minlength="10">
                    <button class="form__button button" type="submit">Надіслати повідомлення</button>
                </form>
            </div>
        </div>
    </section>

    <section class="page__services services">
        <div class="conteiner">
            <div class="services__inner">
                <div class="services__column">
                    <div class="services__item services-item">
                        <div class="services-item__img"><img src="{{ asset('assets/img/services/cards/environmental.svg') }}" alt="Екологічний консалтинг"></div>
                        <div class="services-item__title">Екологічний консалтинг</div>
                        <div class="services-item__text">Зосереджуємося на ергономіці та підлаштовуємося під ваші робочі процеси.</div>
                    </div>
                </div>
                <div class="services__column">
                    <div class="services__item services-item">
                        <div class="services-item__img"><img src="{{ asset('assets/img/services/cards/finance.svg') }}" alt="Фінанси та консалтинг"></div>
                        <div class="services-item__title">Фінанси та консалтинг</div>
                        <div class="services-item__text">Просто скажіть, що у вас на думці, і ми допоможемо дійти до результату.</div>
                    </div>
                </div>
                <div class="services__column">
                    <div class="services__item services-item services__item_blue">
                        <div class="services-item__img"><img src="{{ asset('assets/img/services/cards/services.svg') }}" alt="Консалтинг у сфері фінансових послуг"></div>
                        <div class="services-item__title">Консалтинг у сфері фінансових послуг</div>
                        <div class="services-item__text">Швидке рішення для складних задач.</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="page__statistik statistik">
        <div class="conteiner">
            <div class="statistik__header block-header">
                <div class="block-header__title anim-item anim-no-hide">Створюємо кращий досвід</div>
                <div class="block-header__suptitle anim-item anim-no-hide">Допомагаємо розв’язати конфлікт між <br> двома великими напрямами класичної фізики: ньютонівською механікою</div>
            </div>
            <div class="statistik__inner">
                <div class="statistik__column">
                    <div class="statistik__item statistik-item">
                        <div class="statistik-item__img"><img src="{{ asset('assets/img/statistik/1.png') }}" alt="1"></div>
                        <div class="statistik-item__number">972 +</div>
                        <div class="statistik-item__text">Споживчі продукти</div>
                    </div>
                </div>
                <div class="statistik__column">
                    <div class="statistik__item statistik-item">
                        <div class="statistik-item__img"><img src="{{ asset('assets/img/statistik/2.png') }}" alt="2"></div>
                        <div class="statistik-item__number">181 +</div>
                        <div class="statistik-item__text">Фінансові послуги</div>
                    </div>
                </div>
                <div class="statistik__column">
                    <div class="statistik__item statistik-item">
                        <div class="statistik-item__img"><img src="{{ asset('assets/img/statistik/3.png') }}" alt="3"></div>
                        <div class="statistik-item__number">98%</div>
                        <div class="statistik-item__text">Екологія</div>
                    </div>
                </div>
                <div class="statistik__column">
                    <div class="statistik__item statistik-item">
                        <div class="statistik-item__img"><img src="{{ asset('assets/img/statistik/4.png') }}" alt="4"></div>
                        <div class="statistik-item__number">746 +</div>
                        <div class="statistik-item__text">Бізнес і фінанси</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="page__practice practice">
        <div class="conteiner">
            <div class="practice__header block-header">
                <div class="block-header__title anim-item anim-no-hide">Практичні кейси</div>
                <div class="block-header__suptitle anim-item anim-no-hide">Допомагаємо розв’язати конфлікт між <br> двома великими напрямами класичної фізики: ньютонівською механікою</div>
            </div>
            <div class="practice__inner">
                <div class="practice__column">
                    <div class="practice__item practice-item">
                        <div class="practice-item__content">
                            <div class="practice-item__title"><a href="#">Єдине джерело правди</a></div>
                            <div class="practice-item__text">Ньютон вважав, що світло складається з частинок, але згодом це спростували.</div>
                        </div>
                        <div class="practice-item__img ibg">
                            <img src="{{ asset('assets/img/practice/1.jpg') }}" alt="Єдине джерело правди">
                            <div class="practice-item__img_hover"><a href="#">Читати далі</a></div>
                        </div>
                    </div>
                </div>
                <div class="practice__column">
                    <div class="practice__item practice-item">
                        <div class="practice-item__content">
                            <div class="practice-item__title"><a href="#">Найшвидший спосіб організувати</a></div>
                            <div class="practice-item__text">«Квантова механіка» описує поведінку матерії.</div>
                        </div>
                        <div class="practice-item__img ibg">
                            <img src="{{ asset('assets/img/practice/2.jpg') }}" alt="Найшвидший спосіб організувати">
                            <div class="practice-item__img_hover"><a href="#">Читати далі</a></div>
                        </div>
                    </div>
                </div>
                <div class="practice__column">
                    <div class="practice__item practice-item">
                        <div class="practice-item__content">
                            <div class="practice-item__title"><a href="#">Найшвидший спосіб діяти</a></div>
                            <div class="practice-item__text">Це опис всесвіту, що складається з тіл, які рухаються.</div>
                        </div>
                        <div class="practice-item__img ibg">
                            <img src="{{ asset('assets/img/practice/3.jpg') }}" alt="Найшвидший спосіб діяти">
                            <div class="practice-item__img_hover"><a href="#">Читати далі</a></div>
                        </div>
                    </div>
                </div>
                <div class="practice__column">
                    <div class="practice__item practice-item">
                        <div class="practice-item__content">
                            <div class="practice-item__title"><a href="#">Працюйте разом ефективніше</a></div>
                            <div class="practice-item__text">Зрештою вони отримали узгоджений опис поведінки.</div>
                        </div>
                        <div class="practice-item__img ibg">
                            <img src="{{ asset('assets/img/practice/4.jpg') }}" alt="Працюйте разом ефективніше">
                            <div class="practice-item__img_hover"><a href="#">Читати далі</a></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="page__aboutwe aboutwe">
        <div class="conteiner">
            <div class="aboutwe__header block-header">
                <div class="block-header__title anim-item anim-no-hide">Хто ми</div>
                <div class="block-header__suptitle anim-item anim-no-hide">Допомагаємо розв’язати конфлікт між двома великими напрямами <br> класичної фізики: ньютонівською механікою</div>
            </div>
            <div class="aboutwe__inner aboutwe-items">
                <div class="aboutwe-items__video">
                    <iframe src="https://www.youtube.com/embed/vDYP6AKw8bk" title="Відео на YouTube" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
                <div class="aboutwe-items__text aboutwe-text">
                    <div class="aboutwe-text__block-header header-block">
                        <div class="header-block__title">Найбільш надійні у своїй сфері</div>
                        <div class="header-block__suptitle">
                            Більшість календарів створено для команд. Slate
                            розроблено для фрилансерів, які хочуть
                            простий спосіб планувати свій графік.
                        </div>
                    </div>
                    <div class="aboutwe-text__characteristic characteristic">
                        <div class="characteristic__item characteristic-item">
                            <div class="characteristic-item__img"><img src="{{ asset('assets/img/aboutwe/1.svg') }}" alt="Іконка"></div>
                            <div class="characteristic-item__content characteristic-item-content">
                                <div class="characteristic-item-content__text">Швидке рішення для вашої команди</div>
                                <div class="characteristic-item-content__suptext">Деталі, що важливі на малому масштабі…</div>
                            </div>
                        </div>
                        <div class="characteristic__item characteristic-item">
                            <div class="characteristic-item__img"><img src="{{ asset('assets/img/aboutwe/2.svg') }}" alt="Іконка"></div>
                            <div class="characteristic-item__content characteristic-item-content">
                                <div class="characteristic-item-content__text">Підхід, якому можна довіряти</div>
                                <div class="characteristic-item-content__suptext">Деталі, що важливі на малому масштабі…</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="page__companies companies">
        <div class="companies__conteiner conteiner">
            <div class="companies__inner">
                <div class="companies__item"><img src="{{ asset('assets/img/companies/1.svg') }}" alt="1"></div>
                <div class="companies__item"><img src="{{ asset('assets/img/companies/2.svg') }}" alt="2"></div>
                <div class="companies__item"><img src="{{ asset('assets/img/companies/3.svg') }}" alt="3"></div>
                <div class="companies__item"><img src="{{ asset('assets/img/companies/4.svg') }}" alt="4"></div>
                <div class="companies__item"><img src="{{ asset('assets/img/companies/5.svg') }}" alt="5"></div>
                <div class="companies__item"><img src="{{ asset('assets/img/companies/6.svg') }}" alt="6"></div>
            </div>
        </div>
    </section>

    <section class="page__subscribe subscribe">
        <div class="conteiner conteiner_subscribe">
            <div class="subscribe__inner">
                <div class="subscribe__items subscribe-items">
                    <div class="subscribe-items__text">Підпишіться на останні новини</div>
                    <form class="subscribe-items__form form-items">
                        <input class="form-items__search" type="email" name="q" placeholder="Ваша електронна пошта" aria-label="Ваша електронна пошта" required>
                        <button class="form-items__button" type="submit" value="Subscribe">Підписатися</button>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <section class="page__support support">
        <div class="conteiner">
            <div class="support__header block-header">
                <div class="block-header__title anim-item anim-no-hide">Зв’яжіться з нами</div>
                <div class="block-header__suptitle anim-item anim-no-hide">Допомагаємо розв’язати конфлікт між <br> двома великими напрямами класичної фізики: ньютонівською механікою</div>
            </div>
            <div class="support__inner support-cards">
                <div class="support-cards__colums">
                    <div class="support-cards__items support-cards-item">
                        <div class="support-cards-item__img"><img src="{{ asset('assets/img/support/phone.svg') }}" alt="Телефон"></div>
                        <div class="support-cards-item__contact">
                            <a href="mailto:georgia.young@example.com" class="support-cards-item__contact support-cards-item__contact_email">georgia.young@example.com</a>
                            <a href="mailto:georgia.young@ple.com" class="support-cards-item__contact support-cards-item__contact_email">georgia.young@ple.com</a>
                        </div>
                        <div class="support-cards-item__text">Отримати підтримку</div>
                        <a class="support-cards-item__button" href="#">Надіслати запит</a>
                    </div>
                </div>
                <div class="support-cards__colums support-cards__colums_blue">
                    <div class="support-cards__items support-cards-item">
                        <div class="support-cards-item__img"><img src="{{ asset('assets/img/support/location.svg') }}" alt="Локація"></div>
                        <div class="support-cards-item__contact">
                            <a href="mailto:georgia.young@example.com" class="support-cards-item__contact support-cards-item__contact_email">georgia.young@example.com</a>
                            <a href="mailto:georgia.young@ple.com" class="support-cards-item__contact support-cards-item__contact_email">georgia.young@ple.com</a>
                        </div>
                        <div class="support-cards-item__text">Отримати підтримку</div>
                        <a class="support-cards-item__button" href="#">Надіслати запит</a>
                    </div>
                </div>
                <div class="support-cards__colums">
                    <div class="support-cards__items support-cards-item">
                        <div class="support-cards-item__img"><img src="{{ asset('assets/img/support/message.svg') }}" alt="Повідомлення"></div>
                        <div class="support-cards-item__contact">
                            <a href="mailto:georgia.young@example.com" class="support-cards-item__contact support-cards-item__contact_email">georgia.young@example.com</a>
                            <a href="mailto:georgia.young@ple.com" class="support-cards-item__contact support-cards-item__contact_email">georgia.young@ple.com</a>
                        </div>
                        <div class="support-cards-item__text">Отримати підтримку</div>
                        <a class="support-cards-item__button" href="#">Надіслати запит</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="page__contact contact">
        <div class="conteiner">
            <div class="contact__inner">
                <div class="contact__items contact-item">
                    <div class="contact-item__text contact-item-text">
                        <div class="contact-item-text__title anim-item anim-no-hide">Консалтингова агенція для вашого бізнесу</div>
                        <div class="contact-item-text__suptitle anim-item anim-no-hide">Швидке рішення для складних задач</div>
                    </div>
                    <a class="contact-item__buttom" href="#">Зв’язатися з нами</a>
                </div>
            </div>
        </div>
    </section>
@endsection

@push('scripts')
    <script type="text/javascript" src="{{ asset('assets/js/popup.js') }}"></script>
    <script type="text/javascript" src="{{ asset('assets/js/animation.js') }}"></script>
@endpush

