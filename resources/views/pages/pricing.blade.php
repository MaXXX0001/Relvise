@extends('layouts.app')

@section('title', 'Тарифи — Relvise')

@section('content')
    <section class="page__intro intro">
        <div class="conteiner">
            <div class="intro__inner_pricing">
                <div class="intro__text intro-text">
                    <div class="intro-text__title anim-item anim-no-hide">Наші тарифні плани</div>
                    <div class="intro-text__suptitle anim-item anim-no-hide">Оберіть ідеальний план для потреб і бюджету вашого бізнесу</div>
                </div>
            </div>
        </div>
    </section>

    <section class="page__pricing pricing">
        <div class="conteiner">
            <div class="pricing__inner">
                <div class="pricing__item">
                    <div class="pricing__header">
                        <h3 class="pricing__title">Базовий</h3>
                        <div class="pricing__price">$29<span>/місяць</span></div>
                    </div>
                    <div class="pricing__content">
                        <ul class="pricing__features">
                            <li class="pricing__feature">Базовий фінансовий аналіз</li>
                            <li class="pricing__feature">10 годин консультацій</li>
                            <li class="pricing__feature">Підтримка електронною поштою</li>
                            <li class="pricing__feature">Базова звітність</li>
                        </ul>
                        <a href="#" class="pricing__button">Обрати план</a>
                    </div>
                </div>

                <div class="pricing__item pricing__item_featured">
                    <div class="pricing__header">
                        <h3 class="pricing__title">Стандарт</h3>
                        <div class="pricing__price">$59<span>/місяць</span></div>
                    </div>
                    <div class="pricing__content">
                        <ul class="pricing__features">
                            <li class="pricing__feature">Розширений фінансовий аналіз</li>
                            <li class="pricing__feature">25 годин консультацій</li>
                            <li class="pricing__feature">Пріоритетна підтримка електронною поштою</li>
                            <li class="pricing__feature">Детальна звітність</li>
                            <li class="pricing__feature">Квартальні огляди</li>
                        </ul>
                        <a href="#" class="pricing__button">Обрати план</a>
                    </div>
                </div>

                <div class="pricing__item">
                    <div class="pricing__header">
                        <h3 class="pricing__title">Преміум</h3>
                        <div class="pricing__price">$99<span>/місяць</span></div>
                    </div>
                    <div class="pricing__content">
                        <ul class="pricing__features">
                            <li class="pricing__feature">Комплексні фінансові рішення</li>
                            <li class="pricing__feature">Необмежені консультації</li>
                            <li class="pricing__feature">Телефонна підтримка 24/7</li>
                            <li class="pricing__feature">Звіти під ваші потреби</li>
                            <li class="pricing__feature">Щомісячні огляди</li>
                            <li class="pricing__feature">Стратегічне планування</li>
                        </ul>
                        <a href="#" class="pricing__button">Обрати план</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
@endsection

