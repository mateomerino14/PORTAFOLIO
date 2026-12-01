const styles = {
  tabs: 'mb-4 flex w-full max-w-md gap-1 rounded-full border border-line bg-ink-soft p-1',
  tab: 'flex-auto cursor-pointer truncate rounded-full px-1.5 py-1.5 text-center font-mono text-[10px] min-[360px]:px-2 min-[360px]:text-[11px] whitespace-nowrap sm:px-3 sm:text-xs text-fog transition-colors hover:text-paper',
  activeTab: 'flex-auto cursor-pointer truncate rounded-full bg-accent px-1.5 py-1.5 text-center font-mono text-[10px] min-[360px]:px-2 min-[360px]:text-[11px] whitespace-nowrap sm:px-3 sm:text-xs text-ink',
};

const tabClass = (isActive) => {
  if (isActive) {
    return styles.activeTab;
  }
  return styles.tab;
};

function VersionTabs({versions, activeIndex, onSelect}) {
  return (
    <div className={styles.tabs} role="tablist" aria-label="Versiones del proyecto">
      {versions.map((version, position) => (
        <button key={version.label} type="button" role="tab" aria-selected={position === activeIndex} className={tabClass(position === activeIndex)} onClick={() => onSelect(position)}>
          {version.label}
        </button>
      ))}
    </div>
  );
}

export default VersionTabs;
