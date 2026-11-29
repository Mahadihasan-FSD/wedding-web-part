import { useState } from 'react';
import './FUMonogramSection.css';

export type FUMonogramLanguage = 'EN' | 'BN';

export interface FUMonogramSectionProps {
  /** Control the language from the parent app. If omitted, the section manages it internally. */
  language?: FUMonogramLanguage;
  onLanguageChange?: (language: FUMonogramLanguage) => void;
  initials?: string;
  groomName?: string;
  brideName?: string;
  className?: string;
}

const copy = {
  EN: {
    together: 'Together, as one',
    and: 'and',
    forever: 'Our forever begins here',
  },
  BN: {
    together: 'একসাথে, এক বন্ধনে',
    and: 'এবং',
    forever: 'এখান থেকেই আমাদের চিরকালের শুরু',
  },
} as const;

/**
 * A standalone F&U wedding monogram section.
 * Copy the two supplied image assets into public/assets/fu-monogram/.
 */
export function FUMonogramSection({
  language,
  onLanguageChange,
  initials = 'F&U',
  groomName = 'MOHD FAHAD HASSAN',
  brideName = 'SUMAIYA AKTER UPOMA',
  className = '',
}: FUMonogramSectionProps) {
  const [internalLanguage, setInternalLanguage] = useState<FUMonogramLanguage>('EN');
  const activeLanguage = language ?? internalLanguage;
  const text = copy[activeLanguage];

  const selectLanguage = (nextLanguage: FUMonogramLanguage) => {
    if (language === undefined) setInternalLanguage(nextLanguage);
    onLanguageChange?.(nextLanguage);
  };

  return (
    <section
      className={`fu-monogram-section ${className}`.trim()}
      aria-label="Fahad and Sumaiya wedding monogram"
      lang={activeLanguage === 'BN' ? 'bn' : 'en'}
    >
      <div className="fu-monogram-language" role="group" aria-label="Choose language">
        {(['EN', 'BN'] as const).map((code) => (
          <button
            className={`fu-monogram-language__button${activeLanguage === code ? ' is-active' : ''}`}
            key={code}
            type="button"
            onClick={() => selectLanguage(code)}
            aria-pressed={activeLanguage === code}
          >
            {code}
          </button>
        ))}
      </div>

      <div className="fu-monogram-art">
        <img
          className="fu-monogram-art__frame"
          src="/assets/fu-monogram/fu-monogram-frame.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          fetchPriority="high"
        />

        <div className={`fu-monogram-copy${activeLanguage === 'BN' ? ' is-bengali' : ''}`}>
          <p className="fu-monogram-copy__tagline">{text.together}</p>

          <img
            className="fu-monogram-copy__divider"
            src="/assets/fu-monogram/fu-monogram-divider.webp"
            alt=""
            aria-hidden="true"
            draggable={false}
          />

          <h1 className="fu-monogram-copy__initials">{initials}</h1>

          <div className="fu-monogram-copy__names">
            <span>{groomName}</span>
            <span className="fu-monogram-copy__and">{text.and}</span>
            <span>{brideName}</span>
          </div>

          <div className="fu-monogram-copy__footer">
            <span className="fu-monogram-copy__rule" aria-hidden="true" />
            <span>{text.forever}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FUMonogramSection;
