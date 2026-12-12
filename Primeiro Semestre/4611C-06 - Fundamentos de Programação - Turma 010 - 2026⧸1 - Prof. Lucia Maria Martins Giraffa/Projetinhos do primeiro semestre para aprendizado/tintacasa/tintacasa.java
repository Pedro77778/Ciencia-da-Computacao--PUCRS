import java.util.Scanner; // 1. Importar
 

public class tintacasa 
{
    public static void main (String[] args)
    {
    System.out.print('\u000C');

    Scanner scanner = new Scanner(System.in); 
      
    System.out.print("Digite numericamente a medida da base da Parede: ");
    short baseParede = scanner.nextShort(); 
    
    System.out.print("Digite numericamente a medida da altura da Parede: ");
    short alturaParede = scanner.nextShort();  
    
    
    System.out.print("Digite numericamente a medida da base da porta: ");
    short basePorta = scanner.nextShort();

    System.out.print("Digite numericamente a medida da altura da porta: ");
    short alturaPorta = scanner.nextShort();
    
    
    System.out.print("Digite numericamente a medida da base do telhado: ");
    short baseTelhado = scanner.nextShort();
    
    System.out.print("Digite numericamente a altura do telhado: ");
    short alturaTelhado = scanner.nextShort();

    short areaPorta = (short)(alturaPorta * basePorta);
    short areaParede = (short)((baseParede * alturaParede) - areaPorta);
    double areaTelhado = (double)((baseTelhado * alturaTelhado)/ 2); 
    
    short areaTotal = (short) (areaPorta + areaParede + areaTelhado);
    
    short tinta = (short) (areaTotal / 10); 
    
    System.out.println("Area da parede: " + areaParede);
    System.out.println("Area da porta: " + areaPorta);
    System.out.println("Area do telhado: " + areaTelhado);
    System.out.println("Area total: " + areaTotal); 
    System.out.println("Quantidade de tinta necessaria: " + tinta);
    System.out.println();
    System.out.println();
    System.out.println("Calculo da Area da Porta: " + alturaPorta + " * " + basePorta + " = " + areaPorta );
    System.out.println("Calculo da Area da Parede: " + alturaParede + " * " + baseParede + " - " + areaPorta +" = " + areaParede );
    System.out.println("Calculo da Area do Telhado: " + alturaTelhado + " * " + baseTelhado + " : 2" +  " = " + areaTelhado );
    System.out.println("Calculo da Tinta necessaria: " + areaTotal + " : 10 = " + tinta );
    
    }
}