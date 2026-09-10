import { PokeApiService } from '../services/PokeApiService';
import { BoxService } from '../services/BoxService';
import { PokemonResumo } from '../models/Pokemon';

export class PokemonController {
  private apiService: PokeApiService;
  private boxService: BoxService;

  constructor() {
    this.apiService = new PokeApiService();
    this.boxService = new BoxService();
  }

  // 1. Busca na PokeAPI e adiciona ao banco de dados JSON
  public async capturarEGuardar(nomeOuId: string): Promise<void> {
    console.log(`\n Buscando "${nomeOuId}" na PokeAPI...`);
    
    const pokemonApi = await this.apiService.buscarPorNomeOuId(nomeOuId);

    if (!pokemonApi) {
      console.log(`❌ [ERRO 404] Pokémon "${nomeOuId}" não foi encontrado na PokeAPI.`);
      return;
    }

    // Mapeia para o objeto simplificado
    const pokemonResumo: PokemonResumo = {
      id: pokemonApi.id,
      nome: pokemonApi.name,
      tipos: pokemonApi.types.map((t) => t.type.name),
      altura: pokemonApi.height,
      peso: pokemonApi.weight,
    };

    const adicionado = this.boxService.adicionar(pokemonResumo);

    if (adicionado) {
      console.log(`✅ Sucesso! ${pokemonResumo.nome.toUpperCase()} (ID: #${pokemonResumo.id}) foi salvo no catálogo JSON.`);
    } else {
      console.log(`⚠️ Atenção: O Pokémon "${pokemonResumo.nome}" (ID: #${pokemonResumo.id}) já está cadastrado no seu banco!`);
    }
  }

  // 2. Lista os Pokémons salvos no arquivo JSON
  public listarCatologo(): void {
    const pokemons = this.boxService.listar();

    console.log('\n========================================');
    console.log('       MEU CATÁLOGO POKÉMON (JSON)      ');
    console.log('========================================');

    if (pokemons.length === 0) {
      console.log(' O catálogo está vazio no momento.');
      console.log('========================================\n');
      return;
    }

    pokemons.forEach((p) => {
      console.log(`#${p.id} - ${p.nome.toUpperCase()}`);
      console.log(`   Tipos:  ${p.tipos.join(', ')}`);
      console.log(`   Altura: ${p.altura / 10} m | Peso: ${p.peso / 10} kg`);
      console.log('----------------------------------------');
    });

    console.log(`Total salvo: ${pokemons.length} Pokémon(s).\n`);
  }

  // 3. Remove um Pokémon do arquivo JSON pelo ID
  public removerDoCatalogo(id: number): void {
    const removido = this.boxService.remover(id);

    if (removido) {
      console.log(`🗑️ Sucesso! Pokémon com ID #${id} foi removido do catálogo JSON.`);
    } else {
      console.log(`❌ Erro: Pokémon com ID #${id} não foi encontrado no banco de dados.`);
    }
  }
}