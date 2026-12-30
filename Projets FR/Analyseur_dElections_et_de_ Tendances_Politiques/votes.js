// 1. On crée une liste (un tableau) contenant les données brutes des votes. (1. 투표의 원시 데이터가 들어있는 목록(배열)을 만듭니다.)
const votes = [
    // Chaque ligne est un objet représentant un vote avec le nom du candidat et la ville. (각 줄은 후보자 이름과 도시가 포함된 하나의 투표를 나타내는 객체입니다.)
    { candidat: "Parti A", ville: "Paris" }, // Vote 1 pour Parti A à Paris. (파리에서 A당에 던진 1번 투표)
    { candidat: "Parti B", ville: "Lyon" }, // Vote 2 pour Parti B à Lyon. (리옹에서 B당에 던진 2번 투표)
    { candidat: "Parti A", ville: "Marseille" }, // Vote 3 pour Parti A à Marseille. (마르세유에서 A당에 던진 3번 투표)
    { candidat: "Parti C", ville: "Paris" }, // Vote 4 pour Parti C à Paris. (파리에서 C당에 던진 4번 투표)
    { candidat: "Parti A", ville: "Lyon" }, // Vote 5 pour Parti A à Lyon. (리옹에서 A당에 던진 5번 투표)
    { candidat: "Parti B", ville: "Paris" }, // Vote 6 pour Parti B à Paris. (파리에서 B당에 던진 6번 투표)
    { candidat: "Parti A", ville: "Paris" }, // Vote 7 pour Parti A à Paris. (파리에서 A당에 던진 7번 투표)
    { candidat: "Parti C", ville: "Marseille" } // Vote 8 pour Parti C à Marseille. (마르세유에서 C당에 던진 8번 투표)
]; // Fin de la liste des votes. (투표 목록의 끝)

