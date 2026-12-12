
public class AppContaComTitular
{
    public static void main(String[] args)
    {
        ContaComTitular c1 = new ContaComTitular(2001, "Bruno");

        System.out.println(c1);

        c1.depositar(300.0);
        System.out.println(c1);

        boolean resultadoSaque = c1.sacar(100.0);
        System.out.println("Saque realizado? " + resultadoSaque);

        System.out.println(c1);
    }
}