const q13 = `
SELECT pokemon.name AS 'Nom du pokemon', COUNT(DISTINCT(move.name)) AS 'Nombre capacité avec le même type'
FROM pokemon
INNER JOIN pokemon_move ON pokemon.pokemon_id = pokemon_move.pokemon_id
INNER JOIN move ON pokemon_move.move_id = move.move_id
INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
WHERE move.type_id = pokemon_type.type_id
GROUP BY "Nom du pokemon"
ORDER BY "Nombre capacité avec le même type" DESC, "Nom du pokemon" ASC
LIMIT 10;
`;

module.exports = q13;
