import { Category, InterviewQuestion, LinkResource } from '../types';

interface QuestionSeed {
  category: Category;
  topicDe: string;
  topicEn: string;
  questionDe: string;
  questionEn: string;
  insightDe: string;
  insightEn: string;
  exampleDe: string;
  exampleEn: string;
  topicUrl: string;
}

const categoryLinks: Record<Category, LinkResource[]> = {
  javascript: [
    {
      label: {
        de: 'You Don\'t Know JS (Buchreihe)',
        en: 'You Don\'t Know JS (Book Series)',
      },
      url: 'https://github.com/getify/You-Dont-Know-JS',
    },
    {
      label: {
        de: 'JavaScript.info (Deep Dives)',
        en: 'JavaScript.info (Deep Dives)',
      },
      url: 'https://javascript.info/',
    },
  ],
  typescript: [
    {
      label: {
        de: 'TypeScript Handbook',
        en: 'TypeScript Handbook',
      },
      url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
    },
    {
      label: {
        de: 'Total TypeScript Artikel',
        en: 'Total TypeScript Articles',
      },
      url: 'https://www.totaltypescript.com/articles',
    },
  ],
  react: [
    {
      label: {
        de: 'React Dokumentation',
        en: 'React Documentation',
      },
      url: 'https://react.dev/learn',
    },
    {
      label: {
        de: 'Kent C. Dodds Blog',
        en: 'Kent C. Dodds Blog',
      },
      url: 'https://kentcdodds.com/blog',
    },
  ],
};

const categoryPerspective: Record<Category, { de: string; en: string }> = {
  javascript: {
    de: 'Im Senior-Interview solltest du Laufzeitverhalten, Fehlerbilder im Event Loop und pragmatische Performance-Trade-offs klar benennen.',
    en: 'In a senior interview, clearly explain runtime behavior, event-loop failure modes, and practical performance trade-offs.',
  },
  typescript: {
    de: 'Im Senior-Interview solltest du zeigen, wie du mit Typen APIs stabilisierst und gleichzeitig Developer Experience hoch hältst.',
    en: 'In a senior interview, show how you use types to stabilize APIs while keeping developer experience high.',
  },
  react: {
    de: 'Im Senior-Interview solltest du Render-Zyklen, State-Modellierung und Performance-Auswirkungen in echten Produktflows erklären können.',
    en: 'In a senior interview, you should explain render cycles, state modeling, and performance impact in real product flows.',
  },
};

const categoryPitfall: Record<Category, { de: string; en: string }> = {
  javascript: {
    de: 'typische Fehler wie versteckte Mutation, Promise-Ketten ohne Fehlerpfad oder blockierende CPU-Arbeit auf dem Main Thread',
    en: 'common mistakes like hidden mutation, promise chains without error paths, or CPU-heavy work on the main thread',
  },
  typescript: {
    de: 'typische Fehler wie zu frühes `any`, unvollständige Narrowing-Logik und fehlende Runtime-Validierung',
    en: 'common mistakes such as introducing `any` too early, incomplete narrowing, and missing runtime validation',
  },
  react: {
    de: 'typische Fehler wie unnötige Re-Renders, instabile Effekt-Abhängigkeiten oder vermischte Server-/Client-Zustände',
    en: 'common mistakes like unnecessary re-renders, unstable effect dependencies, or mixed server/client state responsibilities',
  },
};

