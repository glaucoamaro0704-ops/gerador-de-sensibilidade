
const appleModelos = [
    // Linha mais recente
    "iPhone 17 Pro Max",
    "iPhone 17 Pro",
    "iPhone 17 Plus",
    "iPhone 17",

    "iPhone 16 Pro Max",
    "iPhone 16 Pro",
    "iPhone 16 Plus",
    "iPhone 16",

    "iPhone 15 Pro Max",
    "iPhone 15 Pro",
    "iPhone 15 Plus",
    "iPhone 15",

    "iPhone 14 Pro Max",
    "iPhone 14 Pro",
    "iPhone 14 Plus",
    "iPhone 14",

    "iPhone 13 Pro Max",
    "iPhone 13 Pro",
    "iPhone 13 Mini",
    "iPhone 13",

    "iPhone 12 Pro Max",
    "iPhone 12 Pro",
    "iPhone 12 Mini",
    "iPhone 12",

    "iPhone 11 Pro Max",
    "iPhone 11 Pro",
    "iPhone 11",

    "iPhone XS Max",
    "iPhone XS",
    "iPhone XR",

    "iPhone X",

    "iPhone 8 Plus",
    "iPhone 8",

    "iPhone 7 Plus",
    "iPhone 7",

    "iPhone 6s Plus",
    "iPhone 6s",

    "iPhone 6 Plus",
    "iPhone 6",

    "iPhone SE (2022)",
    "iPhone SE (2020)",
    "iPhone SE (2016)",

    "iPhone 5s",
    "iPhone 5c",
    "iPhone 5",

    "iPhone 4s",
    "iPhone 4",

    "iPhone 3GS",
    "iPhone 3G",

    "iPhone (1ª geração)",

    "Outro"
];

const samsungModelos = [
  // ===== LINHA S – Mais recentes =====
  "Galaxy S26 Ultra",
  "Galaxy S26+",
  "Galaxy S26",

  "Galaxy S25 Ultra",
  "Galaxy S25+",
  "Galaxy S25",

  "Galaxy S24 Ultra",
  "Galaxy S24+",
  "Galaxy S24",
  "Galaxy S24 FE",

  "Galaxy S23 Ultra",
  "Galaxy S23+",
  "Galaxy S23",
  "Galaxy S23 FE",

  "Galaxy S22 Ultra",
  "Galaxy S22+",
  "Galaxy S22",

  "Galaxy S21 Ultra",
  "Galaxy S21+",
  "Galaxy S21",
  "Galaxy S21 FE",

  "Galaxy S20 Ultra",
  "Galaxy S20+",
  "Galaxy S20",
  "Galaxy S20 FE",

  "Galaxy S10+",
  "Galaxy S10",
  "Galaxy S10e",
  "Galaxy S9+",
  "Galaxy S9",
  "Galaxy S8+",
  "Galaxy S8",

  // ===== LINHA Z – Dobráveis =====
  "Galaxy Z Fold7",
  "Galaxy Z Flip7",

  "Galaxy Z Fold 6",
  "Galaxy Z Flip 6",

  "Galaxy Z Fold 5",
  "Galaxy Z Flip 5",

  "Galaxy Z Fold 4",
  "Galaxy Z Flip 4",

  "Galaxy Z Fold 3",
  "Galaxy Z Flip 3",
  
  "Galaxy Z Fold 2",
  "Galaxy Z Flip",

  // ===== LINHA NOTE – Antigos e importantes =====
  "Galaxy Note 20 Ultra",
  "Galaxy Note 20",
  "Galaxy Note 10+",
  "Galaxy Note 10",
  "Galaxy Note 9",
  "Galaxy Note 8",

  // ===== LINHA A – Intermediários e recentes =====
  "Galaxy A75",
  "Galaxy A74",
  "Galaxy A73",
  "Galaxy A72",
  "Galaxy A71",
  "Galaxy A70",

  "Galaxy A65",
  "Galaxy A56",
  "Galaxy A55",
  "Galaxy A54",
  "Galaxy A53",
  "Galaxy A52",
  "Galaxy A51",
  "Galaxy A50",

  "Galaxy A45 5G",
  "Galaxy A36",
  "Galaxy A35",
  "Galaxy A34",
  "Galaxy A33",
  "Galaxy A32",
  "Galaxy A31",
  "Galaxy A30",

  "Galaxy A26",
  "Galaxy A25",
  "Galaxy A24",
  "Galaxy A23",
  "Galaxy A22",
  "Galaxy A21s",
  "Galaxy A21",
  "Galaxy A20s",
  "Galaxy A20",

  "Galaxy A14",
  "Galaxy A13",
  "Galaxy A12",
  "Galaxy A11",
  "Galaxy A10s",
  "Galaxy A10",

  "Galaxy A9 (2018)", 
  "Galaxy A8+",
  "Galaxy A8",
  "Galaxy A7 (2018)",
  "Galaxy A6+",
  "Galaxy A6",

  // ===== LINHA M – Intermediários mais antigos =====
  "Galaxy M74",
  "Galaxy M54",
  "Galaxy M53",
  "Galaxy M52",
  "Galaxy M51",
  "Galaxy M42",
  "Galaxy M40",
  "Galaxy M36",
  "Galaxy M35",
  "Galaxy M34",
  "Galaxy M33",
  "Galaxy M32",
  "Galaxy M31s",
  "Galaxy M31",
  "Galaxy M30s",
  "Galaxy M30",
  "Galaxy M24",
  "Galaxy M23",
  "Galaxy M22",
  "Galaxy M21s",
  "Galaxy M21",
  "Galaxy M20",
  "Galaxy M14",
  "Galaxy M13",
  "Galaxy M12",
  "Galaxy M11",

  // ===== LINHA J – Antigos populares =====
  "Galaxy J8",
  "Galaxy J7 Prime",
  "Galaxy J7",
  "Galaxy J6",
  "Galaxy J5 Prime",
  "Galaxy J5",
  "Galaxy J4",
  "Galaxy J3",
  "Galaxy J2",
  "Galaxy J1",

  // ===== LINHA C – Antigos =====
  "Galaxy C9 Pro",
  "Galaxy C7 Pro",
  "Galaxy C5 Pro",

  "Outro"
];

