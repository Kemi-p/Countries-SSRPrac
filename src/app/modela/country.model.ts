export interface CountryName {
  common: string;
  official: string;
}

export interface CountryFlags {
  svg: string;
  png: string;
  alt: string;
}

export interface Country {
  cca3: string;
  name: CountryName;
  flags: CountryFlags;
  population: number;
  region: string;
  capital?: string[];
}