const javascriptSeeds: Omit<QuestionSeed, 'category'>[] = [
  {
    topicDe: 'Closures',
    topicEn: 'Closures',
    questionDe: 'Was ist eine Closure in JavaScript und wann ist sie nützlich?',
    questionEn: 'What is a closure in JavaScript and when is it useful?',
    insightDe: 'Closures erlauben Funktionen, auf Variablen ihres äußeren Scopes zuzugreifen, selbst nachdem die äußere Funktion beendet wurde.',
    insightEn: 'Closures let functions access variables from their outer scope, even after the outer function has finished.',
    exampleDe: 'Eine Factory-Funktion kann einen privaten Counter kapseln und nur `increment()` nach außen geben.',
    exampleEn: 'A factory function can encapsulate a private counter and only expose `increment()` externally.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures',
  },
  {
    topicDe: '`this`-Binding',
    topicEn: '`this` binding',
    questionDe: 'Wie funktioniert `this`-Binding in JavaScript?',
    questionEn: 'How does `this` binding work in JavaScript?',
    insightDe: '`this` wird durch den Aufrufkontext bestimmt und nicht durch den Ort der Funktionsdefinition.',
    insightEn: '`this` is determined by call-site context, not by where the function is defined.',
    exampleDe: 'Bei `obj.method()` zeigt `this` auf `obj`, bei einem losgelösten Callback oft auf `undefined` im Strict Mode.',
    exampleEn: 'With `obj.method()`, `this` points to `obj`, while a detached callback often gets `undefined` in strict mode.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this',
  },
  {
    topicDe: 'Prototypische Vererbung',
    topicEn: 'Prototypal inheritance',
    questionDe: 'Was bedeutet prototypische Vererbung in JavaScript?',
    questionEn: 'What does prototypal inheritance mean in JavaScript?',
    insightDe: 'Objekte können Eigenschaften über ihre Prototyp-Kette teilen, statt auf klassische Klassenhierarchien angewiesen zu sein.',
    insightEn: 'Objects share properties through their prototype chain instead of relying on classic class hierarchies.',
    exampleDe: 'Mehrere Instanzen greifen auf dieselbe Methode in `Constructor.prototype` zu und sparen Speicher.',
    exampleEn: 'Multiple instances can use the same method from `Constructor.prototype`, reducing memory usage.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain',
  },
  {
    topicDe: 'Event Loop',
    topicEn: 'Event loop',
    questionDe: 'Erkläre den Event Loop mit Microtasks und Macrotasks.',
    questionEn: 'Explain the event loop with microtasks and macrotasks.',
    insightDe: 'JavaScript verarbeitet zuerst den Call Stack, danach die Microtask-Queue und anschließend Macrotasks.',
    insightEn: 'JavaScript drains the call stack, then the microtask queue, and then macrotasks.',
    exampleDe: '`Promise.then()` läuft vor `setTimeout(fn, 0)`, obwohl beide asynchron sind.',
    exampleEn: '`Promise.then()` runs before `setTimeout(fn, 0)` even though both are async.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop',
  },
  {
    topicDe: 'Promise-Fehlerbehandlung',
    topicEn: 'Promise error handling',
    questionDe: 'Wie baust du robuste Promise-Ketten mit Fehlerbehandlung?',
    questionEn: 'How do you build robust promise chains with proper error handling?',
    insightDe: 'Fehler müssen zentral abgefangen und fachlich sinnvoll in recoverable vs. fatal unterschieden werden.',
    insightEn: 'Errors should be caught centrally and classified into recoverable vs fatal outcomes.',
    exampleDe: 'Eine API-Kette endet mit `.catch(handleError)` und loggt zusätzlich Kontext wie Request-ID.',
    exampleEn: 'An API chain ends with `.catch(handleError)` and logs context like request IDs.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises',
  },
  {
    topicDe: '`async`/`await`',
    topicEn: '`async`/`await`',
    questionDe: 'Welche typischen Stolperfallen gibt es bei `async`/`await`?',
    questionEn: 'What are common pitfalls with `async`/`await`?',
    insightDe: 'Viele Probleme entstehen durch ungewollte Serialisierung unabhängiger Aufgaben und fehlende Fehlerpfade.',
    insightEn: 'Many issues come from unintentionally serializing independent tasks and missing error paths.',
    exampleDe: 'Statt zwei Requests nacheinander zu `await`en, nutzt du `Promise.all` für Parallelität.',
    exampleEn: 'Instead of awaiting two requests sequentially, use `Promise.all` for parallelism.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Promises',
  },
  {
    topicDe: 'Memory Leaks im Browser',
    topicEn: 'Memory leaks in browsers',
    questionDe: 'Wie erkennst und vermeidest du Memory Leaks in JavaScript?',
    questionEn: 'How do you detect and prevent memory leaks in JavaScript?',
    insightDe: 'Leaks entstehen oft durch vergessene Event-Listener, Timer oder Referenzen auf entfernte DOM-Knoten.',
    insightEn: 'Leaks often come from forgotten listeners, timers, or references to detached DOM nodes.',
    exampleDe: 'Beim Unmount entfernst du Listener und brichst laufende Requests ab, um Objekte freizugeben.',
    exampleEn: 'On unmount, remove listeners and abort in-flight requests so objects can be garbage collected.',
    topicUrl: 'https://developer.chrome.com/docs/devtools/memory-problems',
  },
  {
    topicDe: 'Debounce vs. Throttle',
    topicEn: 'Debounce vs throttle',
    questionDe: 'Wann verwendest du Debounce und wann Throttle?',
    questionEn: 'When do you use debounce versus throttle?',
    insightDe: 'Debounce bündelt Ereignisse nach einer Pause, Throttle begrenzt die Frequenz über einen Zeitraum.',
    insightEn: 'Debounce waits for inactivity, while throttle limits execution frequency over time.',
    exampleDe: 'Sucheingaben debouncest du, Scroll- oder Resize-Events throttlest du.',
    exampleEn: 'Debounce search input, throttle scroll or resize handlers.',
    topicUrl: 'https://css-tricks.com/debouncing-throttling-explained-examples/',
  },
  {
    topicDe: 'Immutability',
    topicEn: 'Immutability',
    questionDe: 'Warum ist Immutability in JavaScript-Projekten wichtig?',
    questionEn: 'Why is immutability important in JavaScript projects?',
    insightDe: 'Unveränderliche Datenstrukturen machen Zustandsänderungen nachvollziehbar und reduzieren Seiteneffekte.',
    insightEn: 'Immutable data structures make state transitions explicit and reduce side effects.',
    exampleDe: 'Statt `array.push()` nutzt du `[...array, neuerWert]` für vorhersagbare Updates.',
    exampleEn: 'Instead of `array.push()`, use `[...array, newValue]` for predictable updates.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Glossary/Immutable',
  },
  {
    topicDe: 'Deep Clone Strategien',
    topicEn: 'Deep clone strategies',
    questionDe: 'Welche Optionen gibt es für Deep Cloning in JavaScript?',
    questionEn: 'What options exist for deep cloning in JavaScript?',
    insightDe: 'Die richtige Strategie hängt von Datentypen, Performance-Anforderungen und Browser-/Node-Support ab.',
    insightEn: 'The right strategy depends on data types, performance constraints, and runtime support.',
    exampleDe: '`structuredClone(obj)` ist oft robuster als `JSON.parse(JSON.stringify(obj))`.',
    exampleEn: '`structuredClone(obj)` is often more robust than `JSON.parse(JSON.stringify(obj))`.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/structuredClone',
  },
  {
    topicDe: 'ES Modules vs CommonJS',
    topicEn: 'ES modules vs CommonJS',
    questionDe: 'Was sind zentrale Unterschiede zwischen ESM und CommonJS?',
    questionEn: 'What are the key differences between ESM and CommonJS?',
    insightDe: 'ESM ist statisch analysierbar und unterstützt bessere Optimierung im Build-Prozess.',
    insightEn: 'ESM is statically analyzable and supports better build-time optimization.',
    exampleDe: '`import { fn } from "./util.js"` ermöglicht Tree Shaking besser als dynamische `require`-Muster.',
    exampleEn: '`import { fn } from "./util.js"` enables better tree shaking than dynamic `require` patterns.',
    topicUrl: 'https://nodejs.org/api/esm.html',
  },
  {
    topicDe: 'Tree Shaking',
    topicEn: 'Tree shaking',
    questionDe: 'Wie funktioniert Tree Shaking in modernen Frontend-Builds?',
    questionEn: 'How does tree shaking work in modern frontend builds?',
    insightDe: 'Bundler entfernen ungenutzte Exporte, wenn der Import-Graph statisch auflösbar ist.',
    insightEn: 'Bundlers eliminate unused exports when the import graph is statically analyzable.',
    exampleDe: 'Direkte Named Imports aus Utility-Modulen reduzieren den finalen Bundle-Umfang.',
    exampleEn: 'Direct named imports from utility modules reduce final bundle size.',
    topicUrl: 'https://webpack.js.org/guides/tree-shaking/',
  },
  {
    topicDe: 'Strict Mode',
    topicEn: 'Strict mode',
    questionDe: 'Welche Vorteile bringt der JavaScript Strict Mode?',
    questionEn: 'What are the benefits of JavaScript strict mode?',
    insightDe: 'Strict Mode verhindert unsichere Sprachfeatures und macht Fehler früher sichtbar.',
    insightEn: 'Strict mode disallows unsafe language features and surfaces errors earlier.',
    exampleDe: 'Ein versehentlich global gesetzter Variablenname wirft im Strict Mode sofort einen Fehler.',
    exampleEn: 'An accidentally leaked global variable throws immediately in strict mode.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode',
  },
  {
    topicDe: 'Optional Chaining und Nullish Coalescing',
    topicEn: 'Optional chaining and nullish coalescing',
    questionDe: 'Wann setzt du `?.` und `??` sinnvoll ein?',
    questionEn: 'When do you use `?.` and `??` effectively?',
    insightDe: 'Diese Operatoren verbessern Lesbarkeit und reduzieren defensive Boilerplate bei optionalen Daten.',
    insightEn: 'These operators improve readability and reduce defensive boilerplate for optional data.',
    exampleDe: '`user.profile?.city ?? "Unbekannt"` behandelt fehlende Pfade ohne Exceptions.',
    exampleEn: '`user.profile?.city ?? "Unknown"` handles missing paths without exceptions.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining',
  },
  {
    topicDe: 'Map vs Object',
    topicEn: 'Map vs object',
    questionDe: 'Wann nutzt du `Map` statt plain `Object`?',
    questionEn: 'When do you use `Map` instead of a plain `Object`?',
    insightDe: 'Maps sind bei häufigen Inserts/Deletes und nicht-string Keys oft die robustere Wahl.',
    insightEn: 'Maps are often better for frequent inserts/deletes and non-string keys.',
    exampleDe: 'Für einen Cache mit Objekt-Keys ist `Map` semantisch sauberer als ein Objekt.',
    exampleEn: 'For a cache keyed by objects, `Map` is cleaner than a plain object.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map',
  },
  {
    topicDe: 'Set',
    topicEn: 'Set',
    questionDe: 'Welche typischen Use Cases hat `Set`?',
    questionEn: 'What are common use cases for `Set`?',
    insightDe: 'Sets eignen sich ideal für eindeutige Werte und schnelle Membership-Checks.',
    insightEn: 'Sets are ideal for unique collections and fast membership checks.',
    exampleDe: 'Du deduplizierst IDs mit `new Set(ids)` statt O(n^2)-Vergleichen.',
    exampleEn: 'You deduplicate IDs with `new Set(ids)` instead of O(n^2) comparisons.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set',
  },
  {
    topicDe: 'Generatoren und Iteratoren',
    topicEn: 'Generators and iterators',
    questionDe: 'Wie helfen Generatoren bei kontrollierter Datenverarbeitung?',
    questionEn: 'How do generators help with controlled data processing?',
    insightDe: 'Generatoren liefern Werte lazy und erlauben kontrollierte Iteration großer Datenmengen.',
    insightEn: 'Generators yield values lazily and enable controlled iteration of large datasets.',
    exampleDe: 'Ein Generator streamt Datensätze seitenweise statt alles sofort in Speicher zu laden.',
    exampleEn: 'A generator streams records page by page instead of loading everything in memory.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator',
  },
  {
    topicDe: 'Symbols',
    topicEn: 'Symbols',
    questionDe: 'Wofür nutzt man `Symbol` in JavaScript?',
    questionEn: 'What is `Symbol` used for in JavaScript?',
    insightDe: 'Symbols erzeugen eindeutige Property-Keys und vermeiden Namenskollisionen.',
    insightEn: 'Symbols provide unique property keys and avoid naming collisions.',
    exampleDe: 'Eine Library speichert interne Metadaten auf `obj[Symbol("meta")]`.',
    exampleEn: 'A library stores internal metadata on `obj[Symbol("meta")]`.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol',
  },
  {
    topicDe: 'WeakMap und WeakSet',
    topicEn: 'WeakMap and WeakSet',
    questionDe: 'Wann sind `WeakMap` und `WeakSet` sinnvoll?',
    questionEn: 'When are `WeakMap` and `WeakSet` useful?',
    insightDe: 'Sie sind nützlich für Metadaten ohne Memory-Leak-Risiko, weil Keys schwach referenziert werden.',
    insightEn: 'They are useful for metadata without leak risk because keys are weakly referenced.',
    exampleDe: 'Temporäre DOM-Metadaten werden in `WeakMap` gespeichert und automatisch freigegeben.',
    exampleEn: 'Temporary DOM metadata is stored in a `WeakMap` and released automatically.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap',
  },
  {
    topicDe: 'Proxy',
    topicEn: 'Proxy',
    questionDe: 'Welche realen Einsatzfälle gibt es für `Proxy`?',
    questionEn: 'What are real-world use cases for `Proxy`?',
    insightDe: 'Proxies erlauben Interception von Zugriffen und eignen sich für Validierung oder Instrumentierung.',
    insightEn: 'Proxies intercept operations and are useful for validation or instrumentation.',
    exampleDe: 'Ein Proxy validiert Eingaben bei `set` und verhindert ungültige Zustandswerte.',
    exampleEn: 'A proxy validates input in `set` and blocks invalid state.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy',
  },
  {
    topicDe: 'Property Descriptors',
    topicEn: 'Property descriptors',
    questionDe: 'Wie arbeitest du mit `Object.defineProperty` und Descriptors?',
    questionEn: 'How do you work with `Object.defineProperty` and descriptors?',
    insightDe: 'Descriptors steuern Lesbarkeit, Schreibbarkeit und Enumerierbarkeit von Properties präzise.',
    insightEn: 'Descriptors precisely control readability, writability, and enumerability of properties.',
    exampleDe: 'Eine ID wird per Descriptor als read-only markiert, damit sie nicht überschrieben wird.',
    exampleEn: 'An ID field is marked read-only via descriptor to prevent accidental overwrite.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty',
  },
  {
    topicDe: 'Array-Methoden und Performance',
    topicEn: 'Array methods and performance',
    questionDe: 'Wie bewertest du `map`/`filter`/`reduce` im Hinblick auf Performance?',
    questionEn: 'How do you evaluate `map`/`filter`/`reduce` from a performance perspective?',
    insightDe: 'Lesbarkeit hat Priorität, aber in Hot Paths lohnt sich das Zusammenfassen von Iterationen.',
    insightEn: 'Readability comes first, but hot paths may benefit from combining iterations.',
    exampleDe: 'Statt mehrfach über ein großes Array zu laufen, kombinierst du Schritte in einer Schleife.',
    exampleEn: 'Instead of looping a large array multiple times, combine operations in one pass.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce',
  },
  {
    topicDe: '`for...of` vs `forEach` bei Async-Code',
    topicEn: '`for...of` vs `forEach` with async code',
    questionDe: 'Warum ist `forEach` mit `async/await` oft problematisch?',
    questionEn: 'Why is `forEach` often problematic with `async/await`?',
    insightDe: '`forEach` wartet Promises nicht ab, wodurch Kontrollfluss und Fehlerbehandlung schwerer werden.',
    insightEn: '`forEach` does not await promises, making flow control and error handling harder.',
    exampleDe: 'Für sequenzielle API-Calls nutzt du `for...of` mit `await` statt `array.forEach(async ...)`.',
    exampleEn: 'For sequential API calls, use `for...of` with `await` instead of `array.forEach(async ...)`.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of',
  },
  {
    topicDe: 'Race Conditions in Async JavaScript',
    topicEn: 'Race conditions in async JavaScript',
    questionDe: 'Wie vermeidest du Race Conditions bei asynchronen Abläufen?',
    questionEn: 'How do you prevent race conditions in async flows?',
    insightDe: 'Race Conditions entstehen, wenn Antworten in anderer Reihenfolge eintreffen als angefragt.',
    insightEn: 'Race conditions occur when responses arrive in a different order than requested.',
    exampleDe: 'Du nutzt Request-Tokens oder `AbortController`, damit veraltete Antworten ignoriert werden.',
    exampleEn: 'Use request tokens or `AbortController` to ignore stale responses.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController',
  },
  {
    topicDe: 'AbortController',
    topicEn: 'AbortController',
    questionDe: 'Wie setzt du `AbortController` in der Praxis ein?',
    questionEn: 'How do you use `AbortController` in practice?',
    insightDe: 'Mit `AbortController` lassen sich Requests sauber abbrechen und Ressourcen freigeben.',
    insightEn: '`AbortController` helps cancel requests cleanly and free resources.',
    exampleDe: 'Bei neuem Suchbegriff wird der vorherige Fetch abgebrochen, damit nur aktuelle Daten angezeigt werden.',
    exampleEn: 'When a new search term is entered, abort the previous fetch so only current data is rendered.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController',
  },
  {
    topicDe: 'Retry und Backoff bei Fetch',
    topicEn: 'Retry and backoff for fetch',
    questionDe: 'Wie designst du Retry-Mechanismen mit Backoff?',
    questionEn: 'How do you design retry mechanisms with backoff?',
    insightDe: 'Retries brauchen klare Grenzen, Exponential Backoff und Idempotenz-Bewusstsein.',
    insightEn: 'Retries require clear limits, exponential backoff, and idempotency awareness.',
    exampleDe: 'Bei 503-Fehlern wiederholst du Requests mit `2^n` Delay und brichst nach 3 Versuchen ab.',
    exampleEn: 'For 503 errors, retry with `2^n` delay and stop after 3 attempts.',
    topicUrl: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/',
  },
  {
    topicDe: 'Web Worker',
    topicEn: 'Web workers',
    questionDe: 'Wann setzt du Web Worker ein?',
    questionEn: 'When do you use web workers?',
    insightDe: 'CPU-intensive Berechnungen sollten vom Main Thread in Worker ausgelagert werden.',
    insightEn: 'CPU-heavy work should be moved off the main thread into workers.',
    exampleDe: 'Ein großer CSV-Parser läuft im Worker, damit die UI währenddessen flüssig bleibt.',
    exampleEn: 'A large CSV parser runs in a worker so the UI remains responsive.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers',
  },
  {
    topicDe: 'Browser Storage Strategien',
    topicEn: 'Browser storage strategies',
    questionDe: 'Wie entscheidest du zwischen LocalStorage, SessionStorage und IndexedDB?',
    questionEn: 'How do you choose between localStorage, sessionStorage, and IndexedDB?',
    insightDe: 'Die Auswahl hängt von Datenmenge, Struktur, Lebensdauer und Synchronisationsbedarf ab.',
    insightEn: 'Choice depends on data volume, structure, lifetime, and synchronization needs.',
    exampleDe: 'Kleine UI-Flags liegen in LocalStorage, größere offlinefähige Daten in IndexedDB.',
    exampleEn: 'Small UI flags can go to localStorage, larger offline datasets to IndexedDB.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API',
  },
  {
    topicDe: 'XSS und CSRF im Frontend',
    topicEn: 'XSS and CSRF in frontend apps',
    questionDe: 'Wie minimierst du XSS- und CSRF-Risiken in Web-Apps?',
    questionEn: 'How do you reduce XSS and CSRF risks in web apps?',
    insightDe: 'Sicherheit beginnt mit Output-Encoding, sicheren Defaults und konsequenter Token-Strategie.',
    insightEn: 'Security starts with output encoding, safe defaults, and a consistent token strategy.',
    exampleDe: 'Untrusted HTML wird nicht direkt injiziert und sensitive Requests nutzen CSRF-Token.',
    exampleEn: 'Untrusted HTML is never injected directly and sensitive requests use CSRF tokens.',
    topicUrl: 'https://owasp.org/www-project-top-ten/',
  },
  {
    topicDe: 'CORS',
    topicEn: 'CORS',
    questionDe: 'Wie erklärst du CORS in einem Interview?',
    questionEn: 'How would you explain CORS in an interview?',
    insightDe: 'CORS ist ein Browser-Sicherheitsmechanismus, der Cross-Origin-Zugriffe serverseitig regelt.',
    insightEn: 'CORS is a browser security mechanism that enforces server-declared cross-origin permissions.',
    exampleDe: 'Ein API-Server erlaubt gezielt `https://app.example.com` statt `*` für Credentials-Requests.',
    exampleEn: 'An API server explicitly allows `https://app.example.com` instead of `*` for credentialed requests.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS',
  },
  {
    topicDe: 'Testing von Async-JavaScript',
    topicEn: 'Testing async JavaScript',
    questionDe: 'Wie testest du asynchrone JavaScript-Logik zuverlässig?',
    questionEn: 'How do you reliably test asynchronous JavaScript logic?',
    insightDe: 'Gute Tests kontrollieren Zeit, Netzwerk und Fehlerpfade deterministisch.',
    insightEn: 'Good tests control time, network, and error paths deterministically.',
    exampleDe: 'Mit Fake Timern testest du Debounce-Logik ohne echte Wartezeiten.',
    exampleEn: 'Use fake timers to test debounce logic without real waiting time.',
    topicUrl: 'https://vitest.dev/guide/mocking.html',
  },
  {
    topicDe: 'Pure Functions',
    topicEn: 'Pure functions',
    questionDe: 'Warum sind pure Funktionen in großen Codebasen wertvoll?',
    questionEn: 'Why are pure functions valuable in large codebases?',
    insightDe: 'Pure Funktionen sind leichter testbar, wiederverwendbar und machen Seiteneffekte sichtbar.',
    insightEn: 'Pure functions are easier to test, reuse, and reason about side effects.',
    exampleDe: 'Eine Preisberechnung gibt bei gleichen Inputs immer denselben Output zurück.',
    exampleEn: 'A price calculation always returns the same output for the same inputs.',
    topicUrl: 'https://functional-light-js.com/',
  },
  {
    topicDe: 'Currying und Partial Application',
    topicEn: 'Currying and partial application',
    questionDe: 'Wann helfen Currying und Partial Application in JavaScript?',
    questionEn: 'When do currying and partial application help in JavaScript?',
    insightDe: 'Beide Techniken machen Funktionen kompositorischer und reduzieren Wiederholung in Pipelines.',
    insightEn: 'Both techniques improve composability and reduce repetition in pipelines.',
    exampleDe: 'Eine validierende Funktion wird mit Kontext vorbelegt und später nur noch mit Input aufgerufen.',
    exampleEn: 'A validator is preconfigured with context and later called with just the input.',
    topicUrl: 'https://ramdajs.com/docs/#curry',
  },
  {
    topicDe: 'Runtime-Validierung',
    topicEn: 'Runtime validation',
    questionDe: 'Warum brauchst du Runtime-Validierung trotz TypeScript?',
    questionEn: 'Why do you still need runtime validation even with TypeScript?',
    insightDe: 'TypeScript schützt nur zur Compile-Zeit, externe Daten müssen zur Laufzeit validiert werden.',
    insightEn: 'TypeScript only protects at compile time, external data must be validated at runtime.',
    exampleDe: 'API-Responses werden mit einem Schema (z. B. Zod) geprüft, bevor sie weiterverarbeitet werden.',
    exampleEn: 'Validate API responses with a schema (e.g. Zod) before further processing.',
    topicUrl: 'https://zod.dev/',
  },
  {
    topicDe: 'Destructuring-Best-Practices',
    topicEn: 'Destructuring best practices',
    questionDe: 'Welche Best Practices gelten für Destructuring in JavaScript?',
    questionEn: 'What are best practices for destructuring in JavaScript?',
    insightDe: 'Destructuring verbessert Lesbarkeit, sollte aber bei tiefen Strukturen bewusst und defensiv eingesetzt werden.',
    insightEn: 'Destructuring improves readability but should be used carefully for deep structures.',
    exampleDe: 'Du destructurierst nur die benötigten Felder und gibst Defaults direkt im Pattern an.',
    exampleEn: 'Destructure only needed fields and apply defaults directly in the pattern.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment',
  },
  {
    topicDe: 'Hoisting',
    topicEn: 'Hoisting',
    questionDe: 'Wie würdest du Hoisting einem Team erklären?',
    questionEn: 'How would you explain hoisting to a team?',
    insightDe: 'Deklarationen werden intern vorverarbeitet, aber Initialisierung bleibt an der Originalstelle.',
    insightEn: 'Declarations are processed early, but initialization still happens at the original line.',
    exampleDe: '`var` ist vor der Initialisierung `undefined`, `let`/`const` sind in der TDZ nicht zugreifbar.',
    exampleEn: '`var` is `undefined` before initialization, while `let`/`const` are blocked by the TDZ.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Glossary/Hoisting',
  },
  {
    topicDe: 'Temporal Dead Zone',
    topicEn: 'Temporal dead zone',
    questionDe: 'Was ist die Temporal Dead Zone (TDZ)?',
    questionEn: 'What is the temporal dead zone (TDZ)?',
    insightDe: 'Die TDZ ist der Bereich, in dem `let`/`const` zwar deklariert, aber noch nicht initialisiert sind.',
    insightEn: 'The TDZ is the region where `let`/`const` are declared but not yet initialized.',
    exampleDe: 'Ein Zugriff auf `count` vor `const count = 0` wirft einen ReferenceError.',
    exampleEn: 'Accessing `count` before `const count = 0` throws a ReferenceError.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz',
  },
  {
    topicDe: 'Semikolon und ASI',
    topicEn: 'Semicolons and ASI',
    questionDe: 'Welche Risiken bringt Automatic Semicolon Insertion (ASI)?',
    questionEn: 'What risks come with automatic semicolon insertion (ASI)?',
    insightDe: 'ASI funktioniert oft, kann aber an Zeilenumbrüchen unerwartete Ergebnisse erzeugen.',
    insightEn: 'ASI often works but can produce surprises around line breaks.',
    exampleDe: 'Ein `return` vor Zeilenumbruch kann unbeabsichtigt `undefined` zurückgeben.',
    exampleEn: 'A line break after `return` can accidentally return `undefined`.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#automatic_semicolon_insertion',
  },
  {
    topicDe: 'Objekt-Freeze vs Deep Freeze',
    topicEn: 'Object.freeze vs deep freeze',
    questionDe: 'Was ist der Unterschied zwischen `Object.freeze` und Deep Freeze?',
    questionEn: 'What is the difference between `Object.freeze` and deep freeze?',
    insightDe: '`Object.freeze` ist flach, verschachtelte Objekte bleiben ohne Rekursion weiterhin veränderbar.',
    insightEn: '`Object.freeze` is shallow; nested objects remain mutable without recursion.',
    exampleDe: 'Du frierst Konfigurationsobjekte tief ein, damit keine Runtime-Mutation durchrutscht.',
    exampleEn: 'Deep-freeze configuration objects so runtime mutations are prevented.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze',
  },
  {
    topicDe: 'Fehlerklassen und Error Handling',
    topicEn: 'Custom error classes and error handling',
    questionDe: 'Wie strukturierst du Fehlerklassen in JavaScript?',
    questionEn: 'How do you structure custom error classes in JavaScript?',
    insightDe: 'Domänenspezifische Fehlerklassen verbessern Diagnostik und differenzierte Recovery-Strategien.',
    insightEn: 'Domain-specific error classes improve diagnostics and targeted recovery strategies.',
    exampleDe: 'Ein `ValidationError` wird im UI anders behandelt als ein `NetworkError`.',
    exampleEn: 'A `ValidationError` is handled differently in UI than a `NetworkError`.',
    topicUrl: 'https://javascript.info/custom-errors',
  },
  {
    topicDe: 'Function Composition',
    topicEn: 'Function composition',
    questionDe: 'Warum ist Function Composition in JavaScript nützlich?',
    questionEn: 'Why is function composition useful in JavaScript?',
    insightDe: 'Komposition fördert kleine, fokussierte Funktionen statt monolithischer Logikblöcke.',
    insightEn: 'Composition encourages small focused functions instead of monolithic logic.',
    exampleDe: 'Du kombinierst `sanitize`, `validate` und `transform` zu einer Pipeline für Input-Daten.',
    exampleEn: 'Combine `sanitize`, `validate`, and `transform` into one input pipeline.',
    topicUrl: 'https://eloquentjavascript.net/05_higher_order.html',
  },
  {
    topicDe: 'Intl API',
    topicEn: 'Intl API',
    questionDe: 'Wie nutzt du die `Intl` API für internationale Anwendungen?',
    questionEn: 'How do you use the `Intl` API for international applications?',
    insightDe: 'Die `Intl` API liefert robuste Lokalisierung für Zahlen, Datum, Währung und Sortierung.',
    insightEn: 'The `Intl` API provides robust localization for numbers, dates, currencies, and sorting.',
    exampleDe: 'Preise werden mit `Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" })` formatiert.',
    exampleEn: 'Format prices with `Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" })`.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl',
  },
  {
    topicDe: 'Import Maps',
    topicEn: 'Import maps',
    questionDe: 'Was sind Import Maps und wann helfen sie?',
    questionEn: 'What are import maps and when are they useful?',
    insightDe: 'Import Maps steuern Modulauflösung im Browser ohne Build-Schritt für bestimmte Szenarien.',
    insightEn: 'Import maps control browser module resolution without a build step in specific scenarios.',
    exampleDe: 'Du mappst `react` auf einen CDN-Pfad, um Module im Browser direkt zu laden.',
    exampleEn: 'Map `react` to a CDN path to load modules directly in the browser.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script/type/importmap',
  },
];

