// German version of ../project-data.js — keep the two files in step.
const PROJECTS = {
  1: {
    number: '01',
    title: 'Automatisierte FP&A Reporting Engine – KI-gestützte Abweichungskommentierung',
    tags: ['Python', 'Streamlit', 'Groq API', 'Llama 3.3 70B', 'pandas', 'openpyxl'],
    overview: 'Ein Python-Tool, das die GuV eines Unternehmens aus Excel einliest, die Abweichungen berechnet und dazu eine KI-gestützte Kommentierung erstellt. Der bisher manuelle Abweichungsreport im FP&A läuft damit über eine Weboberfläche auf Knopfdruck. Bewusst zuerst entstanden ist ein manuell erstelltes Excel-FP&A-Modell der Siemens AG (GJ 2025). Es dient als Maßstab dafür, ob die automatisierten Ergebnisse analytisch tragfähig sind und nicht nur plausibel klingen.',
    sections: [
      {
        heading: 'Aufbau der Pipeline',
        body: 'excel_reader.py findet die GuV-Positionen über ihre Bezeichnung statt über feste Zellbezüge. Das Einlesen funktioniert dadurch auch dann, wenn sich das Zeilenlayout ändert. variance_calculator.py berechnet die fünf Zwischensummen (Bruttoergebnis vom Umsatz, Betriebsergebnis, Ergebnis vor Steuern, Jahresüberschuss) sowie die absolute und prozentuale Abweichung je Position; die Vorperiode dient dabei ersatzweise als Planwert. narrative_generator.py baut aus den Abweichungsdaten einen strukturierten Prompt und erzeugt über die Groq API (Llama 3.3 70B) eine Kommentierung in sechs Abschnitten. report_builder.py fasst alles in einer formatierten Excel-Datei mit zwei Tabellenblättern und Zeitstempel zusammen.'
      },
      {
        heading: 'KI-Kommentierung & Prompt Engineering',
        body: 'Statt eines Frontier-Modells habe ich bewusst die kostenlose Groq-API mit Llama 3.3 70B gewählt, damit das Projekt ohne Kosten reproduzierbar bleibt. Das verlangte sorgfältiges Prompt Engineering. Eine frühere Prompt-Version ließ das Modell eine plausibel wirkende Marge erfinden, die in den Quelldaten gar nicht vorkam. Der finale Prompt verhindert solche erfundenen Zahlen und sorgt dafür, dass die Kommentierung analytisch in die Tiefe geht, statt allgemein zusammenzufassen.'
      },
      {
        heading: 'Abgleich mit einem manuell erstellten Modell',
        body: 'Als Testdatei dient dasselbe vollständige FP&A-Modell, das ich zuvor manuell aus dem Konzernabschluss der Siemens AG für das GJ 2025 aufgebaut habe: GuV, Bilanz, Kapitalflussrechnung, Plan-Ist-Vergleich und Forecast, inklusive selbst geschriebener Abweichungskommentierung. Diese Reihenfolge war Absicht. So lässt sich die KI-Kommentierung an echter Analystenlogik messen, statt sie ungeprüft zu übernehmen. Automatisiert sind derzeit die GuV sowie die Abweichungsanalyse und -kommentierung.'
      }
    ],
    highlights: ['Positionen werden über ihre Bezeichnung erkannt, nicht über feste Zellbezüge', 'KI-Abweichungskommentierung in sechs Abschnitten', 'Abgleich mit einem manuell erstellten Siemens-FP&A-Modell', 'Streamlit-App auf Knopfdruck (Groq, Llama 3.3 70B)'],
    github: 'https://github.com/mosama-khan/fpa-reporting-engine'
  },
  2: {
    number: '02',
    title: 'Smart Soil: IoT-basierte parametrische Ernteversicherung auf der Blockchain',
    tags: ['Solidity', 'Blockchain', 'IoT', 'Python', 'Ethereum', 'Raspberry Pi', 'Web3'],
    overview: 'Ein dezentrales, parametrisches Ernteversicherungssystem, das Bodenfeuchtedaten von IoT-Sensoren in Echtzeit ausliest. Werden festgelegte Dürre- oder Überflutungsschwellen erreicht, löst ein Ethereum-Smart-Contract die Auszahlung automatisch aus, ganz ohne manuelle Schadensmeldung. Technische Basis: ein Raspberry Pi 4, ein ADS1115-A/D-Wandler, ein Smart Contract in Solidity und eine Integrationsschicht in Python mit Web3.py.',
    sections: [
      {
        heading: 'Systemarchitektur',
        body: 'Die Bodenfeuchte wird über einen ADS1115-Analog-Digital-Wandler gemessen, der per I2C an einen Raspberry Pi 4 angeschlossen ist. Die Rohwerte werden kalibriert und in einen prozentualen Feuchtegehalt umgerechnet. Die Python-Schicht verarbeitet die Messwerte in Echtzeit und kommuniziert über Web3.py mit dem Solidity-Smart-Contract, der auf einem Ethereum-Testnetz (Ganache) läuft.'
      },
      {
        heading: 'Parametrische Auslöselogik',
        body: 'Definiert sind sechs Risikozonen: drei Dürrestufen (D1, D2, D3) und drei Überflutungsstufen (F1, F2, F3). Eine Auszahlung wird erst ausgelöst, wenn eine Risikozone mindestens fünf Messungen in Folge anhält. Kurzfristige Schwankungen führen so nicht zu Fehlauslösungen. Die Höhe der Auszahlung richtet sich nach der Stufe: Teilzahlungen in Stufe 1 und 2, volle Auszahlung in Stufe 3, danach endet der Vertrag.'
      },
      {
        heading: 'Smart Contract & Auszahlung',
        body: 'Der Solidity-Contract stellt die Funktion reportRisk bereit, die Risikoart, Auszahlungsbetrag in Wei und Stufe entgegennimmt. Die Transaktionen werden mit dem privaten Schlüssel des Versicherers signiert und über Web3.py ans Netzwerk gesendet. Jede Auszahlung wird mit ihrem Transaktions-Hash on-chain festgehalten. Das ergibt ein lückenlos prüfbares, manipulationssicheres Schadenregister.'
      }
    ],
    highlights: ['Parametrische Auslösung in 6 Stufen', 'Automatische Auszahlung per Ethereum-Smart-Contract', 'Raspberry Pi 4 + ADS1115-Sensor', 'Blockchain-Anbindung über Web3.py'],
    github: 'https://github.com/mosama-khan/smart-soil-blockchain-insurance'
  },
  3: {
    number: '03',
    title: 'Nvidia-Aktienkursprognose – Zeitreihenanalyse & Monte Carlo',
    tags: ['Python', 'ARIMA', 'Prophet', 'Monte Carlo', 'GBM', 'Zeitreihen'],
    overview: 'Eine Python-Pipeline zur Kursprognose und Optionsbewertung für die Nvidia-Aktie (NVDA). Sie führt von Stationaritätstests über Prognosen mit ARIMA und Facebook Prophet bis zur Monte-Carlo-Simulation künftiger Kurspfade und zur Bewertung einer realen NVDA-Call-Option.',
    sections: [
      {
        heading: 'Stationarität & ARIMA',
        body: 'Die NVDA-Kursreihe war in ihrer Ursprungsform nicht stationär (ADF-p-Wert = 0,722), nach der ersten Differenzbildung dagegen schon (p ≈ 1,5×10⁻²⁷). Die ARIMA-Ordnung habe ich anhand von ACF/PACF-Plots und einem Vergleich von AIC und BIC bestimmt. Unter den getesteten Varianten lieferte ARIMA(1,1,1) die niedrigsten Werte (AIC 3086,9, BIC 3100,1). Bei einer Aufteilung von 80/20 in Trainings- und Testdaten erreichte das Modell einen RMSE von 22,21.'
      },
      {
        heading: 'Prognose mit Prophet',
        body: 'Ein Facebook-Prophet-Modell auf denselben Daten schnitt mit einem RMSE von 6,25 deutlich besser ab als ARIMA (22,21).'
      },
      {
        heading: 'Optionsbewertung per Monte Carlo',
        body: 'Künftige NVDA-Kurspfade wurden per Monte-Carlo-Simulation unter dem risikoneutralen Maß (geometrische Brownsche Bewegung) erzeugt und zur Bewertung einer europäischen Call-Option genutzt. Für den finalen Lauf habe ich die Parameter einer realen NVDA-Call-Option verwendet: Basispreis 110 $, implizite Volatilität 46,21 %, Restlaufzeit rund 2 Jahre. Das Modell ergibt einen Optionspreis von 44,73 $. Das ist eine Plausibilitätsprüfung mit echten Marktparametern, keine Validierung gegen eine tatsächlich notierte Prämie, weil keine vergleichbare Notierung verfügbar war.'
      }
    ],
    highlights: ['ARIMA(1,1,1) und Facebook Prophet im direkten Vergleich', 'RMSE: Prophet 6,25, ARIMA 22,21', 'Monte-Carlo-Simulation von Kurspfaden (GBM)', 'Europäischer Call, bewertet mit realen Marktparametern'],
    github: 'https://github.com/mosama-khan/nvidia-time-series-forecasting'
  },
  4: {
    number: '04',
    title: 'CAPM- & Fama-French-Faktoranalyse – Euronext 100',
    tags: ['Python', 'CAPM', 'Fama-French', 'OLS-Regression', 'Asset Pricing', 'Euronext'],
    overview: 'Eine empirische Asset-Pricing-Studie: CAPM und Fama-French-Dreifaktorenmodell, angewendet auf fünf Aktien des Euronext 100 über fünf Jahre (Nov. 2020 bis Nov. 2025). Untersucht wurden ING Groep (Banken), Kering (Luxusgüter), Thales (Verteidigung & Luftfahrt), Galp Energia (Energie) und Ipsen (Pharma). Per OLS-Regression werden die Faktorladungen geschätzt, die Erklärungskraft beider Modelle verglichen und das Exposure jeder Aktie gegenüber Markt-, Size- und Value-Faktor bestimmt.',
    sections: [
      {
        heading: 'CAPM-Schätzung',
        body: 'Grundlage sind tägliche bereinigte Schlusskurse von Yahoo Finance, gemessen am Euronext-100-Index (^N100), bei einem angenommenen risikofreien Zins von 3 % p. a. Das CAPM wurde per OLS-Regression der Überrenditen auf die Marktrisikoprämie geschätzt. Für jede Aktie ergeben sich daraus Beta und Jensens Alpha.'
      },
      {
        heading: 'Fama-French-Dreifaktorenmodell',
        body: 'Im zweiten Schritt wurden die Renditen jeder Aktie auf die drei Fama-French-Faktoren regressiert: Marktrisikoprämie, SMB (Size) und HML (Value). Die Faktordaten stammen aus der Kenneth French Data Library. Geprüft wurde, ob Size- und Value-Exposure die Renditen über das Markt-Beta hinaus erklären.'
      },
      {
        heading: 'Ergebnisse & Einordnung',
        body: 'Für jede der fünf Aktien wurden Faktorladungen, R² und p-Werte zwischen CAPM und Fama-French-Modell verglichen. Die Ergebnisse habe ich vor dem Hintergrund der etablierten Asset-Pricing-Theorie eingeordnet und mit Blick auf die Effizienz europäischer Märkte sowie die Persistenz von Faktorprämien in entwickelten Aktienmärkten diskutiert.'
      }
    ],
    highlights: ['5 Euronext-100-Aktien aus 4 Sektoren', 'OLS-Regression für CAPM & Fama-French', 'Schätzung von Jensens Alpha', 'Faktordaten von Kenneth French (SMB, HML)'],
    github: 'https://github.com/mosama-khan/capm-fama-french-euronext'
  }
};
