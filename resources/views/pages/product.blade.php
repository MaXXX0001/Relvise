@extends('layouts.app')

@section('title', 'Продукти — Relvise')

@section('content')
    <section class="page__intro intro">
        <div class="conteiner">
            <div class="intro__inner_product">
                <div class="intro__text intro-text">
                    <div class="intro-text__title anim-item anim-no-hide">Наші продукти</div>
                    <div class="intro-text__suptitle anim-item anim-no-hide">Ознайомтеся з нашим широким асортиментом продуктів, створених, щоб задовольнити ваші потреби.</div>
                </div>
            </div>
        </div>
    </section>

    <section class="page__products products">
        <div class="conteiner">
            <div class="products__inner">
                <div class="products__item">
                    <img src="{{ asset('assets/img/products/product1.jpeg') }}" alt="Product 1">
                    <div class="products__content">
                        <h3 class="products__title">Консалтинг у сфері фінансових послуг</h3>
                        <p class="products__description">Опис продукту 1 з детальнішою інформацією про його можливості та переваги.</p>
                        <a href="#" class="products__button">Дізнатися більше</a>
                    </div>
                </div>

                <div class="products__item">
                    <img src="{{ asset('assets/img/products/product2.jpeg') }}" alt="Product 2">
                    <div class="products__content">
                        <h3 class="products__title">Фінанси та консалтинг</h3>
                        <p class="products__description">Опис продукту 2 з детальнішою інформацією про його можливості та переваги.</p>
                        <a href="#" class="products__button">Дізнатися більше</a>
                    </div>
                </div>

                <div class="products__item">
                    <img src="{{ asset('assets/img/products/product3.jpeg') }}" alt="Product 3">
                    <div class="products__content">
                        <h3 class="products__title">Екологічний консалтинг</h3>
                        <p class="products__description">Опис продукту 3 з детальнішою інформацією про його можливості та переваги.</p>
                        <a href="#" class="products__button">Дізнатися більше</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
@endsection
