import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import {
  shipmentRepository,
  STORE_SYNC_EVENT,
  type ShipmentStoreState,
} from './data/shipmentRepository';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  const [store, setStore] = useState<ShipmentStoreState>(() =>
    shipmentRepository.loadAll()
  );

  const refreshStore = useCallback(() => {
    setStore(shipmentRepository.loadAll());
  }, []);

  useEffect(() => {
    const onStoreSync = () => refreshStore();
    window.addEventListener(STORE_SYNC_EVENT, onStoreSync);
    window.addEventListener('storage', onStoreSync);
    return () => {
      window.removeEventListener(STORE_SYNC_EVENT, onStoreSync);
      window.removeEventListener('storage', onStoreSync);
    };
  }, [refreshStore]);

  const handleTrackShipment = (trackingCode: string) => {
    window.location.href = `/tracking.html?code=${encodeURIComponent(trackingCode)}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9F9] text-[#191919]">
      <Navbar />
      <main className="flex-1">
        <AdminPage
          shipments={store.shipments}
          trackingUpdates={store.trackingUpdates}
          drafts={store.drafts}
          onRefreshStore={refreshStore}
          onTrackShipment={handleTrackShipment}
        />
      </main>
    </div>
  );
}
