<!DOCTYPE html>
<html lang="uk">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <link rel="preconnect" href="https://fonts.gstatic.com">
    <link href="https://fonts.googleapis.com/css2?family=Sen&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css?family=Montserrat:100,100italic,200,200italic,300,300italic,regular,italic,500,500italic,600,600italic,700,700italic,800,800italic,900,900italic" rel="stylesheet" />

    <link rel="stylesheet" href="{{ asset('assets/css/style.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/burger.css') }}">

    <title>@yield('title', 'Relvise')</title>
</head>

<body>
<div class="wrapper page">
    @include('partials.header')

    <main>
        @yield('content')
    </main>

    @include('partials.footer')
</div>

{{-- Scripts (залишаємо як у статичних сторінках: через public/assets/js) --}}
<script type="text/javascript" src="https://code.jquery.com/jquery-3.5.1.min.js"></script>
<script type="text/javascript" src="{{ asset('assets/js/burger.js') }}"></script>
<script type="text/javascript" src="{{ asset('assets/js/headerfixed.js') }}"></script>
<script type="text/javascript" src="{{ asset('assets/js/search.js') }}"></script>
<script type="text/javascript" src="{{ asset('assets/js/validation.js') }}"></script>

@stack('scripts')
</body>
</html>
