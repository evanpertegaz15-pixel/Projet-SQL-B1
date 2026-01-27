const q7 = `
SELECT pokedex_number AS 'N°', pokemon.name AS 'Nom du pokemon',
       MAX(CASE WHEN pokemon_type.slot = 1 THEN type.name END) AS 'Type 1',
       CASE
           WHEN COUNT(pokemon_type_id) = 1 THEN 'N/A'
           ELSE MAX(CASE WHEN pokemon_type.slot = 2 THEN type.name END)
       END AS 'Type 2'
FROM pokemon
INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
INNER JOIN type ON pokemon_type.type_id = type.type_id
GROUP BY pokedex_number
ORDER BY pokedex_number;
`;

module.exports = q7;
