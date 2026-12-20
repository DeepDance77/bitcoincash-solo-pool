# Live-Prüfungen (nur mit echter Bitcoin-Cash-Node auf Mainnet möglich)

Die Mining-Funktion ist **nicht als produktionsreif freigegeben**.

Reihenfolge nach dem Start der Node (synchron):
1. `scripts/gbt_dump.py`: zeigt die rohe Blockvorlage und ob der Pool sie versteht. **Ausgabe schicken**, falls etwas nicht passt.
2. `scripts/mainnet_proposal_check.py --address <deine Adresse>`: baut einen Block mit Nonce 0 und lässt die Node prüfen (nichts wird eingereicht). Erwartung „GÜLTIG"; die Gegenproben müssen abgelehnt werden.
3. Miner anschließen; Shares prüfen.

Aufruf auf dem Pi: `curl -s https://raw.githubusercontent.com/<OWNER>/bitcoincash-solo-pool/main/scripts/<skript>.py | docker exec -i <web-container> python - [--address <adresse>]`

| Offen | Status |
|---|---|
| Vorlagenform, Coinbase (1 Ausgabe, Tx-Version 2), Blockannahme | **im Regtest gegen BCHN 29.2.0 geprüft** (3 Blöcke); Mainnet ungeprüft |
| `validateaddress` liefert scriptPubKey | im Regtest geprüft (Adresse wird akzeptiert); Mainnet ungeprüft |
| Docker-Build, amd64 und arm64 | ungebaut |
| Start des arm64-Binaries auf dem Pi 5 | ungetestet (kein jemalloc, 64-KB-Ausrichtung, spricht dafür) |
| Reife 100 | ungeprüft |
| Echter Blockfund | nicht erfolgt |
| Faster Blocks (1-Minuten-Blöcke, geplant Mai 2027) | nicht berücksichtigt; ein Update des Pools kann nötig werden |

## Im Mainnet gemeldet (Betreiber, Stand 2026-12-20)
- [x] Node synchronisiert, Miner angebunden, Pool bekommt Jobs und nimmt Shares an. Quelle: Meldung des Betreibers im Chat („alles erledigt und grün“), **ohne Logs, Messwerte oder Fotos**; von uns nicht nachgeprüft.
- **Kein Blockfund** gemeldet. Ein Dauertest (mehrere Tage, Neustarts, Node im Rückstand) ist nicht belegt. Der Pool bleibt **nicht produktionsreif freigegeben**.
