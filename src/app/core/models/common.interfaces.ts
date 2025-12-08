import { ChartKind } from "../../shared/components/chart/chart";

export interface SectionConfig {
  requiredDivider: boolean;
  requiredSectionIcon: boolean;
  sectionIconType: string;
  sectionHeading: string;
  filterRequired: boolean;
  stageTimingInfoRequired: boolean;
  stage: string;
  metricCompRequired: boolean;
  metricData?: any;
  chartsData: ChartItem[];
}

export interface ChartItem {
  chartIconReq: boolean;
  chartRequired: boolean;
  chartStyle: '2-in-a-row' | 'full-span';
  heading: string;
  insightsRequired: boolean;
  chartNote: string;
  chartType: ChartKind;
}
