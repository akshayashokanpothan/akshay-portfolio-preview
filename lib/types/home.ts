export interface HeroMetric {
  value: string;
  label: string;
  note: string;
}

export interface HeroPanelStat {
  label: string;
  value: string;
  trend: string;
}

export interface HeroData {
  title: string;
  subtitle: string;
  metrics: HeroMetric[];
  panelStats: HeroPanelStat[];
}
