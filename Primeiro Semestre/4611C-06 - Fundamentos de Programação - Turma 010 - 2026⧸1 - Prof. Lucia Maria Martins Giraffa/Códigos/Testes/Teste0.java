
public class Teste0
{
    public static void main(String[] args)
    {
        int aux = 0;
        int a = 3;
        int b = 9;

        System.out.println("valor a=" + a);
        System.out.println("valor b=" + b);

        aux = a;
        a = b;
        b = aux;

        System.out.println("valor a=" + a);
        System.out.println("valor b=" + b);
    }
}