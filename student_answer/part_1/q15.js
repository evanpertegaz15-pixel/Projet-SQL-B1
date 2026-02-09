const q15 = `
SELECT type.name AS 'Type',
       COALESCE((SELECT SUM(base_stat.hp + base_stat.attack + base_stat.defense + base_stat.spe_attack + base_stat.spe_defense + base_stat.speed) / COUNT(pokemon.pokemon_id)
        FROM base_stat
        INNER JOIN pokemon ON base_stat.pokemon_id = pokemon.pokemon_id
        INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
        WHERE pokemon.pokedex_number BETWEEN 1 AND 151 AND pokemon_type.type_id = type.type_id), 0) AS 'Moyenne gen 1 total stat',
       COALESCE((SELECT SUM(base_stat.hp + base_stat.attack + base_stat.defense + base_stat.spe_attack + base_stat.spe_defense + base_stat.speed) / COUNT(pokemon.pokemon_id)
        FROM base_stat
        INNER JOIN pokemon ON base_stat.pokemon_id = pokemon.pokemon_id
        INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
        WHERE pokemon.pokedex_number BETWEEN 252 AND 386 AND pokemon_type.type_id = type.type_id), 0) AS 'Moyenne gen 3 total stat',
       COALESCE((SELECT SUM(base_stat.hp + base_stat.attack + base_stat.defense + base_stat.spe_attack + base_stat.spe_defense + base_stat.speed) / COUNT(pokemon.pokemon_id)
        FROM base_stat
        INNER JOIN pokemon ON base_stat.pokemon_id = pokemon.pokemon_id
        INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
        WHERE pokemon.pokedex_number BETWEEN 494 AND 649 AND pokemon_type.type_id = type.type_id), 0) AS 'Moyenne gen 5 total stat',
       COALESCE((SELECT SUM(base_stat.hp + base_stat.attack + base_stat.defense + base_stat.spe_attack + base_stat.spe_defense + base_stat.speed) / COUNT(pokemon.pokemon_id)
        FROM base_stat
        INNER JOIN pokemon ON base_stat.pokemon_id = pokemon.pokemon_id
        INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
        WHERE pokemon.pokedex_number BETWEEN 722 AND 807 AND pokemon_type.type_id = type.type_id), 0) AS 'Moyenne gen 7 total stat'
FROM type;
`;

module.exports = q15;
