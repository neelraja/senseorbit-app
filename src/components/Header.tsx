import { useTranslation } from 'react-i18next';
import { LanguageToggle } from './LanguageToggle';

export function Header() {
  const { t } = useTranslation();

  return (
    <header className="no-print sticky top-0 z-[1100] border-b border-earth-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold text-field-700 sm:text-xl">{t('app.name')}</h1>
          <p className="hidden truncate text-sm text-earth-600 sm:block">{t('app.tagline')}</p>
        </div>
        <LanguageToggle />
      </div>
    </header>
  );
}
