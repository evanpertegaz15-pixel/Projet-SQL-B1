const q17 = `
SELECT type.name AS 'Type',
       (SELECT COUNT(move.move_id)
        FROM move
        WHERE move.type_id = type.type_id) AS 'Nombre capacités',
        ((SELECT ROUND((COUNT(CASE
            WHEN move.accuracy = 100 THEN 1 END) * 100.0) / COUNT(*), 2)
        FROM move
        WHERE move.type_id = type.type_id) || '%') AS 'Capacité précision 100%',
        ((SELECT ROUND((COUNT(CASE
            WHEN move.category = 'Physique' THEN 1 END) * 100.0) / COUNT(*), 2)
        FROM move
        WHERE move.type_id = type.type_id) || '%') AS 'Pourcentage capacité physique',
        ((SELECT ROUND((COUNT(CASE
            WHEN move.category = 'Spéciale' THEN 1 END) * 100.0) / COUNT(*), 2)
        FROM move
        WHERE move.type_id = type.type_id) || '%') AS 'Pourcentage capacité spéciale',
        ((SELECT ROUND((COUNT(CASE
           WHEN move.category = 'Statut' THEN 1 END) * 100.0) / COUNT(*), 2)
        FROM move
        WHERE move.type_id = type.type_id) || '%') AS 'Pourcentage capacité statut',
        ((SELECT ROUND((COUNT(CASE
            WHEN move.power <= 40 AND move.power IS NOT NULL THEN 1 END) * 100.0) / COUNT(*), 2)
        FROM move
        WHERE move.type_id = type.type_id) || '%') AS 'Pourcentage capacité faible',
        ((SELECT ROUND((COUNT(CASE
            WHEN move.power >= 100 AND move.power IS NOT NULL THEN 1 END) * 100.0) / COUNT(*), 2)
        FROM move
        WHERE move.type_id = type.type_id) || '%') AS 'Pourcentage capacité forte'
FROM type;
`;

module.exports = q17;
