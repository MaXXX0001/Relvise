<header class="page__header header">
    <div class="conteiner">
        <div class="header__inner">
            <a class="header__logo" href="{{ route('home') }}">
                <img src="{{ asset('assets/img/header/logo.svg') }}" alt="Логотип Relvise">
            </a>
            <nav class="header__menu menu">
                <ul class="menu__list">
                    <li class="menu__item">
                        <a class="menu__link" href="{{ route('home') }}">Головна</a>
                    </li>
                    <li class="menu__item">
                        <a class="menu__link" href="{{ route('product') }}">Продукти</a>
                    </li>
                    <li class="menu__item">
                        <a class="menu__link" href="{{ route('pricing') }}">Тарифи</a>
                    </li>
                    <li class="menu__item">
                        <a class="menu__link" href="{{ route('contact') }}">Контакти</a>
                    </li>
                </ul>
            </nav>
            <div class="header__burger">
                <div class="header-burger">
                    <span></span>
                </div>
            </div>
        </div>
    </div>

    @if (Route::currentRouteName() === 'home')
        <div class="header__ibg ibg"><img src="{{ asset('assets/img/intro/intro.jpg') }}" alt="Вступне зображення"></div>
    @endif
</header>
