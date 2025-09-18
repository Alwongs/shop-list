import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
    .use(initReactI18next)
    .init({
        resources: {
            en: {
                translation: {
                    home: "Home",
                    settings: "Settings",
                    language: "Language",
                    productName: "Product name",
                    products: "Products",
                    save: "Save",
                    update: "Update",
                    emptyList: "Empty list",
                    addProduct: "Add product",
                    price: "Зrice",
                    editAction: 'Edit',
                    newProduct: 'New product',
                    cancel: 'Cancel',
                    toDelete: 'Delete',
                    currencySymbol: '$',
                    clearShopList: 'Clear shop list',
                    success: 'Success',
                    dataHasBeenCleared: 'Data has been cleared',
                    alreadyInShopList: 'Already in shop list',
                    clearStorage: 'Clear Storage',
                },
            },
            ru: {
                translation: {
                    home: "Главная",
                    settings: "Настройки",
                    language: "Язык",
                    productName: "Название продукта",
                    products: "Продукты",
                    save: "Сохранить",
                    update: "Обновить",
                    emptyList: "Список пуст",
                    addProduct: "Добавить продукт",
                    price: "Цена",
                    editAction: 'Редактирование',
                    newProduct: 'Новый продукт',
                    cancel: 'Отмена',
                    toDelete: 'Удалить',
                    currencySymbol: 'р',
                    clearShopList: 'Очистить список',
                    success: 'Успешно',
                    dataHasBeenCleared: 'Данные очищены',
                    alreadyInShopList: 'Уже в списке продуктов',
                    clearStorage: 'Очистить все данные',
                },
            },
        },
        lng: "ru", // язык по умолчанию
        fallbackLng: "en", // язык по умолчанию, если перевод не найден
        interpolation: {
            escapeValue: false, // React уже экранирует значения
        },
    });

export default i18n;
