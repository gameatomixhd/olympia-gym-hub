export const membershipTransferPolicy = {
  transferable: true,
  recipient: "anyone",
} as const;

export const gymHistory = {
  openingYear: 1984,
  yearsActive: 2026 - 1984,
} as const;

export const membershipBenefits = [
  `Aperti dal ${gymHistory.openingYear}: ${gymHistory.yearsActive} anni di attività`,
  "750 m² di palestra, ambiente luminoso e arieggiato ad altezza strada",
  "Macchinari professionali Panatta, bilancieri, rack, panche e cavi",
  "Area cardio con tapis roulant, ellittiche e cyclette",
  "Scheda di allenamento gratuita e personalizzata, via app o cartacea",
  "Istruttori sempre presenti in sala e disponibili per seguirti",
  "Spogliatoi con docce",
  "Accesso senza vincoli di giorni e orari, negli orari di apertura",
  "Pagamento in 3 rate senza interessi con Satispay",
];