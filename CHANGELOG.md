# Änderungen

## 0.1.3
- Die Einstellungen zeigen ganz oben die **laufende Version** (auch in `/api/settings` und `/api/health` als `version`), damit man nach einem Update sieht, ob die neue Version wirklich läuft.
- **Fehler behoben: Die Einstellungen „Datenbank-Cache“, „Maximale Verbindungen“ und „Speicher begrenzen“ wurden nur gespeichert und nie an die Node weitergegeben.** Jetzt schreibt der Pool sie in `node-tuning.env`, die die Node beim Start liest (nur Werte, die vom Standard abweichen). Sie wirken nach einem Neustart der App; liest die Node die Datei vor dem Pool, braucht es einen zweiten Neustart. Nicht mit einer echten Node getestet.
- „Speicher begrenzen“ heißt jetzt **„Prune-Modus (Speicher begrenzen)“**, mit klarerem Hilfetext.

## 0.1.2
- Das Logo oben rechts im Dashboard ist jetzt dasselbe Icon wie im App Store und als Tab-Symbol (Münze mit Spitzhacken, eigene Farbe je Coin). Keine Funktionsänderung.

## 0.1.1
- Neues Icon je Coin (Farbverlauf, eigene Farbe); Tab-Symbol des Dashboards ist jetzt dasselbe wie das Icon im App Store. Keine Funktionsänderung.

## 0.1.0
Erste Version des Bitcoin Cash Solo Pools, abgeleitet vom eCash Solo Pool 0.1.8.
- Node: **Bitcoin Cash Node (BCHN) 29.2.0** (offizielles Release-Binary, MIT; amd64 und arm64). Port P2P 8333, RPC 8332 (intern).
- Stratum V1, SHA256d. Pool-Ports: Dashboard 8783, Stratum 9879.
- **8 Nachkommastellen** (1 BCH = 100.000.000 Satoshi); eCash rechnet mit 2.
- **Keine Pflichtausgaben** in der Coinbase: die ganze Belohnung geht an die eigene Adresse. Nennt eine Blockvorlage künftig doch welche, baut der Pool keinen Block („unsupported-coinbase-rule“).
- Adressen: CashAddr `bitcoincash:` (Test `bchtest:`, Regtest `bchreg:`) und Legacy; Token-Adressen und Adressen anderer Coins werden abgelehnt.
- Dashboard: Kopf „DeepDance Bitcoin Cash Solo Node“, SHA-256-Hinweis, Projekt-Reiter, Spendenzeile, zweisprachig (DE/EN).
- Geprüft: 607 Python- und 66 Frontend-Tests, 15 Browser-Tests; gegen einen **echten BCHN 29.2.0 im Regtest** fand der Pool 3 Blöcke, die die Node annahm. **Nicht geprüft:** Mainnet, Docker-Bau, Raspberry Pi 5, Umbrel/5tratumOS, echter Blockfund mit einem Miner.
- Hinweis: BCH plant für Mai 2027 „Faster Blocks“ (1-Minuten-Blöcke). Dafür kann ein Update nötig werden.
