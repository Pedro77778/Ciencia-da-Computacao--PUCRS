import java.util.Scanner;

public class ParImpar 
{

    public static void main(String[] args) 
    {
        int Numero;
        Scanner tecladoScanner = new Scanner (System.in);
        
        System.out.print("Digite um número: ");
        Numero = tecladoScanner.nextInt();
        
        if (Numero % 2 == 0) 
        {
            if (Numero == 2)
                {
                    System.out.println("É um número par e primo");
                }
            else
                {
                    System.out.println("É um número par e não é um número primo");
                }
        }
        else
        {
            if (Numero == 1)
            {System.out.println("É um número impar e não é um número primo");}

            if  (Numero != 1)
            {System.out.println("É um número impar e diferente de 1: Estamos desenvolvendo ainda o sistema, aguarde...");}
        }
            
        }
      
}