// 2. On crée une fonction qui va analyser les votes. Une fonction est une boîte qui fait une tâche précise. (2. 투표를 분석할 함수를 만듭니다. 함수는 특정 작업을 수행하는 상자와 같습니다.)
function analyserElection(donnees) { // "donnees" est le nom temporaire de la liste qu'on va lui donner. ("donnees"는 우리가 함수에 넣어줄 목록의 임시 이름입니다.)
    
    // On crée une boîte vide (un objet) pour noter les scores de chaque parti. (각 정당의 점수를 기록할 빈 상자(객체)를 만듭니다.)
    let resultats = {}; // Au début, elle est vide. (처음에는 비어 있습니다.)

    // On compte combien il y a de votes au total en regardant la taille (.length) de la liste. (목록의 크기(.length)를 확인하여 총 투표수가 몇 개인지 셉니다.)
    const totalVotes = donnees.length; // Ici, totalVotes sera égal à 8. (여기서 totalVotes는 8이 됩니다.)

    // On va regarder chaque vote un par un grâce à une boucle "for...of". ("for...of" 반복문을 사용하여 각 투표를 하나씩 살펴볼 것입니다.)
    for (let vote of donnees) { // Pour chaque "vote" dans notre liste "donnees"... (우리 목록 "donnees" 안에 있는 각각의 "vote"에 대하여...)
        
        // On extrait juste le nom du candidat de ce vote et on le met dans une variable. (이 투표에서 후보자 이름만 꺼내어 변수에 넣습니다.)
        let nom = vote.candidat; // Exemple: au premier tour, "nom" vaut "Parti A". (예: 첫 번째 순서에 "nom"은 "Parti A"가 됩니다.)

        // On vérifie si ce parti est DÉJÀ dans notre boîte "resultats". (이 정당이 이미 우리의 "resultats" 상자에 있는지 확인합니다.)
        if (resultats[nom]) { // Si oui (si le parti existe déjà dans la boîte)... (만약 있다면 (상자에 이미 정당이 존재한다면)...)
            resultats[nom] = resultats[nom] + 1; // On ajoute 1 à son score actuel. (현재 점수에 1을 더합니다.)
        } else { // Sinon (si c'est la première fois qu'on voit ce parti)... (그렇지 않다면 (이 정당을 처음 보는 것이라면)...)
            resultats[nom] = 1; // On l'inscrit dans la boîte avec un score de départ de 1. (초기 점수 1점으로 상자에 기록합니다.)
        } // Fin de la condition if/else. (if/else 조건문의 끝)
    } // Fin de la boucle : on a fini de compter tous les votes. (반복문의 끝: 모든 투표를 세는 것이 끝났습니다.)

    // On affiche un titre dans la console pour faire joli. (보기 좋게 콘솔에 제목을 출력합니다.)
    console.log("--- RÉSULTATS DE L'ÉLECTION ---"); // Affiche le texte entre guillemets. (따옴표 안의 텍스트를 화면에 보여줍니다.)

    // On prépare deux variables pour trouver qui est le gagnant. (승자가 누구인지 찾기 위해 두 개의 변수를 준비합니다.)
    let gagnant = ""; // Pour l'instant, on ne connaît pas le nom du gagnant. (지금은 승자의 이름을 모릅니다.)
    let maxVotes = 0; // Pour l'instant, le record de votes est de 0. (지금은 최고 득표 기록이 0입니다.)

    // On va parcourir notre boîte "resultats" qui contient maintenant les totaux. (이제 합계가 들어있는 "resultats" 상자를 훑어볼 것입니다.)
    for (let parti in resultats) { // Pour chaque "parti" dans la boîte "resultats"... ("resultats" 상자 안의 각 "parti"에 대하여...)
        
        // On récupère le nombre de votes de ce parti. (이 정당의 득표수를 가져옵니다.)
        let nombreDeVotes = resultats[parti]; // Par exemple, 4 pour le Parti A. (예를 들어, A당의 경우 4입니다.)

        // On calcule le pourcentage : (votes du parti divisé par total) multiplié par 100. (백분율을 계산합니다: (정당 득표수 / 총 투표수) * 100.)
        let pourcentage = (nombreDeVotes / totalVotes) * 100; // Cela donne par exemple 50. (예를 들어 50이 나옵니다.)

        // On arrondit le pourcentage pour garder seulement 2 chiffres après la virgule (.toFixed(2)). (소수점 이하 2자리만 남기도록 백분율을 반올림합니다(.toFixed(2)).)
        let pourcentagePropre = pourcentage.toFixed(2); // Exemple: "50.00". (예: "50.00")

        // On affiche le résultat pour ce parti dans la console. (이 정당의 결과를 콘솔에 출력합니다.)
        console.log(parti + " : " + nombreDeVotes + " votes (" + pourcentagePropre + "%)"); // Colle les textes et les nombres ensemble. (텍스트와 숫자를 하나로 이어 붙여 보여줍니다.)

        // On vérifie si ce parti a PLUS de votes que notre record actuel (maxVotes). (이 정당이 현재 최고 기록(maxVotes)보다 더 많은 표를 얻었는지 확인합니다.)
        if (nombreDeVotes > maxVotes) { // Si c'est le cas... (만약 그렇다면...)
            maxVotes = nombreDeVotes; // Ce nombre devient le nouveau record. (이 숫자가 새로운 최고 기록이 됩니다.)
            gagnant = parti; // Ce parti devient le nouveau gagnant provisoire. (이 정당이 새로운 임시 승자가 됩니다.)
        } // Fin de la vérification du gagnant. (승자 확인 조건문의 끝)
    } // Fin de la boucle d'affichage. (출력 반복문의 끝)

    // À la fin, on affiche une ligne vide puis le nom du grand gagnant. (마지막으로 빈 줄을 하나 띄우고 최종 승자의 이름을 출력합니다.)
    console.log("-------------------------------"); // Ligne de séparation. (구분선)
    console.log("Le gagnant est : " + gagnant); // Affiche "Le gagnant est : Parti A". ("승자는 Parti A입니다"를 출력합니다.)
} // Fin de la fonction analyserElection. (analyserElection 함수의 끝)

// 3. Maintenant qu'on a construit la machine (la fonction), on appuie sur le bouton "Démarrer". (3. 이제 기계(함수)를 만들었으니, "시작" 버튼을 누릅니다.)
analyserElection(votes); // On appelle la fonction en lui donnant notre liste "votes". (우리의 "votes" 목록을 넣어주면서 함수를 실행합니다.)
