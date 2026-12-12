public class AppProdutoBasico
{
    public static void main(String[] args)
    {
        ProdutoBasico p1 = new ProdutoBasico("Caderno");

        System.out.println(p1);

        p1.setPreco(25.90);
        p1.adicionarEstoque(10);

        System.out.println(p1);

        boolean venda = p1.vender(3);
        System.out.println("Venda realizada? " + venda);

        System.out.println(p1);
    }
}