const typescriptSeeds: Omit<QuestionSeed, 'category'>[] = [
  {
    topicDe: '`any` vs `unknown`',
    topicEn: '`any` vs `unknown`',
    questionDe: 'Wann sollte man `unknown` statt `any` verwenden?',
    questionEn: 'When should you use `unknown` instead of `any`?',
    insightDe: '`unknown` zwingt zu sicherem Narrowing und verhindert stillen Typverlust.',
    insightEn: '`unknown` forces safe narrowing and prevents silent type loss.',
    exampleDe: 'Eingaben aus APIs startest du als `unknown` und prüfst sie mit Type Guards.',
    exampleEn: 'Treat API input as `unknown` and narrow it with type guards.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown',
  },
  {
    topicDe: 'Type Inference Grenzen',
    topicEn: 'Type inference limits',
    questionDe: 'Wo liegen typische Grenzen der Type Inference?',
    questionEn: 'What are common limits of type inference?',
    insightDe: 'Inference ist stark, braucht bei komplexen Generics oder API-Grenzen aber explizite Unterstützung.',
    insightEn: 'Inference is powerful but needs explicit help in complex generics or API boundaries.',
    exampleDe: 'Bei leeren Arrays setzt du den Typ explizit, um versehentliches `never[]` zu vermeiden.',
    exampleEn: 'For empty arrays, provide explicit types to avoid accidental `never[]`.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/type-inference.html',
  },
  {
    topicDe: 'Union Narrowing',
    topicEn: 'Union narrowing',
    questionDe: 'Wie funktioniert Narrowing bei Union Types?',
    questionEn: 'How does narrowing work with union types?',
    insightDe: 'Type Guards reduzieren Union-Typen kontextabhängig auf sichere Teilmengen.',
    insightEn: 'Type guards reduce union types to safe subsets based on context.',
    exampleDe: 'Mit `if (typeof value === "string")` wird `value` im Block zu `string`.',
    exampleEn: 'With `if (typeof value === "string")`, `value` narrows to `string` in that block.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
  },
  {
    topicDe: 'Discriminated Unions',
    topicEn: 'Discriminated unions',
    questionDe: 'Warum sind Discriminated Unions für API-Modelle hilfreich?',
    questionEn: 'Why are discriminated unions helpful for API models?',
    insightDe: 'Ein gemeinsames Tag-Feld erlaubt exhaustive Logik ohne unsichere Casts.',
    insightEn: 'A shared tag field enables exhaustive logic without unsafe casts.',
    exampleDe: '`status: "success" | "error"` steuert klar, welche Felder verfügbar sind.',
    exampleEn: '`status: "success" | "error"` clearly controls which fields are available.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions',
  },
  {
    topicDe: 'Intersection Types',
    topicEn: 'Intersection types',
    questionDe: 'Wann setzt du Intersection Types sinnvoll ein?',
    questionEn: 'When do you use intersection types effectively?',
    insightDe: 'Intersections kombinieren mehrere Vertragsanteile zu einem präziseren Typ.',
    insightEn: 'Intersections combine multiple contracts into one more precise type.',
    exampleDe: 'Ein User mit Audit-Daten wird als `User & Auditable` modelliert.',
    exampleEn: 'A user with audit metadata can be modeled as `User & Auditable`.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types',
  },
  {
    topicDe: 'Interface vs Type Alias',
    topicEn: 'Interface vs type alias',
    questionDe: 'Wann ist `interface` besser als `type` und umgekehrt?',
    questionEn: 'When is `interface` better than `type` and vice versa?',
    insightDe: 'Interfaces eignen sich für erweiterbare Objektverträge, `type` ist flexibler für Unions und Mapped Types.',
    insightEn: 'Interfaces are great for extendable object contracts, while `type` is more flexible for unions and mapped types.',
    exampleDe: 'Für Public-API-Objekte nutzt du oft `interface`, für Utility-Komposition häufig `type`.',
    exampleEn: 'Use `interface` for public object APIs, and `type` for utility compositions.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html',
  },
  {
    topicDe: 'Generics Grundlagen',
    topicEn: 'Generics basics',
    questionDe: 'Wie erklären Sie Generics in TypeScript einfach?',
    questionEn: 'How do you explain generics in TypeScript simply?',
    insightDe: 'Generics machen Funktionen und Klassen wiederverwendbar, ohne Typsicherheit zu verlieren.',
    insightEn: 'Generics make functions and classes reusable without losing type safety.',
    exampleDe: 'Eine `identity<T>(value: T): T`-Funktion erhält den exakten Rückgabetyp.',
    exampleEn: 'An `identity<T>(value: T): T` function preserves the exact return type.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/generics.html',
  },
  {
    topicDe: 'Generic Constraints',
    topicEn: 'Generic constraints',
    questionDe: 'Wozu dienen Generic Constraints?',
    questionEn: 'What are generic constraints used for?',
    insightDe: 'Constraints legen Mindestanforderungen fest, damit Generic-Implementierungen sicher bleiben.',
    insightEn: 'Constraints define minimum requirements so generic implementations stay safe.',
    exampleDe: 'Mit `<T extends { id: string }>` kann die Funktion sicher `item.id` lesen.',
    exampleEn: 'With `<T extends { id: string }>`, a function can safely access `item.id`.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints',
  },
  {
    topicDe: 'Utility Types',
    topicEn: 'Utility types',
    questionDe: 'Wie helfen Utility Types wie `Partial`, `Pick`, `Omit` im Alltag?',
    questionEn: 'How do utility types like `Partial`, `Pick`, and `Omit` help in daily work?',
    insightDe: 'Utility Types reduzieren Duplikation und halten Typen nah am Domain-Modell.',
    insightEn: 'Utility types reduce duplication and keep types aligned with domain models.',
    exampleDe: 'Ein Update-Payload wird als `Partial<User>` statt als komplett neuer Typ modelliert.',
    exampleEn: 'Model an update payload as `Partial<User>` instead of creating a separate duplicate type.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
  },
  {
    topicDe: 'Mapped Types',
    topicEn: 'Mapped types',
    questionDe: 'Was sind Mapped Types und wann nutzt man sie?',
    questionEn: 'What are mapped types and when do you use them?',
    insightDe: 'Mapped Types transformieren bestehende Typen systematisch über ihre Keys.',
    insightEn: 'Mapped types systematically transform existing types across their keys.',
    exampleDe: '`Readonly<T>` macht alle Properties eines Typs automatisch unveränderlich.',
    exampleEn: '`Readonly<T>` automatically makes all properties immutable.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/mapped-types.html',
  },
  {
    topicDe: 'Conditional Types',
    topicEn: 'Conditional types',
    questionDe: 'Wie funktionieren Conditional Types?',
    questionEn: 'How do conditional types work?',
    insightDe: 'Conditional Types treffen typbasierte Entscheidungen nach dem Muster `T extends U ? X : Y`.',
    insightEn: 'Conditional types make type-level decisions using `T extends U ? X : Y`.',
    exampleDe: 'Ein Helper liefert bei Arrays den Item-Typ, sonst den Originaltyp.',
    exampleEn: 'A helper can return array item types for arrays and the original type otherwise.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/conditional-types.html',
  },
  {
    topicDe: '`infer` Keyword',
    topicEn: '`infer` keyword',
    questionDe: 'Wofür setzt man `infer` in TypeScript ein?',
    questionEn: 'What is `infer` used for in TypeScript?',
    insightDe: '`infer` extrahiert Teiltypen innerhalb von Conditional Types.',
    insightEn: '`infer` extracts subtypes inside conditional types.',
    exampleDe: '`ReturnType<T>` nutzt intern `infer`, um den Rückgabetyp einer Funktion abzuleiten.',
    exampleEn: '`ReturnType<T>` internally uses `infer` to extract a function return type.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types',
  },
  {
    topicDe: 'Function Overloads',
    topicEn: 'Function overloads',
    questionDe: 'Wann sind Function Overloads sinnvoll?',
    questionEn: 'When are function overloads useful?',
    insightDe: 'Overloads geben klarere API-Verträge bei unterschiedlichen Eingabeformen.',
    insightEn: 'Overloads provide clearer API contracts for different input shapes.',
    exampleDe: 'Eine `format`-Funktion unterstützt getrennte Signaturen für Datum und Zahl.',
    exampleEn: 'A `format` function can expose separate signatures for dates and numbers.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#function-overloads',
  },
  {
    topicDe: 'Callback-Typisierung',
    topicEn: 'Callback typing',
    questionDe: 'Wie typisierst du Callbacks robust?',
    questionEn: 'How do you type callbacks robustly?',
    insightDe: 'Sauber typisierte Callback-Signaturen verhindern implizite Annahmen zwischen Modulen.',
    insightEn: 'Well-typed callback signatures prevent implicit assumptions across modules.',
    exampleDe: 'Ein `onSuccess: (result: Result) => void` ist klarer als ein untypisierter Funktionsparameter.',
    exampleEn: 'An `onSuccess: (result: Result) => void` callback is clearer than an untyped function argument.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/functions.html',
  },
  {
    topicDe: '`readonly` und Immutability',
    topicEn: '`readonly` and immutability',
    questionDe: 'Wie unterstützt `readonly` ein stabiles Domain-Modell?',
    questionEn: 'How does `readonly` support a stable domain model?',
    insightDe: '`readonly` dokumentiert Unveränderlichkeit und verhindert versehentliche Mutation.',
    insightEn: '`readonly` documents immutability and prevents accidental mutation.',
    exampleDe: 'IDs oder Timestamps in Entities werden als `readonly` markiert.',
    exampleEn: 'Mark entity IDs or timestamps as `readonly`.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-properties',
  },
  {
    topicDe: 'Enums vs const Objekte',
    topicEn: 'Enums vs const objects',
    questionDe: 'Wann vermeidest du Enums zugunsten von `as const`-Objekten?',
    questionEn: 'When do you avoid enums in favor of `as const` objects?',
    insightDe: '`as const`-Objekte sind oft leichter zu tree-shaken und interoperabler mit JavaScript.',
    insightEn: '`as const` objects are often easier to tree-shake and more interoperable with JavaScript.',
    exampleDe: 'Statuswerte werden als `const STATUS = { OPEN: "open" } as const` modelliert.',
    exampleEn: 'Model status values as `const STATUS = { OPEN: "open" } as const`.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/enums.html',
  },
  {
    topicDe: 'Declaration Merging',
    topicEn: 'Declaration merging',
    questionDe: 'Was ist Declaration Merging und wann nutzt du es?',
    questionEn: 'What is declaration merging and when do you use it?',
    insightDe: 'Declaration Merging erlaubt die Erweiterung bestehender Typdeklarationen, z. B. bei Bibliotheken.',
    insightEn: 'Declaration merging lets you extend existing declarations, often for library augmentation.',
    exampleDe: 'Du ergänzt `Express.Request` um `currentUser` in einer zentralen Typdatei.',
    exampleEn: 'Augment `Express.Request` with `currentUser` in a central type declaration.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/declaration-merging.html',
  },
  {
    topicDe: 'Module Resolution',
    topicEn: 'Module resolution',
    questionDe: 'Wie debuggt man Probleme in der TypeScript Module Resolution?',
    questionEn: 'How do you debug TypeScript module resolution issues?',
    insightDe: 'Resolver-Probleme entstehen oft durch inkonsistente `paths`, `baseUrl` oder ESM/CJS-Mix.',
    insightEn: 'Resolution issues often come from inconsistent `paths`, `baseUrl`, or ESM/CJS mixes.',
    exampleDe: 'Mit `tsc --traceResolution` identifizierst du schnell falsche Importpfade.',
    exampleEn: 'Use `tsc --traceResolution` to identify incorrect import resolution quickly.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/module-resolution.html',
  },
  {
    topicDe: '`tsconfig` Strict Settings',
    topicEn: '`tsconfig` strict settings',
    questionDe: 'Welche Strict-Optionen in `tsconfig` sind für Teams besonders wichtig?',
    questionEn: 'Which strict `tsconfig` options matter most for teams?',
    insightDe: 'Strikte Compiler-Optionen reduzieren Fehlerklassen früh und verbessern Refactoring-Sicherheit.',
    insightEn: 'Strict compiler options catch error classes early and improve refactor safety.',
    exampleDe: '`noUncheckedIndexedAccess` deckt gefährliche Zugriffe auf potenziell fehlende Keys auf.',
    exampleEn: '`noUncheckedIndexedAccess` reveals unsafe access to potentially missing keys.',
    topicUrl: 'https://www.typescriptlang.org/tsconfig',
  },
  {
    topicDe: '`never` und Exhaustive Checks',
    topicEn: '`never` and exhaustive checks',
    questionDe: 'Wie nutzt du `never` für exhaustive Switch-Statements?',
    questionEn: 'How do you use `never` for exhaustive switch checks?',
    insightDe: 'Mit `never` stellst du sicher, dass alle Union-Varianten behandelt sind.',
    insightEn: 'Using `never` ensures every union variant is handled.',
    exampleDe: 'Im `default`-Fall wirfst du bei `const _: never = value` einen Compiler-Fehler bei neuen Cases.',
    exampleEn: 'In `default`, assign `const _: never = value` to trigger compile errors when new cases appear.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking',
  },
  {
    topicDe: 'Type Assertions',
    topicEn: 'Type assertions',
    questionDe: 'Wann sind Type Assertions vertretbar und wann gefährlich?',
    questionEn: 'When are type assertions acceptable and when are they risky?',
    insightDe: 'Assertions sind ein Escape Hatch und sollten durch Guards oder bessere Typmodelle ersetzt werden.',
    insightEn: 'Assertions are an escape hatch and should be replaced by guards or better type models when possible.',
    exampleDe: 'Statt `as User` validierst du API-Daten mit einem Guard und erhältst sicheren Typ.',
    exampleEn: 'Instead of `as User`, validate API data with a guard for safe typing.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions',
  },
  {
    topicDe: 'Custom Type Guards',
    topicEn: 'Custom type guards',
    questionDe: 'Wie schreibst du eigene Type Guards?',
    questionEn: 'How do you write custom type guards?',
    insightDe: 'Custom Guards kapseln Laufzeitprüfung und Typnarrowing in einer wiederverwendbaren Funktion.',
    insightEn: 'Custom guards encapsulate runtime checks and type narrowing in reusable functions.',
    exampleDe: '`function isUser(x: unknown): x is User { ... }` schützt API-Grenzen.',
    exampleEn: '`function isUser(x: unknown): x is User { ... }` secures API boundaries.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates',
  },
  {
    topicDe: '`satisfies` Operator',
    topicEn: '`satisfies` operator',
    questionDe: 'Welchen Vorteil hat der `satisfies`-Operator?',
    questionEn: 'What is the benefit of the `satisfies` operator?',
    insightDe: '`satisfies` prüft Struktur, ohne den konkreten Literaltyp wegzuverbreitern.',
    insightEn: '`satisfies` validates structure without widening away useful literal types.',
    exampleDe: 'Ein Konfigurationsobjekt bleibt präzise, während es gegen ein Interface geprüft wird.',
    exampleEn: 'A config object stays precise while still being checked against an interface.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html',
  },
  {
    topicDe: '`as const`',
    topicEn: '`as const`',
    questionDe: 'Wie hilft `as const` bei stabilen Typen?',
    questionEn: 'How does `as const` help create stable types?',
    insightDe: '`as const` friert Literale typseitig ein und ermöglicht präzise Unions aus Werten.',
    insightEn: '`as const` preserves literal types and enables precise unions from values.',
    exampleDe: 'Aus `const roles = ["admin", "user"] as const` entsteht automatisch `"admin" | "user"`.',
    exampleEn: 'From `const roles = ["admin", "user"] as const`, you get `"admin" | "user"`.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-inference',
  },
  {
    topicDe: 'Template Literal Types',
    topicEn: 'Template literal types',
    questionDe: 'Wann sind Template Literal Types nützlich?',
    questionEn: 'When are template literal types useful?',
    insightDe: 'Sie erlauben typsichere String-Patterns für Events, Keys oder Routen.',
    insightEn: 'They enable type-safe string patterns for events, keys, or routes.',
    exampleDe: 'Event-Namen wie `user:create` und `user:update` werden als Typ erzwungen.',
    exampleEn: 'Event names like `user:create` and `user:update` can be enforced by type.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html',
  },
  {
    topicDe: 'Recursive Types',
    topicEn: 'Recursive types',
    questionDe: 'Wie modellierst du rekursive Datenstrukturen in TypeScript?',
    questionEn: 'How do you model recursive data structures in TypeScript?',
    insightDe: 'Rekursive Typen bilden Baum- und Graphstrukturen ab, brauchen aber klare Grenzen für Lesbarkeit.',
    insightEn: 'Recursive types model trees/graphs but need clear boundaries for readability.',
    exampleDe: 'Ein `TreeNode` enthält `children: TreeNode[]` und bildet verschachtelte Menüs.',
    exampleEn: 'A `TreeNode` with `children: TreeNode[]` models nested menus.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/objects.html',
  },
  {
    topicDe: 'Branded Types',
    topicEn: 'Branded types',
    questionDe: 'Warum können Branded Types in Domains helfen?',
    questionEn: 'Why can branded types help in domain modeling?',
    insightDe: 'Branded Types unterscheiden semantisch gleiche Primitive wie `UserId` und `OrderId`.',
    insightEn: 'Branded types distinguish semantically different primitives like `UserId` and `OrderId`.',
    exampleDe: 'Eine Funktion akzeptiert nur `UserId` statt generischem `string`.',
    exampleEn: 'A function accepts `UserId` instead of generic `string`.',
    topicUrl: 'https://www.learningtypescript.com/articles/branded-types',
  },
  {
    topicDe: '.d.ts und Ambient Declarations',
    topicEn: '.d.ts and ambient declarations',
    questionDe: 'Wann brauchst du eigene `.d.ts`-Dateien?',
    questionEn: 'When do you need custom `.d.ts` files?',
    insightDe: 'Ambient Declarations sind wichtig, wenn JavaScript-Libs keine Typdefinitionen mitliefern.',
    insightEn: 'Ambient declarations are important when JavaScript libraries ship without types.',
    exampleDe: 'Für ein Legacy-SDK deklarierst du ein minimales Modul in `global.d.ts`.',
    exampleEn: 'For a legacy SDK, declare a minimal module in `global.d.ts`.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html',
  },
  {
    topicDe: 'Typisierung von Drittanbieter-Libraries',
    topicEn: 'Typing third-party libraries',
    questionDe: 'Wie gehst du vor, wenn eine Library schlechte oder fehlende Typen hat?',
    questionEn: 'How do you handle libraries with poor or missing types?',
    insightDe: 'Du kapselst die Library an einer Boundary und definierst stabile interne Typverträge.',
    insightEn: 'Wrap the library behind a boundary and define stable internal type contracts.',
    exampleDe: 'Du baust einen Adapter mit sauberem Typ-Interface statt `any` im ganzen Code.',
    exampleEn: 'Build an adapter with strong types instead of spreading `any` through the codebase.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/declaration-files/by-example.html',
  },
  {
    topicDe: 'Result/Either für Fehler',
    topicEn: 'Result/Either for errors',
    questionDe: 'Wie modellierst du Fehler mit `Result`-Typen statt Exceptions?',
    questionEn: 'How do you model errors with `Result` types instead of exceptions?',
    insightDe: 'Result-Typen machen Fehlerpfade explizit und erzwingen bewusste Behandlung beim Aufrufer.',
    insightEn: 'Result types make error paths explicit and force deliberate handling by callers.',
    exampleDe: 'Eine Service-Funktion gibt `Result<User, ValidationError>` zurück.',
    exampleEn: 'A service function returns `Result<User, ValidationError>`.',
    topicUrl: 'https://fsharpforfunandprofit.com/posts/recipe-part2/',
  },
  {
    topicDe: 'Compile-Time vs Runtime',
    topicEn: 'Compile-time vs runtime checks',
    questionDe: 'Wie trennst du Compile-Time- und Runtime-Validierung sauber?',
    questionEn: 'How do you separate compile-time and runtime validation cleanly?',
    insightDe: 'Typen schützen Entwickelnde, Runtime-Checks schützen dein System gegen externe Unsicherheit.',
    insightEn: 'Types protect developers, runtime checks protect your system from external uncertainty.',
    exampleDe: 'Request-Bodies werden zuerst zur Laufzeit validiert und danach typisiert weitergereicht.',
    exampleEn: 'Validate request bodies at runtime first, then pass typed data downstream.',
    topicUrl: 'https://effectivetypescript.com/',
  },
  {
    topicDe: 'TypeScript Build Performance',
    topicEn: 'TypeScript build performance',
    questionDe: 'Wie optimierst du langsame TypeScript-Builds?',
    questionEn: 'How do you optimize slow TypeScript builds?',
    insightDe: 'Performance verbessert sich durch Project References, inkrementelle Builds und klare Modulgrenzen.',
    insightEn: 'Performance improves with project references, incremental builds, and clean module boundaries.',
    exampleDe: 'Ein Monorepo nutzt `composite`-Projekte und cached Artefakte pro Paket.',
    exampleEn: 'A monorepo uses `composite` projects and caches artifacts per package.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/project-references.html',
  },
  {
    topicDe: 'Project References',
    topicEn: 'Project references',
    questionDe: 'Wann sind Project References im Monorepo sinnvoll?',
    questionEn: 'When are project references useful in a monorepo?',
    insightDe: 'Project References teilen große Systeme in unabhängig baubare, typsichere Einheiten.',
    insightEn: 'Project references split large systems into independently buildable typed units.',
    exampleDe: 'Ein `ui`-Paket referenziert `core`, ohne dessen Build jedes Mal komplett neu zu starten.',
    exampleEn: 'A `ui` package references `core` without rebuilding everything each time.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/project-references.html',
  },
  {
    topicDe: 'Path Aliases',
    topicEn: 'Path aliases',
    questionDe: 'Welche Vor- und Nachteile haben Path Aliases?',
    questionEn: 'What are pros and cons of path aliases?',
    insightDe: 'Aliases verbessern Lesbarkeit, müssen aber mit Bundler, Test-Runner und IDE synchron sein.',
    insightEn: 'Aliases improve readability but must stay aligned across bundler, test runner, and IDE.',
    exampleDe: 'Statt `../../../utils` importierst du über `@core/utils` mit zentraler Konfiguration.',
    exampleEn: 'Instead of `../../../utils`, import via `@core/utils` with shared config.',
    topicUrl: 'https://www.typescriptlang.org/tsconfig#paths',
  },
  {
    topicDe: 'Variance (in/out) in Generics',
    topicEn: 'Variance in generics',
    questionDe: 'Warum ist Varianz bei Generics in APIs relevant?',
    questionEn: 'Why does variance in generics matter for APIs?',
    insightDe: 'Varianz beeinflusst, ob Typen sicher substituierbar sind, besonders bei Funktionsparametern.',
    insightEn: 'Variance affects safe substitutability, especially in function parameters.',
    exampleDe: 'Ein Callback, der einen spezifischeren Typ erwartet, ist nicht immer substituierbar.',
    exampleEn: 'A callback expecting a narrower type is not always safely substitutable.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/type-compatibility.html',
  },
  {
    topicDe: 'Index Signatures',
    topicEn: 'Index signatures',
    questionDe: 'Wie nutzt du Index Signatures ohne Typsicherheit zu verlieren?',
    questionEn: 'How do you use index signatures without losing type safety?',
    insightDe: 'Index Signatures sollten auf klaren Key-Domains basieren und nicht alles auf `string` öffnen.',
    insightEn: 'Index signatures should target clear key domains, not open everything to `string`.',
    exampleDe: 'Ein Übersetzungsobjekt verwendet `Record<LocaleKey, string>` statt `[key: string]: any`.',
    exampleEn: 'A translation map uses `Record<LocaleKey, string>` instead of `[key: string]: any`.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#index-signatures',
  },
  {
    topicDe: 'Decorator-Einsatz',
    topicEn: 'Decorator usage',
    questionDe: 'Wann sind Decorators in TypeScript sinnvoll?',
    questionEn: 'When are decorators useful in TypeScript?',
    insightDe: 'Decorators eignen sich für Querschnittsthemen, sollten aber wegen Komplexität bewusst eingesetzt werden.',
    insightEn: 'Decorators fit cross-cutting concerns but should be used carefully due to complexity.',
    exampleDe: 'Ein Logging-Decorator annotiert Service-Methoden zentral statt Boilerplate pro Methode.',
    exampleEn: 'A logging decorator annotates service methods centrally instead of repeating boilerplate.',
    topicUrl: 'https://www.typescriptlang.org/docs/handbook/decorators.html',
  },
  {
    topicDe: 'Schema-First Typing',
    topicEn: 'Schema-first typing',
    questionDe: 'Wie kombinierst du Schema-First-Ansatz mit TypeScript-Typen?',
    questionEn: 'How do you combine schema-first approaches with TypeScript types?',
    insightDe: 'Schema-First verbindet Runtime-Validierung und statische Typen in einer Quelle der Wahrheit.',
    insightEn: 'Schema-first combines runtime validation and static typing in one source of truth.',
    exampleDe: 'Aus einem Zod-Schema leitest du den TypeScript-Typ automatisch mit `z.infer` ab.',
    exampleEn: 'Derive TypeScript types from a Zod schema using `z.infer`.',
    topicUrl: 'https://zod.dev/?id=type-inference',
  },
  {
    topicDe: 'Domain-Driven Typmodellierung',
    topicEn: 'Domain-driven type modeling',
    questionDe: 'Wie unterstützt TypeScript Domain-Driven Design?',
    questionEn: 'How does TypeScript support domain-driven design?',
    insightDe: 'Starke Typen machen Invarianten explizit und reduzieren fachliche Inkonsistenzen.',
    insightEn: 'Strong types make invariants explicit and reduce domain inconsistencies.',
    exampleDe: 'Wertobjekte wie `EmailAddress` verhindern ungültige Strings an zentraler Stelle.',
    exampleEn: 'Value objects like `EmailAddress` block invalid strings at boundaries.',
    topicUrl: 'https://khalilstemmler.com/articles/typescript-domain-driven-design/',
  },
  {
    topicDe: 'API-Contracts mit OpenAPI',
    topicEn: 'API contracts with OpenAPI',
    questionDe: 'Wie nutzt du OpenAPI für typsichere Frontend-/Backend-Verträge?',
    questionEn: 'How do you use OpenAPI for type-safe frontend/backend contracts?',
    insightDe: 'Ein gemeinsamer Contract reduziert Drift zwischen Frontend und Backend signifikant.',
    insightEn: 'A shared contract significantly reduces drift between frontend and backend.',
    exampleDe: 'Client-Typen werden aus OpenAPI generiert und direkt in Services verwendet.',
    exampleEn: 'Generate client types from OpenAPI and use them directly in services.',
    topicUrl: 'https://openapi-generator.tech/',
  },
  {
    topicDe: 'Typen in Tests',
    topicEn: 'Types in tests',
    questionDe: 'Welche Rolle spielen starke Typen in Testcode?',
    questionEn: 'What role do strong types play in test code?',
    insightDe: 'Typisierte Test-Fixtures reduzieren brittle Tests und erleichtern Refactoring.',
    insightEn: 'Typed test fixtures reduce brittle tests and make refactoring safer.',
    exampleDe: 'Builder-Funktionen liefern vollständige, typgeprüfte Standardobjekte für Testfälle.',
    exampleEn: 'Builder functions provide complete, type-checked defaults for test fixtures.',
    topicUrl: 'https://www.totaltypescript.com/',
  },
];

