import java.util.Scanner;

public class Exercicio1 {

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        int num1;
        int num2;
        int num3;

        System.out.print("Digite o primeiro num: ");
        num1 = teclado.nextInt();

        System.out.print("Digite o segundo num: ");
        num2 = teclado.nextInt();

        System.out.print("Digite o terceiro num: ");
        num3 = teclado.nextInt();

        if (verificaDif(num1, num2, num3)) {
            decrescente(num1, num2, num3);
        } else {
            System.out.println("Os numeros nao sao todos diferentes.");
        }
    }

    public static boolean verificaDif(int num1, int num2, int num3) {
        if (num1 == num2) {
            return false;
        } else {
            if (num1 == num3) {
                return false;
            } else {
                if (num2 == num3) {
                    return false;
                } else {
                    return true;
                }
            }
        }
    }

    public static void decrescente(int num1, int num2, int num3) {
        if (num1 > num2) {
            if (num2 > num3) {
                System.out.println(num1 + " " + num2 + " " + num3);
            } else {
                if (num1 > num3) {
                    System.out.println(num1 + " " + num3 + " " + num2);
                } else {
                    System.out.println(num3 + " " + num1 + " " + num2);
                }
            }
        } else {
            if (num1 > num3) {
                System.out.println(num2 + " " + num1 + " " + num3);
            } else {
                if (num2 > num3) {
                    System.out.println(num2 + " " + num3 + " " + num1);
                } else {
                    System.out.println(num3 + " " + num2 + " " + num1);
                }
            }
        }
    }
}