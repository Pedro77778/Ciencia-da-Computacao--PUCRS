import java.util.Scanner;

public class Exercicio2 {

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        int horaI;
        int minutoI;
        int horaF;
        int minutoF;

        System.out.print("Digite a hora de inicio: ");
        horaI = teclado.nextInt();

        System.out.print("Digite o minuto de inicio: ");
        minutoI = teclado.nextInt();

        System.out.print("Digite a hora final: ");
        horaF = teclado.nextInt();

        System.out.print("Digite o minuto final: ");
        minutoF = teclado.nextInt();

        if (horaVal(horaI, minutoI) == false) {
            System.out.println("Horario de inicio invalido.");
        } else {
            if (horaVal(horaF, minutoF) == false) {
                System.out.println("Horario final invalido.");
            } else {
                duracao(horaI, minutoI, horaF, minutoF);
            }
        }
    }
//uso de metodos

    public static boolean horaVal(int hora, int minuto) {
        if (hora < 0) {
            return false;
        } else {
            if (hora > 23) {
                return false;
            } else {
                if (minuto < 0) {
                    return false;
                } else {
                    if (minuto > 59) {
                        return false;
                    } else {
                        return true;
                    }
                }
            }
        }
    }

    public static int convMin(int hora, int minuto) {
        int total;
        total = hora * 60 + minuto;
        return total;
    }

    public static void duracao(int horaI, int minutoI, int horaF, int minutoF) {
        int totalI;
        int totalF;
        int duracao;
        int horas;
        int minutos;

        totalI = convMin(horaI, minutoI);
        totalF = convMin(horaF, minutoF);

        if (totalF >= totalI) {
            duracao = totalF - totalI;
        } else {
            duracao = (24 * 60 - totalI) + totalF;
        }

        horas = duracao / 60;
        minutos = duracao % 60;

        System.out.println("Duracao: " + horas + " horas e " + minutos + " minutos.");
    }
}