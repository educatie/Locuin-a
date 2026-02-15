const courseData = [
    {
        id: 0,
        title: "Obiective operaționale",
        content: `
            <h2>Obiectivele lecției</h2>
            <p>La sfârșitul lecției, elevii vor fi capabili:</p>
            <ul>
                <li>să identifice și să descrie cel puțin două tipuri principale de locuințe (de exemplu, individuală și colectivă)</li>
                <li>să enumere și să explice patru funcții principale ale unei locuințe (adăpost, relaxare, studiu, biologice, depozitare, circulatie) in baza materialului video prezentat</li>
                <li>să analizeze o schemă funcțională a unei locuințe in baza imaginilor</li>
                <li>sa proiecteze o schemă funcțională pentru o locuință imaginară, luând în considerare nevoile specifice ale locatarilor.</li>
                <li>să compare avantajele și dezavantajele diferitelor tipuri de locuințe</li>
            </ul>
        `,
        quiz: []
    },
    {
        id: 1,
        title: "Capitolul 1: Locuința - Introducere",
        content: `
            <h2>Definiția locuinței</h2>
            <div class="definition-box">
                <p>Locuința este o construcţie alcătuită din una sau mai multe încăperi (camere), cu dotările și utilitățile necesare, care îndeplinește condițiile de locuit ale unei persoane sau familii.</p>
                <p>În funcție de materialele utilizate în construcții, suprafața, numărul încăperilor, întinderea pe orizontală și verticală, locuințele sunt diferite.</p>
            </div>
            
            <div class="image-placeholder">
                <img src="locuinta.JPG" alt="Imagine reprezentativă locuință" style="max-width: 100%; border-radius: 8px;">
            </div>



            <p>Locuinţa este alcătuită din mai multe zone funcționale:</p>
            <ul>
                <li>a. zona de circulație între spațiile interioare (vestibulul/holul);</li>
                <li>b. zona activităţilor zilnice (camera de zi/sufrageria/livingul);</li>
                <li>c. zona de preparare și servire a mesei (bucătăria);</li>
                <li>d. zona de odihnă, studiu (dormitorul, camera şcolarului);</li>
                <li>e. zona de igienă personală (baia, sauna);</li>
                <li>f. zona de depozitare (debaraua, cămara).</li>
            </ul>
        `,
        quiz: []
    },
    {
        id: 2,
        title: "Capitolul 2: Tipuri de locuințe",
        content: `
            <h2>Clasificarea locuințelor</h2>
            <p>Conform materialului studiat, locuințele se clasifică astfel:</p>

            <h3>1. Locuințe individuale</h3>
            <p>Sunt construcții destinate locuirii de către o singură familie (case, vile).</p>
            

            
            <div class="gallery-grid">
                <div class="gallery-item">
                    <img src="individuale.JPG" alt="Locuințe individuale" style="max-width: 100%; border-radius: 8px;">
                    <p>Locuințe individuale</p>
                </div>
                <div class="gallery-item">
                    <img src="duplex.JPG" alt="Locuințe tip Duplex" style="max-width: 100%; border-radius: 8px;">
                    <p>Locuințe tip Duplex</p>
                </div>
                <div class="gallery-item">
                    <img src="insiruite.JPG" alt="Locuințe înșiruite" style="max-width: 100%; border-radius: 8px;">
                    <p>Locuințe înșiruite</p>
                </div>
            </div>

            <h3>2. Locuințe colective</h3>
            <p>Sunt clădiri cu mai multe apartamente (blocuri), unde locuiesc mai multe familii care împart spații comune (scara, intrarea).</p>
            <div class="gallery-item">
                <img src="colective.JPG" alt="Locuințe colective" style="max-width: 100%; border-radius: 8px;">
                <p>Locuințe colective (Blocuri)</p>
            </div>

            <h3>3. Alte categorii</h3>
            <ul>
                <li>Case de vacanță</li>
                <li>Cămine/Internate</li>
            </ul>
        `,
        quiz: []
    },
    {
        id: 3,
        title: "Capitolul 3: Compartimentare și scheme funcționale",
        content: `
            <h2>Zonificarea funcțională</h2>
            <p>Locuința cuprinde trei zone principale:</p>

            <div class="zoning-grid">
                <div class="zone-card day-zone">
                    <h3>🌞 Zona de zi</h3>
                    <p>Cuprinde încăperile pentru activități diurne:</p>
                    <ul>
                        <li>Camera de zi</li>
                        <li>Locul de luat masa</li>
                        <li>Bucătăria</li>
                    </ul>
                </div>
                <div class="zone-card night-zone">
                    <h3>🌙 Zona de noapte</h3>
                    <p>Cuprinde încăperile pentru odihnă:</p>
                    <ul>
                        <li>Dormitoare</li>
                        <li>Băi</li>
                    </ul>
                </div>
                <!-- Zona 3: Legaturi si Anexe -->
                <div class="zone-card link-zone" style="background: linear-gradient(135deg, #e0f7fa, #b2ebf2); color: #333;">
                    <h3 style="color: #00796b;">🔗 Zona de legătură</h3>
                    <p>Cuprinde spațiile de circulație și depozitare:</p>
                    <ul>
                        <li>Holuri și Vestibul</li>
                        <li>Scări interioare</li>
                        <li>Debarale și Cămare</li>
                        <li>Balcoane</li>
                    </ul>
                </div>
                <!-- Zona 4: Functiile Locuintei -->
                <div class="zone-card functions-zone" style="background: linear-gradient(135deg, #f3e5f5, #e1bee7); color: #4a148c;">
                    <h3 style="color: #4a148c; border-bottom: 2px solid rgba(74, 20, 140, 0.3);">📋 Funcțiile locuinței</h3>
                    <ul>
                        <li>adăpostire</li>
                        <li>destindere şi primirea oaspeţilor</li>
                        <li>dormit</li>
                        <li>studiu</li>
                        <li>prepararea hranei, servirea mesei</li>
                        <li>igienă personală</li>
                        <li>depozitare</li>
                        <li>circulaţie între spaţiile interioare</li>
                    </ul>
                </div>
            </div>



            <h2>Tipuri de compartimentare și grade de confort</h2>
            <p>După suprafață, dotări, finisaje, locuințele au un anumit grad de confort:</p>
            <ul>
                <li><strong>Confort I:</strong> locuințele decomandate, spațioase.</li>
                <li><strong>Confort II:</strong> locuințele semidecomandate, destul de spațioase.</li>
                <li><strong>Confort III:</strong> locuințele nedecomandate fără hol, fără balcon, mai puțin spațioase.</li>
            </ul>

            <p>În funcție de modul de acces în camere, apartamentele pot fi:</p>

            <h3>1. Locuință decomandată</h3>
            <p>(Toate camerele au acces din hol, fără a trece prin alta).</p>
            <!-- Sursa a/b/c eliminată fiind redundanta -->
            <img src="locuintadecomandata.JPG" alt="Exemplu locuință decomandată" style="max-width: 100%; border-radius: 8px;">

            <h3>2. Locuință semidecomandată</h3>
            <p>(Există trecere prin camera de zi pentru a ajunge la un dormitor).</p>
            <img src="locuintasemidecomandata.JPG" alt="Exemplu locuință semidecomandată" style="max-width: 100%; border-radius: 8px;">

            <h3>3. Locuință nedecomandată (Comandată)</h3>
            <p>(Trecere dintr-o cameră în alta).</p>
            <!-- Eliminat redundant -->
            <img src="locuintacomandata.JPG" alt="Exemplu locuință comandată" style="max-width: 100%; border-radius: 8px;">

            <h2>Schema funcțională</h2>
            <p>Schema funcţională reprezintă grafic modul de dispunere a încăperilor în cadrul locuinței, legătura dintre ele, fără a oferi informații despre dimensiuni și dotări. Aceasta ilustrează numărul de încăperi și dispunerea lor în locuință.</p>
            
            <div class="schema-container">
                <h3>Diagrame ale relațiilor funcționale</h3>
                <div class="gallery-grid">
                    <div class="gallery-item">
                        <img src="schemafunctionaladecomandate.JPG" alt="Schema Decomandată" style="max-width: 100%; border-radius: 8px;">
                        <p>Schema funcțională - Decomandat</p>
                    </div>
                     <div class="gallery-item">
                        <img src="schemafunctionalacomandate.JPG" alt="Schema Comandată" style="max-width: 100%; border-radius: 8px;">
                        <p>Schema funcțională - Comandat</p>
                    </div>
                    <div class="gallery-item">
                        <img src="schemafunctionalanedecomandate.JPG" alt="Schema Nedecomandată" style="max-width: 100%; border-radius: 8px;">
                        <p>Schema funcțională - Nedecomandat</p>
                    </div>
                </div>
            </div>
        `,
        quiz: []
    },
    {
        id: 4,
        title: "Povestea sufrageriei - Știați că?",
        content: `
            <h2>Povestea sufrageriei</h2>
            <div class="did-you-know">
                <h3>💡 Știați că?</h3>
                <p>Sufrageria are o istorie fascinantă de-a lungul timpului.</p>
                <img src="sufrageria.JPG" alt="Povestea sufrageriei" style="max-width: 100%; border-radius: 8px; margin-top: 15px;">
                
                <div style="margin-top: 20px; text-align: left;">
                    <p><strong>„Sufragerie”</strong> este un derivat românesc secund format de la cuvântul „sufragiu”.</p>
                    <p>„Sufragiu” provine din turcescul „sufraci”, pronunțat aproximativ „sufragí”, cu accentul pe ultima silabă. În limba turcă, terminația „-gi” indică meseria sau ocupația unei persoane (ex: „geamgiu”, „hangiu”).</p>
                    <p>Prin urmare, <strong>„sufraci”</strong> înseamnă persoana care se ocupă de organizarea și servirea unei „sufra”.</p>
                    <p>La originea acestor termeni se află cuvântul persan <strong>„sufra”</strong> (scris în alfabet arab سُفره). În sensul său inițial, „sufra” desemna fața de masă tradițională iraniană – pânza bogat decorată pe care erau așezate mâncărurile.</p>
                    <p>Cu timpul, „sufra” a ajuns să desemneze și momentul social organizat în jurul ei: o combinație de ceremonie, ospăț și întâlnire.</p>
                    <p>Din acest termen turco-iranian, românii au format ulterior <strong>„sufragerie”</strong>, adică încăperea special destinată servirii mesei.</p>
                </div>
                

            </div>
        `,
        quiz: []
    },
    {
        id: 5,
        title: "Test final",
        content: `
            <h2>Verificarea cunoștințelor</h2>
            <p>Ai parcurs lecția! Răspunde la întrebările de mai jos pentru a-ți fixa cunoștințele.</p>
        `,
        quiz: [
            {
                question: "Care dintre următoarele NU este o funcție principală a locuinței?",
                options: ["Funcția de apărare", "Funcția de transport", "Funcția de odihnă", "Funcția economică"],
                correct: 1
            },
            {
                question: "Locuința trebuie să asigure protecție împotriva:",
                options: ["Doar a hoților", "Doar a frigului", "Factorilor naturali și pericolelor", "Zgomotului produs de vecini"],
                correct: 2
            },
            {
                question: "Ce caracteristică au locuințele individuale?",
                options: ["Sunt locuite de mai multe familii", "Au curte proprie și acces direct", "Nu au bucătărie", "Sunt construite doar din lemn"],
                correct: 1
            },
            {
                question: "Blocurile sunt considerate:",
                options: ["Locuințe colective", "Locuințe individuale", "Case de vacanță", "Locuințe provizorii"],
                correct: 0
            },
            {
                question: "Care dintre următoarele încăperi face parte din Zona de noapte?",
                options: ["Bucătăria", "Livingul", "Dormitorul", "Holul de la intrare"],
                correct: 2
            },
            {
                question: "Unde ar trebui poziționată bucătăria într-o schemă funcțională corectă?",
                options: ["Lângă dormitoare", "Cât mai departe de intrare", "Lângă locul de luat masa și accesibilă din hol", "În afara apartamentului"],
                correct: 2
            },
            {
                question: "Ce reprezintă o schemă funcțională?",
                options: ["Planul electric al casei", "Reprezentarea grafică a legăturilor dintre încăperi", "Doar desenul fațadei", "Lista materialelor de construcție"],
                correct: 1
            }
        ]
    }
];
