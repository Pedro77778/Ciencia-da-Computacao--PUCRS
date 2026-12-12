public class AppIngresso
{
    public static void main(String[] args)
    {
        Ingresso ingresso = new Ingresso("Mostra de Tecnologia", 40.0);

        System.out.println(ingresso);

        boolean venda = ingresso.vender("Luiza");
        System.out.println("Venda realizada? " + venda);

        System.out.println(ingresso);

        boolean cancelamento = ingresso.cancelarVenda();
        System.out.println("Cancelamento realizado? " + cancelamento);

        System.out.println(ingresso);
    }
}