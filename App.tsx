import React, { useState } from 'react';

const GIFT_IDEAS = [
  "Что-то для уюта на рабочем столе",
  "Вкусный чай, кофе или какао",
  "Забавная кружка с мемом",
  "Сертификат в книжный магазин",
  "Настольная игра для офисных пауз",
  "Стильный блокнот и ручка",
  "Набор необычных сладостей",
  "Теплые и смешные носки",
  "Ароматическая свеча с приятным запахом",
  "Планер или ежедневник на новый год",
  "Набор качественных чаев в подарочной упаковке",
  "Массажный мячик для снятия стресса",
  "Красивая карта мира или постер",
  "Организатор для рабочего стола",
  "Согревающий плед или шарф",
  "Набор для горячего шоколада",
  "Светильник-ночник с мягким светом",
  "Кошелек или чехол для телефона",
  "Набор специй для гурманов",
  "Свечи с эфирными маслами",
  "Мини-растение в красивом горшке",
  "Качественные наушники или блютус-колонка",
  "Набор для приготовления кофе или чая",
  "Интересная книга или комиксы",
  "Косметичка с натуральными средствами",
  "Термокружка для долгого сохранения тепла",
  "Набор для рисования или раскрашивания",
  "Ароматические соли для ванны",
  "Сувенир с символикой города или страны",
  "Календарь с мотивирующими цитатами"
];

const App: React.FC = () => {
  const [randomIdea, setRandomIdea] = useState<string>('');

  const handleGenerateIdea = () => {
    const randomIndex = Math.floor(Math.random() * GIFT_IDEAS.length);
    setRandomIdea(GIFT_IDEAS[randomIndex]);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold text-center mb-8">🎁 Почта Тайного Санты 🎁</h1>
      
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-xl mb-4">Пункт приема подарков</p>
        <p className="text-lg text-green-400 mb-6">Доступно идей подарков: {GIFT_IDEAS.length}</p>
        
        <button
          onClick={handleGenerateIdea}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-lg font-medium transition-colors"
        >
          🎲 Нажми, чтобы получить идею
        </button>
        
        {randomIdea && (
          <div className="mt-6 p-4 bg-yellow-900/30 border border-yellow-500 rounded-lg">
            <p className="text-lg font-medium text-yellow-300">
              💡 {randomIdea}
            </p>
          </div>
        )}
        
        <div className="mt-8 p-4 bg-slate-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">Как это работает?</h2>
          <ul className="text-left space-y-2">
            <li>1. Вы тайно получили имя коллеги</li>
            <li>2. Подготовьте для него или нее подарок</li>
            <li>3. Аккуратно оставьте подарок здесь</li>
            <li>4. Не забудьте забрать свой подарок в день X!</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default App;
