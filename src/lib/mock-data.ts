export type BaselineData = {
  activeUsers: number;
  activeUsersStdDev: number;
  sourceMedium: { source: string; medium: string; count: number }[];
  geo: { country: string; count: number; code: string }[];
}

const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const SOURCES = ['google', 'direct', 'twitter', 'facebook', 'newsletter', 'instagram'];
const MEDIUMS = ['organic', '(none)', 'social', 'referral', 'email', 'cpc'];
const COUNTRIES = [
    { name: 'United States', code: 'US' },
    { name: 'India', code: 'IN' },
    { name: 'Germany', code: 'DE' },
    { name: 'United Kingdom', code: 'GB' },
    { name: 'Canada', code: 'CA' },
    { name: 'Brazil', code: 'BR' },
    { name: 'France', code: 'FR' },
    { name: 'Japan', code: 'JP' },
    { name: 'Australia', code: 'AU' },
    { name: 'Netherlands', code: 'NL' },
];

export const getBaselineData = (): BaselineData => {
  const sourceMedium: { source: string; medium: string; count: number }[] = [];
  const usedSourceMedium: Set<string> = new Set();
    
  for (let i = 0; i < 7; i++) {
      const source = SOURCES[random(0, SOURCES.length - 1)];
      const medium = MEDIUMS[random(0, MEDIUMS.length - 1)];
      const key = `${source}/${medium}`;
      if (usedSourceMedium.has(key)) continue;
      usedSourceMedium.add(key);

      sourceMedium.push({
          source,
          medium,
          count: random(10, 200),
      });
  }
  
  const geo: { country: string; count: number; code: string }[] = COUNTRIES.map(country => ({
      country: country.name,
      code: country.code,
      count: random(10, 250),
  }));

  const activeUsers = sourceMedium.reduce((sum, item) => sum + item.count, 0) + geo.reduce((sum, item) => sum + item.count, 0) / 2;

  return {
    activeUsers: Math.round(activeUsers),
    activeUsersStdDev: Math.round(activeUsers * 0.1), // 10% std dev
    sourceMedium: sourceMedium.sort((a, b) => b.count - a.count),
    geo: geo.sort((a, b) => b.count - a.count),
  }
};
