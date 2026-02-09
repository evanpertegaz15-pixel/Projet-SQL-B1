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
        LIMIT 1) AS 'Type possédant le plus le talent',
        (ROUND((SELECT COUNT(pokemon_ability.pokemon_id)
        WHERE pokemon_ability.ability_id = ability.ability_id) * 100.0 /
        (SELECT COUNT(pokemon.pokemon_id) FROM pokemon), 2)|| '%') AS 'Pourcentage possession',
        (ROUND(COUNT(DISTINCT CASE WHEN pokemon_ability.is_hidden = 1 THEN pokemon_ability.pokemon_id END)
        * 100.0 / COUNT(DISTINCT pokemon_ability.pokemon_id), 2) || '%') AS 'Pourcentage possession cachée'
FROM ability
INNER JOIN pokemon_ability ON ability.ability_id = pokemon_ability.ability_id
GROUP BY ability.name
ORDER BY "Talent" ASC;
`;

module.exports = q16;
