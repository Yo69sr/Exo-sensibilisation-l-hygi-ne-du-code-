/*
====================================================
🎯 CONTEXTE DU TP - EXERCICE DE REFACTO

Un ancien développeur (visiblement pressé... ou stagiaire 😬)
a rédigé ce code qui sépare les nombres pairs et impairs
d'un tableau, les trie, puis calcule leur moyenne.

Malheureusement, son code ne respecte AUCUNE bonne pratique :
- Noms de variables illisibles
- Répétition de code
- Mauvaise indentation
- Aucune gestion d’erreurs
- Aucun retour de valeur propre
- Logique difficile à comprendre
- Utilisation abusive des boucles imbriquées
- Code non commenté et peu maintenable

🧩 VOTRE MISSION :
1. Comprendre ce que fait ce code (bon courage).
2. Le **réécrire de manière propre, claire et optimisée** :
   - Variables bien nommées
   - Utilisation de `const` / `let`
   - Fonctions séparées pour chaque tâche (tri, calcul, affichage, etc.)
   - Utiliser les méthodes natives JavaScript (`filter`, `sort`, `reduce`, etc.)
   - Retourner un objet ou une structure propre au lieu de `console.log` bruts

💀 Bonus : rendre le code suffisamment clair pour qu’un autre étudiant puisse
le lire et le comprendre en moins de 30 secondes.
====================================================
*/
/**
function truc(a) {
   var x = 0;//première variable et surtout compteur
   var y = [];//tableau pour les pairs
   var z = [];//tableau pour les impairs
   var w = 0; //Inutile comme compteur ?
   while (x < a.length) { //première boucle while qui serre à séparer pairs et impaires 
      if (a[x] % 2 == 0) { //condition pour savoir si le nombre est pair
         y[y.length] = a[x] //On ajoute le nombre dans le tableau pour les pairs
      } else {
         z[z.length] = a[x] //aussi non on ajoute le nombre dans le tableau pour les impairs
      }
      x++ //incrémentation du compteur
   }




   for (var i = 0; i < y.length; i++) //La on tri les pairs
   {
      for (var j = 0; j < y.length; j++)// boucle imbriquée pour le tri des chiffres pairs et impairs 
      {
         if (y[i] < y[j])// si c'est croissant on échange les places    
         { var t = y[i]; y[i] = y[j]; y[j] = t }
      }
   } //
   for (var k = 0; k < z.length; k++)//La on tri les impairs
   {
      for (var l = 0; l < z.length; l++)// boucle imbriquée pour le tri des chiffres pairs et impairs
      {
         if (z[k] > z[l]) // si c'est décroissant on échange les places
         { var r = z[k]; z[k] = z[l]; z[l] = r }
      }
   } //la on fini les tris 


   var s1 = 0; for (var m = 0; m < y.length; m++) { s1 = s1 + y[m] } //calcul de la somme des pairs
   var s2 = 0; for (var n = 0; n < z.length; n++) { s2 = s2 + z[n] } //calcul de la somme des impairs
   console.log("Pairs:", y)
   console.log("Impairs:", z)
   console.log("MoyPair=" + (s1 / y.length || 0), "MoyImp=" + (s2 / z.length || 0))
}

truc([9, 3, 5, 2, 8, 10, 1, 4, 7])
**/





//Ici on va le refaire proprement
/**
 * Split an array into two lists: even and odd numbers.
 * @param {number[]} numbers - List of numbers.
 * @returns {{ evens: number[], odds: number[] }} The even and odd numbers.
 */
function splitEvenOdd(numbers) {
    const evens = numbers.filter(n => n % 2 === 0);
    const odds = numbers.filter(n => n % 2 !== 0);
    return { evens, odds };
}

/**
 * Sort a list of numbers.
 * @param {number[]} arr - The list to sort.
 * @param {"asc"|"desc"} order - "asc" = ascending, "desc" = descending.
 * @returns {number[]} A new sorted list.
 */
function sortNumbers(arr, order = "asc") {
    return arr.slice().sort((a, b) => {
        return order === "asc" ? a - b : b - a;
    });
}

/**
 * Calculate the average of a list of numbers.
 * @param {number[]} arr - The list of numbers.
 * @returns {number} The average value (0 if the list is empty).
 */
function getAverage(arr) {
    if (arr.length === 0) return 0;
    const sum = arr.reduce((total, n) => total + n, 0);
    return sum / arr.length;
}

/**
 * Main function.
 * Calculates sorted even and odd lists and their averages.
 *
 * @param {number[]} numbers - Input list of numbers.
 * @returns {{
 *   evens: number[],
 *   odds: number[],
 *   avgEven: number,
 *   avgOdd: number
 * }} An object containing sorted lists and their averages.
 */
function analyzeNumbers(numbers) {
    if (!Array.isArray(numbers)) {
        throw new Error("Input must be an array of numbers");
    }

    const { evens, odds } = splitEvenOdd(numbers);

    const sortedEvens = sortNumbers(evens, "asc");
    const sortedOdds = sortNumbers(odds, "desc");
    const avgEven = getAverage(sortedEvens);
    const avgOdd = getAverage(sortedOdds);

    return {
        evens: sortedEvens,
        odds: sortedOdds,
        avgEven,
        avgOdd
    };
}
