import java.util.Random;
import java.util.Scanner;

public class recursaomisterio
{
static int NumeroAleatorio;
static Scanner leitor;  // Scanner como variável static

public static void main(String args[])
    {
        leitor = new Scanner(System.in);
        NumeroAleatorio = new Random().nextInt(21); 
        System.out.print("Digite o seu palpite (0 a 20): ");
        int escolha = leitor.nextInt();

        QualoNumeroSecreto(escolha);
        
    }
public static void QualoNumeroSecreto(int escolha)
{
    System.out.println("Digite seu palpite");
    if (escolha>20){System.out.print("Digite um número de 0 a 20");}
    if (escolha == NumeroAleatorio)
    {
        System.out.println("Parabéns, você acertou! O número era: " + NumeroAleatorio);
    }

    else
    {
        System.out.print("Tente novamente: ");
        int novoPalpite = leitor.nextInt();
        QualoNumeroSecreto(novoPalpite);
    }
}

}