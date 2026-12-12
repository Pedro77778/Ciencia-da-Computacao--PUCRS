public class ExemploSwitch
{
    public static void main(String[] args)
    {
        int valor = 3;

        System.out.println("Dia da semana: " + diaSemana(valor));
        System.out.println("Mes: " + mes(valor));
        System.out.println("Digito por extenso: " + digito(valor));
        System.out.println("Estacao do ano: " + estacao(valor));
    }

    // Metodo 1 - Dia da semana
    public static String diaSemana(int dia)
    {
        switch (dia)
        {
            case 1: return "Domingo";
            case 2: return "Segunda-feira";
            case 3: return "Terca-feira";
            case 4: return "Quarta-feira";
            case 5: return "Quinta-feira";
            case 6: return "Sexta-feira";
            case 7: return "Sabado";
            default: return "Dia invalido";
        }
    }

    // Metodo 2 - Mes do ano
    public static String mes(int m)
    {
        switch (m)
        {
            case 1: return "Janeiro";
            case 2: return "Fevereiro";
            case 3: return "Marco";
            case 4: return "Abril";
            case 5: return "Maio";
            case 6: return "Junho";
            case 7: return "Julho";
            case 8: return "Agosto";
            case 9: return "Setembro";
            case 10: return "Outubro";
            case 11: return "Novembro";
            case 12: return "Dezembro";
            default: return "Mes invalido";
        }
    }

    // Metodo 3 - Digitos do sistema decimal (0 a 9)
    public static String digito(int d)
    {
        switch (d)
        {
            case 0: return "Zero";
            case 1: return "Um";
            case 2: return "Dois";
            case 3: return "Tres";
            case 4: return "Quatro";
            case 5: return "Cinco";
            case 6: return "Seis";
            case 7: return "Sete";
            case 8: return "Oito";
            case 9: return "Nove";
            default: return "Digito invalido";
        }
    }

    // Metodo 4 - Estacoes do ano
    public static String estacao(int e)
    {
        switch (e)
        {
            case 1: return "Verao";
            case 2: return "Outono";
            case 3: return "Inverno";
            case 4: return "Primavera";
            default: return "Estacao invalida";
        }
    }
}