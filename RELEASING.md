# Releases

Portfolio nutzt [Semantic Versioning](https://semver.org/lang/de/)
(`MAJOR.MINOR.PATCH`) und GitHub Releases mit Tags `vX.Y.Z`.

## Ausgangslage

- `package.json` steht auf Version `1.0.0`.
- Das bisher einzige GitHub Release ist `v1.0`
  ("Portfolio - Initial Release", 2025-04-17). Der alte Tag wird nicht
  umbenannt oder gelöscht; ab dem nächsten Release gilt durchgehend
  `vX.Y.Z` (also z. B. `v1.0.1`, `v1.1.0` oder `v2.0.0`).

## Welche Nummer steigt?

- **Patch** (`1.0.0` -> `1.0.1`): Bugfixes, Security-Fixes ohne
  Verhaltensbruch, Doku, Dependency-Patches.
- **Minor** (`1.0.0` -> `1.1.0`): neue Features und abwärtskompatible
  Erweiterungen.
- **Major** (`1.0.0` -> `2.0.0`): brechende Änderungen, entfernte
  Seiten/Routen oder geänderte Konfigurationspflichten. Breaking Changes
  werden im Changelog und in den Release Notes ausdrücklich markiert.

## Ablauf

1. Änderungen unter `[Unreleased]` in `CHANGELOG.md` sammeln.
2. Release-PR: Version in `package.json` setzen, `[Unreleased]` in
   `[X.Y.Z] - YYYY-MM-DD` umbenennen, per PR nach `main` mergen
   (Checks und CodeQL grün, Review erfolgt).
3. Tag auf dem Merge-Commit setzen und pushen:
   `git tag vX.Y.Z && git push origin vX.Y.Z`.
   Der Tag muss exakt zur Version in `package.json` passen.
4. GitHub Release aus dem Tag erstellen; die Release Notes werden mit
   den Kategorien aus `.github/release.yml` generiert und danach
   geprüft (Breaking Changes ergänzen).
5. Artefakte: GitHub hängt automatisch Source-Archive (`.zip`/`.tar.gz`)
   an jedes Release. Ein Build-Artefakt (`.next`) wird erst angehängt,
   wenn ein Release-Workflow es reproduzierbar baut; bis dahin keine
   manuell gebauten Artefakte hochladen.

## Automatisierung und Owner-Schritte

- Die GitHub-App-Integration kann aktuell keine Dateien unter
  `.github/workflows/` schreiben (HTTP 403, fehlende
  Workflows-Berechtigung). Deshalb liegt der Closed-Issue-Checkbox-Guard
  als `.github/closed-issue-checkbox-guard.workflow.yml` bereit und muss
  vom Owner als `.github/workflows/closed-issue-checkbox-guard.yml`
  aktiviert werden.
- Sobald die Workflows-Berechtigung erteilt ist, kann ein
  Tag-Workflow (Build, Tests, Release mit Artefakt) ergänzt werden.
- Branch-Schutz für `main` (Pflicht-PR, erforderliche Checks, keine
  Force-Pushes) ist in den Repo-Einstellungen zu aktivieren.

Es werden keine kostenpflichtigen Dienste genutzt.
