// Fest eingebauter Fragen-Pool. Wird zur Laufzeit mit benutzerdefinierten
// Fragen aus dem localStorage zusammengeführt (siehe app.js).
const SEED_QUESTIONS = [
  {
    id: "seed-1",
    category: "Wissenschaft",
    text: "Pflanzen wandeln bei der Photosynthese Lichtenergie in chemische Energie um. Dabei nehmen sie Kohlendioxid aus der Luft und Wasser über die Wurzeln auf. In den Chloroplasten der Blätter wird daraus mithilfe von Sonnenlicht Glukose hergestellt, während Sauerstoff als Nebenprodukt freigesetzt wird. Dieser Sauerstoff entsteht jedoch nicht aus dem Kohlendioxid, sondern aus der Aufspaltung von Wassermolekülen. Die gebildete Glukose dient der Pflanze als Energiespeicher und als Baustein für Zellulose.",
    options: [
      "Der freigesetzte Sauerstoff entsteht durch die Aufspaltung von Wassermolekülen.",
      "Der freigesetzte Sauerstoff entsteht durch die Aufspaltung von Kohlendioxidmolekülen.",
      "Glukose entsteht hauptsächlich nachts, wenn kein Sonnenlicht stört.",
      "Sauerstoff wird nur verbraucht, aber bei der Photosynthese nie freigesetzt."
    ],
    correctIndex: 0
  },
  {
    id: "seed-2",
    category: "Wissenschaft",
    text: "Der natürliche Treibhauseffekt sorgt dafür, dass die Erde überhaupt bewohnbar ist. Gase wie Kohlendioxid und Methan lassen Sonnenlicht zur Erdoberfläche durch, halten aber einen Teil der von der Erde abgegebenen Wärmestrahlung zurück. Durch die Verbrennung fossiler Brennstoffe hat sich die Konzentration dieser Gase seit Beginn der Industrialisierung deutlich erhöht, wodurch mehr Wärme zurückgehalten wird und die globale Durchschnittstemperatur ansteigt. Wissenschaftler unterscheiden deshalb zwischen dem natürlichen Treibhauseffekt, der seit Jahrmillionen existiert, und dem zusätzlichen, vom Menschen verursachten Anteil.",
    options: [
      "Der natürliche Treibhauseffekt existierte schon lange vor der Industrialisierung.",
      "Der Treibhauseffekt wurde erst durch die Industrialisierung verursacht und existierte vorher nicht.",
      "Treibhausgase verhindern, dass Sonnenlicht überhaupt die Erdoberfläche erreicht.",
      "Die Methankonzentration ist seit der Industrialisierung kontinuierlich gesunken."
    ],
    correctIndex: 0
  },
  {
    id: "seed-3",
    category: "Wissenschaft",
    text: "Wenn Bakterien mit Antibiotika in Kontakt kommen, überleben manche Erreger zufällige Veränderungen in ihrem Erbgut, die sie widerstandsfähig machen. Diese resistenten Bakterien vermehren sich, während die übrigen absterben, sodass sich die Resistenz in der Population ausbreitet. Je häufiger und unsachgemäßer Antibiotika eingesetzt werden, etwa wenn eine Behandlung vorzeitig abgebrochen wird, desto schneller verbreiten sich solche Resistenzen. Die Resistenz entsteht somit nicht durch das Antibiotikum selbst, sondern durch die Selektion bereits vorhandener widerstandsfähiger Bakterien.",
    options: [
      "Antibiotika erzeugen die Resistenz, indem sie das Erbgut der Bakterien gezielt verändern.",
      "Resistente Bakterien setzen sich durch, weil sie zufällige Veränderungen überleben und sich vermehren.",
      "Ein vorzeitiger Abbruch der Behandlung verringert das Risiko neuer Resistenzen.",
      "Neue Antibiotika lassen sich innerhalb weniger Wochen vollständig entwickeln."
    ],
    correctIndex: 1
  },
  {
    id: "seed-4",
    category: "Wissenschaft",
    text: "Ein Schwarzes Loch entsteht, wenn ein massereicher Stern am Ende seines Lebens unter seiner eigenen Schwerkraft kollabiert. Die entstehende Massekonzentration ist so groß, dass selbst Licht das sogenannte Ereignishorizont genannte Gebiet nicht mehr verlassen kann. Das bedeutet jedoch nicht, dass ein Schwarzes Loch alles in seiner Umgebung unweigerlich anzieht wie ein kosmischer Staubsauger. Außerhalb eines bestimmten Abstands wirkt seine Schwerkraft genauso wie die jedes anderen Objekts gleicher Masse. Nur innerhalb des Ereignishorizonts gibt es kein Entkommen mehr, weil dort die Fluchtgeschwindigkeit die Lichtgeschwindigkeit übersteigt.",
    options: [
      "Außerhalb des Ereignishorizonts wirkt die Schwerkraft eines Schwarzen Lochs anders als die jeder normalen Masse.",
      "Innerhalb des Ereignishorizonts übersteigt die nötige Fluchtgeschwindigkeit die Lichtgeschwindigkeit.",
      "Schwarze Löcher ziehen grundsätzlich auch entfernte Objekte stärker an als andere Massen gleicher Größe.",
      "Licht kann den Ereignishorizont verlassen, wenn es schnell genug beschleunigt wird."
    ],
    correctIndex: 1
  },
  {
    id: "seed-5",
    category: "Wissenschaft",
    text: "Impfstoffe trainieren das Immunsystem, indem sie ihm ungefährliche Bestandteile eines Erregers oder eine abgeschwächte Form davon präsentieren. Das Immunsystem bildet daraufhin spezifische Abwehrstoffe und sogenannte Gedächtniszellen, die den Erreger bei einem späteren echten Kontakt sofort wiedererkennen. Dadurch kann die Immunantwort viel schneller erfolgen als bei einer erstmaligen Infektion, oft bevor überhaupt Symptome auftreten. Eine vollständige Immunität gegen jede zukünftige Ansteckung garantiert eine Impfung dennoch nicht, da sich manche Erreger verändern oder die Schutzwirkung mit der Zeit nachlassen kann.",
    options: [
      "Die Gedächtniszellen ermöglichen eine schnellere Immunantwort bei einem späteren echten Kontakt.",
      "Eine Impfung verhindert jede zukünftige Ansteckung mit dem jeweiligen Erreger vollständig.",
      "Das Immunsystem bildet erst nach einer echten Infektion Gedächtniszellen, niemals durch eine Impfung.",
      "Auffrischungsimpfungen sind ausschließlich bei abgeschwächten Erregern notwendig, nie bei anderen Impfstofftypen."
    ],
    correctIndex: 0
  },
  {
    id: "seed-6",
    category: "Wissenschaft",
    text: "Die äußere Schicht der Erde ist in mehrere große und kleinere Platten unterteilt, die auf dem zähflüssigen Erdmantel langsam driften, meist nur wenige Zentimeter pro Jahr. Treffen zwei Platten aufeinander, kann eine unter die andere abtauchen, wodurch Vulkanismus und Erdbeben entstehen. Bewegen sich Platten stattdessen seitlich aneinander vorbei, baut sich Spannung auf, die sich plötzlich in Form eines Erdbebens entladen kann. An manchen Stellen entfernen sich Platten auch voneinander, wodurch neues Gestein aus dem Erdmantel aufsteigt.",
    options: [
      "Erdbeben entstehen ausschließlich dort, wo zwei Platten frontal aufeinandertreffen und eine abtaucht.",
      "Platten bewegen sich meist mehrere Meter pro Jahr aufeinander zu.",
      "Erdbeben können auch entstehen, wenn sich Platten seitlich aneinander vorbeibewegen.",
      "Neues Gestein entsteht nur dort, wo zwei Platten frontal zusammenstoßen."
    ],
    correctIndex: 2
  },
  {
    id: "seed-7",
    category: "Wissenschaft",
    text: "Künstliche neuronale Netze lernen, indem sie anhand vieler Beispiele die Verbindungsstärken zwischen einzelnen Knoten schrittweise anpassen. Zu Beginn liefert ein solches Netz meist noch fehlerhafte Ergebnisse, doch durch wiederholten Vergleich mit den richtigen Antworten werden die internen Gewichte so verändert, dass der Fehler im Laufe des Trainings kleiner wird. Das Netz erkennt dabei keine Bedeutung im menschlichen Sinne, sondern lediglich statistische Muster in den Trainingsdaten. Enthalten diese Daten einseitige oder fehlerhafte Muster, übernimmt das Netz diese Verzerrungen ungeprüft.",
    options: [
      "Neuronale Netze verstehen die Bedeutung der Daten ähnlich wie ein Mensch.",
      "Die Qualität der Ergebnisse hängt stark von der Qualität der Trainingsdaten ab.",
      "Verzerrungen in den Trainingsdaten werden vom Netz automatisch erkannt und korrigiert.",
      "Die Verbindungsgewichte bleiben während des gesamten Trainings unverändert."
    ],
    correctIndex: 1
  },
  {
    id: "seed-8",
    category: "Wissenschaft",
    text: "Mikroplastik entsteht entweder direkt durch die Herstellung kleinster Kunststoffpartikel, etwa in manchen Kosmetikprodukten, oder indirekt durch den Zerfall größerer Plastikteile unter Sonneneinstrahlung, Wind und Wellenbewegung. Diese winzigen Partikel gelangen über Flüsse in die Meere, werden aber auch über die Luft verbreitet und finden sich inzwischen selbst in entlegenen Gebirgsregionen wieder. Kläranlagen können einen Teil des Mikroplastiks aus dem Abwasser filtern, jedoch nicht vollständig. Welche langfristigen Folgen die Aufnahme von Mikroplastik über die Nahrung für die menschliche Gesundheit hat, ist bislang nicht abschließend erforscht.",
    options: [
      "Mikroplastik entsteht ausschließlich durch den Zerfall größerer Plastikteile im Meer.",
      "Kläranlagen filtern Mikroplastik vollständig aus dem Abwasser heraus.",
      "Mikroplastik wurde bislang ausschließlich in Gewässern nachgewiesen, nicht in Gebirgsregionen.",
      "Die langfristigen gesundheitlichen Folgen von Mikroplastik sind bislang nicht abschließend erforscht."
    ],
    correctIndex: 3
  },
  {
    id: "seed-9",
    category: "Politik",
    text: "In Deutschland ist die staatliche Macht zwischen dem Bund und den 16 Bundesländern aufgeteilt. Für Bereiche wie Bildung, Polizei oder Kultur sind grundsätzlich die Länder zuständig, während etwa Außenpolitik oder Verteidigung Sache des Bundes sind. Diese Aufteilung soll verhindern, dass sich Macht an einer einzelnen Stelle konzentriert, und ermöglicht es, Entscheidungen näher an den jeweiligen regionalen Gegebenheiten zu treffen. Allerdings führt sie auch dazu, dass sich Regelungen, etwa im Schulsystem, von Bundesland zu Bundesland deutlich unterscheiden können. Über den Bundesrat wirken die Länder zudem an vielen Gesetzen auf Bundesebene mit.",
    options: [
      "Bildungspolitik liegt grundsätzlich in der Zuständigkeit des Bundes, nicht der Länder.",
      "Schulregelungen sind in allen Bundesländern einheitlich festgelegt.",
      "Die Länder wirken über den Bundesrat an vielen Bundesgesetzen mit.",
      "Außenpolitik und Verteidigung fallen grundsätzlich in die Zuständigkeit der einzelnen Länder."
    ],
    correctIndex: 2
  },
  {
    id: "seed-10",
    category: "Politik",
    text: "Das Prinzip der Gewaltenteilung trennt die staatliche Macht in Gesetzgebung, ausführende Gewalt und Rechtsprechung, die jeweils von unterschiedlichen Institutionen ausgeübt werden. Diese Trennung soll verhindern, dass eine einzelne Institution unkontrolliert handeln kann, indem sich die drei Gewalten gegenseitig kontrollieren und begrenzen. So kann etwa ein Parlament Gesetze beschließen, doch Gerichte können diese Gesetze auf ihre Vereinbarkeit mit der Verfassung prüfen. Die Regierung wiederum ist bei der Umsetzung von Gesetzen an deren Inhalt gebunden und kann vom Parlament kontrolliert werden.",
    options: [
      "Gerichte können vom Parlament beschlossene Gesetze auf ihre Vereinbarkeit mit der Verfassung prüfen.",
      "Die Gewaltenteilung bedeutet, dass alle drei Gewalten von derselben Institution ausgeübt werden.",
      "Die Regierung kann Gesetze unabhängig vom Parlament beliebig verändern.",
      "Die Grenzen zwischen den drei Gewalten sind in der Praxis stets vollständig eindeutig."
    ],
    correctIndex: 0
  },
  {
    id: "seed-11",
    category: "Politik",
    text: "Ein neues EU-Gesetz beginnt in der Regel mit einem Vorschlag der Europäischen Kommission, da nur sie in den meisten Bereichen das Initiativrecht besitzt. Über diesen Vorschlag verhandeln anschließend das Europäische Parlament, dessen Mitglieder direkt von den Bürgerinnen und Bürgern gewählt werden, und der Rat der Europäischen Union, in dem die Regierungen der Mitgliedstaaten vertreten sind. Beide Institutionen müssen sich auf einen gemeinsamen Text einigen, bevor ein Gesetz in Kraft treten kann. Einzelne Mitgliedstaaten können ein Gesetz dabei nicht allein blockieren.",
    options: [
      "Das Europäische Parlament besitzt in den meisten Bereichen das alleinige Initiativrecht für neue Gesetze.",
      "Ein einzelner Mitgliedstaat kann ein EU-Gesetz im ordentlichen Verfahren allein blockieren.",
      "Parlament und Rat müssen sich im ordentlichen Verfahren auf einen gemeinsamen Gesetzestext einigen.",
      "Die Mitglieder des Rates der Europäischen Union werden direkt von den Bürgern gewählt."
    ],
    correctIndex: 2
  },
  {
    id: "seed-12",
    category: "Politik",
    text: "Bei der Mehrheitswahl gewinnt in einem Wahlkreis die Kandidatin oder der Kandidat mit den meisten Stimmen, während alle anderen Stimmen im Ergebnis ohne direkten Einfluss bleiben. Bei der Verhältniswahl hingegen verteilen sich die Sitze eines Parlaments möglichst proportional zu den abgegebenen Stimmenanteilen der Parteien. Mehrheitswahlsysteme begünstigen häufig wenige große Parteien und führen eher zu klaren Mehrheiten, während Verhältniswahlsysteme die Vielfalt der Wählermeinungen genauer abbilden, aber auch zu fragmentierten Parlamenten mit vielen kleinen Parteien führen können.",
    options: [
      "Bei der Verhältniswahl gewinnt stets die Person mit den meisten Stimmen im jeweiligen Wahlkreis.",
      "Verhältniswahlsysteme können zu stärker fragmentierten Parlamenten mit vielen kleinen Parteien führen.",
      "Mehrheitswahlsysteme bilden die Vielfalt der Wählermeinungen grundsätzlich genauer ab als Verhältniswahlsysteme.",
      "Kein Land kombiniert Elemente von Mehrheits- und Verhältniswahl in einem System."
    ],
    correctIndex: 1
  },
  {
    id: "seed-13",
    category: "Politik",
    text: "Lobbyismus bezeichnet den Versuch von Interessengruppen, politische Entscheidungen in ihrem Sinne zu beeinflussen, etwa durch Gespräche mit Abgeordneten, Studien oder Stellungnahmen zu Gesetzesvorhaben. Solche Einflussnahme ist nicht grundsätzlich illegal oder undemokratisch, da auch Gewerkschaften, Umweltverbände oder Patientenorganisationen auf diesem Weg ihre Anliegen einbringen. Problematisch wird es vor allem dann, wenn Einfluss intransparent ausgeübt wird oder wenn finanzstarke Gruppen deutlich besseren Zugang zu Entscheidungsträgern erhalten als andere. Viele Parlamente führen deshalb Lobbyregister, auch wenn solche Register nicht jede Form von Einflussnahme erfassen.",
    options: [
      "Lobbyismus wird ausschließlich von finanzstarken Unternehmen betrieben, nicht von Umweltverbänden oder Gewerkschaften.",
      "Lobbyregister erfassen lückenlos jede Form der politischen Einflussnahme.",
      "Lobbyismus ist nicht grundsätzlich illegal, da auch Verbände wie Gewerkschaften ihn nutzen.",
      "Lobbyismus gilt nur dann als problematisch, wenn er völlig transparent stattfindet."
    ],
    correctIndex: 2
  },
  {
    id: "seed-14",
    category: "Politik",
    text: "Ökonomische Studien zu den Arbeitsmarkteffekten von Zuwanderung kommen zu unterschiedlichen Ergebnissen, je nachdem, welche Qualifikationsgruppen und Zeiträume betrachtet werden. Während manche Untersuchungen kaum messbare Effekte auf die Löhne einheimischer Beschäftigter finden, zeigen andere leicht negative Effekte für Beschäftigte mit ähnlicher Qualifikation wie die neu Zugewanderten. Gleichzeitig kann Zuwanderung in Branchen mit Arbeitskräftemangel die Produktion steigern und dadurch insgesamt neue Stellen schaffen, auch für einheimische Beschäftigte in verwandten Bereichen.",
    options: [
      "Sämtliche ökonomischen Studien zeigen übereinstimmend deutlich sinkende Löhne durch Zuwanderung.",
      "Die Forschung liefert je nach Qualifikationsgruppe und Zeitraum unterschiedliche Ergebnisse zu Arbeitsmarkteffekten.",
      "Zuwanderung in Branchen mit Arbeitskräftemangel verringert dort grundsätzlich die Produktion.",
      "Aus der Forschung lässt sich ein für alle Branchen einheitliches Ergebnis klar ableiten."
    ],
    correctIndex: 1
  },
  {
    id: "seed-15",
    category: "Politik",
    text: "Zentralbanken versuchen, die Inflation zu steuern, indem sie unter anderem den Leitzins verändern. Erhöhen sie den Leitzins, werden Kredite für Unternehmen und Verbraucher teurer, wodurch tendenziell weniger investiert und konsumiert wird, was die Nachfrage und damit oft auch die Preissteigerung dämpft. Diese Wirkung tritt jedoch nicht sofort ein, sondern typischerweise erst nach mehreren Monaten, da Unternehmen und Haushalte ihre Entscheidungen nur allmählich anpassen. Eine Leitzinserhöhung kann zudem das Wirtschaftswachstum bremsen, weshalb Zentralbanken regelmäßig zwischen stabilen Preisen und dem Risiko einer Konjunkturabschwächung abwägen müssen.",
    options: [
      "Eine Leitzinserhöhung wirkt sich in der Regel unmittelbar, also noch im selben Monat, auf die Inflation aus.",
      "Niedrigere Leitzinsen verteuern Kredite für Unternehmen und Verbraucher.",
      "Zentralbanken müssen zwischen stabilen Preisen und dem Risiko einer Konjunkturabschwächung abwägen.",
      "Eine Leitzinserhöhung erhöht stets das Wirtschaftswachstum, ohne die Nachfrage zu beeinflussen."
    ],
    correctIndex: 2
  },
  {
    id: "seed-16",
    category: "Politik",
    text: "Bei Volksentscheiden stimmen die Bürgerinnen und Bürger direkt über eine konkrete politische Frage ab, statt diese Entscheidung ausschließlich gewählten Abgeordneten zu überlassen. Befürworter sehen darin eine Stärkung demokratischer Mitbestimmung, da Themen unmittelbar von der Bevölkerung entschieden werden können. Kritiker wenden ein, dass komplexe Sachfragen bei einer einfachen Ja-Nein-Abstimmung oft stark vereinfacht werden müssen und dass Minderheiteninteressen leichter übergangen werden können als in einem parlamentarischen Verfahren mit Ausschüssen und Anhörungen.",
    options: [
      "Kritiker von Volksentscheiden befürchten unter anderem eine Übergehung von Minderheiteninteressen.",
      "Volksentscheide ersetzen in der Schweiz vollständig jede Form der Vorbereitung durch Kommissionen.",
      "Befürworter von Volksentscheiden sehen darin vor allem eine Schwächung demokratischer Mitbestimmung.",
      "Komplexe Sachfragen lassen sich bei einer Ja-Nein-Abstimmung stets ohne Vereinfachung klar darstellen."
    ],
    correctIndex: 0
  }
];
