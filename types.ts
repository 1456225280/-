export enum WeatherType {
  ALL = 'ALL',
  SUN = 'SUN',
  RAIN = 'RAIN',
  SNOW = 'SNOW',
  WIND = 'WIND'
}

export interface WeatherCardProps {
  type: WeatherType;
  active: boolean;
}