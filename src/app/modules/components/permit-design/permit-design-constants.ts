export const PE_DESIGN_CRITICAL_CARDS_DATA =  [
  { cardHeading: 'Permit Design SLA Violations',
    cardHeadIconType: 'timer',
    cardNote: 'Permits currently violating SLA: 4',
    cardInfoBlockType:'divided',
    cardInfoData:['Overall SLA (>24h)','Stage SLA'],
    cardDesignData:[
      {
        warning:'⚠️ Overall SLA Violations (New → Current > 24 hours)',
        data:['Overall SLA']
      },
      {
        warning:'⚠️ Individual Stage SLA Violations',
        data:['New','In Designing','Designing Completed','In Review']
      }],
    cardWarningNote:true,
    cardDesignDataType: 'with-link'
  },

  { cardHeading: 'High Revision Rate Clients',
    cardHeadIconType: 'slash',
    cardNote: '8 clients with avg revision >1 per design',
    cardInfoBlockType:'row',
    cardInfoData:['Clients with High Revisions'],
    cardDesignData:'View Clients',
    cardWarningNote: false,
    cardDesignDataType: 'with-icon'
  }
]