const xiaomiModelos = [

    // ===== XIAOMI (LINHA PRINCIPAL) =====
    "Xiaomi 16 Ultra",
    "Xiaomi 16 Pro",
    "Xiaomi 16",

    "Xiaomi 15 Ultra",
    "Xiaomi 15 Pro",
    "Xiaomi 15",

    "Xiaomi 14 Ultra",
    "Xiaomi 14 Pro",
    "Xiaomi 14",
    "Xiaomi 14T Pro",
    "Xiaomi 14T",

    "Xiaomi 13 Ultra",
    "Xiaomi 13 Pro",
    "Xiaomi 13",
    "Xiaomi 13T Pro",
    "Xiaomi 13T",

    "Xiaomi 12S Ultra",
    "Xiaomi 12S Pro",
    "Xiaomi 12S",
    "Xiaomi 12 Pro",
    "Xiaomi 12",
    "Xiaomi 12X",

    "Xiaomi 11 Ultra",
    "Xiaomi 11T Pro",
    "Xiaomi 11T",
    "Xiaomi 11",

    "Xiaomi 10T Pro",
    "Xiaomi 10T",
    "Xiaomi 10",

    "Xiaomi 9T Pro",
    "Xiaomi 9T",
    "Xiaomi 9",
    "Xiaomi 8",

    // ===== REDMI NOTE (Mais recente → antigo) =====
    "Redmi Note 15 Pro+",
    "Redmi Note 15 Pro",
    "Redmi Note 15",

    "Redmi Note 14 Pro+",
    "Redmi Note 14 Pro",
    "Redmi Note 14",

    "Redmi Note 13 Pro+",
    "Redmi Note 13 Pro",
    "Redmi Note 13",

    "Redmi Note 12 Pro+",
    "Redmi Note 12 Pro",
    "Redmi Note 12",

    "Redmi Note 11 Pro+",
    "Redmi Note 11 Pro",
    "Redmi Note 11",

    "Redmi Note 10 Pro",
    "Redmi Note 10",

    "Redmi Note 9 Pro",
    "Redmi Note 9",

    "Redmi Note 8 Pro",
    "Redmi Note 8",

    "Redmi Note 7 Pro",
    "Redmi Note 7",

    // ===== REDMI K =====
    "Redmi K90 Pro",
    "Redmi K90",
    "Redmi K80 Pro",
    "Redmi K80",
    "Redmi K70 Pro",
    "Redmi K70",
    "Redmi K60 Pro",
    "Redmi K60",
    "Redmi K50 Pro",
    "Redmi K50",
    "Redmi K40 Pro",
    "Redmi K40",

    // ===== REDMI NUMÉRICA =====
    "Redmi 14C",
    "Redmi 13C",
    "Redmi 12C",
    "Redmi 11C",
    "Redmi 10C",
    "Redmi 9C",
    "Redmi 8C",
    "Redmi 7C",

    // ===== REDMI A =====
    "Redmi A5",
    "Redmi A4",
    "Redmi A3",
    "Redmi A2",
    "Redmi A1",

    // ===== POCO F =====
    "Poco F8 Pro",
    "Poco F8",
    "Poco F7 Pro",
    "Poco F7",
    "Poco F6 Pro",
    "Poco F6",
    "Poco F5 Pro",
    "Poco F5",
    "Poco F4 GT",
    "Poco F4",
    "Poco F3 GT",
    "Poco F3",

    // ===== POCO X =====
    "Poco X8 Pro",
    "Poco X8",
    "Poco X7 Pro",
    "Poco X7",
    "Poco X6 Pro",
    "Poco X6",
    "Poco X5 Pro",
    "Poco X5",
    "Poco X4 Pro",
    "Poco X4",
    "Poco X3 Pro",
    "Poco X3",

    // ===== POCO M =====
    "Poco M8 Pro",
    "Poco M8",
    "Poco M7 Pro",
    "Poco M6 Pro",
    "Poco M6",
    "Poco M5s",
    "Poco M5",
    "Poco M4 Pro",
    "Poco M4",
    "Poco M3 Pro",
    "Poco M3",

    // ===== POCO C =====
    "Poco C75",
    "Poco C65",
    "Poco C55",
    "Poco C50",

    // ===== MIX (Dobráveis e conceituais) =====
    "Xiaomi Mix Fold 4",
    "Xiaomi Mix Fold 3",
    "Xiaomi Mix Fold 2",
    "Xiaomi Mix Fold",
    "Mi Mix 4",
    "Mi Mix 3",
    "Mi Mix 2S",
    "Mi Mix 2",

    // ===== CIVI =====
    "Xiaomi Civi 5 Pro",
    "Xiaomi Civi 4 Pro",
    "Xiaomi Civi 3",
    "Xiaomi Civi 2",
    "Xiaomi Civi",

    // ===== BLACK SHARK (Gaming) =====
    "Black Shark 7 Pro",
    "Black Shark 7",
    "Black Shark 6 Pro",
    "Black Shark 6",
    "Black Shark 5 Pro",
    "Black Shark 5",
    "Black Shark 4 Pro",

    "Outro"
];

