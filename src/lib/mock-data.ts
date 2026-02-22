export type SourceMedium = { source: string; medium: string; count: number };
export type GeoData = { country: string; count: number; code: string };
export type TrafficData = {
  activeUsers: number;
  sourceMedium: SourceMedium[];
  geo: GeoData[];
};

export type BaselineData = {
  activeUsers: number;
  activeUsersStdDev: number;
  sourceMedium: SourceMedium[];
  geo: GeoData[];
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

let anomalyCounter = 0;

export const generateTrafficData = (): TrafficData => {
    anomalyCounter++;
    const isAnomaly = anomalyCounter % 15 === 0;

    const sourceMedium: SourceMedium[] = [];
    const usedSourceMedium: Set<string> = new Set();
    
    for (let i = 0; i < random(5, 7); i++) {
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

    if (isAnomaly) {
      sourceMedium.push({
        source: 'reddit',
        medium: 'referral',
        count: random(300, 600)
      })
    }

    const geo: GeoData[] = COUNTRIES.map(country => ({
        country: country.name,
        code: country.code,
        count: random(10, 250),
    }));

    if(isAnomaly) {
      const anomalyCountryIndex = random(0, geo.length-1);
      geo[anomalyCountryIndex].count *= random(3, 5);
    }

    const activeUsers = sourceMedium.reduce((sum, item) => sum + item.count, 0) + geo.reduce((sum, item) => sum + item.count, 0) / 2;

    return {
        activeUsers: Math.round(activeUsers),
        sourceMedium: sourceMedium.sort((a, b) => b.count - a.count),
        geo: geo.sort((a, b) => b.count - a.count),
    };
};

export const getBaselineData = (): BaselineData => {
  const sourceMedium: SourceMedium[] = [];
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
  
  const geo: GeoData[] = COUNTRIES.map(country => ({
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
