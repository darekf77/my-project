import type { EnvOptions } from 'tnp/src';

/**
 * Use taon env:decode
 *
 * and default master password: taon
 *
 */

const env: Partial<EnvOptions> = {
  website: {
    domain: 'my-project.example.domain.com',
    title: 'Baseline',
    useDomain: true,
  },
  config: {
    /**
     * @default 'please-paste-here-microsoft-client-id'
     */
    microsoftClientIdForLogin: 'please-paste-here-microsoft-client-id',
    /**
     * @default 'please-paste-here-cloudflare-turnstile-site-key'
     */
    turnstileSiteKey: 'please-paste-here-cloudflare-turnstile-site-key',
    /**
     * @default darekf77@gmail.com
     */
    superUsers: () => 'darekf77@gmail.com',
    /**
     * @default darekf77@gmail.com
     */
    alwaysAdministrators: () => 'darekf77@gmail.com',
    googleSecret: () => '',
    /**
     * @default 'please-paste-here-cloudflare-google-client-id'
     */
    googleClientId:
      'please-paste-here-cloudflare-google-client-id',
    /**
     * @default EXAMPLE_ACCESS_TOKEN_SECRET
     */
    ACCESS_TOKEN_SECRET: () => 'EXAMPLE_ACCESS_TOKEN_SECRET',
    /**
     * @default REFRESH_ACCESS_TOKEN_SECRET
     */
    REFRESH_TOKEN_SECRET: () => 'REFRESH_ACCESS_TOKEN_SECRET',
    STRIPE_SECRET_KEY: () => '',
    STRIPE_WEBHOOK_KEY: () => '',
  },
  loading: {
    preAngularBootstrap: {
      background: '#fdebed',
      loader: { name: 'lds-default' },
    },
  },
};
export default env;