const motorolaModelos = [

    // ===== EDGE (Mais recentes) =====
    "Motorola Edge 50 Ultra",
    "Motorola Edge 50 Pro",
    "Motorola Edge 50 Fusion",
    "Motorola Edge 50",
    "Motorola Edge 50 Neo",

    "Motorola Edge 40 Pro",
    "Motorola Edge 40",
    "Motorola Edge+ (2023)",
    "Motorola Edge+ (2022)",

    "Motorola Edge 30 Ultra",
    "Motorola Edge 30 Pro",
    "Motorola Edge 30",
    "Motorola Edge 20 Pro",
    "Motorola Edge 20",
    "Motorola Edge 20 Lite",

    "Motorola Edge (2021)",
    "Motorola Edge",

    // ===== RAZR (Dobráveis) =====
    "Motorola Razr 50 Ultra",
    "Motorola Razr 50",
    "Motorola Razr 40 Ultra",
    "Motorola Razr 40",
    "Motorola Razr 2023",
    "Motorola Razr 5G",
    "Motorola Razr 2019",

    // ===== MOTO G (Mais recentes → antigos) =====
    "Moto G85",
    "Moto G75",
    "Moto G55",
    "Moto G54",
    "Moto G34",
    "Moto G24 Power",
    "Moto G24",

    "Moto G200",
    "Moto G100",
    "Moto G60s",
    "Moto G60",
    "Moto G40 Fusion",

    "Moto G9 Power",
    "Moto G9 Plus",
    "Moto G9",

    "Moto G8 Power",
    "Moto G8 Plus",
    "Moto G8",
    "Moto G8 Play",

    "Moto G7 Power",
    "Moto G7 Plus",
    "Moto G7",
    "Moto G7 Play",

    "Moto G6 Plus",
    "Moto G6",
    "Moto G6 Play",

    "Moto G5S Plus",
    "Moto G5S",
    "Moto G5 Plus",
    "Moto G5",

    "Moto G4 Plus",
    "Moto G4 Play",
    "Moto G4",

    // ===== MOTO X =====
    "Moto X30 Pro",
    "Moto X30",
    "Moto X4",
    "Moto X Style",
    "Moto X Play",
    "Moto X (1ª geração)",

    // ===== MOTO Z =====
    "Moto Z4",
    "Moto Z3 Play",
    "Moto Z3",
    "Moto Z2 Force",
    "Moto Z2 Play",
    "Moto Z Force",
    "Moto Z Play",
    "Moto Z",

    // ===== MOTO E =====
    "Moto E40",
    "Moto E32",
    "Moto E30",
    "Moto E20",
    "Moto E7 Plus",
    "Moto E7 Power",
    "Moto E7",
    "Moto E6 Plus",
    "Moto E6",
    "Moto E5 Plus",
    "Moto E5",
    "Moto E4 Plus",
    "Moto E4",
    "Moto E3 Power",
    "Moto E3",

    // ===== LINHA ONE =====
    "Motorola One Fusion+",
    "Motorola One Fusion",
    "Motorola One Vision",
    "Motorola One Zoom",
    "Motorola One Macro",
    "Motorola One Power",
    "Motorola One",

    // ===== LINHA C =====
    "Moto C Plus",
    "Moto C",

    "Outro"
];

