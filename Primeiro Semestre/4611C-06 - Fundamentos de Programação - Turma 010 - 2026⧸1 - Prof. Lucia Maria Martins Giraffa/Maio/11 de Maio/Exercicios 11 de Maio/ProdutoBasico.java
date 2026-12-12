public class ProdutoBasico
{
    private String nome;
    private double preco;
    private int quantidade;
    private boolean disponivel;

    public ProdutoBasico(String nome)
    {
        this.nome = nome;
        this.preco = 0.0;
        this.quantidade = 0;
        this.disponivel = false;
    }

    public String getNome()
    {
        return nome;
    }

    public double getPreco()
    {
        return preco;
    }

    public int getQuantidade()
    {
        return quantidade;
    }

    public boolean getDisponivel()
    {
        return disponivel;
    }

    public void setPreco(double preco)
    {
        if (preco >= 0)
        {
            this.preco = preco;
        }
    }

    public void adicionarEstoque(int quantidade)
    {
        if (quantidade > 0)
        {
            this.quantidade = this.quantidade + quantidade;
            this.disponivel = true;
        }
    }

    public boolean vender(int quantidade)
    {
        if (quantidade > 0 && quantidade <= this.quantidade)
        {
            this.quantidade = this.quantidade - quantidade;

            if (this.quantidade == 0)
            {
                this.disponivel = false;
            }

            return true;
        }

        return false;
    }

    public String toString()
    {
        return "\nProduto: " + nome +
               "\nPreço: " + preco +
               "\nQuantidade: " + quantidade +
               "\nDisponível: " + disponivel;
    }
}