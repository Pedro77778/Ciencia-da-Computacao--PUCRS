import java.util.Scanner;
public class inverternumeros
{
    public static void main (String []args)
    {
        Scanner leitor = new Scanner (System.in);
        
        System.out.println("Digite um numero de 3 digitos: ");
         int num = leitor.nextInt();
        
        inverter ferramenta = new inverter();

        // 3. Chama a lógica e guarda o resultado numa variável
        // O print só acontecerá APÓS o método 'executar' terminar
        int valorFinal = ferramenta.executar(num);
                System.out.println("O resultado: " + valorFinal);
        
        leitor.close();
    }
    
}


 class inverter
{   
    public int executar(int num)
    {
          System.out.println("\f");
              
          int ultimoDigito = num % 10; //123 % 10 = 3
          
          int segundoDigito = (num / 10) % 10;
           
          int primeiroDigito = num / 100;
          
          int resultadoinvertido = ultimoDigito*100 + segundoDigito*10 + primeiroDigito*1;
          return resultadoinvertido;
    }
}

