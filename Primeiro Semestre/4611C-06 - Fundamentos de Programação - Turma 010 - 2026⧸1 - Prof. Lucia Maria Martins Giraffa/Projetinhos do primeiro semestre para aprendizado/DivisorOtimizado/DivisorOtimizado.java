import java.util.Scanner;
public class DivisorOtimizado
{
    public static void main(String[] args) 
    {
    Scanner leitor = new Scanner(System.in); 
      
    System.out.print("Digite um número: ");
    int PrimeiroN = leitor.nextInt();
    
    System.out.print("Digite um número: ");
    int SegundoN = leitor.nextInt();
    int resto = 1;
    if (PrimeiroN>SegundoN)
    {
    while (resto!=0) 
        {
            resto = PrimeiroN%SegundoN;
            PrimeiroN = SegundoN;
            SegundoN = resto;

        }
        System.out.println(PrimeiroN);
    }
    
    else
    {System.out.println("Tente novamente. Primeiro número deve ser maior que o segundo número!");}
}
}
/*  Loop for: se resto do maior pelo menor for diferente de zero, repete
o cálculo até que o resto seja igual a 0*/