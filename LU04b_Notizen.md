# LU04b – Commit Pipeline und Jenkinsfile (Notizen)

## Commit Pipeline
- Einfachste Form von Continuous Integration.
- Startet bei jedem Commit/Push ins Haupt-Repo, Ergebnis: Report, ob der Build erfolgreich war oder nicht.
- Läuft bei jeder Änderung → sollte max. ca. 5 Minuten dauern und nicht viele Ressourcen brauchen.
- Ist immer der Startpunkt von Continuous Delivery und der wichtigste Feedback-Loop: Ist der Code gerade "gesund"?

**Ablauf:** Entwickler pusht → CI-Server (Jenkins) erkennt die Änderung → Build startet.

**Die 3 Grund-Stages:**
1. **Checkout** – Code aus dem Repo holen
2. **Compile** – Code kompilieren (fällt bei interpretierten Sprachen wie JavaScript/Node.js weg)
3. **Unit Test** – Unit-Tests ausführen

## Jenkinsfile
- Statt die Pipeline direkt in Jenkins zu schreiben, legt man sie als Datei (`Jenkinsfile`) ins Repo, zusammen mit dem Code.
- Pipeline gehört zum Projekt: Sprache und Tools bestimmen die Stages (z.B. Node.js → npm, Python → PyBuilder).
- Die Pipeline sollten die Entwickler selbst schreiben, weil sie den Code kennen.

**Vorteile:**
- Fällt Jenkins aus, ist die Pipeline nicht verloren (liegt im Repo).
- Änderungen an der Pipeline sind versioniert (History).
- Pipeline-Änderungen laufen durch den normalen Entwicklungsprozess (z.B. Code Review).
- Zugriff auf die Pipeline ist gleich geregelt wie auf den Code.

**Unterschied zur Pipeline in Jenkins:**
- Die Checkout-Stage ist überflüssig: Jenkins muss das Repo zuerst selbst auschecken, um das Jenkinsfile überhaupt lesen zu können.
- Deshalb gibt man in Jenkins die Repo-URL an ("Pipeline script from SCM") und den Pfad zum Jenkinsfile.

## Beispiel (Node.js)
```groovy
pipeline {
    agent any
    tools { nodejs 'nodejs' }
    stages {
        stage('Install') { steps { sh 'npm install' } }
        stage('Test')    { steps { sh 'npm test' } }
    }
}
```
