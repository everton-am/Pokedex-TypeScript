import { PokeApiService } from './services/PokeApiService.js';
import { CatalogoPokemon } from './services/BoxService.js';

async function main() {
  console.log('=== Iniciando Pokédex TypeScript Lite ===\n');

  const apiService = new PokeApiService();
  const catalogo = new CatalogoPokemon();

  // 1. Busca e adiciona Pokemons validos
  console.log('--- Buscando Pokémons Válidos ---');
  const pikachu = await apiService.buscarPokemon('pikachu');
  if (pikachu) catalogo.adicionar(pikachu);

  const charmander = await apiService.buscarPokemon('charmander');
  if (charmander) catalogo.adicionar(charmander);

  // 2. Teste de Duplicidade
  console.log('\n--- Testando Validação de Duplicidade ---');
  const pikachuDuplicado = await apiService.buscarPokemon('pikachu');
  if (pikachuDuplicado) catalogo.adicionar(pikachuDuplicado);

  // 3. Teste de Busca Inválida
  console.log('\n--- Testando Busca Inválida ---');
  await apiService.buscarPokemon('pokemon-inexistente');

  // 4. Listar catalogo
  catalogo.listar();

  // 5. Remover Pokémon
  console.log('--- Testando Remoção (ID 25 - Pikachu) ---');
  catalogo.remover(25);

  // 6. Lista catalogo novamente para confirmar remoção
  catalogo.listar();
}

main();