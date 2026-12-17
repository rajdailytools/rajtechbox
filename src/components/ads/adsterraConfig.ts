export interface AdsterraBannerSpec {
  id: '160x300' | '160x600' | '300x250' | '320x50' | '468x60' | '728x90';
  key: string;
  format: 'iframe';
  width: number;
  height: number;
  scriptSrc: string;
  label: string;
}

/**
 * Exact unmodified Adsterra publisher keys, script URLs, dimensions, and container IDs
 * for RajTechBox.online. Do not alter keys, URLs, or container IDs.
 */
export const ADSTERRA_BANNERS: Record<AdsterraBannerSpec['id'], AdsterraBannerSpec> = {
  '160x300': {
    id: '160x300',
    key: 'cd31223f680c460adc7827bd1f1c3198',
    format: 'iframe',
    height: 300,
    width: 160,
    scriptSrc: 'https://bicea.org/22/cd31223f680c460adc7827bd1f1c3198',
    label: 'Advertisement (160x300)',
  },
  '160x600': {
    id: '160x600',
    key: 'def91016e272a16c06d4444b96947417',
    format: 'iframe',
    height: 600,
    width: 160,
    scriptSrc: 'https://bicea.org/22/def91016e272a16c06d4444b96947417',
    label: 'Advertisement (160x600)',
  },
  '300x250': {
    id: '300x250',
    key: '4333ffdd2d524687025e31d6f5bf853f',
    format: 'iframe',
    height: 250,
    width: 300,
    scriptSrc: 'https://bicea.org/22/4333ffdd2d524687025e31d6f5bf853f',
    label: 'Advertisement (300x250)',
  },
  '320x50': {
    id: '320x50',
    key: '69598536406267541c8b638aab6ef552',
    format: 'iframe',
    height: 50,
    width: 320,
    scriptSrc: 'https://bicea.org/22/69598536406267541c8b638aab6ef552',
    label: 'Advertisement (320x50)',
  },
  '468x60': {
    id: '468x60',
    key: 'f4a2e40f019fa1fbfa860a7bb19207e3',
    format: 'iframe',
    height: 60,
    width: 468,
    scriptSrc: 'https://bicea.org/22/f4a2e40f019fa1fbfa860a7bb19207e3',
    label: 'Advertisement (468x60)',
  },
  '728x90': {
    id: '728x90',
    key: '8e5c4f78ed3e72f8fbebdfc335e84eb0',
    format: 'iframe',
    height: 90,
    width: 728,
    scriptSrc: 'https://bicea.org/22/8e5c4f78ed3e72f8fbebdfc335e84eb0',
    label: 'Advertisement (728x90)',
  },
};

export const ADSTERRA_NATIVE_BANNER = {
  scriptSrc: 'https://bicea.org/21/c7ac9195c64f2ad046c036d13ae268ac',
  containerId: 'container-c7ac9195c64f2ad046c036d13ae268ac',
} as const;

export const ADSTERRA_SMARTLINK_URL =
  'https://arwf.org/4/21b4594ec13b5417bf4c3c38a91d1a0c';

export const ADSTERRA_SOCIAL_BAR_SRC =
  'https://bicea.org/14/1dffc5f0ca333d23cc6748b6fc6b9510';
