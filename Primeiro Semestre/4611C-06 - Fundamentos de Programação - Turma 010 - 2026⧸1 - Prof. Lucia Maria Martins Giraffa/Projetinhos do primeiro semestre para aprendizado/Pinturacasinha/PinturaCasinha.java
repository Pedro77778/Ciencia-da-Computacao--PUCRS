/**
 * 
 * Elabore um programa em Java que leia as medidas necessárias para calcular a quantidade de tinta usada na pintura de uma casinha. 
 * O telhado azul tem formato de triângulo, a parede tem formato de retângulo e a parte verde também tem formato de retângulo. 
 * O programa deve calcular a área do telhado, a área da parte verde e a área da parte vermelha visível da parede. 
 * Considere que a área vermelha corresponde à área total da parede menos a área da parte verde. 
 * Ao final, o programa deve informar quantos litros de tinta serão necessários para pintar cada parte, considerando o rendimento da tinta em metros quadrados por litro.
 * 
 * Objetivo deste exercicio 
 *  entrada (Scanner)
    variáveis
    fórmulas
    operadores
    saída (print, println, printf)
    formatação
    arredondamento (Math)
 * 
 */
import java.util.Scanner;
public class PinturaCasinha
{
    public static void main(String[] args)
    {
        Scanner teclado = new Scanner(System.in);
        // leitura dos dados

        System.out.println("Calculo de tinta para pintar a casinha");
        System.out.println();

        System.out.print("Digite a base do telhado (em metros): ");
        double baseTelhado = teclado.nextDouble();

        System.out.print("Digite a altura do telhado (em metros): ");
        double alturaTelhado = teclado.nextDouble();

        System.out.print("Digite a largura da parede (em metros): ");// nao precisa se voce se der conta que a base do triangulo eh igual a largura da parede
        double larguraParede = teclado.nextDouble();

        System.out.print("Digite a altura da parede (em metros): ");
        double alturaParede = teclado.nextDouble();

        System.out.print("Digite a largura da parte verde (em metros): ");
        double larguraParteVerde = teclado.nextDouble();

        System.out.print("Digite a altura da parte verde (em metros): ");
        double alturaParteVerde = teclado.nextDouble();

        System.out.print("Digite o rendimento da tinta (m2 por litro): ");
        double rendimentoTinta = teclado.nextDouble();
        
        // calculos

        double areaTelhado = (baseTelhado * alturaTelhado) / 2.0;
        double areaParede = larguraParede * alturaParede;
        double areaParteVerde = larguraParteVerde * alturaParteVerde;
        double areaParteVermelha = areaParede - areaParteVerde;

        double litrosAzul = areaTelhado / rendimentoTinta;
        double litrosVermelho = areaParteVermelha / rendimentoTinta;
        double litrosVerde = areaParteVerde / rendimentoTinta;

        System.out.println();
        System.out.println("===== RESULTADOS versao 1 uso direto do printf=====");

        System.out.printf("Area do telhado azul: %.2f m2\n", areaTelhado);
        System.out.printf("Area da parte vermelha: %.2f m2\n", areaParteVermelha);
        System.out.printf("Area da parte verde: %.2f m2\n", areaParteVerde);

        System.out.println();

        System.out.printf("Litros de tinta para o telhado azul: %.2f L\n", litrosAzul);
        System.out.printf("Litros de tinta para a parte vermelha: %.2f L\n", litrosVermelho);
        System.out.printf("Litros de tinta para a parte verde: %.2f L\n", litrosVerde);
        
        System.out.println();
        System.out.println("===== RESULTADOS 2 combinando print e printf=====");

                System.out.print("Area do telhado azul: ");
        System.out.printf("%.2f", areaTelhado);
        System.out.println(" m2");
        
        System.out.print("Area da parte vermelha: ");
        System.out.printf("%.2f", areaParteVermelha);
        System.out.println(" m2");
        
        System.out.print("Area da parte verde: ");
        System.out.printf("%.2f", areaParteVerde);
        System.out.println(" m2");
        
        System.out.println();
        
        System.out.print("Litros de tinta para o telhado azul: ");
        System.out.printf("%.2f", litrosAzul);
        System.out.println(" L");
        
        System.out.print("Litros de tinta para a parte vermelha: ");
        System.out.printf("%.2f", litrosVermelho);
        System.out.println(" L");
        
        System.out.print("Litros de tinta para a parte verde: ");
        System.out.printf("%.2f", litrosVerde);
        System.out.println(" L");
        
        System.out.println("===== VALORES ARREDONDADOS usando metodos da classe Math =====");

        // Math.round() -> arredonda para o inteiro mais próximo
        // Retorna long (inteiro)
        System.out.println("Litros de tinta azul (round): " + Math.round(litrosAzul));

        // Math.ceil() -> arredonda SEMPRE para cima
        // Retorna double
        System.out.println("Litros de tinta vermelha (ceil): " + Math.ceil(litrosVermelho));

        // Math.floor() -> arredonda SEMPRE para baixo
        // Retorna double
        System.out.println("Litros de tinta verde (floor): " + Math.floor(litrosVerde));

       
    }
}

   