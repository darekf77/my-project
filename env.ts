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
    superUsers: () => `$$$TAON_ENCRYPTED_START$$$v1:60000:wHFFHZu/r88BW09Qz59TUg==:Lz3gc7jcb/W+26/e:M6MIi0lF6G01ZpGbgmnvGCPXqpgAtSBfDbaMdfAt+rayzg==$$$TAON_ENCRYPTED_END$$$`,
    /**
     * @default darekf77@gmail.com
     */
    alwaysAdministrators: () => `$$$TAON_ENCRYPTED_START$$$v1:60000:QltXJ8xkiuHFUDajkifxog==:9HP82Wbwvux7EdkJ:hvbAFKRBWOMV6V+HYvAAd0UIQMRwH78w1pjqjEv1BeOXQA==$$$TAON_ENCRYPTED_END$$$`,
    googleSecret: () => `$$$TAON_ENCRYPTED_START$$$v1:60000:A1hm4uHGi2Mn2fJMUl8wAw==:7zf2vLshiUVFAatK:jv27MELkzo20mGhsHdVsbg==$$$TAON_ENCRYPTED_END$$$`,
    /**
     * @default 'please-paste-here-cloudflare-google-client-id'
     */
    googleClientId:
      'please-paste-here-cloudflare-google-client-id',
    /**
     * @default EXAMPLE_ACCESS_TOKEN_SECRET
     */
    ACCESS_TOKEN_SECRET: () => `$$$TAON_ENCRYPTED_START$$$v1:60000:pYo/8xzJViHNFN/S/MFgaA==:iI6TBXNSK6zwqcOU:sYXAuT0cCPEkzg4crcpflDQiLVOyZrShzT7M7IK9TAQxLeCs2hw4iMpWow==$$$TAON_ENCRYPTED_END$$$`,
    /**
     * @default REFRESH_ACCESS_TOKEN_SECRET
     */
    REFRESH_TOKEN_SECRET: () => `$$$TAON_ENCRYPTED_START$$$v1:60000:zvteAbABbS+0Dqwp8Dg6Iw==:31OtrepIOV+1WMGm:8N3QWS/ym7IiR1ASCnte6+j7n8Rkz3L+o/cNHMb42oj4fxThHWHkodJVGQ==$$$TAON_ENCRYPTED_END$$$`,
    STRIPE_SECRET_KEY: () => `$$$TAON_ENCRYPTED_START$$$v1:60000:lrzqLA75prCB7WGJDAgPFg==:aqPbBuoGke8ooJSD:E/meMfeicjd0eZg0JTteiQ==$$$TAON_ENCRYPTED_END$$$`,
    STRIPE_WEBHOOK_KEY: () => `$$$TAON_ENCRYPTED_START$$$v1:60000:cihqdAbMGuMmXxZUljb0rA==:y1UKJDI/xVPHSR+c:NYNVEIU1FqGYAk49PncHpA==$$$TAON_ENCRYPTED_END$$$`,
  },
  loading: {
    preAngularBootstrap: {
      background: '#fdebed',
      loader: { name: 'lds-default' },
    },
  },
};
export default env;