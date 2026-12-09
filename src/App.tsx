import { useCallback, useEffect, useState } from 'react';
import { AssistantView } from './components/AssistantView';
import { CollectionView } from './components/CollectionView';
import { DiscoverView } from './components/DiscoverView';
import { ExplorerView } from './components/ExplorerView';
import { LibraryView } from './components/LibraryView';
import { TopNav } from './components/TopNav';
import {
  AppTab,
  DeviceId,
  HARDWARE_COMPONENTS,
  HardwareComponentId,
  LayerPartId,
} from './data/hardwareData';
import { loadCollection, saveCollection, SavedCollection } from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('discover');
  const [activeDeviceId, setActiveDeviceId] = useState<DeviceId>('vision-one');
  const [explodePercent, setExplodePercent] = useState<number>(0);
  const [selectedComponentId, setSelectedComponentId] =
    useState<HardwareComponentId | null>(null);
  const [focusPartTrigger, setFocusPartTrigger] = useState<{
    partId: LayerPartId;
    seq: number;
  } | null>(null);

  const [libraryDetailId, setLibraryDetailId] = useState<HardwareComponentId | null>(
    null
  );
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);

  const [collection, setCollection] = useState<SavedCollection>(() => loadCollection());

  useEffect(() => {
    saveCollection(collection);
  }, [collection]);

  const totalCollectionCount =
    collection.deviceIds.length + collection.componentIds.length;

  const toggleSaveDevice = useCallback((deviceId: DeviceId) => {
    setCollection((prev) => {
      const exists = prev.deviceIds.includes(deviceId);
      return {
        ...prev,
        deviceIds: exists
          ? prev.deviceIds.filter((id) => id !== deviceId)
          : [...prev.deviceIds, deviceId],
      };
    });
  }, []);

  const toggleSaveComponent = useCallback((id: HardwareComponentId) => {
    setCollection((prev) => {
      const exists = prev.componentIds.includes(id);
      return {
        ...prev,
        componentIds: exists
          ? prev.componentIds.filter((item) => item !== id)
          : [...prev.componentIds, id],
      };
    });
  }, []);

  const removeDevice = useCallback((id: DeviceId) => {
    setCollection((prev) => ({
      ...prev,
      deviceIds: prev.deviceIds.filter((item) => item !== id),
    }));
  }, []);

  const removeComponent = useCallback((id: HardwareComponentId) => {
    setCollection((prev) => ({
      ...prev,
      componentIds: prev.componentIds.filter((item) => item !== id),
    }));
  }, []);

  const clearCollection = useCallback(() => {
    setCollection({ deviceIds: [], componentIds: [] });
  }, []);

  const handleSelectDeviceInExplorer = useCallback((deviceId: DeviceId) => {
    setActiveDeviceId(deviceId);
    setSelectedComponentId(null);
    setExplodePercent(0);
  }, []);

  const openExplorer = useCallback(
    (options?: {
      deviceId?: DeviceId;
      partId?: HardwareComponentId;
      explode?: number;
    }) => {
      let resolvedDeviceId = options?.deviceId;

      if (options?.partId) {
        const comp = HARDWARE_COMPONENTS.find((c) => c.id === options.partId);
        if (comp) {
          resolvedDeviceId = comp.deviceId;
          setSelectedComponentId(comp.id);
          setFocusPartTrigger((prev) => ({
            partId: comp.linked3DPartId,
            seq: (prev?.seq ?? 0) + 1,
          }));
          if (options.explode !== undefined) {
            setExplodePercent(options.explode);
          } else if (
            comp.linked3DPartId !== 'front-display' &&
            comp.linked3DPartId !== 'back-glass' &&
            comp.linked3DPartId !== 'frame'
          ) {
            setExplodePercent((curr) => (curr < 55 ? 65 : curr));
          }
        }
      } else {
        setSelectedComponentId(null);
        if (options?.explode !== undefined) {
          setExplodePercent(options.explode);
        } else {
          setExplodePercent(0);
        }
      }

      if (resolvedDeviceId) {
        setActiveDeviceId(resolvedDeviceId);
      }
      setActiveTab('explorer');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const openLibraryComponent = useCallback((componentId: HardwareComponentId) => {
    setLibraryDetailId(componentId);
    setActiveTab('library');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const askAssistant = useCallback((question: string) => {
    setPendingQuestion(question);
    setActiveTab('assistant');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#090B0F] text-[#F2F4F8]">
      <TopNav
        activeTab={activeTab}
        collectionCount={totalCollectionCount}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main>
        {activeTab === 'discover' && (
          <DiscoverView
            savedDeviceIds={collection.deviceIds}
            onToggleSaveDevice={toggleSaveDevice}
            onOpenExplorer={openExplorer}
            onOpenLibraryComponent={openLibraryComponent}
          />
        )}

        {activeTab === 'explorer' && (
          <ExplorerView
            activeDeviceId={activeDeviceId}
            explodePercent={explodePercent}
            selectedComponentId={selectedComponentId}
            savedDeviceIds={collection.deviceIds}
            savedComponentIds={collection.componentIds}
            focusPartTrigger={focusPartTrigger}
            onSelectDevice={handleSelectDeviceInExplorer}
            onChangeExplode={setExplodePercent}
            onSelectComponent={setSelectedComponentId}
            onToggleSaveDevice={toggleSaveDevice}
            onToggleSaveComponent={toggleSaveComponent}
            onAskAssistant={askAssistant}
          />
        )}

        {activeTab === 'library' && (
          <LibraryView
            savedDeviceIds={collection.deviceIds}
            savedComponentIds={collection.componentIds}
            initialDetailId={libraryDetailId}
            onClearInitialDetail={() => setLibraryDetailId(null)}
            onToggleSaveDevice={toggleSaveDevice}
            onToggleSaveComponent={toggleSaveComponent}
            onViewIn3D={(deviceId, partId) => openExplorer({ deviceId, partId })}
          />
        )}

        {activeTab === 'assistant' && (
          <AssistantView
            pendingQuestion={pendingQuestion}
            activeDeviceId={activeDeviceId}
            selectedComponentId={selectedComponentId}
            explodePercent={explodePercent}
            onConsumePendingQuestion={() => setPendingQuestion(null)}
            onViewIn3D={(deviceId, partId) => openExplorer({ deviceId, partId })}
            onRunExplorerAction={(action) => openExplorer(action)}
          />
        )}

        {activeTab === 'collection' && (
          <CollectionView
            savedDeviceIds={collection.deviceIds}
            savedComponentIds={collection.componentIds}
            onRemoveDevice={removeDevice}
            onRemoveComponent={removeComponent}
            onClearAll={clearCollection}
            onOpenDeviceIn3D={(id) => openExplorer({ deviceId: id, explode: 0 })}
            onOpenComponentIn3D={(deviceId, id) =>
              openExplorer({ deviceId, partId: id })
            }
            onOpenLibrary={() => setActiveTab('library')}
            onOpenDiscover={() => setActiveTab('discover')}
          />
        )}
      </main>
    </div>
  );
}
