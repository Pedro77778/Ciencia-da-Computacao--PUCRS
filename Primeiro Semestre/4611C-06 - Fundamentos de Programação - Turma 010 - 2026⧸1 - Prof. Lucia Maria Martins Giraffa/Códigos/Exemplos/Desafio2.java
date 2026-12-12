/*
 * Elabore um programa que permita comparar a capacidade de armazenamento de diferentes sólidos geométricos, com o objetivo de identificar em qual deles cabe mais líquido.
 * O programa deve considerar quatro tipos de sólidos: esfera, paralelepípedo, pirâmide e cone. 
 * Crie métodos específicos para calcular o volume de cada sólido, utilizando as fórmulas matemáticas correspondentes.
 * Utilize os seguintes valores para as dimensões dos sólidos:
 *  Para a esfera, considere raio igual a 3 unidades.
    Para o paralelepípedo, considere comprimento igual a 4 unidades, largura igual a 3 unidades e altura igual a 5 unidades.
    Para a pirâmide, considere base retangular com comprimento 4 unidades, largura 3 unidades e altura igual a 6 unidades.
    Para o cone, considere raio da base igual a 3 unidades e altura igual a 5 unidades.
 *  O programa deve calcular o volume de cada sólido por meio de métodos separados, exibir os valores encontrados
 * Ao final, informar qual deles possui maior capacidade de armazenamento de líquido.
 * Não é necessário realizar entrada de dados pelo teclado, podendo os valores serem definidos diretamente no programa
 * 
 * Atencao: O volume indica quanto espaço um objeto ocupa.
    Como usamos três medidas (comprimento, largura e altura), o resultado fica em unidade cúbica.
S   e usamos centímetros, o volume será em centímetros cúbicos (cm³).
   */ 

public class Desafio2 
{//aqui sua estrategia 
 public static void main (String []args) 
 {
    
    
    }
    //metodos para cálculos
    
     public static double volumeEsfera(double raio)
    {
        return (4.0 / 3.0) * Math.PI * Math.pow(raio, 3);
    }

    public static double volumeParalelepipedo(double comprimento, double largura, double altura)
    {
        return comprimento * largura * altura;
    }

    public static double volumePiramide(double comprimentoBase, double larguraBase, double altura)
    {
        return (comprimentoBase * larguraBase * altura) / 3.0;
    }

    public static double volumeCone(double raio, double altura)
    {
        return (Math.PI * Math.pow(raio, 2) * altura) / 3.0;
    }


}
