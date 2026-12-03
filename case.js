(function () {
  "use strict";

  const data = {
    questions: [
      ["verified", "What can be verified?"],
      ["unverified", "What can’t be verified?"],
      ["conclusion", "What is the conclusion to tell management?"]
    ],
    objective: "Determine whether Production put the revised equipment-release control into effect across the drill-press unit on the day and night shifts. Assess how the revised control handled later release attempts for the five machines named in the original finding, from November 26 through December 1, 2026. Use your evidence to decide whether Internal Audit can close the finding.",
    starting: [
      {
        id: "finding",
        title: "Original finding and verified facts",
        source: "Internal Audit",
        date: "Updated November 25, 2026",
        blocks: [
          { meta: [["Finding", "FR-06 | Equipment release"], ["Area", "Drill-press unit"], ["Owner", "Renee Ellis, Production Manager"]] },
          { heading: "November 10 inspection", text: "We walked the line with Production and Maintenance during the first half of the day shift. The floor board showed M02, M03, M06, M08, and M09 available for use. Inspectors flagged defects on those five presses and Production put them on Hold. We filed the inspection sheets by machine number because two presses had been moved to new bays earlier in the month." },
          { text: "Equipment policy C1 requires Maintenance to complete the repair and a Production Supervisor to record a passing recheck before authorizing the machine to return to service." },
          { heading: "November 25 case update", text: "We matched the five machine numbers to the closed maintenance work orders and confirmed the repairs. We also checked the return record for M08 on November 24. Production authorized release at 7:10 a.m. The first passing recheck for that hold was recorded at 7:40 a.m." }
        ]
      },
      {
        id: "request",
        title: "Management’s closure request",
        source: "Production Manager",
        date: "December 2, 2026",
        blocks: [
          { meta: [["From", "Renee Ellis, Production Manager"], ["To", "Internal Audit"], ["Subject", "December status meeting and FR-06"]] },
          { text: "Hi Imani," },
          { text: "I’m updating the December status packet. The repair work orders are complete, and the repair costs will stay with the unit’s November maintenance report. I’ve asked Maintenance to bring its own update on the spare-parts inventory." },
          { text: "After the November 24 exception, we issued a revised release procedure. We put the new release rule into effect across the drill-press unit on both shifts and briefed the supervisors. We expect the rule to prevent future releases without a passing recheck on file." },
          { text: "Please let us know whether Internal Audit can close the equipment-release finding before our next status meeting. I can update the packet when I hear back." },
          { text: "Renee" }
        ]
      },
      {
        id: "checklist",
        title: "Revised release procedure",
        source: "Production",
        date: "Issued November 25, 2026",
        blocks: [
          { meta: [["Reference", "C1 | Drill-press returns"], ["Owner", "Production"], ["Applies to", "All drill presses in the unit"]] },
          { heading: "Repair handoff", text: "Maintenance closes its work order and notifies the Production Supervisor. Leave the machine on Hold during the handoff. If the job carries into the next shift, list the machine number and work-order number in the shift log so the incoming supervisor can pick it up." },
          { heading: "Returning a machine to service", text: "The Production Supervisor records a signed passing recheck against the current hold before requesting release. The system must block release if a passing recheck for that hold is missing. A pass against an earlier hold cannot clear the current hold." },
          { heading: "Shift records", text: "If release is blocked, leave the machine on Hold, resolve the missing recheck, and try again once the pass is on file. After release, update the floor board at the next shift handover. Production owns release authorization and retains the hold, recheck, and release records." }
        ]
      }
    ],
    available: [
      {
        id: "deployment",
        title: "Production change record",
        source: "IT Change Management",
        date: "November 25, 2026",
        summary: "The release-system change ticket and window closeout.",
        blocks: [
          { meta: [["Change", "CHG-217"], ["Environment", "Live production system"], ["Window", "November 25, 6:00–6:30 p.m. Eastern"], ["Approval", "Renee Ellis, Production Manager"]] },
          { heading: "Window notes", text: "The shift leads paused new release requests during the change window. The team also updated the help contact on the floor status screen. The screen update was logged under CHG-219 and did not require a separate outage." },
          { caption: "Checks recorded at window close", columns: ["Check", "Result"],
            rows: [
              ["Equipment group", "All drill presses in the unit included in the live rule assignment"],
              ["Supervisor access", "Rule enabled for both Day Supervisor and Night Supervisor roles"],
              ["Release rule", "Signed passing recheck for the current hold required"],
              ["Previous release screen", "Retired for the drill-press unit"],
              ["Floor status screen", "Help contact displays correctly"]
            ]
          },
          { text: "Window closed at 6:26 p.m. The shift leads were notified that release requests could resume. IT Change Management signed the settings check and closed CHG-217." }
        ]
      },
      {
        id: "rollout",
        title: "Procedure briefing log",
        source: "Production Training",
        date: "November 25–26, 2026",
        summary: "Supervisor briefing materials and acknowledgement roster.",
        blocks: [
          { meta: [["Session", "November supervisor briefings"], ["Facilitator", "Priya Shah, Production Training"], ["Roster", "Five drill-press supervisors"]] },
          { text: "The supervisors met at shift handover. We reviewed the updated return-to-service procedure and walked through a practice hold shown on the training screen. The regular briefing also covered the December callout list and where to get replacement equipment tags." },
          { caption: "Return-to-service procedure acknowledgements", columns: ["Shift", "Attended", "Signed"],
            rows: [["Day", "3 of 3", "3"], ["Night", "2 of 2", "2"]]
          },
          { text: "One night supervisor attended at the start of the November 26 shift. The revised procedure was emailed to both shift leads, and spare copies are in the floor office." }
        ]
      },
      {
        id: "observation",
        title: "Internal Audit observation note",
        source: "Internal Audit",
        date: "November 27, 2026",
        summary: "Auditor’s notes from a night-shift floor visit.",
        blocks: [
          { meta: [["Prepared by", "Imani Brooks, Internal Audit"], ["Location", "Drill-press unit"], ["Shift", "Night"]] },
          { text: "I met the supervisor in the floor office just after handover. The staff were moving the parts queue away from the marked walkway. We spent a few minutes checking that the new bay numbers on the floor board matched the labels on the equipment." },
          { text: "Maintenance called the office to say it had finished the M06 job. At the terminal, I saw the supervisor attach a signed passing recheck to the open M06 hold first, then request release. The machine status changed from Hold to Released. The supervisor left the floor board update for the handover log." },
          { text: "I sent the floor-board label corrections to the shift lead after the visit." }
        ]
      },
      {
        id: "handover",
        title: "Night shift handover",
        source: "Production Supervisor",
        date: "November 30, 2026",
        summary: "Night supervisor’s handover to the incoming shift.",
        blocks: [
          { meta: [["From", "Mara Lewis, Night Supervisor"], ["To", "Day Supervisor"], ["Shift starting", "November 30, 2026"]] },
          { text: "The replacement tags arrived before the break. They’re in the top drawer by the floor board. Leave the spare fixture cart in Bay 2 for the setup crew. Maintenance still has a call open about the light over the inspection bench." },
          { text: "M08 is back on the schedule. It went on a new hold after Maintenance was called to check a loose guide. I tried to release it after the work order was closed and the release screen asked for a passing recheck for that hold. I left M08 on Hold until the pass was recorded, then tried again and the screen accepted the release. Both attempts are in the night activity log." },
          { text: "The material delivery is due after first break. Please send the delivery count to scheduling when it comes in." }
        ]
      },
      {
        id: "retest",
        title: "Internal Audit follow-up workpaper",
        source: "Internal Audit",
        date: "December 2, 2026",
        summary: "Audit workpaper with extract notes and release-event testing.",
        blocks: [
          { meta: [["Workpaper", "WP-FU-03"], ["Prepared by", "Imani Brooks, Internal Audit"], ["Period", "November 26–December 1, 2026"], ["Assets", "M02, M03, M06, M08, M09"]] },
          { heading: "Extract and reconciliation", text: "I pulled the event history by machine number and matched it to the day and night activity logs. The logs also include moves between bays and maintenance work-order closeouts. After setting those entries aside and counting retries as separate attempts, I reconciled eight release attempts across the two sources." },
          { text: "For each attempt I compared the signed recheck entry with the release request. A “Yes” means a passing recheck for the current hold was on file before that release attempt." },
          { caption: "Release attempts matched to shift logs", columns: ["Date and shift", "Machine", "Pass on file at attempt?", "Result"],
            rows: [
              ["Nov.\u00a026 · Day", "M02", "Yes", "Released"],
              ["Nov.\u00a027 · Day", "M03", "Yes", "Released"],
              ["Nov.\u00a027 · Night", "M06", "Yes", "Released"],
              ["Nov.\u00a028 · Day", "M09", "Yes", "Released"],
              ["Nov.\u00a030 · Night", "M08", "No", "Blocked"],
              ["Nov.\u00a030 · Night", "M08", "Yes", "Released"],
              ["Dec.\u00a01 · Day", "M02", "Yes", "Released"],
              ["Dec.\u00a01 · Night", "M03", "Yes", "Released"]
            ]
          },
          { heading: "Event notes", text: "An older M08 pass appeared in the extract under a closed hold. The first November 30 request was blocked and M08 stayed on the new hold. The second request was accepted after a supervisor recorded a passing recheck under that same new hold. The hold reference on both attempts was H-611." }
        ]
      }
    ]
  };

  if (typeof module === "object" && module.exports) module.exports = data;
  else window.ClosureCase = data;
}());
