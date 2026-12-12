public class Ingresso
{
    private String evento;
    private double preco;
    private boolean vendido;
    private String comprador;

    public Ingresso(String evento, double preco)
    {
        this.evento = evento;
        this.preco = preco;
        this.vendido = false;
        this.comprador = null;
    }

    public String getEvento()
    {
        return evento;
    }

    public double getPreco()
    {
        return preco;
    }

    public boolean getVendido()
    {
        return vendido;
    }

    public String getComprador()
    {
        return comprador;
    }

    public boolean vender(String comprador)
    {
        if (vendido == false && comprador != null)
        {
            this.vendido = true;
            this.comprador = comprador;
            return true;
        }

        return false;
    }

    public boolean cancelarVenda()
    {
        if (vendido == true)
        {
            this.vendido = false;
            this.comprador = null;
            return true;
        }

        return false;
    }

    public String toString()
    {
        return "\nEvento: " + evento +
               "\nPreço: " + preco +
               "\nVendido: " + vendido +
               "\nComprador: " + comprador;
    }
}