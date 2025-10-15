import React, { useState, useEffect } from 'react';
import './Calendar.css'; // Убедитесь, что у вас есть этот CSS файл

const Calendar = () => {
  const cellCount = 30; // Количество дней в декабре (30 кнопок)
  const cols = 5; // Количество колонок
  const rows = Math.ceil(cellCount / cols);

  // --- Состояние ---
  const [openedCells, setOpenedCells] = useState({}); // { index: true }
  const [displayedContent, setDisplayedContent] = useState('calendar'); // 'calendar', 'video', 'secret'
  const [currentVideoSrc, setCurrentVideoSrc] = useState(''); // Источник видео для отображения

  // --- Проверка времени для кнопки "Открыть все кнопки" ---
  const isTimeToOpenAll = () => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const targetDate = new Date(currentYear, 11, 31, 23, 0, 0); // 31 декабря, 23:00
    return today >= targetDate;
  };

  const [canOpenAll, setCanOpenAll] = useState(isTimeToOpenAll());

  // --- Загрузка состояния из localStorage ---
  useEffect(() => {
    const savedOpenedCells = localStorage.getItem('openedCalendarCells');
    if (savedOpenedCells) {
      setOpenedCells(JSON.parse(savedOpenedCells)); // Исправлена опечатка
    }
  }, []);

  // --- Сохранение состояния в localStorage ---
  useEffect(() => {
    localStorage.setItem('openedCalendarCells', JSON.stringify(openedCells));
  }, [openedCells]);

  // --- Обработчики кликов ---

  const handleCellClick = (index) => {
    const cellDayNumber = index + 1;
    const today = new Date();
    const currentDay = today.getDate();
    const currentMonth = today.getMonth(); // 0-11

    const isClickable = (currentMonth === 11 && currentDay >= cellDayNumber) || openedCells[index];

    if (isClickable) {
      setCurrentVideoSrc(`/video/${cellDayNumber}.mp4`);
      setDisplayedContent('video');
      setOpenedCells(prevOpenedCells => ({ ...prevOpenedCells, [index]: true }));
    } else {
      alert(`Эта кнопка откроется ${cellDayNumber} декабря.`);
    }
  };

  const handleSecretMessageClick = () => {
    const allCellsOpened = Object.keys(openedCells).length === cellCount && Object.values(openedCells).every(Boolean);
    const currentYear = new Date().getFullYear();
    const isSecretMessageTime = new Date(currentYear, 11, 31, 23, 0, 0); // 31 декабря, 23:00

    if (allCellsOpened && new Date() >= isSecretMessageTime) {
      setDisplayedContent('secret');
      setCurrentVideoSrc('/video/31.mp4');
    } else if (!allCellsOpened) {
      alert("Сначала откройте все кнопки!");
    } else {
      alert(`Кнопка 'Секретное сообщение' станет доступна 31 декабря в 23:00.`);
    }
  };

  // --- Функции навигации и управления ---

  const handleBackToCalendar = () => {
    setDisplayedContent('calendar');
    setCurrentVideoSrc('');
  };

  const handleOpenAllButtons = () => {
    if (!canOpenAll) {
      alert("Эта функция станет доступна 31 декабря в 23:00.");
      return;
    }
    const allNewOpenedCells = {};
    for (let i = 0; i < cellCount; i++) {
      allNewOpenedCells[i] = true;
    }
    setOpenedCells(allNewOpenedCells);
    alert("Все кнопки теперь открыты!");
  };

  // --- Рендеринг контента ---

  if (displayedContent === 'video') {
    return (
      <div className="calendar-container">
        <div className="video-display">
          <video src={currentVideoSrc} autoPlay loop muted controls width="100%" />
          <br/>
          <button className="open-all-button" onClick={handleBackToCalendar}>
            Назад к календарю
          </button>
        </div>
      </div>
    );
  }

  if (displayedContent === 'secret') {
    return (
      <div className="secret-page">
        <h1>С Новым Годом, моя дорогая Настя!</h1>
        <p>Пусть этот год принесет тебе счастье, любовь и исполнение всех желаний!</p>
        <p>Ты самое лучшее, что случилось со мной.</p>
        <p>С любовью, твой Макс</p>
        {currentVideoSrc && <video src={currentVideoSrc} autoPlay loop muted controls width="80%" />}
        <br/>
        <button onClick={() => setDisplayedContent('calendar')}>Вернуться</button>
      </div>
    );
  }

  // --- Отображение календаря (по умолчанию) ---
  return (
    <div className="calendar-container">
      <h2>💖Календарь для моей любимой Бусинки Насти💖</h2>
      <div className="calendar-grid">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={rowIndex} className="calendar-row">
            {Array.from({ length: cols }).map((_, colIndex) => {
              const index = rowIndex * cols + colIndex;
              if (index < cellCount) {
                const cellDayNumber = index + 1;
                const today = new Date();
                const currentDay = today.getDate();
                const currentMonth = today.getMonth(); // 0-11

                const isClickable = (currentMonth === 11 && currentDay >= cellDayNumber) || openedCells[index];

                return (
                  <button
                    key={index}
                    className={`calendar-cell ${openedCells[index] ? 'opened' : ''} ${isClickable ? 'clickable' : 'not-clickable'}`}
                    onClick={() => handleCellClick(index)}
                    disabled={!isClickable}
                  >
                    {index + 1}
                  </button>
                );
              }
              return null;
            })}
          </div>
        ))}
      </div>

      {/* Условное отображение кнопки "Открыть все кнопки" */}
      {canOpenAll && (
        <button className="open-all-button" onClick={handleOpenAllButtons}>
          Открыть все кнопки
        </button>
      )}
      <br/>
      <button className="secret-message-button" onClick={handleSecretMessageClick}>
        Секретное сообщение
      </button>
    </div>
  );
};

export default Calendar;
