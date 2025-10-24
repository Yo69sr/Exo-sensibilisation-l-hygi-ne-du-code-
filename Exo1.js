const fs = require('fs/promises');

/**
 * Loads player data from a JSON file.
 * @returns {string} - A promise that resolves to an array of player objects.
 */
async function loadPlayers() {
    const data = await fs.readFile('./players.json', 'utf-8');
    return JSON.parse(data);
}
/**
 * Calculates the winrates of a player
 * @param {string} player - The player object.
 * @returns {number} - the percentage winrate of the player
 * @throws {Error} - if data is invalid
 */
function calculateWinRate(player) {
    if (!player || typeof player.matches !== 'number' || typeof player.wins !== 'number') {
        throw new Error('Invalid player data');
    }
    return player.matches === 0 ? 0 : (player.wins / player.matches) * 100;
}
/**
 * Calculates the number of hour played on average per week for a player
 * @param {string} player - The player object.
 * @param {number} totalWeeks - The total weeks played.
 * @returns {number} - The average hours played per week.
 **/
function calculateAverageHours(player, totalWeeks) {
    if (typeof totalWeeks !== 'number' || totalWeeks <= 0) throw new Error('Invalid number of weeks');
    return player.hoursPlayed / totalWeeks;
}

/**
 * Analyzes player statistics over a given number of weeks.
 * @param {number} totalWeeks - The total weeks to analyze.
 * @returns {id: number, name: string, winRate: number, avgHours: number} - A promise that resolves to an array of player statistics.
 */
async function analyzePlayerStats(totalWeeks = 12) {
    const players = await loadPlayers();

    return players.map(p => ({
        id: p.id,
        name: p.name,
        winRate: calculateWinRate(p),
        avgHours: calculateAverageHours(p, totalWeeks)
    }));
}


/**
 * Finds the player with the highest win rate.
 * @returns {winRate: number} - The top player object.
 */
async function findTopPlayer() {
    const stats = await analyzePlayerStats();
    return stats.reduce((best, current) => current.winRate > best.winRate ? current : best);
}

/**
 * Return a global statistics report of players.

 * @returns {averageWinRate: number, averageHours: number, mostActivePlayer: string} - A promise that resolves to the global report object.
 */
async function generateGlobalReport() {
    const stats = await analyzePlayerStats();
    const totalWinRate = stats.reduce((sum, p) => sum + p.winRate, 0);
    const totalHours = stats.reduce((sum, p) => sum + p.avgHours, 0);
    const mostActive = stats.reduce((a, b) => (a.avgHours > b.avgHours ? a : b));

    return {
        averageWinRate: totalWinRate / stats.length,
        averageHours: totalHours / stats.length,
        mostActivePlayer: mostActive.name
    };
}

/**
 * @param {object} report 
 * @returns {boolean} -- Saves the report data to a JSON file.
 */
async function saveReport(report) {
    const output = JSON.stringify(report, null, 2);
    await fs.writeFile('./report.json', output, 'utf-8');
    return true;
}


async function main() {
    const stats = await analyzePlayerStats(10);
    const top = await findTopPlayer();
    const report = await generateGlobalReport();
    await saveReport({ stats, topPlayer: top, global: report });

    console.log('📊 Rapport généré avec succès !');
    console.log(`🏆 Joueur du mois : ${top.name} (${top.winRate.toFixed(1)}% de victoires)`);
    console.log(`📈 Taux de victoire moyen : ${report.averageWinRate.toFixed(2)}%`);
    console.log(`🕹️ Joueur le plus actif : ${report.mostActivePlayer}`);
}
main();