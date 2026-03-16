'use client';

import { useEffect, useState } from 'react';
import {
  QUESTIONS,
  TASKS,
  getRandomTicket,
  getTicketFromStorage,
  saveTicketToStorage,
  isResetUsed,
  setResetUsed,
  type Ticket,
} from './data';

export default function ExamTicket() {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [mounted, setMounted] = useState(false);
  const [resetUsed, setResetUsedState] = useState(false);

  useEffect(() => {
    let current = getTicketFromStorage();
    if (!current) {
      current = getRandomTicket();
      saveTicketToStorage(current);
    }
    setTicket(current);
    setResetUsedState(isResetUsed());
    setMounted(true);
  }, []);

  const handleReset = () => {
    if (resetUsed) return;
    const newTicket = getRandomTicket();
    saveTicketToStorage(newTicket);
    setResetUsed();
    setResetUsedState(true);
    setTicket(newTicket);
  };

  if (!mounted || !ticket) {
    return (
      <div className="loading">
        <div className="spinner" />
        <p>Загрузка билета...</p>
      </div>
    );
  }

  const [q1, q2] = ticket.questionIds;
  const task = TASKS[ticket.taskId];

  return (
    <div className="ticket">
      <header className="ticket-header">
        <h1>Экзаменационный билет</h1>
        <p className="time-hint">Рекомендуемое время: до 30 минут</p>
        {!resetUsed && (
          <button type="button" className="reset-btn" onClick={handleReset}>
            Получить новый билет
          </button>
        )}
      </header>

      <section className="section">
        <h2>Вопросы</h2>
        <ol className="questions-list">
          <li className="question-card">
            <span className="question-label">Вопрос 1</span>
            <p>{QUESTIONS[q1]}</p>
          </li>
          <li className="question-card">
            <span className="question-label">Вопрос 2</span>
            <p>{QUESTIONS[q2]}</p>
          </li>
        </ol>
      </section>

      <section className="section">
        <h2>Практическое задание</h2>
        <div className="task-card">
          <span className="task-label">Задание</span>
          <p>{task}</p>
        </div>
      </section>

      <footer className="ticket-footer">
        <p>Ответы можно готовить в любом редакторе или на листе. Удачи на экзамене!</p>
      </footer>
    </div>
  );
}
