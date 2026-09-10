import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { PokemonResumo } from '../models/Pokemon';

// Compatibilidade de __dirname para ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class BoxService {
  private caminhoArquivo: string;

  constructor() {
    // Define o caminho para src/data/pokedex.json
    this.caminhoArquivo = path.resolve(__dirname, '../data/pokedex.json');
    this.inicializarBanco();
  }

  private inicializarBanco(): void {
    if (!fs.existsSync(this.caminhoArquivo)) {
      const pasta = path.dirname(this.caminhoArquivo);
      if (!fs.existsSync(pasta)) {
        fs.mkdirSync(pasta, { recursive: true });
      }
      fs.writeFileSync(this.caminhoArquivo, JSON.stringify([], null, 2), 'utf-8');
    }
  }

  public listar(): PokemonResumo[] {
    try {
      const dados = fs.readFileSync(this.caminhoArquivo, 'utf-8');
      return JSON.parse(dados) as PokemonResumo[];
    } catch (erro) {
      console.error('[ERRO] Falha ao ler banco de dados JSON:', erro);
      return [];
    }
  }

  private salvar(pokemons: PokemonResumo[]): void {
    try {
      fs.writeFileSync(this.caminhoArquivo, JSON.stringify(pokemons, null, 2), 'utf-8');
    } catch (erro) {
      console.error('[ERRO] Falha ao salvar no banco de dados JSON:', erro);
    }
  }

  public adicionar(pokemon: PokemonResumo): boolean {
    const pokemons = this.listar();
    const jaExiste = pokemons.some((p) => p.id === pokemon.id);

    if (jaExiste) {
      return false;
    }

    pokemons.push(pokemon);
    this.salvar(pokemons);
    return true;
  }

  public remover(id: number): boolean {
    const pokemons = this.listar();
    const tamanhoOriginal = pokemons.length;
    const filtrados = pokemons.filter((p) => p.id !== id);

    if (filtrados.length === tamanhoOriginal) {
      return false;
    }

    this.salvar(filtrados);
    return true;
  }
}