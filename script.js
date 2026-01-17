        let turni = new Map();

        function stampa(testo, tipo) {
            let paragrafo = document.createElement('p');
            if (tipo) paragrafo.className = tipo;
            paragrafo.textContent = testo;
            document.getElementById('risultato').appendChild(paragrafo);
        }

        function pulisci() {
            document.getElementById('risultato').innerHTML = '';
        }

        function aggiungiTurno() {
            pulisci();
            let orario = document.getElementById('orario').value.trim();
            let inputStudenti = document.getElementById('studenti').value.trim();
            
            if (!orario) {
                stampa('Errore: inserisci un orario');
                return;
            }
            if (!inputStudenti) {
                stampa('Errore: inserisci almeno uno studente');
                return;
            }
            if (turni.has(orario)) {
                stampa('Errore: turno già esistente');
                return;
            }
            
            let arrayStudenti = inputStudenti.split(',').map(studente => studente.trim()).filter(studente => studente);
            if (arrayStudenti.length == 0) {
                stampa('Errore: nessuno studente valido');
                return;
            }
            
            turni.set(orario, arrayStudenti);
            stampa('Turno ' + orario + ' creato con ' + arrayStudenti.length + ' studenti');
            document.getElementById('orario').value = '';
            document.getElementById('studenti').value = '';
        }

        function mostraTurni() {
            pulisci();
            if (turni.size == 0) {
                stampa('Errore: nessun turno presente');
                return;
            }
            
            stampa('Elenco turni:');
            for (let [orario, arrayStudenti] of turni) {
                stampa(orario + ': ' + arrayStudenti.join(', '));
            }
        }

        function mostraStats() {
            pulisci();
            if (turni.size == 0) {
                stampa('Errore: nessun turno presente');
                return;
            }
            
            let totaleStudenti = 0;
            for (let arrayStudenti of turni.values()) {
                totaleStudenti = totaleStudenti + arrayStudenti.length;
            }
            
            stampa('Numero turni: ' + turni.size);
            stampa('Totale studenti: ' + totaleStudenti);
        }

        function cercaStudente() {
            pulisci();
            let codiceStudente = document.getElementById('cerca').value.trim();
            if (!codiceStudente) {
                stampa('Errore: inserisci un codice studente');
                return;
            }
            
            for (let [orario, arrayStudenti] of turni) {
                if (arrayStudenti.includes(codiceStudente)) {
                    stampa(codiceStudente + ' trovato nel turno ' + orario);
                    return;
                }
            }
            stampa('Errore: studente ' + codiceStudente + ' non trovato');
        }

        function aggiungiStudente() {
            pulisci();
            let orario = document.getElementById('turnoOp').value.trim();
            let codiceStudente = document.getElementById('studenteOp').value.trim();
            
            if (!orario) {
                stampa('Errore: inserisci un orario');
                return;
            }
            if (!codiceStudente) {
                stampa('Errore: inserisci un codice studente');
                return;
            }
            if (!turni.has(orario)) {
                stampa('Errore: turno non esistente');
                return;
            }
            
            for (let [orarioTurno, arrayStudenti] of turni) {
                if (arrayStudenti.includes(codiceStudente)) {
                    stampa('Errore: ' + codiceStudente + ' già presente nel turno ' + orarioTurno);
                    return;
                }
            }
            
            let arrayStudenti = turni.get(orario);
            arrayStudenti.push(codiceStudente);
            stampa(codiceStudente + ' aggiunto al turno ' + orario);
        }

        function rimuoviStudente() {
            pulisci();
            let orario = document.getElementById('turnoOp').value.trim();
            let codiceStudente = document.getElementById('studenteOp').value.trim();
            
            if (!orario) {
                stampa('Errore: inserisci un orario');
                return;
            }
            if (!codiceStudente) {
                stampa('Errore: inserisci un codice studente');
                return;
            }
            if (!turni.has(orario)) {
                stampa('Errore: turno non esistente');
                return;
            }
            
            let arrayStudenti = turni.get(orario);
            let indicePosizione = arrayStudenti.indexOf(codiceStudente);
            
            if (indicePosizione == -1) {
                stampa('Errore: ' + codiceStudente + ' non presente nel turno ' + orario);
                return;
            }
            arrayStudenti.splice(indicePosizione, 1);
            stampa(codiceStudente + ' rimosso dal turno ' + orario);
        }
        
         function turnoMax() {
            pulisci();
            if (turni.size == 0) {
                stampa('Errore: nessun turno presente');
                return;
            }
            
            let orarioMassimo = '';
            let numeroMassimo = 0;
            
            for (let [orario, arrayStudenti] of turni) {
                if (arrayStudenti.length > numeroMassimo) {
                    numeroMassimo = arrayStudenti.length;
                    orarioMassimo = orario;
                }
            }
            stampa('Turno con più studenti: ' + orarioMassimo + ' (' + numeroMassimo + ' studenti)');
        }