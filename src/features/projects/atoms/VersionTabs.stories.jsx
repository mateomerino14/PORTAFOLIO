import VersionTabs from './VersionTabs';

export default {
  title: 'Projects/Atoms/VersionTabs',
  component: VersionTabs,
  parameters: {
    docs: {
      description: {
        component: 'Pestañas para elegir la versión de un proyecto que tuvo más de una.',
      },
    },
  },
  args: {
    versions: [{label: 'Web y escritorio · 2026'}, {label: 'Escritorio en Python · 2025'}],
    activeIndex: 0,
    onSelect: () => {},
  },
};

export const FirstVersion = {};

export const SecondVersion = {
  args: {activeIndex: 1},
};
