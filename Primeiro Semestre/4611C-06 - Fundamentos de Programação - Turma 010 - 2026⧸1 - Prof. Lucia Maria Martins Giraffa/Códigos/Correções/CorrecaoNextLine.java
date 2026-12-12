import java.util.Scanner;

public class CorrecaoNextLine
{
    public static void main(String args[])
    {
        // Cria objeto Scanner para leitura de dados do teclado
        Scanner teclado = new Scanner(System.in);

        // Declaracao das variaveis
        int idade;
        String nome;

        // Solicita a idade
        System.out.print("Digite sua idade: ");

        // Usuario digita por exemplo:
        // 20 ENTER
        //
        // O que fica no BUFFER do teclado:
        // ---------------------
        // 20\n
        // ---------------------
        // onde \n representa a tecla ENTER

        // nextInt() le apenas o numero inteiro
        idade = teclado.nextInt();

        // Depois de executar nextInt():
        // ---------------------
        // BUFFER: \n
        // ---------------------
        // O numero 20 foi lido,
        // mas o ENTER continua armazenado no buffer

        // IMPORTANTE:
        // Se chamarmos nextLine() diretamente agora,
        // ele vai ler esse ENTER que ficou no buffer
        // e nao esperara o usuario digitar o nome.

        // Por isso executamos nextLine() aqui
        // apenas para consumir esse ENTER.

        teclado.nextLine();   // limpa o ENTER do buffer

        // Agora o buffer esta vazio:
        // ---------------------
        // BUFFER: vazio
        // ---------------------

        // Agora sim podemos pedir o nome
        System.out.print("Digite seu nome: ");

        // Usuario digita por exemplo:
        // Maria Silva ENTER

        // BUFFER agora contem:
        // ---------------------
        // Maria Silva\n
        // ---------------------

        // nextLine() le toda a linha digitada
        nome = teclado.nextLine();

        System.out.println();

        // Impressao dos dados informados
        System.out.println("Dados informados:");
        System.out.println("Nome: " + nome);
        System.out.println("Idade: " + idade);
    }
}