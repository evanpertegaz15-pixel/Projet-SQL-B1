const q10 = `
SELECT type.name AS 'Type',
       (SELECT move.name FROM move WHERE move.type_id = type.type_id ORDER BY move.power DESC, move.move_id ASC LIMIT 1) AS 'Meilleure capacité',
       (SELECT MAX(move.power) FROM move WHERE move.type_id = type.type_id) AS 'Meilleure puissance',
       (SELECT move.name FROM move WHERE move.type_id = type.type_id AND move.power > 0 ORDER BY move.power ASC, move.move_id ASC LIMIT 1) AS 'Pire capacité',
       (SELECT MIN(move.power) FROM move WHERE move.type_id = type.type_id AND move.power > 0) AS 'Pire puissance'
FROM type
INNER JOIN move ON type.type_id = move.type_id
GROUP BY "Type"
ORDER BY type.name ASC;
`;

module.exports = q10;
