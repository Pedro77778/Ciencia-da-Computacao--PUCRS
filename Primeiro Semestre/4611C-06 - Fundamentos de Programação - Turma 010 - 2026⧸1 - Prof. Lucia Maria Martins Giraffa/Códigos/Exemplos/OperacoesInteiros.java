public class OperacoesInteiros
{
    public static void main(String args[])
    {
        // Declaracao de duas variaveis inteiras
        int a = 20;
        int b = 6;

        // Operacao de soma
        int soma = a + b;

        // Operacao de subtracao
        int subtracao = a - b;

        // Operacao de multiplicacao
        int multiplicacao = a * b;

        // Operacao de divisao inteira
        int divisao = a / b;

        // Operador resto da divisao
        int resto = a % b;

        // Impressao dos resultados
        System.out.println("Valor de a = " + a);
        System.out.println("Valor de b = " + b);

        System.out.println("Soma (a + b) = " + soma);
        System.out.println("Subtracao (a - b) = " + subtracao);
        System.out.println("Multiplicacao (a * b) = " + multiplicacao);
        System.out.println("Divisao inteira (a / b) = " + divisao);
        System.out.println("Resto da divisao (a % b) = " + resto);
    }
}