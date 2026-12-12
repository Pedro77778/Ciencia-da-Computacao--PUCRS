import java.util.Scanner;
public class CentroDeTenis
{
    public static void main(String[] args) 
    {
        Scanner leitor = new Scanner (System.in);

        System.out.println("Digite o horario inicial da partida em horas: ");
        short hi = leitor.nextShort(); 
        
        System.out.println("Digite o horario final da partida em horas: ");
        short hf = leitor.nextShort(); 
        
        
        if (hi > hf)
        {
            int c1 = hi - hf;
            int duracao1 = 24 - c1;
        }
        
        if (hf > hi)
        {
            int duracao2 = hf - hi;
        }
        
        

        leitor.close();
    }
}