const asusModelos = [

    // ===== ROG PHONE (mais recentes) =====
    "Asus ROG Phone 8 Pro Edition",
    "Asus ROG Phone 8 Pro",
    "Asus ROG Phone 8",

    "Asus ROG Phone 7 Ultimate",
    "Asus ROG Phone 7",
    "Asus ROG Phone 6D Ultimate",
    "Asus ROG Phone 6D",
    "Asus ROG Phone 6 Pro",
    "Asus ROG Phone 6",

    "Asus ROG Phone 5s Pro",
    "Asus ROG Phone 5s",
    "Asus ROG Phone 5 Ultimate",
    "Asus ROG Phone 5 Pro",
    "Asus ROG Phone 5",

    "Asus ROG Phone 3",
    "Asus ROG Phone 2",
    "Asus ROG Phone",

    // ===== ZENFONE (linha principal) =====
    "Asus Zenfone 10",
    "Asus Zenfone 9",
    "Asus Zenfone 8 Flip",
    "Asus Zenfone 8",

    "Asus Zenfone 7 Pro",
    "Asus Zenfone 7",
    "Asus Zenfone 6",

    "Asus Zenfone 5Z",
    "Asus Zenfone 5",

    "Asus Zenfone 4 Pro",
    "Asus Zenfone 4",

    // ===== ZENFONE MAX =====
    "Asus Zenfone Max Pro M2",
    "Asus Zenfone Max Pro M1",
    "Asus Zenfone Max M2",
    "Asus Zenfone Max M1",
    "Asus Zenfone Max Plus (M1)",

    // ===== ZENFONE 3 =====
    "Asus Zenfone 3 Deluxe",
    "Asus Zenfone 3 Zoom",
    "Asus Zenfone 3 Max",
    "Asus Zenfone 3",
    "Asus Zenfone 3 Laser",

    // ===== ZENFONE 2 =====
    "Asus Zenfone 2 Deluxe",
    "Asus Zenfone 2 Laser",
    "Asus Zenfone 2",

    // ===== OUTROS MODELOS REAIS =====
    "Asus Zenfone Selfie",
    "Asus Zenfone Zoom",
    "Asus Zenfone Go",
    "Asus Zenfone Live",
    "Asus Zenfone AR",

    // ===== PRIMEIRA GERAÇÃO =====
    "Asus Zenfone 1",

    "Outro"
];

