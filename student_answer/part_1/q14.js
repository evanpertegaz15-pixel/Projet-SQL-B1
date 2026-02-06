const q14 = `
SELECT type.name AS 'Type',
    (SELECT pokemon.name FROM pokemon
    INNER JOIN base_stat ON pokemon.pokemon_id = base_stat.pokemon_id
    INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
    WHERE pokemon_type.type_id = type.type_id
    ORDER BY base_stat.hp DESC, (base_stat.hp + base_stat.attack + base_stat.defense + base_stat.spe_attack + base_stat.spe_defense + base_stat.speed) DESC, pokemon.pokedex_number ASC LIMIT 1) AS 'HP',
    (SELECT pokemon.name FROM pokemon
    INNER JOIN base_stat ON pokemon.pokemon_id = base_stat.pokemon_id
    INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
    WHERE pokemon_type.type_id = type.type_id
    ORDER BY base_stat.attack DESC, (base_stat.hp + base_stat.attack + base_stat.defense + base_stat.spe_attack + base_stat.spe_defense + base_stat.speed) DESC, pokemon.pokedex_number ASC LIMIT 1) AS 'Attaque',
    (SELECT pokemon.name FROM pokemon
    INNER JOIN base_stat ON pokemon.pokemon_id = base_stat.pokemon_id
    INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
    WHERE pokemon_type.type_id = type.type_id
    ORDER BY base_stat.defense DESC, (base_stat.hp + base_stat.attack + base_stat.defense + base_stat.spe_attack + base_stat.spe_defense + base_stat.speed) DESC, pokemon.pokedex_number ASC LIMIT 1) AS 'Défense',
    (SELECT pokemon.name FROM pokemon
    INNER JOIN base_stat ON pokemon.pokemon_id = base_stat.pokemon_id
    INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
    WHERE pokemon_type.type_id = type.type_id
    ORDER BY base_stat.spe_attack DESC, (base_stat.hp + base_stat.attack + base_stat.defense + base_stat.spe_attack + base_stat.spe_defense + base_stat.speed) DESC, pokemon.pokedex_number ASC LIMIT 1) AS 'Spé. Attaque',
    (SELECT pokemon.name FROM pokemon
    INNER JOIN base_stat ON pokemon.pokemon_id = base_stat.pokemon_id
    INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
    WHERE pokemon_type.type_id = type.type_id
    ORDER BY base_stat.spe_defense DESC, (base_stat.hp + base_stat.attack + base_stat.defense + base_stat.spe_attack + base_stat.spe_defense + base_stat.speed) DESC, pokemon.pokedex_number ASC LIMIT 1) AS 'Spé. Défense',
    (SELECT pokemon.name FROM pokemon
    INNER JOIN base_stat ON pokemon.pokemon_id = base_stat.pokemon_id
    INNER JOIN pokemon_type ON pokemon.pokemon_id = pokemon_type.pokemon_id
    WHERE pokemon_type.type_id = type.type_id
    ORDER BY base_stat.speed DESC, (base_stat.hp + base_stat.attack + base_stat.defense + base_stat.spe_attack + base_stat.spe_defense + base_stat.speed) DESC, pokemon.pokedex_number ASC LIMIT 1) AS 'Vitesse'
FROM type;
`;

module.exports = q14;
