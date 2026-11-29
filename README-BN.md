# F&U Monogram Section — আলাদা Component + Asset

এই ZIP-এ শুধু screenshot-এর F&U monogram section-এর React component, CSS এবং প্রয়োজনীয় দুইটি original wedding asset আছে। সম্পূর্ণ website বা অন্য কোনো section এতে নেই।

## ZIP-এর ভেতরে

```text
FU-Monogram-Section/
├── src/
│   ├── FUMonogramSection.tsx
│   └── FUMonogramSection.css
└── public/
    └── assets/
        └── fu-monogram/
            ├── fu-monogram-frame.png
            └── fu-monogram-divider.webp
```

## তোমার Vite + React project-এ বসানোর নিয়ম

1. `src/FUMonogramSection.tsx` এবং `src/FUMonogramSection.css` তোমার project-এর `src/components/sections/` folder-এ কপি করো।
2. ZIP-এর `public/assets/fu-monogram/` folder-টি তোমার project-এর `public/assets/` folder-এ কপি করো।
3. যেখানে section-টি দেখাতে চাও, সেখানে component import করো:

```tsx
import { FUMonogramSection } from './components/sections/FUMonogramSection';
```

তারপর JSX-এ বসাও:

```tsx
<FUMonogramSection />
```

Import path তোমার ফাইলের অবস্থান অনুযায়ী ঠিক করে নিও।

## Language toggle-কে website-এর global language-এর সঙ্গে যুক্ত করতে

যদি তোমার App-এ আগে থেকেই `language` এবং `setLanguage` state থাকে:

```tsx
<FUMonogramSection
  language={language}
  onLanguageChange={setLanguage}
/>
```

এভাবে ব্যবহার করলে EN/BN toggle মূল website-এর language state-ও update করবে। Props না দিলে section নিজেই EN/BN toggle নিয়ন্ত্রণ করবে।

## Text পরিবর্তন

```tsx
<FUMonogramSection
  initials="F&U"
  groomName="MOHD FAHAD HASSAN"
  brideName="SUMAIYA AKTER UPOMA"
/>
```

## Font

Original project-এর `index.html`-এ ইতোমধ্যে Alex Brush, Italiana, Manrope, Cormorant Garamond এবং Noto Serif Bengali Google Fonts load করা আছে। তোমার অন্য project-এ ব্যবহার করলে ওই font-গুলোর Google Fonts `<link>` `index.html`-এর `<head>`-এ যোগ করো; না হলে CSS fallback font দেখাবে।

## গুরুত্বপূর্ণ

- Component-টি standalone; Tailwind বা `lucide-react` লাগে না। শুধু React দরকার।
- Asset URL `/assets/fu-monogram/...` অপরিবর্তিত রাখো, অথবা code-এ নিজের public asset path অনুযায়ী update করো।
- কোনো পুরোনো page, route, animation বা invitation section এই ZIP-এ বদলানো হয়নি।
