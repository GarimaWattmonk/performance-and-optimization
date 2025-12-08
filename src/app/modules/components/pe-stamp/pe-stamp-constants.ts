import { ChartKind } from "../../../shared/components/chart/chart";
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

export const PE_STAMP_CRITICAL_CARDS_DATA =  [
  { cardHeading: 'PE Stamp SLA Violations',
    cardHeadIconType: 'timer',
    cardNote: 'PE Stamps currently violating SLA: 3',
    cardInfoBlockType:'divided',
    cardInfoData:['Overall SLA (>24h)','Stage SLA'],
    cardData:[
      {
        warning:'⚠️ Overall SLA Violations (New → Current > 24 hours)',
        data:['Overall SLA'],
      },
      {
        warning:'⚠️ Individual Stage SLA Violations',
        data:['New','In Stamping (2)'],
      }],
    cardWarningNote:true,
    cardDataType: 'with-link',
    linkName:'View Stamps'
  },

  { cardHeading: 'High Restamping Rate Clients',
    cardHeadIconType: 'slash',
    cardNote: '3 clients with avg restamping >1 per stamp',
    cardInfoBlockType:'row',
    cardInfoData:['Clients with High Restampings'],
    cardData:['View Clients'],
    cardWarningNote: false,
    cardDataType: 'with-icon'
  }
];

export const PE_STAMP_INFLOW_DATA = [{
  iconRequired: true,
  iconType:'notes',
  iconClass:'blue',
  metricInfo:'Total Inflow (This Week)',
  metricNote:'Avg: 75.2 files/day',
  stageTimeInfoRequired: false,
  timingNoteReq: false
},
{
  iconRequired: true,
  iconType:'notes',
  iconClass:'green',
  metricInfo:'Fresh Files',
  metricNote:'62.8% of total inflow',
  stageTimeInfoRequired: false,
  timingNoteReq: false
},
{
  iconRequired: true,
  iconType:'notes',
  iconClass:'red',
  metricInfo:'Restamping Files',
  metricNote:'37.2% of total inflow',
  stageTimeInfoRequired: false,
  timingNoteReq: false
}
]

export const PE_STAMP_REVISION_DATA = [{
  iconRequired: false,
  metricInfo:'Overall Total Revisions',
  metricNote:'Across all PE stamp projects',
  stageTimeInfoRequired: false,
  timingNoteReq: false
},
{
  iconRequired: false,
  metricInfo:'Percentage of Revisions',
  metricNote:'PE stamp projects requiring revisions',
  stageTimeInfoRequired: false,
  timingNoteReq: false
},
{
  iconRequired: false,
  metricInfo:'Avg Revisions Per Stamp',
  metricNote:'Revisions per PE stamp project',
  stageTimeInfoRequired: false,
  timingNoteReq: false
}
]

export const PE_STAMP_TIME_DATA = [{
  iconRequired: true,
  iconType:'timer',
  metricInfo:'Total Time',
  metricNote:'Average end-to-end time for fresh stamps',
  stageTimeInfoRequired: true,
  timingNoteReq: false
},
{
  iconRequired: true,
  iconType:'play',
  metricInfo:'Active Time',
  metricNote:'80.3% of total time',
  stageTimeInfoRequired: false,
  timingNoteReq: true,
  timingNote:'Time actively being worked on by PE engineers'
},
{
  iconRequired: true,
  iconType:'hold',
  metricInfo:'Hold Time',
  metricNote:'19.7% of total time',
  stageTimeInfoRequired: false,
  timingNoteReq: true,
  timingNote:'⚠️ Time waiting/on hold - opportunity for improvement'
}
]

export const PE_STAMP_SECTION_HEADINGS = [
  {
    requiredDivider: true,
    requiredSectionIcon: true,
    sectionIconType:'notes',
    sectionHeading: '📥 PE Stamp Inflow',
    filterRequired: false,
    stageTimingInfoRequired: false,
    stage:'',
    metricCompRequired: true,
    metricData: PE_STAMP_INFLOW_DATA,
    chartsData: [{
      chartIconReq: false,
      chartRequired: true,
      chartStyle: '2-in-a-row',
      heading:'Daily Inflow Trend',
      insightsRequired:true,
      chartNote:'💡 Insight: Average daily inflow is 40.0 files with 34% being restamps.',
      chartType:'daily-inflow'
    },
    {
      chartIconReq: true,
      chartRequired: true,
      chartStyle: '2-in-a-row',
      heading:'Top 5 Clients by Inflow',
      insightsRequired:true,
      chartNote:'💡 Insight: Grocery Chain leads with 152 total files (102 fresh, 50 restamps).',
      chartType:'client-bar'
    }]
  },
  {
    requiredDivider: false,
    requiredSectionIcon: false,
    sectionIconType:'',
    sectionHeading: '📊 PE Stamp Turnaround Time',
    filterRequired: true,
    stageTimingInfoRequired: true,
    stage:'Slowest Stage',
    metricCompRequired: false,
    chartsData:[{
      chartIconReq: false,
      chartRequired: true,
      chartStyle: '2-in-a-row',
      heading:'Average Time Per Stage',
      insightsRequired:true,
      chartNote:'📊 Analysis: "In Stamping" is taking 28.5 hours on average (target: 24h), 18.8% over target.',
      chartType:'avg-time-stage'
    },
    {
      chartIconReq: false,
      chartRequired: false,
      chartStyle: '2-in-a-row',
      heading:'Is It Getting Better or Worse?',
      insightsRequired:false,
      chartNote:'',
      chartType:'stage-trend'
    }]
  },
  {
    requiredDivider: false,
    requiredSectionIcon: false,
    sectionIconType:'',
    sectionHeading: '⏱️ Overall Completion Time (New to Delivered)',
    filterRequired: true,
    stageTimingInfoRequired: false,
    stage:'',
    metricCompRequired: true,
    metricData: PE_STAMP_TIME_DATA,
    chartsData:[{
      chartIconReq: false,
      chartRequired: true,
      chartStyle: 'full-span',
      heading:'Daily Trend: Active vs Hold Time',
      insightsRequired:true,
      chartNote:'💡 Insight: Hold time represents periods when stamps are waiting for action. Reducing hold time from 14.3h could significantly improve overall completion time.',
      chartType:'active-hold-line'
    }]
  },
  {
    requiredDivider: true,
    requiredSectionIcon: true,
    sectionIconType:'refresh',
    sectionHeading: '📋 PE Stamp Revisions Analysis',
    filterRequired: false,
    stageTimingInfoRequired: false,
    stage:'',
    metricCompRequired: true,
    metricData: PE_STAMP_REVISION_DATA,
    chartsData:[{
      chartIconReq: false,
      chartRequired: true,
      chartStyle: 'full-span',
      heading:'📊 Top 5 Clients by Total Revisions',
      insightsRequired:true,
      chartNote:'💡Insight: Fashion Boutique has the highest total revisions (158) with 89% revision rate. Focus on improving requirements gathering and initial design accuracy.',
      chartType:'top-clients'
    }]
  }
] satisfies SectionConfig[];

