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