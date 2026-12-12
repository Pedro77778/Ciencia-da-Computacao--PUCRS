public class SensorTemperatura
{
    private int codigo;
    private double temperatura;
    private boolean ativo;
    private String local;

    public SensorTemperatura(int codigo)
    {
        this.codigo = codigo;
        this.temperatura = 0.0;
        this.ativo = false;
        this.local = null;
    }

    public int getCodigo()
    {
        return codigo;
    }

    public double getTemperatura()
    {
        return temperatura;
    }

    public boolean getAtivo()
    {
        return ativo;
    }

    public String getLocal()
    {
        return local;
    }

    public void setLocal(String local)
    {
        this.local = local;
    }

    public void ativar()
    {
        ativo = true;
    }

    public void desativar()
    {
        ativo = false;
    }

    public boolean registrarTemperatura(double temperatura)
    {
        if (ativo == true)
        {
            this.temperatura = temperatura;
            return true;
        }

        return false;
    }

    public String toString()
    {
        return "\nCódigo: " + codigo +
               "\nLocal: " + local +
               "\nTemperatura: " + temperatura +
               "\nAtivo: " + ativo;
    }
}