const reactSeeds: Omit<QuestionSeed, 'category'>[] = [
  {
    topicDe: 'Controlled vs Uncontrolled Komponenten',
    topicEn: 'Controlled vs uncontrolled components',
    questionDe: 'Wann nutzt du Controlled statt Uncontrolled Components?',
    questionEn: 'When do you use controlled instead of uncontrolled components?',
    insightDe: 'Controlled Components geben dir volle Kontrolle über Formularzustand und Validierung.',
    insightEn: 'Controlled components give full control over form state and validation.',
    exampleDe: 'Ein Login-Form hält Werte in React-State, um Live-Validation anzuzeigen.',
    exampleEn: 'A login form keeps values in React state to enable live validation.',
    topicUrl: 'https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components',
  },
  {
    topicDe: 'State Lifting',
    topicEn: 'Lifting state up',
    questionDe: 'Wie entscheidest du, wann State nach oben gehoben werden sollte?',
    questionEn: 'How do you decide when state should be lifted up?',
    insightDe: 'State gehört zur kleinsten gemeinsamen Komponente, die ihn konsistent braucht.',
    insightEn: 'State belongs in the closest common parent that needs to coordinate it.',
    exampleDe: 'Zwei Filter-Komponenten teilen einen Parent-State für konsistente Suchergebnisse.',
    exampleEn: 'Two filter components share parent state for consistent search results.',
    topicUrl: 'https://react.dev/learn/sharing-state-between-components',
  },
  {
    topicDe: '`useEffect` Abhängigkeiten',
    topicEn: '`useEffect` dependencies',
    questionDe: 'Wie vermeidest du Fehler bei `useEffect`-Dependencies?',
    questionEn: 'How do you avoid mistakes in `useEffect` dependencies?',
    insightDe: 'Effekte sollten nur echte Side Effects abbilden und stabile Abhängigkeiten deklarieren.',
    insightEn: 'Effects should model real side effects and declare stable dependencies.',
    exampleDe: 'Du extrahierst Event-Handler aus Effekten und nutzt Cleanup-Funktionen konsequent.',
    exampleEn: 'Extract event logic from effects and always provide cleanups where needed.',
    topicUrl: 'https://react.dev/reference/react/useEffect',
  },
  {
    topicDe: '`useMemo` und `useCallback`',
    topicEn: '`useMemo` and `useCallback`',
    questionDe: 'Wann bringen `useMemo` und `useCallback` wirklich etwas?',
    questionEn: 'When do `useMemo` and `useCallback` actually help?',
    insightDe: 'Memoisierung lohnt sich nur bei messbaren Re-Render-Kosten oder stabilen Prop-Referenzen.',
    insightEn: 'Memoization helps only when there is measurable re-render cost or stable prop identity needs.',
    exampleDe: 'Ein teurer Filter wird memoisiert, damit er nicht bei jedem Keystroke neu berechnet wird.',
    exampleEn: 'A costly filter is memoized so it is not recomputed on every keystroke.',
    topicUrl: 'https://react.dev/reference/react/useMemo',
  },
  {
    topicDe: '`key` Prop und Reconciliation',
    topicEn: '`key` prop and reconciliation',
    questionDe: 'Warum sind stabile `key`-Props wichtig?',
    questionEn: 'Why are stable `key` props important?',
    insightDe: 'Keys steuern, wie React Elemente wiederverwendet oder neu erstellt.',
    insightEn: 'Keys determine how React reuses or recreates elements during reconciliation.',
    exampleDe: 'Bei Listen nutzt du eindeutige IDs statt Index, damit Input-Zustände nicht springen.',
    exampleEn: 'In lists, use stable IDs instead of indices to prevent input state jumps.',
    topicUrl: 'https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key',
  },
  {
    topicDe: 'Context Performance',
    topicEn: 'Context performance',
    questionDe: 'Wie verhinderst du Performance-Probleme mit React Context?',
    questionEn: 'How do you avoid performance issues with React Context?',
    insightDe: 'Große Context-Werte können breite Re-Renders auslösen und sollten segmentiert werden.',
    insightEn: 'Large context values can trigger broad re-renders and should be segmented.',
    exampleDe: 'Du trennst Auth- und Theme-Context, damit Änderungen nicht unnötig alles neu rendern.',
    exampleEn: 'Split auth and theme contexts to avoid unnecessary global re-renders.',
    topicUrl: 'https://react.dev/reference/react/useContext',
  },
  {
    topicDe: 'Custom Hooks Design',
    topicEn: 'Custom hooks design',
    questionDe: 'Was macht einen guten Custom Hook aus?',
    questionEn: 'What makes a good custom hook?',
    insightDe: 'Gute Hooks kapseln wiederkehrende Logik mit klarer API und sauberem Side-Effect-Handling.',
    insightEn: 'Good hooks encapsulate recurring logic with a clear API and safe side-effect handling.',
    exampleDe: 'Ein `useDebouncedValue` Hook trennt Timing-Logik von der UI-Komponente.',
    exampleEn: 'A `useDebouncedValue` hook separates timing concerns from UI components.',
    topicUrl: 'https://react.dev/learn/reusing-logic-with-custom-hooks',
  },
  {
    topicDe: 'Server State vs Client State',
    topicEn: 'Server state vs client state',
    questionDe: 'Wie trennst du Server State und Client State in React?',
    questionEn: 'How do you separate server state and client state in React?',
    insightDe: 'Server State braucht Caching/Refetch-Strategien, Client State modelliert lokale Interaktion.',
    insightEn: 'Server state needs caching/refetch strategies, while client state models local interaction.',
    exampleDe: 'Produktdaten kommen via Query-Cache, Modal-Open-State bleibt lokaler UI-State.',
    exampleEn: 'Product data comes from a query cache, while modal open state remains local UI state.',
    topicUrl: 'https://tanstack.com/query/latest/docs/framework/react/overview',
  },
  {
    topicDe: 'Error Boundaries',
    topicEn: 'Error boundaries',
    questionDe: 'Wofür sind Error Boundaries in React gedacht?',
    questionEn: 'What are error boundaries for in React?',
    insightDe: 'Error Boundaries fangen Renderfehler in Teilbäumen ab und verhindern Totalabstürze der App.',
    insightEn: 'Error boundaries catch rendering errors in subtrees and prevent full-app crashes.',
    exampleDe: 'Ein fehlerhaftes Widget zeigt Fallback-UI, während der Rest der Seite weiter funktioniert.',
    exampleEn: 'A broken widget shows fallback UI while the rest of the page keeps working.',
    topicUrl: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary',
  },
  {
    topicDe: 'Suspense Grundlagen',
    topicEn: 'Suspense basics',
    questionDe: 'Wann ist Suspense in React sinnvoll?',
    questionEn: 'When is Suspense useful in React?',
    insightDe: 'Suspense koordiniert asynchrone Ladezustände mit konsistenten Fallback-Grenzen.',
    insightEn: 'Suspense coordinates async loading states with consistent fallback boundaries.',
    exampleDe: 'Ein Teil der Seite zeigt Skeletons, bis Daten oder Code-Split-Chunks bereit sind.',
    exampleEn: 'A page section shows skeletons until data or lazy-loaded chunks are ready.',
    topicUrl: 'https://react.dev/reference/react/Suspense',
  },
  {
    topicDe: '`startTransition`',
    topicEn: '`startTransition`',
    questionDe: 'Wie nutzt du `startTransition` für bessere UX?',
    questionEn: 'How do you use `startTransition` for better UX?',
    insightDe: 'Transitions markieren nicht-kritische Updates, damit interaktive Eingaben priorisiert bleiben.',
    insightEn: 'Transitions mark non-urgent updates so interactive input stays responsive.',
    exampleDe: 'Filter-Listen-Updates laufen als Transition, während Tippen ohne Lag bleibt.',
    exampleEn: 'List filtering runs as a transition while typing remains smooth.',
    topicUrl: 'https://react.dev/reference/react/startTransition',
  },
  {
    topicDe: 'Formular-Architektur',
    topicEn: 'Form architecture',
    questionDe: 'Wie designst du skalierbare Formulare in React?',
    questionEn: 'How do you design scalable forms in React?',
    insightDe: 'Skalierbare Formulare brauchen klare Trennung von Feldzustand, Validierung und Submission.',
    insightEn: 'Scalable forms need clear separation of field state, validation, and submission.',
    exampleDe: 'Schema-Validierung läuft zentral, Feldkomponenten bleiben weitgehend dumm.',
    exampleEn: 'Schema validation runs centrally while field components stay mostly dumb.',
    topicUrl: 'https://react-hook-form.com/get-started',
  },
  {
    topicDe: 'Composition statt Inheritance',
    topicEn: 'Composition over inheritance',
    questionDe: 'Warum setzt React auf Composition statt Vererbung?',
    questionEn: 'Why does React favor composition over inheritance?',
    insightDe: 'Composition kombiniert Bausteine flexibel und vermeidet starre Klassenhierarchien.',
    insightEn: 'Composition combines building blocks flexibly and avoids rigid class hierarchies.',
    exampleDe: 'Ein `Card`-Wrapper nimmt beliebigen Content über `children` auf.',
    exampleEn: 'A `Card` wrapper accepts arbitrary content via `children`.',
    topicUrl: 'https://react.dev/learn/passing-props-to-a-component',
  },
  {
    topicDe: 'Render Props und HOCs',
    topicEn: 'Render props and HOCs',
    questionDe: 'Wann begegnen dir Render Props oder HOCs noch?',
    questionEn: 'When do you still encounter render props or HOCs?',
    insightDe: 'Diese Muster sind Legacy-relevant und sollten beim Refactoring in Hooks überführt werden können.',
    insightEn: 'These patterns are still relevant in legacy code and should be migratable to hooks.',
    exampleDe: 'Ein altes Analytics-HOC wird schrittweise durch einen Custom Hook ersetzt.',
    exampleEn: 'A legacy analytics HOC is incrementally replaced with a custom hook.',
    topicUrl: 'https://react.dev/learn/reusing-logic-with-custom-hooks',
  },
  {
    topicDe: 'Refs und Imperative APIs',
    topicEn: 'Refs and imperative APIs',
    questionDe: 'Wann setzt du `useRef`, `forwardRef` und `useImperativeHandle` ein?',
    questionEn: 'When do you use `useRef`, `forwardRef`, and `useImperativeHandle`?',
    insightDe: 'Refs sind für DOM-Zugriff und imperative Escape Hatches gedacht, nicht als allgemeiner State-Ersatz.',
    insightEn: 'Refs are for DOM access and imperative escape hatches, not general state storage.',
    exampleDe: 'Ein Parent triggert über `ref` gezielt `focus()` auf einem Kind-Input.',
    exampleEn: 'A parent triggers `focus()` on a child input through a ref.',
    topicUrl: 'https://react.dev/reference/react/useRef',
  },
  {
    topicDe: 'Portals',
    topicEn: 'Portals',
    questionDe: 'Wofür nutzt man React Portals?',
    questionEn: 'What are React portals used for?',
    insightDe: 'Portals rendern UI außerhalb der DOM-Hierarchie der Komponente, z. B. für Overlays.',
    insightEn: 'Portals render UI outside the component DOM hierarchy, e.g. for overlays.',
    exampleDe: 'Ein Modal wird in ein globales `#modal-root` gerendert, bleibt aber logisch im React-Tree.',
    exampleEn: 'A modal renders into `#modal-root` while staying in the logical React tree.',
    topicUrl: 'https://react.dev/reference/react-dom/createPortal',
  },
  {
    topicDe: 'Code Splitting',
    topicEn: 'Code splitting',
    questionDe: 'Wie setzt du Code Splitting in React um?',
    questionEn: 'How do you implement code splitting in React?',
    insightDe: 'Code Splitting reduziert Initial-Bundle-Größe durch lazy geladene Komponenten.',
    insightEn: 'Code splitting reduces initial bundle size by lazily loading components.',
    exampleDe: 'Ein selten genutztes Admin-Panel wird über `React.lazy` erst bei Bedarf geladen.',
    exampleEn: 'A rarely used admin panel is loaded on demand via `React.lazy`.',
    topicUrl: 'https://react.dev/reference/react/lazy',
  },
  {
    topicDe: 'Routing und Nested Routes',
    topicEn: 'Routing and nested routes',
    questionDe: 'Welche Vorteile bringen Nested Routes in React Apps?',
    questionEn: 'What are the benefits of nested routes in React apps?',
    insightDe: 'Nested Routes strukturieren Layouts, Datenladen und Navigation konsistent je Teilbereich.',
    insightEn: 'Nested routes keep layouts, data loading, and navigation consistent per app section.',
    exampleDe: 'Ein Dashboard-Layout bleibt bestehen, während Unterrouten nur den Content-Bereich tauschen.',
    exampleEn: 'A dashboard layout remains mounted while nested routes swap only content sections.',
    topicUrl: 'https://reactrouter.com/en/main/start/overview',
  },
  {
    topicDe: 'Accessibility in React',
    topicEn: 'Accessibility in React',
    questionDe: 'Wie stellst du Accessibility in React-Komponenten sicher?',
    questionEn: 'How do you ensure accessibility in React components?',
    insightDe: 'A11y braucht semantisches HTML, Keyboard-Navigation und klare Fokusführung.',
    insightEn: 'Accessibility requires semantic HTML, keyboard navigation, and explicit focus management.',
    exampleDe: 'Ein Dialog setzt Fokus beim Öffnen und gibt ihn beim Schließen an den Trigger zurück.',
    exampleEn: 'A dialog traps focus on open and restores focus to the trigger on close.',
    topicUrl: 'https://react.dev/learn/accessibility',
  },
  {
    topicDe: 'Component Testing',
    topicEn: 'Component testing',
    questionDe: 'Wie testest du React-Komponenten realitätsnah?',
    questionEn: 'How do you test React components in a realistic way?',
    insightDe: 'Tests sollten Nutzerverhalten statt Implementierungsdetails abbilden.',
    insightEn: 'Tests should reflect user behavior rather than implementation details.',
    exampleDe: 'Mit Testing Library klickst du Buttons und prüfst sichtbare Ergebnisse im DOM.',
    exampleEn: 'With Testing Library, click buttons and assert visible outcomes in the DOM.',
    topicUrl: 'https://testing-library.com/docs/react-testing-library/intro/',
  },
  {
    topicDe: 'Optimistic UI',
    topicEn: 'Optimistic UI',
    questionDe: 'Wann lohnt sich Optimistic UI und was sind Risiken?',
    questionEn: 'When is optimistic UI worth it and what are the risks?',
    insightDe: 'Optimistic Updates verbessern wahrgenommene Geschwindigkeit, benötigen aber Rollback-Strategien.',
    insightEn: 'Optimistic updates improve perceived speed but require rollback strategies.',
    exampleDe: 'Ein Like-Button erhöht sofort den Counter und korrigiert bei Serverfehlern zurück.',
    exampleEn: 'A like button increments immediately and rolls back on server failure.',
    topicUrl: 'https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates',
  },
  {
    topicDe: 'React.memo',
    topicEn: 'React.memo',
    questionDe: 'Wann ist `React.memo` sinnvoll?',
    questionEn: 'When is `React.memo` useful?',
    insightDe: '`React.memo` hilft bei stabilen Props und teuren Child-Rendern, ist aber kein Allheilmittel.',
    insightEn: '`React.memo` helps with stable props and expensive child renders, but is not a silver bullet.',
    exampleDe: 'Ein komplexes Diagramm rendert nur neu, wenn sich seine Datenreferenz wirklich ändert.',
    exampleEn: 'A complex chart rerenders only when its data reference actually changes.',
    topicUrl: 'https://react.dev/reference/react/memo',
  },
  {
    topicDe: 'State Machines',
    topicEn: 'State machines',
    questionDe: 'Wann lohnen sich State Machines in React?',
    questionEn: 'When are state machines worth using in React?',
    insightDe: 'State Machines machen komplexe UI-Zustände explizit und verhindern ungültige Übergänge.',
    insightEn: 'State machines make complex UI states explicit and prevent invalid transitions.',
    exampleDe: 'Ein Checkout-Flow mit Schritten und Fehlerzuständen wird als Machine modelliert.',
    exampleEn: 'A checkout flow with steps and error states is modeled as a machine.',
    topicUrl: 'https://stately.ai/docs/xstate-react',
  },
  {
    topicDe: 'Hydration Mismatches',
    topicEn: 'Hydration mismatches',
    questionDe: 'Wie vermeidest du Hydration-Mismatches bei SSR?',
    questionEn: 'How do you avoid hydration mismatches in SSR?',
    insightDe: 'Server- und Client-Output müssen beim ersten Render konsistent bleiben.',
    insightEn: 'Server and client output must remain consistent on the first render.',
    exampleDe: 'Zeit- oder Browserdaten liest du erst in Effekten, nicht im initialen Render.',
    exampleEn: 'Read time/browser-specific values in effects, not during initial render.',
    topicUrl: 'https://react.dev/reference/react-dom/client/hydrateRoot#pitfall',
  },
  {
    topicDe: 'Server Components Grenzen',
    topicEn: 'Server component boundaries',
    questionDe: 'Wie argumentierst du Client-/Server-Komponenten-Grenzen?',
    questionEn: 'How do you reason about client/server component boundaries?',
    insightDe: 'Interaktive Logik bleibt clientseitig, datenintensive oder sichere Verarbeitung bevorzugt serverseitig.',
    insightEn: 'Interactive logic stays client-side, while data-heavy or sensitive work can stay server-side.',
    exampleDe: 'Eine Produktliste rendert serverseitig, interaktive Filter laufen in einer Client-Komponente.',
    exampleEn: 'A product list renders on the server while interactive filters run in a client component.',
    topicUrl: 'https://react.dev/reference/rsc/server-components',
  },
  {
    topicDe: 'React Profiler',
    topicEn: 'React Profiler',
    questionDe: 'Wie nutzt du den React Profiler zur Performance-Analyse?',
    questionEn: 'How do you use React Profiler for performance analysis?',
    insightDe: 'Profiler-Daten zeigen, welche Komponenten häufig und teuer rendern.',
    insightEn: 'Profiler data reveals which components render often and expensively.',
    exampleDe: 'Du identifizierst einen Hotspot in einer Liste und optimierst ihn mit Virtualisierung.',
    exampleEn: 'Identify a hotspot in a list and optimize it with virtualization.',
    topicUrl: 'https://react.dev/reference/react/Profiler',
  },
  {
    topicDe: 'Styling-Strategien',
    topicEn: 'Styling strategies',
    questionDe: 'Wie entscheidest du zwischen CSS Modules, Tailwind oder CSS-in-JS?',
    questionEn: 'How do you choose between CSS Modules, Tailwind, or CSS-in-JS?',
    insightDe: 'Die Wahl hängt von Team-Workflows, Theming-Bedarf und Laufzeitkosten ab.',
    insightEn: 'The choice depends on team workflows, theming needs, and runtime overhead.',
    exampleDe: 'Ein Design-System nutzt Tokens plus CSS Modules für klare Ownership pro Komponente.',
    exampleEn: 'A design system uses tokens plus CSS Modules for clear component ownership.',
    topicUrl: 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks',
  },
  {
    topicDe: 'Data Fetching Race Conditions',
    topicEn: 'Data fetching race conditions',
    questionDe: 'Wie gehst du mit Race Conditions beim Data Fetching um?',
    questionEn: 'How do you handle race conditions during data fetching?',
    insightDe: 'Aktualität muss explizit gesichert werden, sonst überschreiben alte Antworten neue Zustände.',
    insightEn: 'Freshness must be enforced explicitly or stale responses overwrite new state.',
    exampleDe: 'Du verwirfst Antworten mit alter Request-ID oder brichst sie vorher ab.',
    exampleEn: 'Discard responses with stale request IDs or abort them early.',
    topicUrl: 'https://react.dev/reference/react/useEffect#fetching-data-with-effects',
  },
  {
    topicDe: 'Effect Cleanup',
    topicEn: 'Effect cleanup',
    questionDe: 'Warum ist Cleanup in Effekten so wichtig?',
    questionEn: 'Why is cleanup in effects so important?',
    insightDe: 'Cleanup verhindert Speicherlecks und Ghost-Updates bei schnellen Mount/Unmount-Zyklen.',
    insightEn: 'Cleanup prevents memory leaks and ghost updates during rapid mount/unmount cycles.',
    exampleDe: 'Ein Subscription-Effect meldet den Listener im Cleanup wieder ab.',
    exampleEn: 'A subscription effect unregisters its listener in cleanup.',
    topicUrl: 'https://react.dev/reference/react/useEffect#reference',
  },
  {
    topicDe: 'Listen-Virtualisierung',
    topicEn: 'List virtualization',
    questionDe: 'Wann brauchst du Virtualisierung großer Listen?',
    questionEn: 'When do you need virtualization for large lists?',
    insightDe: 'Virtualisierung rendert nur sichtbare Elemente und reduziert DOM-/Render-Kosten drastisch.',
    insightEn: 'Virtualization renders only visible items and drastically reduces DOM/render costs.',
    exampleDe: 'Bei 10.000 Zeilen zeigt `react-window` nur den sichtbaren Ausschnitt.',
    exampleEn: 'With 10,000 rows, `react-window` renders only the visible window.',
    topicUrl: 'https://github.com/bvaughn/react-window',
  },
  {
    topicDe: 'Design-System Komponenten',
    topicEn: 'Design system components',
    questionDe: 'Wie baust du wiederverwendbare Komponenten für ein Design-System?',
    questionEn: 'How do you build reusable components for a design system?',
    insightDe: 'Wiederverwendbarkeit entsteht durch klare APIs, Tokens und konsistente Accessibility-Standards.',
    insightEn: 'Reusability comes from clear APIs, design tokens, and consistent accessibility standards.',
    exampleDe: 'Ein `Button` nutzt Varianten über Props statt viele nahezu gleiche Komponenten.',
    exampleEn: 'A `Button` uses prop-based variants instead of many near-duplicate components.',
    topicUrl: 'https://www.designsystems.com/',
  },
  {
    topicDe: 'Feature-basierte Architektur',
    topicEn: 'Feature-based architecture',
    questionDe: 'Welche Vorteile hat feature-basierte Frontend-Architektur?',
    questionEn: 'What are the benefits of feature-based frontend architecture?',
    insightDe: 'Feature-Slices verbessern Ownership, Testbarkeit und Änderbarkeit in großen Teams.',
    insightEn: 'Feature slices improve ownership, testability, and maintainability in large teams.',
    exampleDe: 'Checkout-Logik, UI und Tests liegen gemeinsam im `checkout`-Featureordner.',
    exampleEn: 'Checkout logic, UI, and tests live together in a `checkout` feature folder.',
    topicUrl: 'https://martinfowler.com/articles/micro-frontends.html',
  },
  {
    topicDe: 'React Security',
    topicEn: 'React security',
    questionDe: 'Welche Security-Themen sind in React besonders relevant?',
    questionEn: 'Which security topics are especially relevant in React?',
    insightDe: 'XSS-Prävention, sicheres Rendering und sichere Auth-Flows sind zentrale Themen.',
    insightEn: 'XSS prevention, safe rendering, and secure auth flows are central concerns.',
    exampleDe: 'Du vermeidest `dangerouslySetInnerHTML` für untrusted Content oder sanitizest strikt.',
    exampleEn: 'Avoid `dangerouslySetInnerHTML` for untrusted content or sanitize strictly.',
    topicUrl: 'https://owasp.org/www-project-top-ten/',
  },
  {
    topicDe: 'Suspense Boundaries',
    topicEn: 'Suspense boundaries',
    questionDe: 'Wie setzt du Suspense Boundaries sinnvoll im UI?',
    questionEn: 'How do you place Suspense boundaries effectively in the UI?',
    insightDe: 'Grenzen sollten so gewählt werden, dass wichtige Interaktion nicht durch globale Fallbacks blockiert wird.',
    insightEn: 'Boundaries should be placed so key interactions are not blocked by global fallbacks.',
    exampleDe: 'Der Header bleibt interaktiv, während nur der Content-Bereich einen Skeleton zeigt.',
    exampleEn: 'Keep the header interactive while only the content area shows a skeleton.',
    topicUrl: 'https://react.dev/reference/react/Suspense#revealing-nested-content-as-it-loads',
  },
  {
    topicDe: 'Event Handling Patterns',
    topicEn: 'Event handling patterns',
    questionDe: 'Welche Event-Handling-Patterns sind in React empfehlenswert?',
    questionEn: 'Which event handling patterns are recommended in React?',
    insightDe: 'Stabile Handler und klare Verantwortlichkeit pro Komponente verbessern Wartbarkeit.',
    insightEn: 'Stable handlers and clear component responsibilities improve maintainability.',
    exampleDe: 'Business-Logik bleibt im Hook, Komponenten reichen nur semantische Events nach oben.',
    exampleEn: 'Keep business logic in hooks while components emit semantic events upward.',
    topicUrl: 'https://react.dev/learn/responding-to-events',
  },
  {
    topicDe: 'Batching und Renderzyklen',
    topicEn: 'Batching and render cycles',
    questionDe: 'Wie beeinflusst Batching die Render-Performance?',
    questionEn: 'How does batching affect render performance?',
    insightDe: 'Batching fasst mehrere State-Updates zusammen und reduziert unnötige Render-Pässe.',
    insightEn: 'Batching groups multiple state updates and reduces unnecessary render passes.',
    exampleDe: 'Mehrere `setState`-Aufrufe im selben Event führen in React 18 typischerweise zu einem Render.',
    exampleEn: 'Multiple `setState` calls in the same event usually lead to a single render in React 18.',
    topicUrl: 'https://react.dev/learn/queueing-a-series-of-state-updates',
  },
  {
    topicDe: 'Feature Flags im Frontend',
    topicEn: 'Frontend feature flags',
    questionDe: 'Wie setzt du Feature Flags in React sauber um?',
    questionEn: 'How do you implement feature flags cleanly in React?',
    insightDe: 'Feature Flags brauchen klare Ownership, Ablaufdaten und einfache Entfernbarkeit.',
    insightEn: 'Feature flags need clear ownership, expiry dates, and easy removal paths.',
    exampleDe: 'Ein Flag steuert neuen Checkout-Code, wird aber nach Rollout konsequent entfernt.',
    exampleEn: 'A flag controls new checkout code and is removed promptly after rollout.',
    topicUrl: 'https://martinfowler.com/articles/feature-toggles.html',
  },
  {
    topicDe: 'UI Error States',
    topicEn: 'UI error states',
    questionDe: 'Wie gestaltest du robuste Error States in React-Oberflächen?',
    questionEn: 'How do you design robust error states in React interfaces?',
    insightDe: 'Error States sollten verständlich, recoverable und beobachtbar sein.',
    insightEn: 'Error states should be understandable, recoverable, and observable.',
    exampleDe: 'Ein fehlgeschlagener Request zeigt Retry-Option plus korrelierbare Fehler-ID.',
    exampleEn: 'A failed request shows a retry action plus a correlatable error ID.',
    topicUrl: 'https://react.dev/learn/conditional-rendering',
  },
  {
    topicDe: 'Internationalisierung (i18n)',
    topicEn: 'Internationalization (i18n)',
    questionDe: 'Was sind Best Practices für i18n in React?',
    questionEn: 'What are i18n best practices in React?',
    insightDe: 'i18n benötigt klare Message-Keys, Fallbacks und saubere Lokalisierungsprozesse.',
    insightEn: 'i18n needs clear message keys, fallbacks, and clean localization workflows.',
    exampleDe: 'Texte liegen in Translation-Dateien, Datums- und Zahlenformate kommen aus `Intl`.',
    exampleEn: 'Store text in translation files and use `Intl` for dates and numbers.',
    topicUrl: 'https://formatjs.github.io/docs/react-intl/',
  },
  {
    topicDe: 'React und Web Components',
    topicEn: 'React and web components',
    questionDe: 'Wie integrierst du Web Components in React-Projekte?',
    questionEn: 'How do you integrate web components into React projects?',
    insightDe: 'Interoperabilität braucht klare Event-/Prop-Bridges und Typisierung an der Boundary.',
    insightEn: 'Interoperability needs explicit event/prop bridges and typed boundaries.',
    exampleDe: 'Ein Wrapper-Component mappt Web-Component-Events auf React-Callbacks.',
    exampleEn: 'A wrapper component maps web component events to React callbacks.',
    topicUrl: 'https://react.dev/reference/react-dom/components#custom-html-elements',
  },
  {
    topicDe: 'Micro-Frontend Integration',
    topicEn: 'Micro-frontend integration',
    questionDe: 'Welche Herausforderungen gibt es bei React Micro-Frontends?',
    questionEn: 'What challenges appear in React micro-frontends?',
    insightDe: 'Herausforderungen liegen in Shared Dependencies, Routing, Styling und Team-Governance.',
    insightEn: 'Challenges include shared dependencies, routing, styling, and team governance.',
    exampleDe: 'Ein Shell-App-Konzept verhindert Versionskonflikte bei gemeinsam genutzten Libraries.',
    exampleEn: 'A shell-app concept helps prevent shared-library version conflicts.',
    topicUrl: 'https://micro-frontends.org/',
  },
];

