
public class ExemploPrintf
{
    public static void main(String args[])
    {
        // Declaracao de variaveis
        String nome = "Ana";
        int idade = 21;
        double media = 8.7564;

        // Impressao simples
        System.out.println("Impressao sem formatacao:");
        System.out.println("Nome: " + nome);
        System.out.println("Idade: " + idade);
        System.out.println("Media: " + media);

        System.out.println();

        // Impressao usando printf
        System.out.println("Impressao com formatacao usando printf:");

        // %s imprime texto (String)
        System.out.printf("Nome: %s\n", nome);

        // %d imprime numeros inteiros
        System.out.printf("Idade: %d anos\n", idade);

        // %.2f imprime numero decimal com 2 casas
        System.out.printf("Media: %.2f\n", media);

        System.out.println();

        // Exemplo de alinhamento de colunas
        System.out.println("Exemplo de tabela formatada:");

        System.out.printf("%-10s %5s %8s\n", "Nome", "Idade", "Media");

        // %-10s  -> texto alinhado a esquerda em 10 espacos
        // %5d    -> inteiro ocupando 5 espacos
        // %8.2f  -> numero decimal com 2 casas em 8 espacos

        System.out.printf("%-10s %5d %8.2f\n", nome, idade, media);
    }
}