const realmeModelos = [

    // ===== GT (mais recentes) =====
    "Realme GT 6",
    "Realme GT 6T",
    "Realme GT 5 Pro",
    "Realme GT 5",
    "Realme GT Neo 6",
    "Realme GT Neo 6 SE",
    "Realme GT Neo 5",
    "Realme GT Neo 5 SE",
    "Realme GT Neo 3T",
    "Realme GT Neo 3",
    "Realme GT Neo 2",
    "Realme GT 2 Pro",
    "Realme GT 2",
    "Realme GT Master Edition",
    "Realme GT",

    // ===== Number Series (12 → 3) =====
    "Realme 12 Pro+",
    "Realme 12 Pro",
    "Realme 12+",
    "Realme 12",
    "Realme 11 Pro+",
    "Realme 11 Pro",
    "Realme 11",
    "Realme 11 5G",
    "Realme 10 Pro+",
    "Realme 10 Pro",
    "Realme 10",
    "Realme 9 Pro+",
    "Realme 9 Pro",
    "Realme 9i",
    "Realme 9",
    "Realme 8 Pro",
    "Realme 8 5G",
    "Realme 8",
    "Realme 8i",
    "Realme 7 Pro",
    "Realme 7",
    "Realme 7i",
    "Realme 6 Pro",
    "Realme 6",
    "Realme 6i",
    "Realme 5 Pro",
    "Realme 5",
    "Realme 5s",
    "Realme 3 Pro",
    "Realme 3",
    "Realme 3i",

    // ===== Narzo =====
    "Realme Narzo 60 Pro",
    "Realme Narzo 60",
    "Realme Narzo 50 Pro 5G",
    "Realme Narzo 50",
    "Realme Narzo 30 Pro",
    "Realme Narzo 30",
    "Realme Narzo 20 Pro",
    "Realme Narzo 20",
    "Realme Narzo 10A",
    "Realme Narzo 10",

    // ===== C Series =====
    "Realme C67",
    "Realme C65",
    "Realme C55",
    "Realme C53",
    "Realme C51",
    "Realme C35",
    "Realme C31",
    "Realme C25Y",
    "Realme C25s",
    "Realme C25",
    "Realme C21Y",
    "Realme C21",

    // ===== X Series =====
    "Realme X50 Pro 5G",
    "Realme X50",
    "Realme X3 SuperZoom",
    "Realme X3",
    "Realme X2 Pro",
    "Realme X2",
    "Realme X",
    "Realme XT",

    // ===== Q Series =====
    "Realme Q5 Pro",
    "Realme Q5",
    "Realme Q3 Pro",
    "Realme Q3",
    "Realme Q2 Pro",
    "Realme Q2",

    // ===== V Series =====
    "Realme V25",
    "Realme V15",
    "Realme V11",
    "Realme V5",
    "Realme V3",

    // ===== Outros antigos =====
    "Realme U1",

    "Outro"
];

const huaweiModelos = [];

const lgModelos = [];

const sonyModelos = [];

const infinixModelos = [];

const modelosPorMarca = {
  Apple: appleModelos,
  Samsung: samsungModelos,
  Xiaomi: xiaomiModelos,
  Motorola: motorolaModelos,
  Asus: asusModelos,
  Realme: realmeModelos,
  Huawei: huaweiModelos,
  LG: lgModelos,
  Sony: sonyModelos,
  Infinix: infinixModelos
};

function getModel() {
    const marcaSelect = document.getElementById("marca");
    const modeloSelect = document.getElementById("modelo");

    const marcaValue = marcaSelect.value;


    modeloSelect.innerHTML = '<option value"">Selecione o modelo 2</option>';
    console.log(marcaValue);
    if(marcaSelect) {
        const modelos = modelosPorMarca[marcaValue];

        modelos.forEach(element => {
            console.log(element);
            const option = document.createElement("option");
            option.value = element;
            option.textContent = element;
            modeloSelect.appendChild(option);
        });
    }
}