const seeds: QuestionSeed[] = [
  ...javascriptSeeds
    .slice(0, 34)
    .map((item) => ({ ...item, category: 'javascript' as const })),
  ...typescriptSeeds
    .slice(0, 33)
    .map((item) => ({ ...item, category: 'typescript' as const })),
  ...reactSeeds
    .slice(0, 33)
    .map((item) => ({ ...item, category: 'react' as const })),
];

const includesAny = (source: string, keywords: string[]) =>
  keywords.some((keyword) => source.includes(keyword));

const buildCodeExample = (seed: QuestionSeed): string => {
  const topic = `${seed.topicDe} ${seed.topicEn}`.toLowerCase();

  if (seed.category === 'javascript') {
    if (includesAny(topic, ['closure'])) {
      return `function createCounter() {
  let count = 0;
  return () => ++count;
}

const increment = createCounter();
console.log(increment()); // 1`;
    }

    if (includesAny(topic, ['event loop', 'microtask', 'macrotask'])) {
      return `console.log('start');
setTimeout(() => console.log('timeout'), 0);
Promise.resolve().then(() => console.log('promise'));
console.log('end');
// start, end, promise, timeout`;
    }

    if (includesAny(topic, ['this'])) {
      return `const user = {
  name: 'Marc',
  hello() {
    return this.name;
  },
};
console.log(user.hello()); // Marc`;
    }

    if (includesAny(topic, ['promise', 'retry', 'backoff'])) {
      return `const withRetry = async (fn, retries = 3) => {
  for (let i = 0; i < retries; i += 1) {
    try { return await fn(); } catch { /* retry */ }
  }
  throw new Error('failed');
};`;
    }

    if (includesAny(topic, ['async/await', 'race condition', 'abortcontroller'])) {
      return `const controller = new AbortController();
const response = await fetch('/api/items', { signal: controller.signal });
const data = await response.json();
controller.abort();`;
    }

    if (includesAny(topic, ['debounce', 'throttle'])) {
      return `const debounce = (fn, ms = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
};`;
    }

    if (includesAny(topic, ['map vs object', 'set', 'weakmap'])) {
      return `const cache = new Map();
cache.set('user:1', { id: 1 });
console.log(cache.get('user:1')?.id); // 1`;
    }

    if (includesAny(topic, ['web worker'])) {
      return `// main.js
const worker = new Worker(new URL('./worker.js', import.meta.url));
worker.postMessage({ rows: 20000 });
worker.onmessage = (event) => console.log(event.data);`;
    }

    return `const values = [1, 2, 3, 4];
const doubled = values.map((value) => value * 2);
console.log(doubled); // [2, 4, 6, 8]`;
  }

  if (seed.category === 'typescript') {
    if (includesAny(topic, ['any', 'unknown'])) {
      return `const parseUser = (raw: unknown) => {
  if (typeof raw === 'object' && raw !== null && 'id' in raw) {
    return raw as { id: string };
  }
  throw new Error('Invalid payload');
};`;
    }

    if (includesAny(topic, ['discriminated union', 'union', 'never'])) {
      return `type Result = { type: 'ok'; data: string } | { type: 'error'; message: string };

const toText = (result: Result) => {
  switch (result.type) {
    case 'ok': return result.data;
    case 'error': return result.message;
  }
};`;
    }

    if (includesAny(topic, ['generic', 'variance'])) {
      return `function identity<T>(value: T): T {
  return value;
}

const id = identity<string>('user-1');`;
    }

    if (includesAny(topic, ['utility', 'mapped', 'partial', 'pick', 'omit'])) {
      return `interface User {
  id: string;
  email: string;
  active: boolean;
}

type UserPatch = Partial<Pick<User, 'email' | 'active'>>;`;
    }

    if (includesAny(topic, ['type guard', 'narrowing', 'assertion'])) {
      return `type ApiUser = { id: string; name: string };

const isApiUser = (value: unknown): value is ApiUser =>
  typeof value === 'object' && value !== null && 'id' in value && 'name' in value;`;
    }

    if (includesAny(topic, ['satisfies', 'as const', 'template literal'])) {
      return `const ROUTES = {
  dashboard: '/dashboard',
  settings: '/settings',
} as const satisfies Record<string, \`/\${string}\`>;`;
    }

    return `type ApiResponse<T> = {
  data: T;
  error?: string;
};

const response: ApiResponse<{ id: string }> = { data: { id: 'u1' } };`;
  }

  if (includesAny(topic, ['useeffect', 'cleanup'])) {
    return `useEffect(() => {
  const controller = new AbortController();
  fetch('/api/users', { signal: controller.signal });
  return () => controller.abort();
}, []);`;
  }

  if (includesAny(topic, ['controlled', 'form'])) {
    return `const [email, setEmail] = useState('');

return (
  <input value={email} onChange={(event) => setEmail(event.target.value)} />
);`;
  }

  if (includesAny(topic, ['usememo', 'usecallback', 'memo'])) {
    return `const filtered = useMemo(
  () => users.filter((user) => user.active),
  [users],
);`;
  }

  if (includesAny(topic, ['context'])) {
    return `const AuthContext = createContext<{ userId: string | null }>({ userId: null });

const value = useMemo(() => ({ userId }), [userId]);
return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;`;
  }

  if (includesAny(topic, ['custom hook'])) {
    return `function useDebouncedValue<T>(value: T, delay = 250) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}`;
  }

  if (includesAny(topic, ['suspense', 'transition'])) {
    return `const [isPending, startTransition] = useTransition();

const onFilterChange = (value: string) => {
  startTransition(() => setFilter(value));
};`;
  }

  if (includesAny(topic, ['error boundary', 'error states'])) {
    return `class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() { return this.state.hasError ? <p>Try again later.</p> : this.props.children; }
}`;
  }

  if (includesAny(topic, ['virtualization', 'list'])) {
    return `import { FixedSizeList } from 'react-window';

<FixedSizeList height={320} width={420} itemCount={items.length} itemSize={40}>
  {({ index, style }) => <div style={style}>{items[index].name}</div>}
</FixedSizeList>;`;
  }

  return `function UserCard({ name }: { name: string }) {
  return <article>{name}</article>;
}`;
};

