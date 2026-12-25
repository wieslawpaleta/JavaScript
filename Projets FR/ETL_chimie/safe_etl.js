// IMPORTATION DU MODULE FICHIER (파일 모듈 가져오기)
const fs = require('fs'); // Charge le module 'fs' pour lire et écrire des fichiers sur l'ordinateur (컴퓨터에서 파일을 읽고 쓰기 위해 'fs' 모듈을 불러옵니다)

// 1. EXTRACT : Lire le fichier CSV en toute sécurité (1. 추출 : CSV 파일을 안전하게 읽기)
function extractFromCSV(filePath) { // Déclare la fonction qui lit le fichier CSV (CSV 파일을 읽는 함수를 선언합니다)
  if (!fs.existsSync(filePath)) { // Vérifie si le fichier existe avant de tenter de l'ouvrir (파일을 열기 전에 존재하는지 확인합니다)
    throw new Error(`Fichier CSV introuvable : ${filePath}`); // Déclenche une erreur explicite qui sera attrapée par catch (catch가 잡아낼 명확한 오류를 발생시킵니다)
  } // Ferme le bloc if (if 블록을 닫습니다)

  const fileContent = fs.readFileSync(filePath, 'utf-8'); // Lit le contenu du fichier en UTF-8 (UTF-8로 파일 내용을 읽습니다)
  const lines = fileContent.split(/\r?\n/); // Découpe par ligne en gérant Windows (\r\n) et Linux/Mac (\n) (Windows(\r\n)와 Linux/Mac(\n) 줄바꿈을 모두 처리하며 나눕니다)

  const dataLines = lines // Commence à nettoyer la liste des lignes (줄 목록 정리를 시작합니다)
    .slice(1) // Retire la première ligne (les en-têtes) (첫 번째 줄(헤더)을 제거합니다)
    .filter(line => line.trim() !== ''); // Ignore les lignes vides pour éviter les plantages (오작동을 막기 위해 빈 줄을 무시합니다)

  if (dataLines.length === 0) { // Vérifie qu'il reste au moins une ligne de données (데이터 줄이 최소 한 개 이상 있는지 확인합니다)
    throw new Error('Le fichier CSV ne contient aucune ligne de données.'); // Stoppe avec un message clair si le fichier est vide (파일이 비어 있으면 명확한 메시지로 중단합니다)
  } // Ferme le bloc if (if 블록을 닫습니다)

  return dataLines.map((line, index) => { // Transforme chaque ligne en objet, avec son numéro 'index' (번호 'index'와 함께 각 줄을 객체로 변환합니다)
    const columns = line.split(','); // Coupe la ligne à chaque virgule (쉼표마다 줄을 자릅니다)
    if (columns.length < 4) { // Vérifie qu'il y a bien 4 colonnes attendues (예상한 4개 열이 있는지 확인합니다)
      throw new Error(`Ligne CSV mal formée à l'index ${index + 2} : "${line}"`); // Signale exactement quelle ligne pose problème (문제가 되는 줄 번호를 정확히 알립니다)
    } // Ferme le bloc if (if 블록을 닫습니다)

    const rawTemp = columns[1].trim(); // Nettoie les espaces de la colonne température (온도 열의 공백을 정리합니다)
    const parsedTemp = rawTemp === '' ? null : Number(rawTemp); // Met null si vide, sinon convertit en nombre (비어있으면 null, 아니면 숫자로 변환합니다)
    if (parsedTemp !== null && Number.isNaN(parsedTemp)) { // Vérifie que la température n'est pas un texte illisible (온도가 읽을 수 없는 문자가 아닌지 확인합니다)
      throw new Error(`Température invalide ligne ${index + 2} : "${rawTemp}"`); // Signale une température non numérique (숫자가 아닌 온도를 알립니다)
    } // Ferme le bloc if (if 블록을 닫습니다)

    const parsedPh = Number(columns[2].trim()); // Convertit le pH en nombre après nettoyage (공백 정리 후 pH를 숫자로 변환합니다)
    if (Number.isNaN(parsedPh)) { // Vérifie que le pH est un nombre valide (pH가 유효한 숫자인지 확인합니다)
      throw new Error(`pH invalide ligne ${index + 2} : "${columns[2]}"`); // Signale un pH non numérique (숫자가 아닌 pH를 알립니다)
    } // Ferme le bloc if (if 블록을 닫습니다)

    return { // Retourne l'objet validé pour cette ligne (이 줄에 대해 검증된 객체를 반환합니다)
      id: columns[0].trim(), // Identifiant du réacteur (반응기 ID)
      tempC: parsedTemp, // Température en Celsius ou null (섭씨 온도 또는 null)
      ph: parsedPh, // Valeur numérique du pH (숫자형 pH 값)
      status: columns[3].trim() // Statut nettoyé (정리된 상태)
    }; // Ferme l'objet retourné (반환되는 객체를 닫습니다)
  }); // Ferme la méthode .map() (.map() 메서드를 닫습니다)
} // Ferme la fonction extractFromCSV (extractFromCSV 함수를 닫습니다)

