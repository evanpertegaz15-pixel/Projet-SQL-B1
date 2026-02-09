const q16 = `
SELECT ability.name AS 'Talent',
       (SELECT COUNT(*)
        FROM pokemon_ability
        WHERE ability.ability_id = pokemon_ability.ability_id) AS 'Nombre possédant le talent',
        (SELECT type.name
        FROM type
        INNER JOIN pokemon_type ON type.type_id = pokemon_type.type_id
        INNER JOIN pokemon ON pokemon_type.pokemon_id = pokemon.pokemon_id
        INNER JOIN pokemon_ability ON pokemon.pokemon_id = pokemon_ability.pokemon_id
        WHERE ability.ability_id = pokemon_ability.ability_id
        GROUP BY type.name
        ORDER BY COUNT(*) DESC
        LIMIT 1) AS 'Type possédant le plus le talent'
FROM ability
ORDER BY "Talent" ASC;
`;

module.exports = q16;
