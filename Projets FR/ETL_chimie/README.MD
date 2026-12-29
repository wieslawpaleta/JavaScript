# Pipeline ETL de Capteurs Chimiques (JavaScript / Node.js)
# 화학 센서 ETL 파이프라인 (JavaScript / Node.js)

> **FR :** Projet portfolio Data Engineering simulant l'extraction, le nettoyage, l'agrégation et l'export multi-formats de mesures issues de réacteurs chimiques.  
> **KO :** 화학 반응기 측정값의 추출, 정제, 집계 및 다중 형식 내보내기를 시뮬레이션하는 데이터 엔지니어링 포트폴리오 프로젝트입니다.

---

## Architecture du Projet / 프로젝트 구조

```text
ETL_chimie/
├── capteurs.csv            # Données brutes d'entrée (avec erreurs volontaires) / 원본 입력 데이터(의도적 오류 포함)
├── safe_etl.js             # Pipeline ETL principal avec gestion d'erreurs / 오류 처리가 포함된 메인 ETL 파이프라인
├── rapport_chimique.json   # Rapport structuré (mesures nettoyées + moyennes) / 구조화 보고서(정제 데이터 + 평균)
├── rapport_chimique.csv    # Export tabulaire prêt pour Excel / BI / Excel·BI용 표 형태 내보내기
└── README.md               # Documentation bilingue / 이중 언어 문서
```

---

## Fonctionnalités / 주요 기능

* **Extract (추출) :** Lecture sécurisée de `capteurs.csv` avec `fs`, gestion des sauts de ligne Windows/Unix, ignorer des lignes vides et validation des colonnes/nombres.
* **Transform (변환) :**
  * Filtrage des valeurs physiquement impossibles (ex. `tempC <= -273.15`, `null`, pH hors `[0, 14]`).
  * Conversion Celsius → Kelvin arrondie à 2 décimales.
  * Détection d'alertes acides (`pH < 4.0` → `DANGER: ACIDE`).
  * Agrégation par réacteur (`.reduce()`) : température moyenne en Kelvin et nombre de mesures valides.
* **Load (적재) :**
  * Affichage console (`console.table`).
  * Export JSON (`rapport_chimique.json`) et CSV échappé (`rapport_chimique.csv`).
* **Fiabilité (안정성) :** Bloc `try / catch` global, messages d'erreur explicites et `process.exitCode = 1` en cas d'échec.

---

## Prérequis & Exécution / 사전 요구사항 및 실행

1. Installer **Node.js** (version LTS recommandée).
2. Ouvrir un terminal dans le dossier `ETL_chimie` / `ETL_chimie` 폴더에서 터미널 열기.
3. Lancer le pipeline / 파이프라인 실행 :

```bash
node safe_etl.js
```

---

## Exemple de Données d'Entrée (`capteurs.csv`) / 입력 데이터 예시

```csv
id,tempC,ph,status
REACTOR_A,25,7.0,OK
REACTOR_B,-500,6.5,ERR
REACTOR_A,85,2.1,OK
REACTOR_C,,7.4,MISSING
```

---

## Compétences Démontrées / 보여줄 수 있는 역량

* **FR :** ETL, data quality checks, `GROUP BY`-like aggregation en JavaScript, sérialisation JSON/CSV, gestion d'erreurs orientée automatisation.
* **KO :** ETL, 데이터 품질 검증, JavaScript 기반 `GROUP BY`식 집계, JSON/CSV 직렬화, 자동화 친화적 오류 처리.
