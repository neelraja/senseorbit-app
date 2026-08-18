import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Header } from './components/Header';
import { MapView } from './components/MapView';
import { FarmReport } from './components/FarmReport';
import { useFarmStore } from './store/farmStore';
import { fetchFullReport } from './utils/api';

export default function App() {
  const { t } = useTranslation();
  const showReport = useFarmStore((s) => s.showReport);
  const boundary = useFarmStore((s) => s.boundary);
  const setShowReport = useFarmStore((s) => s.setShowReport);
  const setLoadingReport = useFarmStore((s) => s.setLoadingReport);
  const setReportData = useFarmStore((s) => s.setReportData);
  const setReportError = useFarmStore((s) => s.setReportError);

  const handleConfirmBoundary = useCallback(async () => {
    if (!boundary?.isValid) return;

    setShowReport(true);
    setLoadingReport(true);
    setReportError(null);

    try {
      const [lat, lon] = boundary.centroid;
      const data = await fetchFullReport(lat, lon);
      setReportData({
        ...data,
        locationName: data.locationName ?? undefined,
      });
    } catch (err) {
      setReportError(err instanceof Error ? err.message : t('common.error'));
    } finally {
      setLoadingReport(false);
    }
  }, [boundary, setLoadingReport, setReportData, setReportError, setShowReport, t]);

  return (
    <div className="flex min-h-full flex-col">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {!showReport ? (
          <MapView onConfirm={handleConfirmBoundary} />
        ) : (
          <FarmReport />
        )}
      </main>
    </div>
  );
}
