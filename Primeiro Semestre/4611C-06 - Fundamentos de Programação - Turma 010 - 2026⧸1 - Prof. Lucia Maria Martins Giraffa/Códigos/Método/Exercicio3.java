import java.util.Scanner;

public class Exercicio3 {

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        double a;
        double b;
        double c;

        System.out.print("Digite o lado 1: ");
        a = teclado.nextDouble();

        System.out.print("Digite o lado 2: ");
        b = teclado.nextDouble();

        System.out.print("Digite o lado 3: ");
        c = teclado.nextDouble();

        // valida se os lados sao positivos
        if (a <= 0) {
            System.out.println("Lado 1 invalido.");
        } else {
            if (b <= 0) {
                System.out.println("Lado 2 invalido.");
            } else {
                if (c <= 0) {
                    System.out.println("Lado 3 invalido.");
                } else {

                    // chama metodo que testa a regra do triangulo
                    regra(a, b, c);
                }
            }
        }
    }

    // metodo que testa a regra e ja decide o que fazer
    public static void regra(double a, double b, double c) {

        if (a < b + c) {
            if (b < a + c) {
                if (c < a + b) {

                    // se passou pela regra, classifica **** metodo chamando metodo
                    tipo(a, b, c);

                } else {
                    System.out.println("Nao forma triangulo.");
                }
            } else {
                System.out.println("Nao forma triangulo.");
            }
        } else {
            System.out.println("Nao forma triangulo.");
        }
    }

    // metodo para classificar
    public static void tipo(double a, double b, double c) {

        if (a == b) {
            if (b == c) {
                System.out.println("Triangulo equilatero.");
            } else {
                System.out.println("Triangulo isosceles.");
            }
        } else {
            if (a == c) {
                System.out.println("Triangulo isosceles.");
            } else {
                if (b == c) {
                    System.out.println("Triangulo isosceles.");
                } else {
                    System.out.println("Triangulo escaleno.");
                }
            }
        }
    }
}