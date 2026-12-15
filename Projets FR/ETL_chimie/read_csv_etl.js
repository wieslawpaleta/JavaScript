// IMPORTATION DES OUTILS (도구 가져오기)
const fs = require('fs'); // Importe le module 'fs' (File System) pour lire les fichiers sur l'ordinateur (컴퓨터의 파일을 읽기 위해 'fs'(파일 시스템) 모듈을 가져옵니다)

// 1. EXTRACT : Lire et convertir le fichier CSV (1. 추출 : CSV 파일 읽기 및 변환하기)
function extractFromCSV(filePath) { // Déclare une fonction qui prend le chemin du fichier en entrée (파일 경로를 입력으로 받는 함수를 선언합니다)
  
  // Lit tout le contenu du fichier texte en format UTF-8 (accents/caractères spéciaux) (UTF-8 형식(특수문자 포함)으로 텍스트 파일의 전체 내용을 읽습니다)
  const fileContent = fs.readFileSync(filePath, 'utf-8'); // Stocke tout le texte du CSV dans une seule chaîne de caractères (CSV의 모든 텍스트를 하나의 문자열에 저장합니다)
  
  // Découpe le texte à chaque saut de ligne ('\n') pour créer un tableau de lignes (줄바꿈('\n')마다 텍스트를 잘라 줄들의 배열을 만듭니다)
  const lines = fileContent.trim().split('\n'); // .trim() enlève les espaces vides à la fin, .split() découpe (.trim()은 끝의 빈 공백을 제거하고, .split()은 자릅니다)
  
  // Enlève la première ligne (les titres : id,tempC,ph,status) avec .slice(1) (.slice(1)을 사용해 첫 번째 줄(제목: id,tempC,ph,status)을 제거합니다)
  const dataLines = lines.slice(1); // Garde uniquement les lignes à partir de l'index 1 (la deuxième ligne) (인덱스 1(두 번째 줄)부터의 줄들만 남깁니다)

  // Transforme chaque ligne de texte en un objet JavaScript propre (각 텍스트 줄을 깔끔한 JavaScript 객체로 변환합니다)
  const parsedData = dataLines.map(line => { // Parcourt chaque ligne de données une par une (데이터의 각 줄을 하나씩 순회합니다)
    const columns = line.split(','); // Découpe la ligne à chaque virgule pour séparer les colonnes (열을 분리하기 위해 쉼표마다 줄을 자릅니다)
    
    // Si la colonne température (index 1) est vide "", on met null, sinon on convertit le texte en nombre (온도 열(인덱스 1)이 비어있으면("") null을 넣고, 아니면 텍스트를 숫자로 변환합니다)
    const parsedTemp = columns[1] === '' ? null : Number(columns[1]); // Number() transforme "25" (texte) en 25 (nombre) (Number()는 "25"(텍스트)를 25(숫자)로 바꿉니다)
    
    return { // Retourne l'objet structuré pour cette ligne (이 줄에 대한 구조화된 객체를 반환합니다)
      id: columns[0].trim(), // Première colonne (index 0) : l'ID du réacteur (첫 번째 열(인덱스 0): 반응기 ID)
      tempC: parsedTemp, // Deuxième colonne (index 1) : la température convertie en nombre (두 번째 열(인덱스 1): 숫자로 변환된 온도)
      ph: Number(columns[2]), // Troisième colonne (index 2) : le pH converti en nombre (세 번째 열(인덱스 2): 숫자로 변환된 pH)
      status: columns[3].trim() // Quatrième colonne (index 3) : le statut nettoyé des espaces invisibles (네 번째 열(인덱스 3): 보이지 않는 공백이 제거된 상태)
    }; // Ferme l'objet retourné (반환되는 객체를 닫습니다)
  }); // Ferme la fonction .map() (.map() 함수를 닫습니다)

  return parsedData; // Renvoie le tableau d'objets prêt pour l'étape TRANSFORM (TRANSFORM 단계에 사용할 준비가 된 객체 배열을 반환합니다)
} // Ferme la fonction extractFromCSV (extractFromCSV 함수를 닫습니다)

// 2. TRANSFORM (Même fonction que précédemment) (2. 변환 - 이전과 동일한 함수)
function processChemicalData(data) { // Déclare la fonction de nettoyage et calcul (정제 및 계산 함수를 선언합니다)
  return data // Retourne directement le résultat des opérations chaînées (연결된 작업의 결과를 직접 반환합니다)
    .filter(row => row.tempC !== null && row.tempC > -273.15 && row.ph >= 0 && row.ph <= 14) // Filtre les lignes valides en une seule condition (하나의 조건으로 유효한 줄을 걸러냅니다)
    .map(row => ({ // Transforme chaque ligne valide en nouvel objet (각 유효한 줄을 새 객체로 변환합니다)
      reactorId: row.id, // Copie l'ID (ID를 복사합니다)
      temperatureK: Number((row.tempC + 273.15).toFixed(2)), // Convertit en Kelvin et arrondit à 2 décimales (켈빈으로 변환하고 소수점 둘째 자리까지 반올림합니다)
      phLevel: row.ph, // Copie le pH (pH를 복사합니다)
      alert: row.ph < 4.0 ? "DANGER: ACIDE" : "NORMAL" // Définit le niveau d'alerte (경고 수준을 정의합니다)
    })); // Ferme le .map() (.map()을 닫습니다)
} // Ferme la fonction processChemicalData (processChemicalData 함수를 닫습니다)

// 3. LOAD (Affichage dans la console) (3. 적재 - 콘솔에 출력)
function loadToDashboard(cleanData) { // Déclare la fonction d'affichage (출력 함수를 선언합니다)
  console.table(cleanData); // Affiche les données sous forme d'un beau tableau dans la console ! (콘솔에 데이터를 예쁜 표 형태로 출력합니다!)
} // Ferme la fonction loadToDashboard (loadToDashboard 함수를 닫습니다)

// EXÉCUTION COMPLÈTE DU PIPELINE (전체 파이프라인 실행)
const rawDataFromFile = extractFromCSV('./capteurs.csv'); // 1. Extrait les données depuis le fichier CSV (1. CSV 파일에서 데이터를 추출합니다)
const cleanData = processChemicalData(rawDataFromFile); // 2. Nettoie et transforme les données (2. 데이터를 정제하고 변환합니다)
loadToDashboard(cleanData); // 3. Affiche le résultat final en tableau (3. 최종 결과를 표로 출력합니다)