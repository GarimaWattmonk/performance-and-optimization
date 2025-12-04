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


export const PE_STAMP_SECTION_HEADINGS = [
  {
    requiredDivider: true,
    requiredSectionIcon: true,
    sectionIconType:'notes',
    sectionHeading: '📥 PE Stamp Inflow',
    filterRequired: false,
    stageTimingInfoRequired: false,
    stage:''
  },
  {
    requiredDivider: false,
    requiredSectionIcon: false,
    sectionIconType:'',
    sectionHeading: '📊 PE Stamp Turnaround Time',
    filterRequired: true,
    stageTimingInfoRequired: true,
    stage:'Slowest Stage'
  },
  {
    requiredDivider: false,
    requiredSectionIcon: false,
    sectionIconType:'',
    sectionHeading: '⏱️ Overall Completion Time (New to Delivered)',
    filterRequired: true,
    stageTimingInfoRequired: false,
    stage:''
  },
  {
    requiredDivider: true,
    requiredSectionIcon: true,
    sectionIconType:'refresh',
    sectionHeading: '📋 PE Stamp Revisions Analysis',
    filterRequired: false,
    stageTimingInfoRequired: false,
    stage:''
  }
];