// 2. TRANSFORM : Nettoyer et calculer la moyenne par réacteur (2. 변환 : 데이터 정제 및 반응기별 평균 계산)
function processChemicalData(data) { // Déclare la fonction de transformation (변환 함수를 선언합니다)
  const cleanRows = data // Démarre le filtrage et la conversion (필터링과 변환을 시작합니다)
    .filter(row => row.tempC !== null && row.tempC > -273.15 && row.ph >= 0 && row.ph <= 14) // Garde uniquement les mesures physiquement valides (물리적으로 유효한 측정값만 남깁니다)
    .map(row => ({ // Crée un objet enrichi par mesure (측정값마다 새 객체를 만듭니다)
      reactorId: row.id, // ID du réacteur (반응기 ID)
      temperatureK: Number((row.tempC + 273.15).toFixed(2)), // Conversion en Kelvin arrondie (반올림된 켈빈 온도)
      phLevel: row.ph, // Niveau de pH (pH 수치)
      alert: row.ph < 4.0 ? "DANGER: ACIDE" : "NORMAL" // Alerte acide si pH inférieur à 4 (pH가 4 미만이면 산성 경고)
    })); // Ferme le .map() (.map()을 닫습니다)

  const groupedTemps = cleanRows.reduce((acc, item) => { // Regroupe les températures par réacteur (반응기별로 온도를 묶습니다)
    if (!acc[item.reactorId]) { // Initialise le groupe si c'est la première fois (처음 보는 반응기면 그룹을 초기화합니다)
      acc[item.reactorId] = { sumK: 0, count: 0 }; // Somme et compteur à 0 (합계와 개수를 0으로 설정합니다)
    } // Ferme le bloc if (if 블록을 닫습니다)
    acc[item.reactorId].sumK += item.temperatureK; // Ajoute la température au total (총합에 온도를 더합니다)
    acc[item.reactorId].count += 1; // Incrémente le compteur (개수를 1 늘립니다)
    return acc; // Retourne l'accumulateur (누적 객체를 반환합니다)
  }, {}); // Valeur initiale : objet vide (초기값: 빈 객체)

  const averageByReactor = {}; // Objet qui contiendra les moyennes finales (최종 평균을 담을 객체)
  for (const reactorId in groupedTemps) { // Parcourt chaque réacteur (각 반응기를 순회합니다)
    const { sumK, count } = groupedTemps[reactorId]; // Récupère somme et compteur (합계와 개수를 꺼냅니다)
    averageByReactor[reactorId] = { // Enregistre la moyenne calculée (계산된 평균을 저장합니다)
      averageTempK: Number((sumK / count).toFixed(2)), // Moyenne en Kelvin (켈빈 평균)
      validReadingsCount: count // Nombre de mesures valides (유효 측정 횟수)
    }; // Ferme l'objet du réacteur (반응기 객체를 닫습니다)
  } // Ferme la boucle for...in (for...in 반복문을 닫습니다)

  return { readings: cleanRows, averagesByReactor: averageByReactor }; // Renvoie les mesures et les moyennes (측정값과 평균을 함께 반환합니다)
} // Ferme la fonction processChemicalData (processChemicalData 함수를 닫습니다)


function converrtReadingsToCSV(readings) {
  const headers = ['reactorId', 'temperatureK', 'phLevel', 'alert'];
  const escapeCsvField = value => {
    const str = String(value);
    return /[",\n\r]/.test(str) ? 
  }
}





// 3. LOAD : Sauvegarder le rapport JSON en toute sécurité (3. 적재 : JSON 보고서를 안전하게 저장)
function savePipelineOutput(pipelineResult, outputPath) { // Déclare la fonction de sauvegarde (저장 함수를 선언합니다)
  console.log("=== MOYENNE DE TEMPÉRATURE PAR RÉACTEUR ==="); // Affiche le titre (제목을 출력합니다)
  console.table(pipelineResult.averagesByReactor); // Affiche le tableau des moyennes (평균 표를 출력합니다)

  const jsonOutput = JSON.stringify(pipelineResult, null, 2); // Convertit l'objet en JSON lisible (객체를 읽기 쉬운 JSON으로 변환합니다)
  fs.writeFileSync(outputPath, jsonOutput, 'utf-8'); // Écrit le fichier sur le disque (디스크에 파일을 씁니다)
  console.log(`Rapport complet sauvegardé dans : ${outputPath}`); // Confirme la sauvegarde (저장을 확인합니다)
} // Ferme la fonction savePipelineOutput (savePipelineOutput 함수를 닫습니다)

// 4. RUNNER : Exécution protégée par try / catch (4. 실행기 : try / catch로 보호된 실행)
function runPipeline(inputPath, outputPath) { // Encapsule tout le pipeline dans un bloc sécurisé (전체 파이프라인을 안전한 블록으로 감쌉니다)
  try { // Démarre la zone surveillée pour les erreurs (오류를 감시하는 구간을 시작합니다)
    const rawData = extractFromCSV(inputPath); // Étape 1 : extraction et validation du CSV (1단계: CSV 추출 및 검증)
    const processedData = processChemicalData(rawData); // Étape 2 : nettoyage, conversion et moyennes (2단계: 정제, 변환 및 평균 계산)
    savePipelineOutput(processedData, outputPath); // Étape 3 : affichage et écriture du rapport (3단계: 출력 및 보고서 저장)
  } catch (error) { // Attrape toute erreur survenue dans try (try 안에서 발생한 모든 오류를 잡습니다)
    console.error("[ERREUR PIPELINE]", error.message); // Affiche un message d'erreur clair sur la sortie d'erreur (오류 출력에 명확한 오류 메시지를 표시합니다)
    process.exitCode = 1; // Indique au système que le script a échoué (스크립트가 실패했음을 시스템에 알립니다)
  } // Ferme le bloc catch (catch 블록을 닫습니다)
} // Ferme la fonction runPipeline (runPipeline 함수를 닫습니다)

runPipeline('./capteurs.csv', './rapport_chimique.json'); // Lance le pipeline avec les chemins par défaut (기본 경로로 파이프라인을 실행합니다)
