// Находим форму записи по её идентификатору
const contactForm = document.getElementById("contact-form");

// Находим элемент, в котором будет показан текущий год
const currentYear = document.getElementById("current-year");

// Номер WhatsApp владельца салона.
// Пиши номер без плюса, пробелов, скобок и дефисов.
const salonPhone = "77011234567";

// Проверяем, существует ли форма на странице
if (contactForm) {
    // Следим за нажатием кнопки «Отправить заявку»
    contactForm.addEventListener("submit", function (event) {
        // Отменяем обычную отправку формы
        // и перезагрузку страницы
        event.preventDefault();

        // Получаем имя клиента из поля с id="name"
        const clientName = document
            .getElementById("name")
            .value
            .trim();

        // Получаем номер телефона клиента
        const clientPhone = document
            .getElementById("phone")
            .value
            .trim();

        // Получаем выбранную услугу
        const selectedService = document
            .getElementById("service")
            .value;

        // Проверяем, ввёл ли пользователь имя
        if (clientName === "") {
            alert("Пожалуйста, введите ваше имя.");
            return;
        }

        // Проверяем, ввёл ли пользователь телефон
        if (clientPhone === "") {
            alert("Пожалуйста, введите номер телефона.");
            return;
        }

        // Создаём готовое сообщение для WhatsApp
        const message =
            `Здравствуйте! Меня зовут ${clientName}. ` +
            `Хочу записаться на услугу: ${selectedService}. ` +
            `Мой номер телефона: ${clientPhone}.`;

        // Преобразуем сообщение,
        // чтобы русские буквы и пробелы правильно работали в ссылке
        const encodedMessage = encodeURIComponent(message);

        // Создаём ссылку для открытия WhatsApp
        const whatsappLink =
            `https://wa.me/${salonPhone}?text=${encodedMessage}`;

        // Открываем WhatsApp в новой вкладке
        window.open(whatsappLink, "_blank");
    });
}

// Проверяем, существует ли элемент для года
if (currentYear) {
    // Получаем текущий год и показываем его в подвале сайта
    currentYear.textContent = new Date().getFullYear();
}