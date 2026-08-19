var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { useState, useCallback } = React;
var { useNavigate } = ReactRouterDOM;


const tabModules = {
  dao: DaoHistory,
  torchbearers: Torchbearers,
  team: OurTeam,
  dinjan: DinjanInfo,
};

const tabTitles = {
  dao: "Dao History",
  torchbearers: "",
  team: "The Team",
  dinjan: "",
};

function SectionInfo() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(null);
  const [infoModal, setInfoModal] = useState({ open: false, title: "", content: null });

  const handleOpenInfo = useCallback(async (tabId) => {
    if (!tabId) return;

    if (tabId === "gallery") {
      navigate('/photo-gallery');
      return;
    }

    const loader = tabModules[tabId];
    if (!loader) return;

    const Component = loader;
    setInfoModal({
      open: true,
      title: tabTitles[tabId] || "",
      content: <Component />,
    });
  }, [navigate]);

  const closeInfo = useCallback(() => {
    setInfoModal({ open: false, title: "", content: null });
    setActiveTab(null);
  }, []);

  return (
    <>
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} onOpenModal={handleOpenInfo} />
      <InfoModal open={infoModal.open} onClose={closeInfo} title={infoModal.title}>
        {infoModal.content}
      </InfoModal>
    </>
  );
}
