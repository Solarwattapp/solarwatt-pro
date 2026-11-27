/* ============================================================
   Field Guide — knowledge base
   Source: SOLARWATT Service Portal (Knowledge section), 26 Nov 2026.
   This file is content only. Update it without touching index.html.
   Each release: bump KB.version so the app can show what a tech is reading.
   ============================================================ */
window.KB = {
  version: 'KB 1.0',
  released: '26 Nov 2026',

  /* ---------- products ---------- */
  products: [
    {
      id: 'bat21', fam: 'bat', name: 'Battery vision 2.1', kind: 'Battery', phase: 'LFP stack · 2–6 packs',
      blurb: 'Scalable low-voltage battery stack, 9.22 to 27.65 kWh usable, plug-connected packs, 100% depth of discharge and IP65 for indoor or outdoor mounting.',
      stats: [['Usable energy', '9.22 – 27.65 kWh'], ['Nominal voltage', '128 – 384 V'], ['Depth of discharge', '100%'], ['Round-trip efficiency', '> 95%']],
      variants: {
        head: ['Model', 'Usable', 'Voltage', 'Mass'],
        rows: [
          ['vision two 2.1', '9.22 kWh', '128 V', '92 kg'],
          ['vision three 2.1', '13.82 kWh', '192 V', '136 kg'],
          ['vision four 2.1', '18.43 kWh', '256 V', '180 kg'],
          ['vision five 2.1', '23.04 kWh', '320 V', '224 kg'],
          ['vision six 2.1', '27.65 kWh', '384 V', '268 kg']
        ]
      },
      specs: [
        ['Battery type', 'LiFePO4, 72 Ah rated capacity'],
        ['Modules', 'vision top pack 2.1 (4.6 kWh) + vision pack 2.1 (4.6 kWh) each'],
        ['Operating voltage', '116–144 / 174–216 / 232–288 / 290–360 / 348–432 V (by pack count)'],
        ['Max charge / discharge current', '50 A / 50 A'],
        ['Communication', 'CAN'],
        ['Display', 'LED1 on the top pack, LED6 on the pack stack'],
        ['Scalability', '2 to 6 packs in series'],
        ['Ingress protection', 'IP65, indoor and outdoor'],
        ['Charge temperature', '+20 to +45 °C (optimum)'],
        ['Discharge temperature', '0 to +55 °C (optimum)'],
        ['Storage temperature', '-10 to +50 °C'],
        ['Cooling', 'Passive, silent operation'],
        ['Humidity / altitude', '0–100% outdoor / max 2,000 m AMSL'],
        ['Fire protection', 'Yes; non-propagation tested to IEC 62619 cl. 7.3.3 (no venting, no fire, no rupture)'],
        ['Dimensions', '635 mm wide × 436 mm deep; height 345.5 / 487.5 / 629.5 / 771.5 / 913.5 mm'],
        ['Standards', 'IEC 62619, IEC 62477-1, UN 38.3, IEC/EN 61000-6-1/2/3, AS/NZS 4777.1 and 4777.2, Best Practice Guide for Battery Storage Equipment']
      ],
      faults: ['Battery not charging', 'SOC / BMS accuracy', 'Comms / monitoring offline', 'Derating / overtemp'],
      docsNote: 'Commissioning sheet, pack serials and the battery warranty certificate belong with every battery case.'
    },
    {
      id: 'visone', fam: 'one', name: 'Inverter vision one 1.1', kind: 'Hybrid inverter', phase: 'Single phase · 7.0–10.5 kW',
      blurb: 'Single-phase hybrid inverter for larger households, 3 to 4 MPPT trackers, 200% PV oversizing, backup output and LAN or Wi-Fi integration.',
      stats: [['AC power', '7.0 – 10.5 kW'], ['Max PV array', '15 – 21 kW'], ['MPPT trackers', '3 – 4'], ['Backup switchover', '< 10 ms']],
      variants: {
        head: ['Model', 'AC kW', 'MPPT', 'Max PV', 'Backup'],
        rows: [
          ['vision one 7.0', '7.0 kW', '3', '15.0 kW', '7.0 kW'],
          ['vision one 8.0', '8.0 kW', '3', '16.0 kW', '8.0 kW'],
          ['vision one 9.0', '9.0 kW', '4', '18.0 kW', '9.0 kW'],
          ['vision one 9.9', '9.9 kW', '4', '20.0 kW', '9.9 kW'],
          ['vision one 10.0', '10.0 kW', '4', '20.0 kW', '10.0 kW'],
          ['vision one 10.5', '10.5 kW', '4', '21.0 kW', '10.5 kW']
        ]
      },
      specs: [
        ['Battery voltage range', '85 – 480 V, recommended 300 V'],
        ['Battery current', '50 A charge / 50 A discharge, CAN or RS485'],
        ['Max DC voltage', '600 V; nominal operating 360 V'],
        ['MPPT range / start-up', '80 – 500 V / 75 V'],
        ['Strings', '1 string per MPPT (3 or 4 trackers)'],
        ['Rated AC output', '7.0 – 10.5 kW at 230 V, 50/60 Hz'],
        ['Max AC current', '33.5 – 45.7 A by model'],
        ['Power factor / THDi', '0.8 leading to 0.8 lagging / < 3% at rated power'],
        ['Backup output', '7.0 – 10.5 kW rated, 10 – 12 kW peak for 60 s, < 10 ms switch'],
        ['Efficiency', '99.9% MPPT, 97.4% Euro, 97.8% max, 98.5% PV to battery, 97.0% battery to AC'],
        ['Dimensions / mass', '529 × 483 × 220 mm / 29.5 kg, wall mounted'],
        ['Cooling / noise', 'Natural cooling, < 30 dB'],
        ['Operating temperature', '-25 to +60 °C (derating above +45 °C)'],
        ['Standby / IP rating', '< 15 W / IP65'],
        ['Monitoring / comms', 'Inverter LCD, PV HUB 2.0, LAN, Bluetooth, Wi-Fi, RS485, DRM, USB'],
        ['Protection', 'AFCI, insulation monitoring, residual current monitoring, DC and battery reverse protection, AC surge and overcurrent, class I'],
        ['Standards', 'EN 62109-1/-2, EN 61000-6-2/-3, IEC 63000, AS/NZS 4777.2.2024, grid codes A / B / C']
      ],
      faults: ['No output', 'Backup / changeover', 'Grid code / settings', 'Water ingress', 'Noise', 'Installation / wiring'],
      docsNote: 'The installation manual defines the AC/DC terminal layout and torque values. Keep it with the site file.'
    },
    {
      id: 'visthree', fam: 'three', name: 'Inverter vision three 1.1', kind: 'Hybrid inverter', phase: 'Three phase · 5–15 kW',
      blurb: 'Three-phase hybrid inverter for larger homes and light commercial sites, 3 MPPT trackers, 200% oversizing, 1,000 V DC input and fan cooling above 10 kW.',
      stats: [['AC power', '5.0 – 15.0 kW'], ['Max PV array', '11 – 30 kW'], ['Max DC voltage', '1,000 V'], ['Backup switchover', '< 20 ms']],
      variants: {
        head: ['Model', 'AC kW', 'Max PV', 'A per ph', 'Backup'],
        rows: [
          ['vision three 5.0', '5.0 kW', '11.0 kW', '7.2 A', '5.0 kW'],
          ['vision three 6.0', '6.0 kW', '14.0 kW', '8.7 A', '6.0 kW'],
          ['vision three 8.0', '8.0 kW', '18.0 kW', '11.6 A', '8.0 kW'],
          ['vision three 9.9', '9.9 kW', '20.0 kW', '14.3 A', '9.9 kW'],
          ['vision three 10.0', '10.0 kW', '20.0 kW', '14.5 A', '10.0 kW'],
          ['vision three 12.0', '12.0 kW', '24.0 kW', '17.4 A', '12.0 kW'],
          ['vision three 15.0', '15.0 kW', '30.0 kW', '21.7 A', '15.0 kW']
        ]
      },
      specs: [
        ['Battery voltage range', '100 – 800 V; minimum full-load voltage 108 – 310 V by model'],
        ['Battery current', '50 A charge / 50 A discharge, CAN'],
        ['Max DC voltage', '1,000 V; nominal operating 620 V'],
        ['MPPT range / start-up', '120 – 950 V / 140 V'],
        ['Strings', '3 MPPT, 1 + 1 + 1 strings'],
        ['Rated AC output', '5.0 – 15.0 kW at 230/400 V, 3L/N/PE, 50/60 Hz'],
        ['Max AC current', '9.0 – 23.9 A per phase by model'],
        ['Backup output', '5.0 – 15.0 kW, 400/230 V, < 20 ms switch'],
        ['Efficiency', '99.9% MPPT, 97.2% Euro, 97.3 – 97.9% max'],
        ['Dimensions / mass', '630 × 456 × 228 mm / 35.5 kg, wall mounted'],
        ['Cooling / noise', 'Natural up to 10 kW, fan for 12–15 kW; < 40 dB / < 55 dB'],
        ['Operating temperature', '-25 to +60 °C (derating above +45 °C)'],
        ['Standby / IP rating', '20 W / IP65, up to 4,000 m above sea level'],
        ['Monitoring / comms', 'Inverter LCD, PV HUB 2.0, LAN, Bluetooth, Wi-Fi, RS485, USB'],
        ['Protection', 'AFCI, insulation and residual current monitoring, DC switch GSX-3SP-6, AC/DC overvoltage protection type II, class I'],
        ['Standards', 'EN 62109-1/-2, EN 61000-6-2/-3, IEC 63000, AS/NZS 4777.2.2024, grid codes A / B / C']
      ],
      faults: ['No output', 'Derating / overtemp', 'Grid code / settings', 'Noise', 'Installation / wiring'],
      docsNote: 'Three-phase sites need the phase rotation and N-PE check recorded before any warranty discussion.'
    }
  ],

  /* ---------- commissioning checklist ---------- */
  commission: [
    {
      id: 'pre', stage: 'Pre-install', title: 'Before the unit comes off the ute',
      intro: 'Confirm what is being installed and that the site can take it. Most failed commissioning visits are decided here, not at the switchboard.',
      steps: [
        { t: 'Confirm the product against the job file', d: 'Read the model on the carton: {model}, {phase}. Record the serial before mounting and check it matches the design.' },
        { t: 'Inspect for transport damage', d: 'Photograph any dent, cracked enclosure or wet carton before signing. Do not install a damaged unit; send the photos and serial to service first.' },
        { t: 'Check the mounting surface', d: 'The inverter is {invMass}.{battLoad} The wall or floor must carry that load, be level, and allow the clearance in the manual.' },
        { t: 'Choose a serviceable location', d: 'IP65 allows indoor or outdoor mounting, but keep the unit out of standing water, direct sun and closed plant rooms. Leave room to isolate and to reach the cable glands.' },
        { t: 'Confirm the battery stack size', d: 'Selected battery {bname}: {pack} packs, {kwh} usable, {volt} nominal, {bmass} stack mass. Check the ordered variant, height and weight before unpacking.', needs: 'bat' },
        { t: 'Check electrical readiness', d: 'Main switch and 30 mA RCD, PV string Voc inside {vdc}, {battWindow}CT/meter position, backup loads identified, N-PE bond per AS/NZS 4777.1.' },
        { t: 'Plan the lift and the isolation', d: 'Two people for the inverter{battLift}. Lock off the main switch, prove no backfeed, and label the isolators before work starts.' }
      ]
    },
    {
      id: 'mount', stage: 'Mounting', title: 'Mount it so it can be serviced later',
      intro: 'Bracket, glands{battMountIntro}. If this stage is rushed, the fault shows up as noise, water ingress{battSeat}.',
      steps: [
        { t: 'Fix the bracket to structure', d: 'Level, with manufacturer fixings into studs or slab, not plasterboard alone. Torque per the manual and confirm the bracket cannot pull out under the unit weight.' },
        { t: 'Mount the inverter', d: 'Lift with two people, seat it on the bracket, secure the M5 screws and keep the manual clearance for cooling.{fan}' },
        { t: 'Build the battery stack on a level base', d: 'Packs vertical and seated on the base or bracket, no step or tilt. The bottom pack carries the stack; the top pack is the BMS master.', needs: 'bat' },
        { t: 'Keep glands and covers intact', d: 'Fit cable entries, sealing plugs and covers before energising. Close unused ports and do not cut the enclosure for cable access.' },
        { t: 'Label the system', d: 'DC/PV, AC grid, backup/EPS{battLabel} and the main isolation point. Photograph the labels and the installed position for the case file.' }
      ]
    },
    {
      id: 'wire', stage: 'Wiring', title: 'Wiring that passes the first inspection',
      intro: 'One string per tracker and correct polarity{battIntro}. Measure before you terminate.',
      steps: [
        { t: 'PV strings', d: 'One string per MPPT ({mppt} trackers on {model}). Check polarity at every MC4, measure Voc per string and stay under {vdc} at the coldest morning.' },
        { t: 'Battery power', d: 'DC+ and DC− from the battery to BAT+ and BAT− on the inverter; never reverse polarity. Keep the cable vertical at the terminals for at least 30 mm to avoid strain, then torque the DC terminals.', needs: 'bat' },
        { t: 'Battery communication', d: 'RJ45 from the battery BMS port to the inverter BMS port. Torque the connector to 1.2 ± 0.2 N·m, fit the sealing plug and keep the cable clear of the DC cables.', needs: 'bat' },
        { t: 'Battery earth', d: 'Connect the battery earth cable and confirm continuity to the main earth. A floating stack causes insulation alarms and unsafe touch potential.', needs: 'bat' },
        { t: 'AC and backup', d: 'Grid L/N/PE ({acVolt}). Backup/EPS loads go on the EPS terminals only, 30 mA RCD, N-PE link per Australian wiring rules; never parallel grid and backup neutrals.' },
        { t: 'Meter and CT', d: 'Fit the DDSU666/SDM230 or CT as designed; confirm the direction of flow and the Modbus address (meter 1 = 1, meter 2 = 2). A reversed CT makes the export limit work backwards.' },
        { t: 'Insulation and earth checks', d: 'Megger PV to earth, check earth continuity and the N-PE bond, and inspect for exposed conductors and reversed polarity before any breaker is closed.' }
      ]
    },
    {
      id: 'comm', stage: 'Commissioning', title: 'Power-on, settings and proof it works',
      intro: 'Work down the list. Do not clear an alarm until you have read it, and do not start a firmware update without support on the line.',
      steps: [
        { t: 'Pre-power checklist', d: 'All breakers open{battPre}, covers on, meter connected, PV/AC/EPS{battWiring} wiring complete, and nobody working on the array.' },
        { t: 'Start the battery', d: 'Turn the battery DC switch on, hold POWER for 3 seconds and release. The status LED should blink green; check the SOC LEDs and that no red BMS LED is present.', needs: 'bat' },
        { t: 'Start the inverter', d: 'Close PV/DC, AC, EPS (if fitted){battBreakers}. Enter settings with password 0000, START/STOP → start; the display should wake and show grid values.' },
        { t: 'Set the country and clock', d: 'Confirm the country/grid code is Australia and set the date and time. A unit left on another country code will trip or refuse to connect.' },
        { t: 'Set grid code and export limit', d: 'Set AS/NZS 4777.2 A/B/C as approved by the DNSP, enter the export limit, enable DRM0 if required, and confirm the meter/CT reading matches the load direction.' },
        { t: 'Record firmware', d: 'Read inverter{battFw} firmware versions onto the commissioning sheet. Update only with support, using a USB 2.0 drive of 32 GB or less, FAT16/32{battUsb}; never interrupt the transfer.' },
        { t: 'Battery communication and current', d: 'Check SOC, pack voltage and the CAN link at the inverter. Confirm charge and discharge move the right way and stay within the 50 A limit, with no BMS or battery alarm active.', needs: 'bat' },
        { t: 'Backup changeover', d: 'With an approved method, simulate grid loss and confirm backup loads hold, changeover within {switchMs}, then restore grid and check the inverter reconnects.', needs: 'bat' },
        { t: 'Monitoring', d: 'Connect PV HUB 2.0 or the app, confirm the site appears and reports PV{battMon} and load. Register the site and set the customer login.' },
        { t: 'Alarm scan', d: 'Read the active alarm list and clear only what you understand. Record any remaining code and its timestamp on the sheet.' }
      ]
    },
    {
      id: 'hand', stage: 'Handover', title: 'Handover that survives a warranty claim',
      intro: 'Evidence and a customer who knows how to use the system. This is also what service needs when the site calls six months later.',
      steps: [
        { t: 'Record the as-built', d: 'Serials, firmware, grid code, export limit{battAsBuilt}, meter/CT details, and any deviation from the design.' },
        { t: 'Photograph the evidence', d: 'Rating label, wiring, {battPhoto}meter/CT, switchboard, backup panel and the final screen. These are the first things a warranty claim asks for.' },
        { t: 'Walk the customer through', d: 'App{battReserve}, backup circuits, shutdown{battBlackStart} and what to do if an alarm appears.' },
        { t: 'Leave the documents', d: 'Installation and user manual, warranty policy and the commissioning sheet. Explain {warranty}.' },
        { t: 'Close the loop', d: 'Send the signed sheet to service and log the commissioning against the case or installer record. Note any open item for follow-up.' }
      ]
    }
  ],

  /* ---------- troubleshooting playbooks ---------- */
  playbooks: [
    {
      id: 'pb_noout', title: 'No output, inverter stays offline', fam: 'one', cats: ['No output'], sev: 'Field',
      symptom: 'Display dark or shows a grid or DC fault while PV and battery are connected.',
      checks: [
        'Confirm the AC isolator, main switch and backup breaker are closed; measure 230 V at the AC terminals (400 V L-L on vision three).',
        'Check DC string voltage against the model: vision one MPPT 80–500 V, max 600 V DC; vision three MPPT 120–950 V, max 1,000 V DC. Below start-up voltage (75 V / 140 V) the unit will not wake.',
        'Read and photograph the active fault code before any power cycle, then note the timestamp.',
        'Verify the grid code profile (AS/NZS 4777.2 A / B / C) and export limit are set for the local network.',
        'For an insulation or RCD fault, isolate strings one at a time and megger each string to earth; check N-PE bonding and surge arrestor.'
      ],
      stop: 'Do not re-flash firmware over a weak mobile link — a dropped transfer can leave the unit in bootloader.',
      escalate: 'Product support with serial number, commissioning date, fault code, DC and AC readings and a photo of the rating label.'
    },
    {
      id: 'pb_noout3', title: 'No output, three-phase inverter stays offline', fam: 'three', cats: ['No output'], sev: 'Field',
      symptom: 'Display dark or shows a grid, phase or DC fault while PV and battery are connected.',
      checks: [
        'Confirm all three phases are present: 230 V L-N and 400 V L-L, correct phase rotation, AC isolator, main switch and backup breaker closed.',
        'Check DC string voltage against vision three: MPPT 120–950 V, start-up 140 V, maximum 1,000 V DC. A string below 140 V will not wake the unit.',
        'Read and photograph the active fault code before any power cycle, then note the timestamp and which phase dropped.',
        'Verify the grid code profile (AS/NZS 4777.2 A / B / C), export limit and DRM0 setting for the local network.',
        'Check the meter/CT on all three phases; a reversed CT or a missing phase makes the inverter refuse to connect.',
        'For an insulation or RCD fault, isolate strings one at a time and megger each string to earth; check N-PE bonding and surge arrestor.'
      ],
      stop: 'Do not re-flash firmware over a weak mobile link — a dropped transfer can leave the unit in bootloader.',
      escalate: 'Product support with serial number, commissioning date, fault code, per-phase AC readings, DC string voltage and a photo of the rating label.'
    },
    {
      id: 'pb_rcd', title: 'Tripping on RCD or insulation fault', fam: 'any', cats: ['Earth fault / RCD', 'No output'], sev: 'Field',
      symptom: 'Site RCD trips at sunrise, at battery charge start, or after rain; inverter reports insulation or residual current.',
      checks: [
        'Disconnect the inverter from the array and test each string insulation resistance to earth (target 1 MΩ or more).',
        'Inspect DC plugs, roof penetrations and any damaged module for water path; a wet MC4 is a common cause after storms.',
        'Check N-PE bond at the switchboard and confirm the inverter is not bonded twice.',
        'Confirm the RCD type and rating suit a transformerless inverter with DC residual current monitoring.',
        'Swap the suspect string to another MPPT to prove whether the fault follows the string or the tracker.'
      ],
      stop: 'Never bypass an RCD to keep a site generating. If insulation is below 1 MΩ the array stays isolated.',
      escalate: 'Escalate to Product support if insulation is healthy on every string and the fault returns with the inverter isolated from DC.'
    },
    {
      id: 'pb_bat', title: 'Battery not charging or not discharging', fam: 'bat', cats: ['Battery not charging', 'SOC / BMS accuracy'], sev: 'Advice',
      symptom: 'SOC stays flat, charge power drops to zero, or the inverter ignores the battery at night.',
      checks: [
        'Confirm the pack count matches the configured system (2 to 6 packs, 128 to 384 V) and that the CAN link is terminated and seated.',
        'Check the inverter battery menu: charge from grid allowed, charge window, minimum SOC and backup reserve.',
        'Compare pack voltages in the battery app; one pack more than 1 V off the others points to a cell or BMS issue.',
        'Check temperature: charging is limited outside +20 to +45 °C and discharge outside 0 to +55 °C.',
        'Record the last full charge date. A pack that has not reached 100% for weeks will drift in SOC and needs a calibration cycle.'
      ],
      stop: 'Do not open a pack enclosure or swap cells on site. Pack-level work is a manufacturer RMA.',
      escalate: 'Raise an RMA with pack serials, the SOC and voltage screenshot, and the commissioning date.'
    },
    {
      id: 'pb_soc', title: 'SOC drift and BMS calibration', fam: 'bat', cats: ['SOC / BMS accuracy'], sev: 'Remote',
      symptom: 'SOC jumps, reads 100% while the site still exports, or shuts down with capacity left.',
      checks: [
        'Check that the battery has completed a full charge to 100% and a discharge below 20% in the last month.',
        'Confirm the battery capacity setting equals the installed usable energy (9.22 to 27.65 kWh), not the nameplate.',
        'Review the BMS event log for cell overvoltage or undervoltage cut-offs.',
        'Run a calibration cycle: full charge, hold, then a controlled discharge to the minimum SOC.',
        'If drift returns within a week, capture the log and raise an RMA rather than recalibrating again.'
      ],
      stop: 'Recalibration is not a fix for a failing pack. Two cycles is the limit before escalation.',
      escalate: 'Send the BMS log, pack serials and calibration dates to Product support.'
    },
    {
      id: 'pb_comms', title: 'Monitoring offline or PV HUB not reporting', fam: 'any', cats: ['Comms / monitoring offline', 'Display / firmware'], sev: 'Remote',
      symptom: 'Site missing from the portal, data frozen, or the inverter shows a network error.',
      checks: [
        'Ask the installer for the inverter display network page: signal strength, IP address and last sync time.',
        'Wi-Fi must be 2.4 GHz; a 5 GHz-only SSID or a captive portal will not connect.',
        'Power cycle the router, then the inverter, in that order, and allow five minutes to re-register.',
        'Check the PV HUB 2.0 serial is registered to the right site and that the plant has not been archived.',
        'For LAN sites, confirm DHCP reservation and that port 443 outbound is open.'
      ],
      stop: 'Do not change the Wi-Fi password remotely without confirming someone on site can re-enter it.',
      escalate: 'Escalate with the PV HUB serial, inverter serial, a photo of the network page and the site name.'
    },
    {
      id: 'pb_derate', title: 'Derating, overheating or reduced output', fam: 'any', cats: ['Derating / overtemp', 'Noise'], sev: 'Advice',
      symptom: 'Output capped below array size on hot days, fan loud, or overtemperature warnings.',
      checks: [
        'Check ambient and internal temperature. Both inverters derate above +45 °C; record the time of day of the cap.',
        'Confirm clearances around the unit and that it is not in direct sun or a closed plant room.',
        'Compare actual array kW against the DC design; 200% oversizing is allowed, but clipping is normal at midday.',
        'On vision three 12–15 kW, confirm the fan is running and the intake is not blocked by dust or insulation.',
        'Review the DC string voltage at full load; a string near the MPPT ceiling will also pull output down.'
      ],
      stop: 'Do not raise the temperature limit or bypass the fan to chase a peak reading.',
      escalate: 'If output is capped below 45 °C ambient, send the derating log and a thermal photo to Product support.'
    },
    {
      id: 'pb_backup', title: 'Backup output drops on grid loss', fam: 'any', cats: ['Backup / changeover', 'No output'], sev: 'Field',
      symptom: 'Lights flicker or backup loads drop when the grid fails, or the backup circuit is dead.',
      checks: [
        'Confirm backup loads are actually wired to the backup terminal and not to the main board.',
        'Check the backup breaker and the reserve SOC; a battery held at 20% reserve cannot carry the load.',
        'Compare load at the moment of failure with the backup rating (7 to 10.5 kW on vision one, 5 to 15 kW on vision three).',
        'Switchover should be under 10 ms (vision one) or 20 ms (vision three); a longer outage suggests a contactor or configuration issue.',
        'Test with a known load (for example a 2 kW heater) and note whether the inverter reports overload or grid fault.'
      ],
      stop: 'Do not move circuits onto the backup terminals without checking the load and the neutral arrangement.',
      escalate: 'Send the backup load list, battery SOC and the event log to Product support.'
    },
    {
      id: 'pb_install', title: 'String and wiring checks before commissioning', fam: 'any', cats: ['Installation / wiring', 'Module / hotspot'], sev: 'Advice',
      symptom: 'New site will not commission, or a tracker reads open circuit or reverse polarity.',
      checks: [
        'Measure each string Voc and compare with the design; vision one must stay under 600 V DC, vision three under 1,000 V DC, allowing for cold-morning rise.',
        'Confirm one string per MPPT input and that no two strings are paralleled into one tracker.',
        'Check polarity at every MC4 and that the DC switch is open before wiring.',
        'For three-phase, confirm phase rotation, N-PE bond and that the neutral is shared correctly across backup and grid.',
        'Photograph the switchboard, the DC labels and the inverter terminals before closing up.'
      ],
      stop: 'Never commission with a string above the maximum DC voltage, even briefly. Damage is not covered as a warranty fault.',
      escalate: 'If a tracker reads correctly but stays at zero, raise a case with the string map and meter readings.'
    },
    {
      id: 'pb_grid', title: 'Export limit, grid code and CT wiring', fam: 'any', cats: ['Grid code / settings'], sev: 'Remote',
      symptom: 'Site exports above the approved limit, or the inverter refuses to connect after a settings change.',
      checks: [
        'Confirm the grid code profile selected matches the connection agreement: AS/NZS 4777.2 A, B or C.',
        'Check the export limit and whether it is set as kW or A per phase; three-phase limits are per phase.',
        'For zero-export or load-following, verify the CT is on the correct feed, facing the right way, and on the right phase.',
        'After any change, confirm the inverter has reconnected and the meter shows the expected direction of flow.',
        'Record the settings screenshot in the case so the next visit does not repeat the work.'
      ],
      stop: 'Do not change the grid code to make a site connect. The network approval is the constraint.',
      escalate: 'Send the settings screenshot, CT photo and the network approval reference.'
    },
    {
      id: 'pb_water', title: 'Water ingress and outdoor mounting', fam: 'any', cats: ['Water ingress', 'Transport damage'], sev: 'Field',
      symptom: 'Moisture inside the enclosure, condensation, corrosion or a tripped unit after heavy rain.',
      checks: [
        'Both products are IP65, but cable glands and unused knockouts must be sealed; check every entry point.',
        'Confirm the unit is not mounted where water pools, and that the lid and gasket are seated without grit.',
        'Inspect DC and AC glands for strain; a pulled gland opens the seal.',
        'Isolate and dry the unit before powering; do not restart with visible moisture.',
        'Photograph the ingress point and the corrosion for the claim file.'
      ],
      stop: 'A wet inverter is not powered up "to see if it works". Isolate first.',
      escalate: 'Raise a case with photos; water ingress is assessed against mounting and sealing, not automatically covered.'
    },
    {
      id: 'pb_firmware', title: 'Firmware update and display faults', fam: 'any', cats: ['Display / firmware', 'Comms / monitoring offline'], sev: 'Remote',
      symptom: 'Display frozen, menu missing a setting, or the update will not start.',
      checks: [
        'Note the current firmware version from the display before touching anything.',
        'Update over a stable connection only; do not update during a grid outage or on a weak mobile link.',
        'Use a FAT32 USB stick for local updates and remove it only after the display confirms completion.',
        'After the update, re-check grid code, export limit and battery settings — some profiles reset.',
        'If the display stays dark but the site still produces, log the fault and arrange a display or board RMA.'
      ],
      stop: 'Never power cycle mid-update. A bricked unit is a depot repair, not a site fix.',
      escalate: 'Send the firmware version, update method and result to Product support.'
    },
    {
      id: 'pb_service', title: 'Routine service visit and mounting checks', fam: 'any', cats: ['Routine service', 'Mounting / structure'], sev: 'Advice',
      symptom: 'Annual service, a mounting concern, or a noise complaint that is not thermal.',
      checks: [
        'Confirm the wall or bracket carries the weight: 29.5 kg for vision one, 35.5 kg for vision three, 92 to 268 kg for a battery stack.',
        'Check mounting height and clearance; the unit needs free air at the intake and exhaust and must sit out of standing water.',
        'Look for a loose bracket, cracked plaster or a battery stack that is not level; a tilted stack loads the bottom pack.',
        'Record DC and AC values and clean the intake on fan-cooled vision three 12 to 15 kW units.',
        'Photograph the mounting and note any corrosion on the enclosure or cable glands.'
      ],
      stop: 'If the mounting is unsafe, isolate the system and ask for a structural fix before the next visit.',
      escalate: 'Send photos, the mounting type and a noise measurement if the complaint is acoustic.'
    },
    {
      id: 'pb_warranty', title: 'Building a clean warranty claim', fam: 'any', cats: ['Transport damage', 'Delivery / logistics', 'Other'], sev: 'Advice',
      symptom: 'A claim is rejected or delayed because the evidence file is incomplete.',
      checks: [
        'Serial number and commissioning date must match the registered site. Check that the install is inside 144 months and the build date inside 150 months.',
        'Capture the rating label, the installation photos and the fault code at the time of the visit.',
        'Attach the installer commissioning sheet and the battery pack serials where a battery is involved.',
        'For a battery performance claim, add the throughput total and the last full charge date, not only the complaint.',
        'Rule out an exclusion first: clearance, polarity, unaccredited install, surge or water damage.',
        'For transit damage, photograph the packaging and pallet before the unit is removed.'
      ],
      stop: 'Do not promise a replacement, a rebate or a credit before Product support has accepted the claim. If no fault is found, the fixed inspection fee applies.',
      escalate: 'Email the file to service@solarwatt.com.au. Approved units ship within 3 business days subject to stock; the faulty unit must be returned within 30 days; rebates must be requested within 3 months of approval.'
    },
    {
      id: 'pb_alarm', title: 'Inverter alarm on site: read it before you clear it', fam: 'any', cats: ['Other', 'No output', 'Display / firmware'], sev: 'Remote',
      symptom: 'The inverter shows an alarm, the output has stopped, or the backup supply did not transfer.',
      checks: [
        'Record the alarm name from the LCD and the time it appeared. The code clears on power cycle, so photograph it first.',
        'Note the LED state: red means fault, blue means the battery link is up, green means normal.',
        'Read the grid values on the LCD (voltage, frequency) and compare with a multimeter at the terminals.',
        'Check the battery SOC, pack voltage and the CAN link; confirm the pack DIP addresses are sequential.',
        'Check the string Voc against the model maximum (600 V DC vision one, 1,000 V DC vision three).',
        'Work the matching alarm row in Knowledge, then the playbook for the fault category.'
      ],
      stop: 'If the code is S1, S2, M1 or M2 Close, or a relay fault, do not reconnect the inverter to the grid. Isolate and escalate.',
      escalate: 'Send the alarm name, serial, firmware version, phase voltages, battery data and photos of the display. BMS cell-level codes always go to Product support.'
    },
    {
      id: 'pb_batteryled', title: 'Battery status LED red or dark', fam: 'bat', cats: ['Battery not charging', 'Comms / monitoring offline', 'No output'], sev: 'Field',
      symptom: 'The battery status LED is red, dark, or the site runs on grid only with the pack apparently idle.',
      checks: [
        'Read the status LED: green 1 s blink is normal, red 1 s blink is an alarm, green and red 0.5 s blink means it is booting — leave it alone.',
        'If red, read the four SOC LEDs. The steady or 0.5 s blink combination is the fault pattern; look it up in the manual section 7.2 before touching anything.',
        'Measure the pack DC voltage at the terminals and compare with the inverter battery window.',
        'Check the CAN cable, the termination and that the pack DIP addresses run in order from the top pack.',
        'Check ambient and ventilation: charge is blocked below 0 °C and derated above 45 °C.',
        'Read the inverter alarm list; a BMS code there is the same fault seen from the inverter side.'
      ],
      stop: 'Never open a pack on site and never swap cells or boards. A red status LED that persists after a full reconnect is a warranty case, not a field repair.',
      escalate: 'Send the LED pattern, pack serials and voltages, commissioning date and the inverter alarm name. Performance complaints also need the throughput reading.'
    }
  ],
  pbNeedsBattery: ['pb_bat', 'pb_soc', 'pb_backup', 'pb_batteryled'],

  /* ---------- alarm codes ---------- */
  /* [name, family, meaning, action] */
  alarms: [
    ['Grid Lost Fault', 'Grid', 'Grid supply lost or outside the islanding window.', 'Reconnects when the grid returns. If the street has power, check the AC breaker, grid terminals and the export limit.'],
    ['Grid Volt Fault', 'Grid', 'Grid voltage outside the AS/NZS 4777.2 window.', 'Wait for the network to settle; if it repeats at normal voltage, log a meter reading and check the grid code profile.'],
    ['Grid Freq Fault', 'Grid', 'Grid frequency outside the window.', 'Reconnects when frequency returns. A generator on site is the usual cause.'],
    ['10min Volt Fault', 'Grid', 'Average grid voltage above the 10-minute limit.', 'Weak grid or high export. Check the export limit and the network approval.'],
    ['Over Load Fault', 'Grid', 'AC load above the rated output in on-grid mode.', 'Reduce the load; confirm it is within the model rating.'],
    ['Eps Over Load', 'Grid', 'Backup load above the backup rating.', 'Move large loads off the backup circuit or size a larger inverter.'],
    ['Ground Fault', 'Grid', 'Neutral-PE or AC earth problem detected.', 'Check the N-PE bond, AC wiring and earth continuity before reconnecting.'],
    ['DCI Fault', 'Grid', 'DC component in the output current out of limit.', 'Disconnect PV, grid and battery, then reconnect; escalate if it returns.'],
    ['Pv Volt Fault', 'PV', 'String voltage above the model maximum.', 'Measure Voc at the coldest forecast. Vision one max 600 V DC, vision three max 1,000 V DC.'],
    ['SW Pv Cur Fault', 'PV', 'PV current over the software limit.', 'Check one string per MPPT and the module Imp against the tracker rating.'],
    ['HW Pv Cur Fault', 'PV', 'PV current over the hardware limit.', 'Two strings paralleled on one tracker is the usual cause; split them.'],
    ['PvCon Dir Fault', 'PV', 'PV polarity reversed.', 'Isolate and correct the DC polarity before restarting.'],
    ['Bat Volt Fault', 'Battery', 'Battery voltage outside the inverter window.', 'Vision one 85 to 480 V, vision three 100 to 800 V. Check pack count and CAN comms.'],
    ['Bat Power Low', 'Battery', 'Battery at minimum SOC.', 'Recharge, raise the reserve or allow charge from grid.'],
    ['SW Bat Cur Fault', 'Battery', 'Battery current over the software limit.', 'Check the load against the 50 A charge and discharge limit, then reconnect.'],
    ['HW Bat Cur Fault', 'Battery', 'Battery current over the hardware limit.', 'Reconnect; escalate if it repeats at low load.'],
    ['BatCon Dir Fault', 'Battery', 'Battery polarity reversed.', 'Isolate and correct the battery polarity before restarting.'],
    ['BMS Lost', 'Battery', 'CAN link between BMS and inverter lost.', 'Check the CAN cable, termination and the pack DIP switch addressing.'],
    ['Bms Ext Fault', 'Battery', 'External BMS communication fault.', 'Check the comms cable into the top pack and reseat it.'],
    ['Bms Int Fault', 'Battery', 'Communication between packs lost, or DIP switch wrong.', 'Set the pack DIP addresses in order and check the link cable between packs.'],
    ['Bms Volt High', 'Battery', 'A cell or pack is over voltage.', 'Stop charging, record the pack voltages and escalate to Product support.'],
    ['Bms Volt Low', 'Battery', 'A cell or pack is under voltage.', 'Check the pack has not been left discharged; escalate if it will not recover.'],
    ['Bms ChgCur High', 'Battery', 'Charge current above the BMS limit.', 'Check the charge rate setting; escalate if it repeats.'],
    ['Bms DchgCur High', 'Battery', 'Discharge current above the BMS limit.', 'Check the backup load; escalate if it repeats.'],
    ['Bms Temp High', 'Battery', 'Pack above the temperature limit.', 'Check ventilation and ambient. Charge 20 to 45 °C, discharge 0 to 55 °C.'],
    ['Bms Temp Low', 'Battery', 'Pack below the temperature limit.', 'Let the pack warm up; charging is blocked below 0 °C.'],
    ['BmsCellImbalance', 'Battery', 'Cell capacities have drifted apart.', 'Record the cell voltages and escalate. A balancing cycle is not a site fix.'],
    ['Bms Insul Fault', 'Battery', 'Battery insulation fault.', 'Isolate, check for water or damaged DC wiring, then escalate.'],
    ['Bms Type Unmatch', 'Battery', 'Mixed pack capacities in one stack.', 'Confirm every pack is the 4.6 kWh type and the count is right, then escalate.'],
    ['Bms Ver Unmatch', 'Battery', 'Different firmware between packs.', 'Bring every pack to the same firmware before retrying.'],
    ['Iso Fault', 'Isolation', 'Insulation resistance below the threshold.', 'Isolate strings, megger each string (1 MΩ or more), check N-PE and the surge arrestor.'],
    ['Res Cur Fault', 'Isolation', 'Residual current above the threshold.', 'Check for moisture and damaged DC cable, then megger the strings.'],
    ['Res Cur HW Fault', 'Isolation', 'Residual current sensor failed.', 'Reconnect; escalate if it returns.'],
    ['Temp Fault', 'Thermal', 'Inverter temperature high.', 'Check clearance and ambient. Both models derate above 45 °C; check the fan on vision three 12 to 15 kW.'],
    ['SCI Fault', 'Hardware', 'Internal master-manager communication fault.', 'Disconnect PV, grid and battery, then reconnect; escalate if it returns.'],
    ['MDSP SPI Fault', 'Hardware', 'Master-slave communication fault.', 'Reconnect; escalate if it returns.'],
    ['Inv EEPROM Fault', 'Hardware', 'Inverter memory fault.', 'Reconnect; escalate, the unit may need replacement.'],
    ['ARM EEPROM Fault', 'Hardware', 'Manager memory fault.', 'Reconnect; escalate.'],
    ['Main Relay Open', 'Hardware', 'Grid relay stuck open.', 'Reconnect; escalate if it returns.'],
    ['S1 Close Fault', 'Hardware', 'Grid relay S1 stuck closed.', 'Do not reconnect to the grid; escalate immediately.'],
    ['S2 Close Fault', 'Hardware', 'Grid relay S2 stuck closed.', 'Do not reconnect to the grid; escalate immediately.'],
    ['M1 Close Fault', 'Hardware', 'Grid relay M1 stuck closed.', 'Do not reconnect to the grid; escalate immediately.'],
    ['M2 Close Fault', 'Hardware', 'Grid relay M2 stuck closed.', 'Do not reconnect to the grid; escalate immediately.'],
    ['Eps Relay Fault', 'Hardware', 'Backup relay fault.', 'Keep backup loads off; escalate.'],
    ['Bat Relay Open', 'Hardware', 'Battery relay stuck open.', 'Reconnect; escalate if it returns.'],
    ['Bat Relay Short Circuit', 'Hardware', 'Battery relay stuck closed.', 'Isolate the battery; escalate.'],
    ['Meter Lost Fault', 'Comms', 'Meter communication interrupted.', 'Check the RS485 cable and meter address; the export limit depends on the meter.'],
    ['Bat Buck Fault', 'Hardware', 'Battery buck circuit failed.', 'Escalate to Product support.'],
    ['Bat Boost Fault', 'Hardware', 'Battery boost circuit failed.', 'Escalate to Product support.'],
    ['GridV Cons Fault', 'Hardware', 'Master and slave grid voltage samples differ.', 'Escalate to Product support.'],
    ['GridF Cons Fault', 'Hardware', 'Master and slave frequency samples differ.', 'Escalate to Product support.'],
    ['Dci Cons Fault', 'Hardware', 'Master and slave DC component samples differ.', 'Escalate to Product support.'],
    ['Rc Cons Fault', 'Hardware', 'Master and slave residual current samples differ.', 'Escalate to Product support.'],
    ['RDSP SPI Fault', 'Hardware', 'Slave communication fault.', 'Escalate to Product support.'],
    ['RDSP Smpl Fault', 'Hardware', 'Slave sampling circuit fault.', 'Escalate to Product support.']
  ],
  alarmFamilies: ['All', 'Grid', 'PV', 'Battery', 'Isolation', 'Thermal', 'Hardware', 'Comms'],
  dangerAlarms: ['S1 Close Fault', 'S2 Close Fault', 'M1 Close Fault', 'M2 Close Fault', 'Eps Relay Fault'],
  /* which on-site checks belong to a code; null = nothing safe to do on site */
  alarmSite: {
    'Grid Lost Fault': 'pb_grid',
    'Grid Volt Fault': 'pb_grid',
    'Grid Freq Fault': 'pb_grid',
    '10min Volt Fault': 'pb_grid',
    'Over Load Fault': 'pb_noout',
    'Eps Over Load': 'pb_backup',
    'Ground Fault': 'pb_rcd',
    'DCI Fault': 'pb_noout',
    'Pv Volt Fault': 'pb_install',
    'SW Pv Cur Fault': 'pb_install',
    'HW Pv Cur Fault': 'pb_install',
    'PvCon Dir Fault': 'pb_install',
    'Bat Volt Fault': 'pb_bat',
    'Bat Power Low': 'pb_bat',
    'SW Bat Cur Fault': 'pb_bat',
    'HW Bat Cur Fault': 'pb_bat',
    'BatCon Dir Fault': 'pb_bat',
    'BMS Lost': 'pb_bat',
    'Bms Ext Fault': 'pb_bat',
    'Bms Int Fault': 'pb_bat',
    'Bms Volt High': 'pb_bat',
    'Bms Volt Low': 'pb_bat',
    'Bms ChgCur High': 'pb_bat',
    'Bms DchgCur High': 'pb_bat',
    'Bms Temp High': 'pb_derate',
    'Bms Temp Low': 'pb_derate',
    'BmsCellImbalance': 'pb_soc',
    'Bms Insul Fault': 'pb_rcd',
    'Bms Type Unmatch': null,
    'Bms Ver Unmatch': 'pb_firmware',
    'Iso Fault': 'pb_rcd',
    'Res Cur Fault': 'pb_rcd',
    'Res Cur HW Fault': null,
    'Temp Fault': 'pb_derate',
    'SCI Fault': null,
    'MDSP SPI Fault': null,
    'Inv EEPROM Fault': null,
    'ARM EEPROM Fault': null,
    'Main Relay Open': null,
    'S1 Close Fault': null,
    'S2 Close Fault': null,
    'M1 Close Fault': null,
    'M2 Close Fault': null,
    'Eps Relay Fault': null,
    'Bat Relay Open': null,
    'Bat Relay Short Circuit': null,
    'Meter Lost Fault': 'pb_grid',
    'Bat Buck Fault': null,
    'Bat Boost Fault': null,
    'GridV Cons Fault': null,
    'GridF Cons Fault': null,
    'Dci Cons Fault': null,
    'Rc Cons Fault': null,
    'RDSP SPI Fault': null,
    'RDSP Smpl Fault': null,
  },

  /* ---------- diagrams ---------- */
  diagrams: [
    { id: 'one-pv', title: 'Inverter-only power flow', tag: 'Power flow', products: ['visone'], summary: 'PV strings through a DC isolator into a vision one inverter, then the main switchboard. Use when there is no battery on site.' },
    { id: 'hybrid', title: 'Hybrid system with battery', tag: 'System setup', products: ['visone', 'visthree', 'bat21'], summary: 'PV, inverter, battery and backup loads on one site. Use to explain what is installed and where the battery connects.' },
    { id: 'meter', title: 'Meter and CT placement', tag: 'Metering', products: ['visone', 'visthree'], summary: 'Grid-side meter and CT on the feed to the main board. Use before checking an export limit or a Meter Lost alarm.' },
    { id: 'mppt', title: 'PV strings into MPPTs', tag: 'PV wiring', products: ['visone', 'visthree'], summary: 'One string per tracker, with polarity and voltage checks at each input. Use for PV wiring and Pv Volt or polarity faults.' },
    { id: 'battery', title: 'Battery stack and BMS', tag: 'Battery', products: ['bat21'], summary: 'Stacked battery packs, top-pack BMS master, DC and CAN links. Use for mounting, comms and BMS alarms.' },
    { id: 'backup', title: 'Backup and non-backup circuits', tag: 'Backup', products: ['visone', 'visthree'], summary: 'How the EPS output is kept separate from the grid supply and main switchboard. Use for backup changeover questions.' },
    { id: 'isolation', title: 'Isolation points for service', tag: 'Service safety', products: ['visone', 'visthree', 'bat21'], summary: 'The five points to lock off before opening covers or working on DC. Use on every service visit.' },
    { id: 'three-ac', title: 'Three-phase AC connection', tag: 'AC wiring', products: ['visthree'], summary: 'L1, L2, L3, N and PE into the main board. Use for phase rotation, AC checks and commissioning.' }
  ],

  categories: ['No output', 'Battery not charging', 'Comms / monitoring offline', 'Earth fault / RCD', 'Derating / overtemp', 'Display / firmware', 'Water ingress', 'Transport damage', 'Delivery / logistics', 'Noise', 'Backup / changeover', 'SOC / BMS accuracy', 'Installation / wiring', 'Grid code / settings', 'Module / hotspot', 'Mounting / structure', 'Routine service', 'Other'],

  /* ---------- warranty ---------- */
  warranty: {
    inverter: [['Cover', '144 months from installation date'], ['Build date limit', '150 months from manufacture'], ['PDF', 'Inverter warranty policy AU/NZ V1.0 · 2026-09-11']],
    battery: [['Product cover', '12 years'], ['Performance cover', '12 years at 70% retention'], ['PDF', 'Battery warranty policy AU/NZ V3.0 · 2026-11-09']],
    clock: [
      ['Approved shipment', 'Within 3 business days, subject to stock'],
      ['Faulty unit returned', 'Within 30 days'],
      ['Rebate requested', 'Within 3 months of approval'],
      ['No fault found', 'Fixed inspection fee applies']
    ],
    email: 'service@solarwatt.com.au',
    rules: 'Never promise a replacement, a rebate or a credit before Product support has accepted the claim.',
    exclusions: ['Insufficient clearance or blocked airflow', 'Reversed DC or battery polarity', 'Unaccredited installation', 'Surge or lightning damage', 'Water ingress from unsealed glands or poor mounting']
  },

  /* ---------- documents ----------
     No PDF is bundled. Each row can carry either or both:
       url:  'https://…'          opens in the browser when no copy is on the phone
       file: 'docs/name.pdf'      shipped inside the app (see docs/README.txt)
     A PDF the technician adds from Files or iCloud is stored on the phone and
     takes priority over both. */
  docs: [
    { title: 'Battery vision 2.1 user manual', type: 'User manual', version: 'V1.0.0 · 2026-11-23', note: 'LED states and fault table in section 7.2.', url: 'https://assets.solarwatt.de/Resources/Persistent/b5fcee48477d2b696bcbeb197283ef15503fe54f/Solarwatt%20battery%20vision%202.1%20User%20Manual_EN_V1.0.0_20261123%28A%29.pdf', file: 'docs/battery-vision-2-1-user-manual.pdf' },
    { title: 'Battery vision 2.1 installation guide', type: 'Installation', version: 'V1.0.0 · 10-203-00745-00', note: 'Mounting, pack stacking and electrical connection.', url: 'https://assets.solarwatt.de/Resources/Persistent/2991cb14c5d64c62782ec33486dc2d783c782358/10-203-00745-00%20Solarwatt%20battery%20vision%202.1%20Installation%20Guide_EN_V1.0.0_20260920%20v2%20%282%29.pdf', file: 'docs/battery-vision-2-1-installation-guide.pdf' },
    { title: 'Battery warranty policy AU/NZ', type: 'Warranty', version: 'V3.0 · 2026-11-09', note: '12 years product, 12 years performance at 70%.', url: 'https://assets.solarwatt.de/Resources/Persistent/7076bb1ae9041607adf8470d29a041372e26d38f/warranty%20policy%20AU_Solarwatt%20Battery%20vision_2.1.pdf', file: 'docs/battery-warranty-policy-au-nz.pdf' },
    { title: 'Inverter vision one 1.1 user manual', type: 'User manual', version: 'V1.0.1 · 10-500-10593-01', note: 'Alarm list section 9.1, troubleshooting 9.2.', url: 'https://assets.solarwatt.de/Resources/Persistent/04b8704739641eb171ec070ad510dd120351ecdb/10-500-10593-01%20Solarwatt%20Inverter%20vision%20one%201.1%20User%20Manual_EN_AU_V1.0.1_20260820%20%282%29.pdf', file: 'docs/vision-one-1-1-user-manual.pdf' },
    { title: 'Inverter vision one 1.1 installation guide', type: 'Installation', version: 'EN', note: 'Mounting, AC and DC connection, commissioning.', url: 'https://assets.solarwatt.de/Resources/Persistent/f5a3452d2262c00b33761b7d27a2e55cfea28449/Solarwatt%20Inverter%20vision%20one%201.1%20Installation%20Guide_1.pdf', file: 'docs/vision-one-1-1-installation-guide.pdf' },
    { title: 'Inverter vision three 1.1 user manual', type: 'User manual', version: 'V1.0.0 · 10-500-10664-00', note: 'Alarm list, troubleshooting and maintenance.', url: 'https://assets.solarwatt.de/Resources/Persistent/f1d9aa8bb31d0ff9df402f83ee953866f94ac447/10-500-10664-00%20Solarwatt%20inverter%20vision%20three%201.1%20User%20Manual_English_V1.0.0_20260817_kleiner.pdf', file: 'docs/vision-three-1-1-user-manual.pdf' },
    { title: 'Inverter vision three 1.1 installation guide', type: 'Installation', version: 'EN', note: 'Three-phase mounting and connection.', url: 'https://assets.solarwatt.de/Resources/Persistent/505b7ff3c9b629d4ed9a7b7a0bee594b9ab4c5a7/Solarwatt%20inverter%20vision%20three%201.1%20Installation%20Guide_EN_kleiner.pdf', file: 'docs/vision-three-1-1-installation-guide.pdf' },
    { title: 'Inverter warranty policy AU/NZ', type: 'Warranty', version: 'V1.0 · 2026-09-11', note: '144 months from installation, rebate rules.', url: 'https://assets.solarwatt.de/Resources/Persistent/b8c20c7f86d9d483bfb2221ace2f159e7db6e1c8/warranty%20policy%20AU_Solarwatt%20Inverter%20vision_1.1.pdf', file: 'docs/inverter-warranty-policy-au-nz.pdf' },
    { title: 'Datasheet battery vision 2.1', type: 'Datasheet', version: 'Rev 1.0 · 2026-10-19', note: 'Specification and certification basis.', url: 'https://assets.solarwatt.de/Resources/Persistent/aeb7c694a3264504de51eeec9a9568997cad6c5e/Datasheet%20SOLARWATT%20Battery%20vision%202.1.pdf', file: 'docs/datasheet-battery-vision-2-1.pdf' },
    { title: 'Datasheet vision one 1.1', type: 'Datasheet', version: 'Rev 1.1 · 2026-10-28', note: 'Specification and certification basis.', url: 'https://assets.solarwatt.de/Resources/Persistent/921f457e8f5351f30c7293ba0835d05b674231bc/Datasheet%20SOLARWATT%20Inverter%20vision%20one%201.1.pdf', file: 'docs/datasheet-vision-one-1-1.pdf' },
    { title: 'Datasheet vision three 1.1', type: 'Datasheet', version: 'Rev 1.1 · 2026-10-28', note: 'Specification and certification basis.', url: 'https://assets.solarwatt.de/Resources/Persistent/12037a85004d524c772c52113f416c27ad8f9dcf/Datasheet%20SOLARWATT%20Inverter%20vision%20three%201.1.pdf', file: 'docs/datasheet-vision-three-1-1.pdf' }
  ],

  /* ---------- minimum installation photo checklist ----------
     The fifteen photographs service asks for on every installation, filed in
     the five groups the checklist uses. The numbers are the official ones and
     appear on the sheet, so keep them as they are. */
  photoSheet: {
    title: 'Minimum installation photo checklist',
    note: 'Mandatory for every installation',
    groups: [
      { key: 'A', title: 'Installation overview', note: '', items: [
        { n: '01', t: 'Complete installation', d: 'Wide-angle photo showing the entire SOLARWATT battery and inverter installation.' },
        { n: '02', t: 'Installation environment', d: 'Photo showing surrounding area, clearances, ventilation and accessibility.' },
        { n: '03', t: 'Battery and inverter', d: 'Clear front view showing all installed battery modules and the inverter.' }
      ] },
      { key: 'B', title: 'Product identification', note: '', items: [
        { n: '04', t: 'Inverter identification', d: 'Close-up of the inverter model, serial number and rating label.' },
        { n: '05', t: 'Battery identification', d: 'Close-up of the main battery serial number and model label.' },
        { n: '06', t: 'Battery modules', d: 'Clear photo showing module identification labels. Every module serial number must also be entered.' }
      ] },
      { key: 'C', title: 'Electrical connections', note: 'Take these before closing electrical covers, where safe and permitted. Only appropriately qualified persons should access electrical compartments.', items: [
        { n: '07', t: 'Battery connections', d: 'Battery power cables, communication cables and connection points.' },
        { n: '08', t: 'Inverter AC connections', d: 'AC input and output connections and the relevant cable entries.' },
        { n: '09', t: 'Main switchboard', d: 'Main switchboard showing the relevant breakers, protection devices and connections.' },
        { n: '10', t: 'CT clamps and earthing', d: 'CT clamp installation and orientation, plus earthing connections where visible.' }
      ] },
      { key: 'D', title: 'Australian safety labels', note: '', items: [
        { n: '11', t: 'Battery safety labels', d: 'Clear photo of the required battery warning and identification labels.' },
        { n: '12', t: 'Shutdown and switchboard labels', d: 'The required shutdown procedure label and the relevant switchboard labelling.' }
      ] },
      { key: 'E', title: 'Commissioning', note: '', items: [
        { n: '13', t: 'Inverter operating status', d: 'Display showing the inverter operating normally, with no active faults.' },
        { n: '14', t: 'Battery recognition and SOC', d: 'Screen showing the battery connected, the module count and the state of charge.' },
        { n: '15', t: 'System monitoring', d: 'Screen showing a successful monitoring connection and live system data.' }
      ] }
    ]
  }
};
