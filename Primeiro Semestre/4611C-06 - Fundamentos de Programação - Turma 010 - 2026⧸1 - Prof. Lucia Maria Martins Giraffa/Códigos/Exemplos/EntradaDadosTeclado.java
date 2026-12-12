import java.util.Scanner;

public class EntradaDadosTeclado
{
    public static void main(String args[])
    {
        // Cria um objeto da classe Scanner para ler dados digitados no teclado
        Scanner teclado = new Scanner(System.in);

        // Declaracao das variaveis
        String nome;
        int idade;
        double altura;

        // Solicita o nome da pessoa
        System.out.print("Digite seu nome completo: ");

        // nextLine() le uma linha inteira de texto
        // Pode conter espacos
        // Exemplo: "Ana Maria Silva"
        nome = teclado.nextLine();

        // Solicita a idade
        System.out.print("Digite sua idade: ");

        // nextInt() le um numero inteiro
        // Exemplo: 18, 25, 40
        idade = teclado.nextInt();

        // Solicita a altura
        System.out.print("Digite sua altura em metros: ");

        // nextDouble() le numeros reais (com casas decimais)
        // Exemplo: 1.65 ou 1.80
        altura = teclado.nextDouble();

        System.out.println();
        System.out.println("Dados informados:");

        System.out.println("Nome: " + nome);
        System.out.println("Idade: " + idade);
        System.out.println("Altura: " + altura);
    }
}