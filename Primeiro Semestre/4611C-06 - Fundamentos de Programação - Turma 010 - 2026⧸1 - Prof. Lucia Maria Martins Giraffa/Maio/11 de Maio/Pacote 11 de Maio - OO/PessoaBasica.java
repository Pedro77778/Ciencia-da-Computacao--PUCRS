public class PessoaBasica
{
    private String nome;
    private int idade;
    private double altura;
    private String email;

    public PessoaBasica(String nome)
    {
        this.nome = nome;
        this.idade = 0;
        this.altura = 0.0;
        this.email = null;
    }

    public String getNome()
    {
        return nome;
    }

    public int getIdade()
    {
        return idade;
    }

    public double getAltura()
    {
        return altura;
    }

    public String getEmail()
    {
        return email;
    }

    public void setIdade(int idade)
    {
        if (idade >= 0)
        {
            this.idade = idade;
        }
    }

    public void setAltura(double altura)
    {
        if (altura > 0)
        {
            this.altura = altura;
        }
    }

    public void setEmail(String email)
    {
        this.email = email;
    }

    public String toString()
    {
        return "\nNome: " + nome +
               "\nIdade: " + idade +
               "\nAltura: " + altura +
               "\nE-mail: " + email;
    }
}