import * as readline from 'readline';
import { PokemonController } from './controllers/PokemonController';

const controller = new PokemonController();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function perguntar(query: string): Promise<string> {
  return new Promise((resolve) => rl.question(query, resolve));
}

async function menu(): Promise<void> {
  let rodando = true;

  while (rodando) {
    console.log('\n========================================');
    console.log('       POKÉDEX TYPESCRIPT LITE - CLI    ');
    console.log('========================================');
    console.log('1. Capturar Pokémon (Buscar na API e Salvar)');
    console.log('2. Listar Catálogo Salvo (Banco JSON)');
    console.log('3. Remover Pokémon por ID');
    console.log('0. Sair');
    console.log('========================================');

    const opcao = await perguntar('Escolha uma opção: ');

    switch (opcao.trim()) {
      case '1': {
        const termo = await perguntar('Digite o nome ou ID do Pokémon: ');
        if (termo.trim()) {
          await controller.capturarEGuardar(termo.trim().toLowerCase());
        } else {
          console.log('⚠️ Digitação inválida.');
        }
        break;
      }

      case '2': {
        controller.listarCatologo();
        break;
      }

      case '3': {
        const idStr = await perguntar('Digite o ID do Pokémon para remover: ');
        const id = parseInt(idStr.trim(), 10);

        if (!isNaN(id)) {
          controller.removerDoCatalogo(id);
        } else {
          console.log('⚠️ Por favor, digite um número de ID válido.');
        }
        break;
      }

      case '0': {
        console.log('\n Encerrando a Pokédex... Até logo!');
        rodando = false;
        rl.close();
        break;
      }

      default: {
        console.log('❌ Opção inválida! Escolha um número de 0 a 3.');
        break;
      }
    }
  }
}

menu();