const toQuestion = (seed: QuestionSeed, index: number): InterviewQuestion => {
  const links: LinkResource[] = [
    {
      label: {
        de: `Doku zu ${seed.topicDe}`,
        en: `Docs on ${seed.topicEn}`,
      },
      url: seed.topicUrl,
    },
    ...categoryLinks[seed.category],
  ];

  return {
    id: index + 1,
    category: seed.category,
    question: {
      de: seed.questionDe,
      en: seed.questionEn,
    },
    shortAnswer: {
      de: `${seed.insightDe} Im Interview solltest du die wichtigsten Trade-offs und Grenzen klar benennen. Beispiel: ${seed.exampleDe}`,
      en: `${seed.insightEn} In interviews, you should clearly explain major trade-offs and boundaries. Example: ${seed.exampleEn}`,
    },
    codeExample: buildCodeExample(seed),
    deepDive: {
      de: `${seed.insightDe} ${categoryPerspective[seed.category].de} Achte dabei besonders auf ${categoryPitfall[seed.category].de}. Zeige außerdem, wie du das Thema mit Tests, Monitoring und sauberer Team-Kommunikation absicherst.`,
      en: `${seed.insightEn} ${categoryPerspective[seed.category].en} Pay special attention to ${categoryPitfall[seed.category].en}. Also explain how you secure this area with tests, observability, and clear team communication.`,
    },
    links,
  };
};

export const interviewQuestions: InterviewQuestion[] = seeds.map(toQuestion);

if (interviewQuestions.length !== 100) {
  throw new Error(`Expected 100 questions, got ${interviewQuestions.length}`);
}
