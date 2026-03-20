document.addEventListener('DOMContentLoaded', function() {
    const paymentForm = document.getElementById('payment-form');
    
    if (paymentForm) {
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Сбор данных
            const amount = document.getElementById('amount')?.value;
            const cardNumber = document.getElementById('card-number')?.value.trim();
            const cardExpiry = document.getElementById('card-expiry')?.value.trim();
            const cardCvc = document.getElementById('card-cvc')?.value.trim();
            const cardName = document.getElementById('card-name')?.value.trim();
            
            // Проверка суммы (минимум 10 рублей)
            const amountNum = parseInt(amount, 10);
            if (!amount || isNaN(amountNum) || amountNum < 10) {
                alert('Минимальная сумма пополнения — 10 ₽');
                return;
            }
            
            // Проверка заполнения полей
            if (!cardNumber || !cardExpiry || !cardCvc || !cardName) {
                alert('Заполните все поля карты');
                return;
            }
            
            // Проверка длины номера карты
            const cleanCardNumber = cardNumber.replace(/\s/g, '');
            if (cleanCardNumber.length < 16) {
                alert('Введите корректный номер карты (16 цифр)');
                return;
            }
            
            // Проверка CVC
            if (cardCvc.length !== 3 || !/^\d+$/.test(cardCvc)) {
                alert('Введите корректный CVC код (3 цифры)');
                return;
            }
            
            // Кнопка в состояние загрузки
            const payButton = document.getElementById('pay-button');
            payButton.innerText = 'Обработка...';
            payButton.disabled = true;
            
            // Мгновенный редирект (без задержки)
            window.location.href = 'error.html';
        });
    }
    
    // Форматирование номера карты
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            if (value.length > 16) value = value.slice(0, 16);
            let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formatted;
        });
    }
    
    // Форматирование срока ММ/ГГ
    const expiryInput = document.getElementById('card-expiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\//g, '');
            if (value.length > 4) value = value.slice(0, 4);
            if (value.length >= 3) {
                value = value.slice(0, 2) + '/' + value.slice(2);
            }
            e.target.value = value;
        });
    }
    
    // Только цифры для CVC
    const cvcInput = document.getElementById('card-cvc');
    if (cvcInput) {
        cvcInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
        });
    }
    
    // Автоматическое форматирование суммы
    const amountInput = document.getElementById('amount');
    if (amountInput) {
        amountInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^\d]/g, '');
            if (value === '') value = '10';
            let intValue = parseInt(value, 10);
            if (intValue < 10) intValue = 10;
            e.target.value = intValue;
        });
    }
});