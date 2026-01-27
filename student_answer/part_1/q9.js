const q9 = `
SELECT type.name AS 'Type', move.name AS 'Capacité', power AS 'Puissance', accuracy AS 'Précision', description AS 'Description'
FROM move
INNER JOIN type ON move.type_id = type.type_id
WHERE power > 100 AND accuracy >= 90 AND description NOT LIKE '% tour %'
ORDER BY "Puissance" DESC;
`;

module.exports = q9;
