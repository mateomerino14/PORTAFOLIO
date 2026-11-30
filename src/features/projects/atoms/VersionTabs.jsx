const styles = {
  tabs: 'mb-4 grid w-full max-w-md grid-cols-2 gap-1 rounded-full border border-line bg-ink-soft p-1',
  tab: 'cursor-pointer truncate rounded-full px-2 py-1.5 text-center font-mono text-[11px] whitespace-nowrap sm:px-3 sm:text-xs text-fog transition-colors hover:text-paper',
  activeTab: 'cursor-pointer truncate rounded-full bg-accent px-3 py-1.5 text-center font-mono text-xs whitespace-nowrap text-ink',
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
