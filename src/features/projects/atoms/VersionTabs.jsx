const styles = {
  tabs: 'mb-4 inline-flex flex-wrap gap-1 rounded-full border border-line bg-ink-soft p-1',
  tab: 'cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs text-fog transition-colors hover:text-paper',
  activeTab: 'cursor-pointer rounded-full bg-accent px-4 py-1.5 font-mono text-xs text-ink',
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
