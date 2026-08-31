import { PokemonApiResponse, PokemonResumo } from '../models/Pokemon.js';

export class PokeApiService {
  private readonly baseUrl = 'https://pokeapi.co/api/v2/pokemon';

  async buscarPokemon(nomeOuId: string): Promise<PokemonResumo | null> {
    try {
      const resposta = await fetch(`${this.baseUrl}/${nomeOuId.toLowerCase()}`);

      if (!resposta.ok) {
        console.log(`[ERRO] Pokémon não encontrado: ${nomeOuId}`);
        return null;
      }

      const dados: PokemonApiResponse = await resposta.json();

      // Usa o método de array map para pegar os nomes dos tipos
      const tiposExtraidos = dados.types.map((item) => item.type.name);

      const pokemonFormatado: PokemonResumo = {
        id: dados.id,
        nome: dados.name,
        tipos: tiposExtraidos,
        altura: dados.height,
        peso: dados.weight,
      };

      console.log(`[OK] Pokémon encontrado: ${pokemonFormatado.nome}`);
      return pokemonFormatado;
    } catch (erro) {
      console.log('[ERRO] Não foi possível conectar à PokeAPI.');
      return null;
    }
  }
}