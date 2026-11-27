// Soft mid-century Christmas: oatmeal paper, pine, cranberry and mustard by day,
// a quiet snowy night by dark. Kept low-contrast on the surfaces, strong on words.
export const PALETTE = {
  label: 'Nelson snow',
  roles: {
    accent: '#2f6b5a',
    danger: '#a3403c',
    success: '#5b7f47',
    warning: '#b07f22',
    pro: '#6e5480',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#eee6d8',
        'surface-1': '#f3ece1',
        'surface-2': '#f8f3eb',
        'text-primary': '#23302b',
        'text-secondary': '#46524c',
        'text-muted': '#5d675f',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#151d1f',
        'surface-1': '#1b2427',
        'surface-2': '#202a2d',
        'surface-3': '#253033',
        'text-primary': '#efe8dc',
        'text-secondary': '#cdc5b7',
        'text-muted': '#a8a194',
      },
    },
  },
}

// Message colors, added after makeColors (it doesn't take them).
export const MESSAGE_COLORS = {
  light: {
    'bg-user-message': '#e3ece5',
    'text-user-message': '#1d3a30',
    'bg-assistant-message': '#f8f3eb',
    'text-assistant-message': '#23302b',
  },
  dark: {
    'bg-user-message': '#22362f',
    'text-user-message': '#e5efe8',
    'bg-assistant-message': '#1d2629',
    'text-assistant-message': '#efe8dc',
  },
}
