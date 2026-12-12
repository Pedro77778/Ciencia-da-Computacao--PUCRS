import java.util.Scanner;

public class Exercicio4
{
    public static void main(String[] args)
    {
        Scanner teclado = new Scanner(System.in);

        int numero;
        int parte1;
        int parte2;
        int soma;
        int quadrado;

        System.out.println("Digite um numero inteiro de 4 digitos:");
        numero = teclado.nextInt();

        if (numero >= 1000 && numero <= 9999)
        {
            parte1 = numero / 100;//separa os 2 primeiros digitos
            parte2 = numero % 100;//separa os 2 ultimos digitos

            soma = parte1 + parte2;
            quadrado = soma * soma;

            if (quadrado == numero)
            {
                System.out.println("O numero possui a caracteristica do 3025.");
            }
            else
            {
                System.out.println("O numero nao possui a caracteristica do 3025.");
            }
        }
        else
        {
            System.out.println("Numero invalido. Deve ter exatamente 4 digitos.");
        }
    }
}