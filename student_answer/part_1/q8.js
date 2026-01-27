const q8 = `

SELECT type.name AS 'Nom du type', COUNT(pokemon.pokemon_id) AS 'Nombre de pokemon',
       COUNT(CASE
           WHEN pokemon_type.slot = 1 THEN 1 END) AS 'Nombre de pokemon avec le type slot 1',
       COUNT(CASE
           WHEN pokemon_type.slot = 2 THEN 1
       END) AS 'Nombre de pokemon avec le type slot 2'
FROM type
INNER JOIN pokemon_type ON type.type_id = pokemon_type.type_id
INNER JOIN pokemon ON pokemon_type.pokemon_id = pokemon.pokemon_id
GROUP BY type.name
ORDER BY COUNT(pokemon.pokemon_id) DESC, "Nombre de pokemon avec le type slot 1" DESC;
`;

module.exports = q8;
