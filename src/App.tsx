import { useEffect, useMemo, useState } from 'react';
import { interviewQuestions } from './data/questions';
import { Category, Language } from './types';

type Filter = 'all' | Category;

const uiText: Record<Language, Record<string, string>> = {
  de: {
    appTitle: 'Senior Full Stack Interview Trainer',
    appSubtitle:
      '100 Fragen zu JavaScript, TypeScript und React mit Kurzantwort, Deep Dive und weiterführenden Ressourcen.',
    language: 'Sprache',
    filter: 'Bereich',
    all: 'Alle',
    javascript: 'JavaScript',
    typescript: 'TypeScript',
    react: 'React',
    progress: 'Fortschritt',
    of: 'von',
    showAnswer: 'Antwort anzeigen',
    hideAnswer: 'Antwort ausblenden',
    shortAnswer: 'Kurzantwort (2-5 Sätze mit Beispiel)',
    codeExample: 'Kurzes Codebeispiel',
    deepDive: 'Ausführliche Erklärung',
    resources: 'Weiterführende Links',
    prev: 'Zurück',
    next: 'Weiter',
    random: 'Zufallsfrage',
    noQuestions: 'Keine Fragen für diesen Filter.',
  },
  en: {
    appTitle: 'Senior Full Stack Interview Trainer',
    appSubtitle:
      '100 questions across JavaScript, TypeScript, and React with concise answers, deep dives, and curated resources.',
    language: 'Language',
    filter: 'Category',
    all: 'All',
    javascript: 'JavaScript',
    typescript: 'TypeScript',
    react: 'React',
    progress: 'Progress',
    of: 'of',
    showAnswer: 'Show answer',
    hideAnswer: 'Hide answer',
    shortAnswer: 'Short answer (2-5 sentences with example)',
    codeExample: 'Short code example',
    deepDive: 'Detailed explanation',
    resources: 'Useful links',
    prev: 'Previous',
    next: 'Next',
    random: 'Random question',
    noQuestions: 'No questions available for this filter.',
  },
};

const filterOrder: Filter[] = ['all', 'javascript', 'typescript', 'react'];

const categoryBadgeClass: Record<Filter, string> = {
  all: 'badge badge-all',
  javascript: 'badge badge-javascript',
  typescript: 'badge badge-typescript',
  react: 'badge badge-react',
};

function App() {
  const [language, setLanguage] = useState<Language>('de');
  const [filter, setFilter] = useState<Filter>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);

  const t = uiText[language];

  const filteredQuestions = useMemo(() => {
    if (filter === 'all') {
      return interviewQuestions;
    }

    return interviewQuestions.filter((question) => question.category === filter);
  }, [filter]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsAnswerVisible(false);
  }, [filter]);

  const currentQuestion = filteredQuestions[currentIndex];

  const totalQuestions = filteredQuestions.length;
  const progressValue = totalQuestions === 0 ? 0 : ((currentIndex + 1) / totalQuestions) * 100;

  const moveToPrevious = () => {
    if (totalQuestions === 0) {
      return;
    }

    setCurrentIndex((prev) => (prev === 0 ? totalQuestions - 1 : prev - 1));
    setIsAnswerVisible(false);
  };

  const moveToNext = () => {
    if (totalQuestions === 0) {
      return;
    }

    setCurrentIndex((prev) => (prev === totalQuestions - 1 ? 0 : prev + 1));
    setIsAnswerVisible(false);
  };

  const moveToRandom = () => {
    if (totalQuestions <= 1) {
      return;
    }

    let nextIndex = currentIndex;
    while (nextIndex === currentIndex) {
      nextIndex = Math.floor(Math.random() * totalQuestions);
    }

    setCurrentIndex(nextIndex);
    setIsAnswerVisible(false);
  };

  return (
    <div className="page-shell">
      <div className="background-glow glow-left" />
      <div className="background-glow glow-right" />

      <main className="app">
        <header className="hero">
          <p className="eyebrow">Interview Prep</p>
          <h1>{t.appTitle}</h1>
          <p className="subtitle">{t.appSubtitle}</p>
        </header>

        <section className="controls">
          <div className="control-group">
            <p>{t.language}</p>
            <div className="segmented-control">
              <button
                className={language === 'de' ? 'selected' : ''}
                onClick={() => setLanguage('de')}
                type="button"
              >
                Deutsch
              </button>
              <button
                className={language === 'en' ? 'selected' : ''}
                onClick={() => setLanguage('en')}
                type="button"
              >
                English
              </button>
            </div>
          </div>

          <div className="control-group">
            <p>{t.filter}</p>
            <div className="chip-row">
              {filterOrder.map((entry) => (
                <button
                  key={entry}
                  className={`chip ${filter === entry ? 'active' : ''}`}
                  onClick={() => setFilter(entry)}
                  type="button"
                >
                  {t[entry]}
                </button>
              ))}
            </div>
          </div>
        </section>

        {currentQuestion ? (
          <>
            <section className="question-card">
              <div className="card-top-row">
                <span className={categoryBadgeClass[currentQuestion.category]}>{t[currentQuestion.category]}</span>
                <span className="progress-copy">
                  {t.progress}: {currentIndex + 1} {t.of} {totalQuestions}
                </span>
              </div>

              <div className="progress-bar" aria-hidden="true">
                <span style={{ width: `${progressValue}%` }} />
              </div>

              <h2>{currentQuestion.question[language]}</h2>

              <div className="actions">
                <button className="primary" onClick={() => setIsAnswerVisible((value) => !value)} type="button">
                  {isAnswerVisible ? t.hideAnswer : t.showAnswer}
                </button>
                <button onClick={moveToPrevious} type="button">
                  {t.prev}
                </button>
                <button onClick={moveToNext} type="button">
                  {t.next}
                </button>
                <button onClick={moveToRandom} type="button">
                  {t.random}
                </button>
              </div>
            </section>

            <section className={`answer-grid ${isAnswerVisible ? 'visible' : 'hidden'}`}>
              <article className="answer-panel">
                <h3>{t.shortAnswer}</h3>
                <p>{isAnswerVisible ? currentQuestion.shortAnswer[language] : '...'}</p>
                {isAnswerVisible ? (
                  <>
                    <h4>{t.codeExample}</h4>
                    <pre className="code-block">
                      <code>{currentQuestion.codeExample}</code>
                    </pre>
                  </>
                ) : null}
              </article>

              <article className="answer-panel">
                <h3>{t.deepDive}</h3>
                <p>{isAnswerVisible ? currentQuestion.deepDive[language] : '...'}</p>
              </article>

              <article className="answer-panel links-panel">
                <h3>{t.resources}</h3>
                {isAnswerVisible ? (
                  <ul>
                    {currentQuestion.links.slice(0, 3).map((resource) => (
                      <li key={resource.url}>
                        <a href={resource.url} rel="noreferrer" target="_blank">
                          {resource.label[language]}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>...</p>
                )}
              </article>
            </section>
          </>
        ) : (
          <p className="no-data">{t.noQuestions}</p>
        )}
      </main>
    </div>
  );
}

export default App;
