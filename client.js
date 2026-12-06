window.__ModuleLoader__.load({
  id: 'dsh-doraemon-theme',
  factory(require) {
    // Doraemon accent palette. Every override supplies both modes so the skin
    // stays legible when the user switches light/dark/system.
    const TOKENS = {
      '--dsw-alias-brand-primary': { light: '#1296DB', dark: '#1296DB' },
      '--dsw-alias-button-primary-hover': { light: '#0B76B8', dark: '#0B76B8' },
      '--dsw-alias-state-business-primary': { light: '#1296DB', dark: '#4FB8E8' },
      '--dsw-alias-state-business-tertiary': { light: '#E3F3FC', dark: '#123049' },
      '--dsw-alias-link': { light: '#1296DB', dark: '#4FB8E8' },
      '--dsw-alias-button-info-fill': { light: '#1296DB', dark: '#4FB8E8' },
      '--dsw-alias-button-info-hover': { light: '#0B76B8', dark: '#6CC6F0' },
      '--dsw-alias-trajectory-accent': { light: '#1296DB', dark: '#4FB8E8' },
      '--dsw-alias-chart-messages': { light: '#1296DB', dark: '#4FB8E8' },
      '--dsw-alias-bg-document-selection': {
        light: 'color-mix(in srgb, #1296DB 40%, transparent)',
        dark: 'color-mix(in srgb, #4FB8E8 40%, transparent)',
      },
      '--dsw-specific-sidebar-nav-item-active-accent': { light: '#E3F3FC', dark: '#123049' },
      '--dsw-specific-sidebar-fill': { light: '#F2F8FC', dark: '#101C26' },
      '--dsw-specific-bubble': { light: '#EFF8FD', dark: '#14222E' },
      '--dsw-specific-bubble-highlight': { light: '#D6EEFB', dark: '#1B3040' },
    };

    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(() => ctx.theme.overrideTokens('dsh-doraemon-theme', TOKENS));
      },
    };
  },
  meta: () => ({
    stylesheets: {
      'src/client/background.css': {
        text(context) {
          const image = context.asset('plugins/dsh-doraemon-theme/assets/doraemon.jpg');
          // Paint the illustration behind the left sidebar and the whole
          // conversation body (blank home and history alike). `fixed` anchors
          // the image to the viewport, so the two surfaces share one continuous
          // backdrop instead of two independent crops.
          //
          // A translucent wash of the base background sits above the image so
          // system-font text stays legible in both palettes: the wash resolves
          // to near-white in light mode and near-black in dark mode.
          const wash = 'color-mix(in srgb, var(--dsw-alias-bg-base) 55%, transparent)';
          return [
            '[data-conversation-content],',
            "[data-slot='sidebar'] > * {",
            `  background-image: linear-gradient(${wash}, ${wash}), url("${image}") !important;`,
            '  background-size: cover !important;',
            '  background-position: center !important;',
            '  background-repeat: no-repeat !important;',
            '  background-attachment: fixed !important;',
            '}',
          ].join('\n');
        },
      },
    },
  }),
});
