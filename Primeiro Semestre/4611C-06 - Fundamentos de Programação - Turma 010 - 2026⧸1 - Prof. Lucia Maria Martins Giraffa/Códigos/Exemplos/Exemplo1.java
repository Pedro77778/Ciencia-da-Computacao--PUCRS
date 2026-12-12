import java.util.Scanner;

/**
 *  * 
 * IDEIA PRINCIPAL:
 * 1. Primeiro olhar o MES
 * 2. Se for o MES IGUAL, olhar o DIA
 */

public class Exemplo1
{
    public static void main(String[] args)
    {
        Scanner teclado = new Scanner(System.in);

        int diaN;
        int mesN;
        int diaH;
        int mesH;

        // Ler dados
        System.out.print("Dia nascimento: ");
        diaN = teclado.nextInt();

        System.out.print("Mes nascimento: ");
        mesN = teclado.nextInt();

        System.out.print("Dia hoje: ");
        diaH = teclado.nextInt();

        System.out.print("Mes hoje: ");
        mesH = teclado.nextInt();

        // Verificar se o mes eh valido (uso inadequado)
        // Validar mes
if (mesH >= 1 && mesH <= 12)
{
    //  Comparar os meses
    if (mesH > mesN)
    {
        //  3A - Mes atual maior -> aniversario ja passou
        System.out.println("Seu aniversario ja passou este ano.");
    }
    else if (mesH < mesN)
    {
        //  3B - Mes atual menor -> ainda nao chegou
        System.out.println("Seu aniversario ainda nao chegou.");
    }
    else
    {
        //   Mes igual -> comparar dias
        if (diaH > diaN)
        {
            System.out.println("Seu aniversario ja passou este mes.");
        }
        else if (diaH < diaN)
        {
            System.out.println("Seu aniversario ainda nao chegou este mes.");
        }
        else
        {
            //  5 - Dia igual
            System.out.println("Hoje e seu aniversario!");
        }
    }
}
else
{
    //  EXTRA - erro de entrada
    System.out.println("Mes invalido.");
}
    }
}
