// Muss in JEDER Coin-Variante dieses Projekts stehen: in welcher Form die Auszahladresse eingegeben wird.
// Beim Anlegen eines weiteren Coins diese Datei anpassen (Beispieladresse, Schreibweise, Hinweis fuer den Miner).
export const COIN = {
  name: "Bitcoin Cash (BCH)",
  /** Beispielform, bewusst keine echte Adresse. */
  addressExample: "bitcoincash:qr…",
  /** Dashboard, Feld „Auszahladresse“. */
  payoutHelp:
    "Form: CashAddr mit Vorsatz, z. B. bitcoincash:qr… (Standardadresse) oder bitcoincash:pp… (Skript-Adresse). Alte Adressen, die mit 1 oder 3 beginnen, gehen auch. Token-Adressen (beginnen mit z oder r) werden abgelehnt.",
  /** Miner, Feld „Benutzername“. */
  minerUserHelp:
    "Im Miner die Adresse ohne den Vorsatz „bitcoincash:“ eingeben: <Adresse>.<Workername>. Der Pool zahlt immer an die im Dashboard hinterlegte Adresse.",
  algoNote: "SHA-256-basierte Node: Sie arbeitet mit dem SHA-256-Verfahren (doppeltes SHA-256, „SHA256d“). Dein Miner muss dieses Verfahren beherrschen.",
  feeNote: "Das Bitcoin-Cash-Netzwerk schreibt keine Pflichtausgaben in der Coinbase vor: Die gesamte Blockbelohnung (Subvention plus Gebühren) geht an deine Auszahladresse. Dieses Projekt erhält davon nichts.",
} as const;
