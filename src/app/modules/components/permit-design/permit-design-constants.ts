export const PE_DESIGN_CRITICAL_CARDS_DATA =  [
  { cardHeading: 'Permit Design SLA Violations',
    cardHeadIconType: 'timer',
    cardNote: 'Permits currently violating SLA: 4',
    cardInfoBlockType:'divided',
    cardInfoData:['Overall SLA (>24h)','Stage SLA'],
    cardData:[
      {
        warning:'⚠️ Overall SLA Violations (New → Current > 24 hours)',
        data:['Overall SLA'],
      },
      {
        warning:'⚠️ Individual Stage SLA Violations',
        data:['New','In Designing','Designing Completed','In Review'],
      }],
    cardWarningNote:true,
    cardDataType: 'with-link',
    linkName:'View Designs'
  },

  { cardHeading: 'High Revision Rate Clients',
    cardHeadIconType: 'slash',
    cardNote: '8 clients with avg revision >1 per design',
    cardInfoBlockType:'row',
    cardInfoData:['Clients with High Revisions'],
    cardData:['View Clients'],
    cardWarningNote: false,
    cardDataType: 'with-icon'
  }
];


export const PE_DESIGN_SECTION_HEADINGS = [
  {
    requiredDivider: true,
    requiredSectionIcon: true,
    sectionIconType:'notes',
    sectionHeading: '📥 Design Inflow',
    filterRequired: false,
    stageTimingInfoRequired: false,
    stage:''
  },
  {
    requiredDivider: false,
    requiredSectionIcon: false,
    sectionIconType:'',
    sectionHeading: '📊 Permit Design Turnaround Time',
    filterRequired: false,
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
    sectionHeading: '📋 Design Plan Revisions Analysis',
    filterRequired: false,
    stageTimingInfoRequired: false,
    stage:''
  }
];
