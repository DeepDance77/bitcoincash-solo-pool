# Coinbase und Auszahladresse (Bitcoin Cash)

## Auszahladresse
CashAddr `bitcoincash:q…` (P2PKH) oder `bitcoincash:p…` (P2SH); Test `bchtest:`, Regtest `bchreg:` (Regtest-Präfix an der Node gemessen). Alte Base58-Adressen (`1…`/`3…`) werden akzeptiert. Token-fähige Adressen (beginnen mit `z`/`r`) und Adressen anderer Coins (z. B. `ecash:`) werden abgelehnt. CashAddr-Prüfsumme und Kodierung sind gegen die Testvektoren der CashAddr-Spezifikation geprüft. Die Node-Gegenprobe (`validateaddress` muss dasselbe Script liefern) ist **ungeprüft**.

Im Miner trägst du den Benutzernamen am besten **ohne** `bitcoincash:` ein: `qq…xyz.worker1`.

## Coinbase-Aufbau
Transaktionsversion 2, ein Input (BIP34-Höhe, Pool-Tag `/bch-solo/`, Extranonce), genau ein Output: **dein Anteil = der ganze `coinbasevalue`** (Subvention plus Gebühren).

## Keine Pflicht-Outputs
Bitcoin Cash schreibt keine Ausgaben in der Coinbase vor (anders als eCash mit Miner Fund und Staking). Das Dashboard zeigt „Dein Anteil bei einem Blockfund“ gleich der gesamten Belohnung. Falls ein künftiges Netz-Upgrade Pflichtausgaben einführt, erkennt der Pool das an `coinbasetxn` in der Vorlage und baut dann **keinen** Block, statt einen ungültigen zu bauen.

## Gemessen und angenommen
- Gemessen (BCHN 29.2.0 Regtest): Tx-Version 2 und eine Ausgabe werden von der Node angenommen; Block mit Pool-Coinbase wird in die Kette aufgenommen.
- Ungeprüft: Reife 100 Blöcke auf Mainnet (Konsensregel der Node, im Regtest nicht ausgewertet).
Ein Block gilt erst als „funktioniert“, wenn `mainnet_proposal_check.py` und danach ein echter Fund bestätigt sind.
