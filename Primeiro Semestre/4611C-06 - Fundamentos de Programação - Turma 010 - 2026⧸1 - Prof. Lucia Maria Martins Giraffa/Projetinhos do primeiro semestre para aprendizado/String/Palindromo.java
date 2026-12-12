import  java.util.Scanner;
public class Palindromo 
{
    public static void main(String[] args)
        {
            Scanner leitor = new Scanner(System.in);
            

            System.out.println("Digite uma palavra ");
            String Palavra = leitor.nextLine();
            String drow = new StringBuilder (Palavra).reverse().toString();
            
            if (Palavra.equalsIgnoreCase(drow))
                {
                    System.out.println("É um palíndromo");
                }
            else
                {
                    System.out.println("Não é um palíndromo");
                }
        }
    
}