const bazaGier = [
    ["Minecraft", "Sandboxowy świat zbudowany z sześcianów, w którym Twoim jedynym ograniczeniem jest wyobraźnia. Możesz tu walczyć o przetrwanie albo spokojnie budować epickie zamki. To gra, która udowodniła, że kopanie za diamentami wciąga bardziej niż cokolwiek innego."],
    ["Cyberpunk 2077", "Mroczna gra RPG osadzona w Night City, gigantycznej metropolii przyszłości zdominowanej przez technologię. Wcielasz się w V, najemnika szukającego wszczepu, który skrywa tajemnicę cyfrowej nieśmiertelności. Gra oferuje ogromną wolność wyboru w świecie rządzonym przez korporacje."],
    ["Wiedźmin 3", "Epicka gra RPG, w której wcielasz się w Geralta z Rivii, zawodowego łowcę potworów w świecie dark fantasy. Twoim nadrzędnym celem jest odnalezienie Ciri, przybranej córki, której moc może uratować lub zniszczyć świat. Tytuł ten uznawany jest za arcydzieło dzięki wciągającej fabule."],
    ["League of Legends", "Popularna gra typu MOBA, w której dwie pięcioosobowe drużyny rywalizują o kontrolę nad mapą. Gracze wybierają spośród ponad 160 bohaterów, aby współpracować i ostatecznie zniszczyć bazę wroga. To światowy fenomen e-sportowy łączący akcję ze strategią."],
    ["Counter-Strike 2", "Najnowsza odsłona kultowej strzelanki taktycznej, w której drużyny walczą o zrealizowanie celów lub eliminację przeciwnika. Gra opiera się na realistycznej mechanice strzelania i ścisłej współpracy zespołowej. Nowy silnik graficzny znacząco poprawia wygląd map i fizykę otoczenia."],
    ["Among Us", "Gra o współpracy i zdradzie, w której załoga statku kosmicznego próbuje wykonać zadania. Wśród nich ukryci są oszuści, których celem jest eliminacja pozostałych graczy bez zostania wykrytym. Kluczem do zwycięstwa jest dedukcja, obserwacja i umiejętna manipulacja w trakcie narad."]
];

const bazaCiekawostek = [
    "Czy wiesz, że Minecraft jest wykorzystywany w szkołach do nauki projektowania miast i programowania?",
    "Ciekawostka: Pierwszy automat z grą Pong 'zepsuł się', bo gracze wrzucili do niego tak dużo monet, że mechanizm się zablokował.",
    "Fakt: W Cyberpunk 2077 w Night City można znaleźć ukryte nawiązania do Wiedźmina oraz gry Half-Life.",
    "Czy wiesz, że najdłuższa sesja grania w jedną grę trwała ponad 138 godzin bez przerwy?",
    "Ciekawostka: Kod źródłowy gry Donkey Kong był tak skomplikowany, że nawet jego twórcy bali się go później modyfikować.",
    "Fakt: W grze Wiedźmin 3 istnieje ponad 30 różnych zakończeń, które zależą od Twoich wyborów w trakcie przygody.",
    "Czy wiesz, że PlayStation powstało pierwotnie jako dodatek do konsoli Nintendo, zanim Sony zdecydowało się na własny sprzęt?",
    "Ciekawostka: Najdroższa wyprodukowana gra w historii kosztowała więcej niż niejeden hollywoodzki hit kinowy.",
    "Czy wiesz, że w CS:GO (teraz CS2) niektóre rzadkie skórki do broni są sprzedawane za ponad 100 tysięcy dolarów?",
    "Fakt: Gra 'E.T.' na konsolę Atari była tak słaba, że tysiące jej egzemplarzy zakopano na pustyni w Nowym Meksyku.",
    "Ciekawostka: Imię Mario nadano słynnemu hydraulikowi na cześć właściciela magazynu, który wynajmowało Nintendo.",
    "Czy wiesz, że mapa w grze Minecraft jest teoretycznie kilka razy większa od powierzchni całej Ziemi?",
    "Fakt: Pierwszym e-sportowym turniejem w historii były zawody w grę Spacewar w 1972 roku, a nagrodą była roczna prenumerata magazynu Rolling Stone."
];

window.onload = function() {
    ustawLosoweTlo();
    wylosujCiekawostke();
    renderujGry(bazaGier);
};

function ustawLosoweTlo() {
    const r = Math.floor(Math.random() * 100 + 155); 
    const g = Math.floor(Math.random() * 100 + 155);
    const b = Math.floor(Math.random() * 100 + 155);
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

function wylosujCiekawostke() {
    const elCiekawostka = document.getElementById("tekst-ciekawostki");
    const losowyIndeks = Math.floor(Math.random() * bazaCiekawostek.length);
    elCiekawostka.innerText = bazaCiekawostek[losowyIndeks];
}

function renderujGry(lista) {
    const kontener = document.getElementById("lista-gier");
    kontener.innerHTML = "";

    lista.forEach(gra => {
        const karta = document.createElement("div");
        karta.className = "gra-karta";
        
        karta.innerHTML = `
            <h3>${gra[0]}</h3>
            <p>${gra[1]}</p>
        `;
        
        kontener.appendChild(karta);
    });
}

const poleSzukania = document.getElementById("wyszukiwarka");

poleSzukania.addEventListener("input", function() {
    const fraza = poleSzukania.value.toLowerCase();

    const wyniki = bazaGier.filter(gra => {
        return gra[0].toLowerCase().includes(fraza);
    });
    
    renderujGry(wyniki);
});

const przyciskZaloguj = document.getElementById("przycisk-zaloguj");

przyciskZaloguj.addEventListener("click", function() {
    const inputLogin = document.getElementById("login-uzytkownika");
    const panelLogowania = document.getElementById("panel-logowania");
    const powitanieBox = document.getElementById("powitanie-uzytkownika");
    const tekstPowitania = document.getElementById("tekst-powitania");
    
    const imie = inputLogin.value;

    if (imie.trim() === "") {
        alert("Proszę prawidłowo uzupełnić formularz!");
    } else {
        panelLogowania.classList.add("ukryty");
        powitanieBox.classList.remove("ukryty");
        tekstPowitania.innerText = `Witaj ${imie}! Miłego przeglądania.`;
    }
});