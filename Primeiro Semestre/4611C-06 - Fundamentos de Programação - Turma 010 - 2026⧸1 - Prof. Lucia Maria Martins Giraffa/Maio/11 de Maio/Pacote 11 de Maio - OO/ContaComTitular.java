public class ContaComTitular
{
    private int numero;
    private String titular;
    private double saldo;
    private boolean ativa;

    public ContaComTitular(int numero, String titular)
    {
        this.numero = numero;
        this.titular = titular;
        this.saldo = 0.0;
        this.ativa = true;
    }

    public int getNumero()
    {
        return numero;
    }

    public String getTitular()
    {
        return titular;
    }

    public double getSaldo()
    {
        return saldo;
    }

    public boolean getAtiva()
    {
        return ativa;
    }

    public void depositar(double valor)
    {
        if (valor > 0 && ativa == true)
        {
            saldo = saldo + valor;
        }
    }

    public boolean sacar(double valor)
    {
        if (valor > 0 && valor <= saldo && ativa == true)
        {
            saldo = saldo - valor;
            return true;
        }
        return false;
    }

    public boolean encerrarConta()
    {
        if (saldo == 0.0)
        {
            ativa = false;
            return true;
        }
        return false;
    }

    public String toString()
    {
        return "\nConta: " + numero +
               "\nTitular: " + titular +
               "\nSaldo: " + saldo +
               "\nAtiva: " + ativa;
    }
}