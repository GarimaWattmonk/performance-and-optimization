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
    metricData: PE_STAMP_INFLOW_DATA
  },
  {
    requiredDivider: false,
    requiredSectionIcon: false,
    sectionIconType:'',
    sectionHeading: '📊 PE Stamp Turnaround Time',
    filterRequired: true,
    stageTimingInfoRequired: true,
    stage:'Slowest Stage',
    metricCompRequired: false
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
    metricData: PE_STAMP_TIME_DATA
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
    metricData: PE_STAMP_REVISION_DATA
  }
];

