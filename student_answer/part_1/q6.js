const q6 = `
SELECT pokedex_number AS 'N°', pokemon.name AS 'Pokemon', ability.name AS 'Talent', ability.description AS 'Description talent'
FROM pokemon
INNER JOIN pokemon_ability ON pokemon.pokemon_id = pokemon_ability.pokemon_id
INNER JOIN ability ON pokemon_ability.ability_id = ability.ability_id
WHERE (SELECT COUNT(pokemon_ability_id) FROM pokemon_ability WHERE ability.ability_id = pokemon_ability.ability_id) = 1
ORDER BY pokedex_number ASC;
`;

module.exports = q6;
