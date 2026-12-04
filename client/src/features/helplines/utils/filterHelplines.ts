import type { HelplineCategory, HelplineDto } from '@sahayasetu/shared';

export interface HelplineFilters {
  state: string;
  lang: string;
  is247: boolean;
  category: HelplineCategory | 'ALL';
  q: string;
}

export const DEFAULT_FILTERS: HelplineFilters = {
  state: 'ALL',
  lang: 'ALL',
  is247: false,
  category: 'ALL',
  q: '',
};

export const INDIAN_STATES_AND_UTS = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
] as const;

export const HELPLINE_CATEGORIES: readonly HelplineCategory[] = [
  'GENERAL',
  'STUDENT',
  'SUICIDE_PREVENTION',
  'WOMEN',
  'CHILD',
  'SUBSTANCE',
  'ELDERLY',
  'EMERGENCY',
];

export function filterHelplines(
  helplines: readonly HelplineDto[],
  filters: HelplineFilters,
): HelplineDto[] {
  const needle = filters.q.trim().toLowerCase();

  return helplines.filter((item) => {
    if (filters.state !== 'ALL') {
      const targetState = filters.state.toLowerCase();
      const coversState = item.states.some(
        (s) => s.toUpperCase() === 'ALL' || s.toLowerCase() === targetState,
      );
      if (!coversState) {
        return false;
      }
    }

    if (filters.lang !== 'ALL') {
      const targetLang = filters.lang.toLowerCase();
      if (!item.languages.some((l) => l.toLowerCase() === targetLang)) {
        return false;
      }
    }

    if (filters.is247 && !item.is24x7) {
      return false;
    }

    if (filters.category !== 'ALL' && item.category !== filters.category) {
      return false;
    }

    if (needle.length > 0) {
      const haystack = [
        item.slug,
        item.phonePrimary,
        ...item.phoneAlt,
        item.operatedBy,
        item.name.en,
        item.name.hi ?? '',
        item.name.kn ?? '',
        item.description.en,
        item.description.hi ?? '',
        item.description.kn ?? '',
      ];
      if (!haystack.some((value) => value.toLowerCase().includes(needle))) {
        return false;
      }
    }

    return true;
  });
}

export function hasActiveFilters(filters: HelplineFilters): boolean {
  return (
    filters.state !== 'ALL' ||
    filters.lang !== 'ALL' ||
    filters.is247 ||
    filters.category !== 'ALL' ||
    filters.q.trim().length > 0
  );
}
