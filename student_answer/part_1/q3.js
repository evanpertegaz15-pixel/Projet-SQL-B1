const q3 = `
SELECT move.name AS 'Nom', category AS 'Catégorie', power AS 'Puissance', pp AS 'Point de pouvoir', accuracy AS 'Précision', description AS 'Description'
FROM move
INNER JOIN type ON move.type_id = type.type_id
WHERE type.name = 'Roche'
ORDER BY category ASC;
`;

module.exports = q3;
