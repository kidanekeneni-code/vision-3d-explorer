import { useCallback, useEffect, useState } from 'react';
import { AssistantView } from './components/AssistantView';
import { CollectionView } from './components/CollectionView';
import { DiscoverView } from './components/DiscoverView';
import { ExplorerView } from './components/ExplorerView';
import { LibraryView } from './components/LibraryView';
import { TopNav } from './components/TopNav';
import {
  AppTab,
  HARDWARE_COMPONENTS,
  HardwareComponentId,
  LayerPartId,
} from './data/hardwareData';
import { loadCollection, saveCollection, SavedCollection } from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('discover');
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
    (collection.phoneSaved ? 1 : 0) + collection.componentIds.length;

  const toggleSavePhone = useCallback(() => {
    setCollection((prev) => ({
      ...prev,
      phoneSaved: !prev.phoneSaved,
    }));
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

  const removeComponent = useCallback((id: HardwareComponentId) => {
    setCollection((prev) => ({
      ...prev,
      componentIds: prev.componentIds.filter((item) => item !== id),
    }));
  }, []);

  const clearCollection = useCallback(() => {
    setCollection({ phoneSaved: false, componentIds: [] });
  }, []);

  const openExplorer = useCallback(
    (options?: { partId?: HardwareComponentId; explode?: number }) => {
      if (options?.explode !== undefined) {
        setExplodePercent(options.explode);
      }
      if (options?.partId) {
        setSelectedComponentId(options.partId);
        const comp = HARDWARE_COMPONENTS.find((c) => c.id === options.partId);
        if (comp) {
          setFocusPartTrigger((prev) => ({
            partId: comp.linked3DPartId,
            seq: (prev?.seq ?? 0) + 1,
          }));
          if (
            options.explode === undefined &&
            comp.linked3DPartId !== 'front-display' &&
            comp.linked3DPartId !== 'back-glass' &&
            comp.linked3DPartId !== 'frame'
          ) {
            setExplodePercent((curr) => (curr < 55 ? 65 : curr));
          }
        }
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
            phoneSaved={collection.phoneSaved}
            onToggleSavePhone={toggleSavePhone}
            onOpenExplorer={openExplorer}
            onOpenLibraryComponent={openLibraryComponent}
          />
        )}

        {activeTab === 'explorer' && (
          <ExplorerView
            explodePercent={explodePercent}
            selectedComponentId={selectedComponentId}
            savedComponentIds={collection.componentIds}
            focusPartTrigger={focusPartTrigger}
            onChangeExplode={setExplodePercent}
            onSelectComponent={setSelectedComponentId}
            onToggleSaveComponent={toggleSaveComponent}
            onAskAssistant={askAssistant}
          />
        )}

        {activeTab === 'library' && (
          <LibraryView
            savedComponentIds={collection.componentIds}
            initialDetailId={libraryDetailId}
            onClearInitialDetail={() => setLibraryDetailId(null)}
            onToggleSaveComponent={toggleSaveComponent}
            onViewIn3D={(id) => openExplorer({ partId: id })}
          />
        )}

        {activeTab === 'assistant' && (
          <AssistantView
            pendingQuestion={pendingQuestion}
            onConsumePendingQuestion={() => setPendingQuestion(null)}
            onViewIn3D={(id) => openExplorer({ partId: id })}
          />
        )}

        {activeTab === 'collection' && (
          <CollectionView
            phoneSaved={collection.phoneSaved}
            savedComponentIds={collection.componentIds}
            onRemovePhone={() =>
              setCollection((prev) => ({ ...prev, phoneSaved: false }))
            }
            onRemoveComponent={removeComponent}
            onClearAll={clearCollection}
            onOpenPhoneIn3D={() => openExplorer({ explode: 0 })}
            onOpenComponentIn3D={(id) => openExplorer({ partId: id })}
            onOpenLibrary={() => setActiveTab('library')}
            onOpenDiscover={() => setActiveTab('discover')}
          />
        )}
      </main>
    </div>
  );
}
